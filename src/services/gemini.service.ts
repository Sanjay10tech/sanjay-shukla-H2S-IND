/**
 * CultureLens AI — Gemini Service (Production-Ready)
 *
 * Uses @google/genai SDK with a configurable server-side model.
 * Server-only: GEMINI_API_KEY is never exposed to the frontend.
 *
 * Features:
 * - Retry logic with exponential backoff
 * - Timeout handling
 * - Input validation
 * - Structured JSON responses
 * - Comprehensive error handling
 */

import { GoogleGenAI } from '@google/genai';

// --- Types ---

export interface GeminiResponse {
  success: boolean;
  data: string | null;
  error: string | null;
  meta: {
    model: string;
    promptTokens?: number;
    responseTokens?: number;
    retries: number;
    durationMs: number;
  };
}

export interface GenerateOptions {
  prompt: string;
  maxRetries?: number;
  timeoutMs?: number;
  /** Retained for existing callers. New Gemini models use default sampling. */
  temperature?: number;
  maxTokens?: number;
}

// --- Constants ---

const MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_TIMEOUT_MS = 60000; // 60 seconds
const DEFAULT_MAX_TOKENS = 8192;
const MAX_PROMPT_LENGTH = 10000;

// --- Service ---

function getClient(timeoutMs: number): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || /^your_gemini_api_key(_here)?$/i.test(apiKey)) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add it to your .env.local file. ' +
        'Get one from https://aistudio.google.com/apikey'
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: 'v1beta', timeout: timeoutMs },
  });
}

/**
 * Validates user input before sending to Gemini.
 */
export function validateInput(input: string): { valid: boolean; error?: string } {
  if (!input || typeof input !== 'string') {
    return { valid: false, error: 'Input is required and must be a string.' };
  }

  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Input cannot be empty.' };
  }

  if (trimmed.length < 3) {
    return { valid: false, error: 'Input must be at least 3 characters.' };
  }

  if (trimmed.length > MAX_PROMPT_LENGTH) {
    return {
      valid: false,
      error: `Input exceeds maximum length of ${MAX_PROMPT_LENGTH} characters.`,
    };
  }

  return { valid: true };
}

/**
 * Sleep utility for retry backoff.
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wraps a promise with a timeout.
 */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Request timed out after ${ms}ms`));
    }, ms);

    promise
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// Never pass provider messages, request URLs or credentials to the UI or logs.
function failure(error: unknown) {
  const info = error as { status?: number; message?: string; cause?: { code?: string } } | null;
  const status = Number(info?.status) || 0;
  const msg = String(info?.message ?? '').toLowerCase();
  const cause = String(info?.cause?.code ?? '').toLowerCase();
  const diagnostic = `${msg} ${cause}`;
  const issue = (message: string, retry = false) => ({ message, retry, status });
  if (msg.includes('gemini_api_key is not configured')) {
    return issue('Gemini is not configured. Set GEMINI_API_KEY on the server and restart it.');
  }
  if (status === 429 || /quota|resource_exhausted|rate limit/.test(msg)) {
    return issue('Gemini quota or rate limit reached. Check usage in Google AI Studio.');
  }
  if (status === 401 || /api[ _-]?key|unauthenticated|api_key_invalid|key not valid/.test(msg)) {
    return issue('Gemini rejected the API key. Check GEMINI_API_KEY and restart the server.');
  }
  if (status === 403 || /permission_denied|access denied/.test(msg)) {
    return issue('Gemini access denied. Check project permissions and model access.');
  }
  if (status === 404 || /not_found|model.*not found/.test(msg)) {
    return issue('Gemini model unavailable. Check GEMINI_MODEL in the server settings.');
  }
  if (/timed out|timeout|deadline_exceeded/.test(msg) || status === 504) {
    return issue('Gemini took too long to respond. Please try again.', true);
  }
  if (
    /fetch failed|network|econnreset|econnrefused|ehostunreach|enetworkunreach|enotfound|etimedout|eacces|socket|tls/.test(
      diagnostic
    )
  ) {
    return issue('Server cannot reach Gemini. Check network connectivity.', true);
  }
  if (status >= 500 || /unavailable|service overloaded/.test(msg)) {
    return issue('Gemini is temporarily unavailable. Please try again.', true);
  }
  if (status === 400 || /invalid_argument/.test(msg)) {
    return issue('Gemini rejected the request. Check the model settings and input.');
  }
  if (msg.includes('empty response')) {
    return issue('Gemini returned no text. Please rephrase your query.');
  }
  return issue('Gemini request failed. Check the server configuration and try again.');
}

/** Safe, provider-independent message for other server-side Gemini callers. */
export function geminiErrorMessage(error: unknown): string {
  return failure(error).message;
}

/** Only transient provider or transport failures should be retried. */
export function isRetryableGeminiError(error: unknown): boolean {
  return failure(error).retry;
}

/**
 * Main generation function with retry logic, timeout, and error handling.
 */
export async function generateContent(options: GenerateOptions): Promise<GeminiResponse> {
  const {
    prompt,
    maxRetries = DEFAULT_MAX_RETRIES,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    maxTokens = DEFAULT_MAX_TOKENS,
  } = options;

  const startTime = Date.now();
  let retries = 0;

  // Validate input
  const validation = validateInput(prompt);
  if (!validation.valid) {
    return {
      success: false,
      data: null,
      error: validation.error || 'Invalid input',
      meta: { model: MODEL, retries: 0, durationMs: Date.now() - startTime },
    };
  }

  while (retries <= maxRetries) {
    try {
      const client = getClient(timeoutMs);

      const result = await withTimeout(
        client.models.generateContent({
          model: MODEL,
          contents: prompt,
          config: {
            maxOutputTokens: maxTokens,
          },
        }),
        timeoutMs
      );

      const text = result.text ?? '';

      if (!text) {
        throw new Error('Empty response from Gemini');
      }

      return {
        success: true,
        data: text,
        error: null,
        meta: {
          model: MODEL,
          retries,
          durationMs: Date.now() - startTime,
        },
      };
    } catch (error) {
      const problem = failure(error);
      if (problem.retry && retries < maxRetries) {
        retries++;
        await sleep(Math.min(1000 * 2 ** (retries - 1), 4000));
        continue;
      }
      console.error('[Gemini]', problem.status, problem.message);
      return {
        success: false,
        data: null,
        error: problem.message,
        meta: { model: MODEL, retries, durationMs: Date.now() - startTime },
      };
    }
  }

  return {
    success: false,
    data: null,
    error: 'Maximum retries exceeded',
    meta: { model: MODEL, retries, durationMs: Date.now() - startTime },
  };
}

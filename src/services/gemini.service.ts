/**
 * CultureLens AI — Gemini Service (Production-Ready)
 *
 * Uses @google/genai SDK with gemini-2.5-flash model.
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
  temperature?: number;
  maxTokens?: number;
}

// --- Constants ---

const MODEL = 'gemini-2.5-flash';
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_TIMEOUT_MS = 60000; // 60 seconds
const DEFAULT_TEMPERATURE = 0.7;
const DEFAULT_MAX_TOKENS = 8192;
const MAX_PROMPT_LENGTH = 10000;

// --- Service ---

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add it to your .env.local file. ' +
      'Get one from https://aistudio.google.com/apikey'
    );
  }

  return new GoogleGenAI({ apiKey });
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
    return { valid: false, error: `Input exceeds maximum length of ${MAX_PROMPT_LENGTH} characters.` };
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
      .then((result) => { clearTimeout(timer); resolve(result); })
      .catch((err) => { clearTimeout(timer); reject(err); });
  });
}

/**
 * Determines if an error is retryable (network issues, rate limits, server errors).
 */
function isRetryableError(error: unknown): boolean {
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    return (
      msg.includes('rate limit') ||
      msg.includes('quota') ||
      msg.includes('timeout') ||
      msg.includes('503') ||
      msg.includes('429') ||
      msg.includes('500') ||
      msg.includes('network') ||
      msg.includes('econnreset') ||
      msg.includes('fetch failed')
    );
  }
  return false;
}

/**
 * Main generation function with retry logic, timeout, and error handling.
 */
export async function generateContent(options: GenerateOptions): Promise<GeminiResponse> {
  const {
    prompt,
    maxRetries = DEFAULT_MAX_RETRIES,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    temperature = DEFAULT_TEMPERATURE,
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
      const client = getClient();

      const result = await withTimeout(
        client.models.generateContent({
          model: MODEL,
          contents: prompt,
          config: {
            temperature,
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
      const isRetryable = isRetryableError(error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';

      // If retryable and we have retries left, backoff and retry
      if (isRetryable && retries < maxRetries) {
        retries++;
        const backoff = Math.min(1000 * Math.pow(2, retries), 10000); // Max 10s
        console.warn(`[Gemini] Retry ${retries}/${maxRetries} after ${backoff}ms: ${errorMessage}`);
        await sleep(backoff);
        continue;
      }

      // Final failure
      console.error(`[Gemini Service Error]:`, errorMessage);

      return {
        success: false,
        data: null,
        error: sanitizeErrorMessage(errorMessage),
        meta: {
          model: MODEL,
          retries,
          durationMs: Date.now() - startTime,
        },
      };
    }
  }

  // Should never reach here, but TypeScript needs it
  return {
    success: false,
    data: null,
    error: 'Maximum retries exceeded',
    meta: { model: MODEL, retries, durationMs: Date.now() - startTime },
  };
}

/**
 * Sanitize error messages to avoid leaking internal details to the client.
 */
function sanitizeErrorMessage(message: string): string {
  if (message.includes('API key')) return 'AI service configuration error. Please contact support.';
  if (message.includes('quota') || message.includes('rate limit')) return 'AI service is busy. Please try again in a moment.';
  if (message.includes('timeout')) return 'Request took too long. Please try again.';
  if (message.includes('Empty response')) return 'AI could not generate a response. Please rephrase your query.';
  if (message.includes('not configured')) return message;
  return 'An unexpected error occurred. Please try again.';
}

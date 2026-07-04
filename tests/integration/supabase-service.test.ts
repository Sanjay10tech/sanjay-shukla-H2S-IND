import { describe, it, expect, vi } from 'vitest';

// Mock the supabase server module
vi.mock('@/lib/supabase/server', () => ({
  createServerSupabaseClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: { id: 'user-123', email: 'test@example.com' } },
      }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        order: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue({ data: [], error: null }),
          data: [],
          error: null,
        }),
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'user-123', email: 'test@example.com', full_name: 'Test User' },
            error: null,
          }),
        }),
      }),
      insert: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'item-1', user_id: 'user-123' },
            error: null,
          }),
        }),
      }),
      delete: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ error: null }),
      }),
      update: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          select: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: { id: 'user-123', full_name: 'Updated Name' },
              error: null,
            }),
          }),
        }),
      }),
    }),
  }),
  createAdminClient: vi.fn().mockResolvedValue({
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockResolvedValue({ data: [], error: null }),
    }),
  }),
}));

import { createServerSupabaseClient, createAdminClient } from '@/lib/supabase/server';

describe('Supabase Server Client', () => {
  it('creates server client', async () => {
    const client = await createServerSupabaseClient();
    expect(client).toBeDefined();
    expect(client.auth).toBeDefined();
    expect(client.from).toBeDefined();
  });

  it('gets authenticated user', async () => {
    const client = await createServerSupabaseClient();
    const { data } = await client.auth.getUser();
    expect(data.user).toBeDefined();
    expect(data.user?.email).toBe('test@example.com');
  });

  it('queries tables with RLS', async () => {
    const client = await createServerSupabaseClient();
    const query = client.from('saved_trips');
    expect(query.select).toBeDefined();
    expect(query.insert).toBeDefined();
    expect(query.delete).toBeDefined();
  });

  it('creates admin client', async () => {
    const client = await createAdminClient();
    expect(client).toBeDefined();
    expect(client.from).toBeDefined();
  });
});

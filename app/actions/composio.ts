'use server';

import {
  createComposioSession,
  listComposioTools,
  executeComposioTool,
  isComposioConfigured,
} from '@/lib/composio';

// In-memory session store for dev. Production: persist sessionId to your DB keyed by userId.
const sessionStore = new Map<string, Awaited<ReturnType<typeof createComposioSession>>>();

export async function composioCreateSession(userId: string) {
  if (!isComposioConfigured()) {
    return { error: 'Composio not configured. Set COMPOSIO_API_KEY in .env.local' };
  }

  try {
    const session = await createComposioSession(userId);
    sessionStore.set(userId, session);

    const tools = await listComposioTools(session);

    return {
      sessionId: userId,
      tools: tools.map((t: any) => {
        if (t.type === 'function') {
          return {
            name: t.function.name,
            slug: t.function.name,
            description: t.function.description ?? '',
          };
        }
        return { name: String(t), slug: String(t), description: '' };
      }),
      message: 'Session created. If a tool needs auth, use COMPOSIO_MANAGE_CONNECTIONS to get a Connect Link.',
    };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Failed to create session' };
  }
}

export async function composioExecuteTool(
  userId: string,
  toolSlug: string,
  input: Record<string, unknown> = {}
) {
  if (!isComposioConfigured()) {
    return { error: 'Composio not configured' };
  }

  try {
    const session = sessionStore.get(userId);
    if (!session) {
      return { error: 'Session not found. Create one first.' };
    }

    const result = await executeComposioTool(session, toolSlug, input);
    return { result };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Tool execution failed' };
  }
}

export async function composioStatus() {
  return { configured: isComposioConfigured() };
}

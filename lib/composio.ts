import { Composio } from '@composio/core';

// Initialize Composio client (reads COMPOSIO_API_KEY from env by default)
export function getComposioClient() {
  return new Composio();
}

// Check if Composio is configured
export function isComposioConfigured(): boolean {
  return !!process.env.COMPOSIO_API_KEY;
}

// Create a user-scoped session (pass your app's existing user/tenant ID)
export async function createComposioSession(userId: string) {
  const composio = getComposioClient();
  const session = await composio.create(userId);
  return session;
}

// Discover available tools in a session
export async function listComposioTools(session: Awaited<ReturnType<typeof createComposioSession>>) {
  const tools = await session.tools();
  return tools;
}

// Execute a tool by slug
export async function executeComposioTool(
  session: Awaited<ReturnType<typeof createComposioSession>>,
  toolSlug: string,
  input: Record<string, unknown> = {}
) {
  const result = await session.execute(toolSlug, input);
  return result;
}

export default getComposioClient;

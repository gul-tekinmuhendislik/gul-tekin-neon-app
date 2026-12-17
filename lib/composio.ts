/**
 * Composio integration for tool execution
 * API Key: COMPOSIO_API_KEY (ak_... user key format)
 * 
 * After adding LlamaIndex MCP to Composio, it becomes available as a tool
 * that can be discovered and executed through Composio sessions.
 * 
 * Usage:
 *   import { composio, createComposioSession, listComposioTools, executeComposioTool } from '@/lib/composio';
 *   
 *   // Create session for a user
 *   const session = await createComposioSession(userId);
 *   
 *   // List available tools (will include LlamaIndex MCP if added to Composio account)
 *   const tools = await listComposioTools(session);
 *   
 *   // Execute a tool - e.g., LlamaIndex operations
 *   // const result = await executeComposioTool(session, 'llamaindex__search_documents', { query: 'your query' });
 */

import { Composio } from '@composio/core';

// Initialize Composio client with user API key
// The COMPOSIO_API_KEY env var contains a user key (starts with "ak_")
const composio = new Composio({
  apiKey: process.env.COMPOSIO_API_KEY,
});

// Check if Composio is configured
export function isComposioConfigured(): boolean {
  return !!process.env.COMPOSIO_API_KEY;
}

// Create a user-scoped session
export async function createComposioSession(userId: string) {
  const session = await composio.create(userId);
  return session;
}

// Discover available tools in a session
// This will include any MCP connectors added to the Composio account,
// such as LlamaIndex, Gmail, Slack, etc.
export async function listComposioTools(session: Awaited<ReturnType<typeof createComposioSession>>) {
  const tools = await session.tools();
  return tools;
}

// Execute a tool by slug
// After adding LlamaIndex MCP to Composio, you can find its slug
// and execute it with appropriate input parameters
export async function executeComposioTool(
  session: Awaited<ReturnType<typeof createComposioSession>>,
  toolSlug: string,
  input: Record<string, unknown> = {}
) {
  const result = await session.execute(toolSlug, input);
  return result;
}

export default composio;
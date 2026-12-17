import Zernio from '@zernio/node';

// Initialize Zernio client (reads ZERNIO_API_KEY from env by default)
export function getZernioClient() {
  return new Zernio({ apiKey: process.env.ZERNIO_API_KEY || '' });
}

// Check if Zernio is configured
export function isZernioConfigured(): boolean {
  return !!process.env.ZERNIO_API_KEY;
}

// List connected social accounts (read-only verification call)
export async function listZernioAccounts() {
  const zernio = getZernioClient();
  const { data } = await zernio.accounts.listAccounts();
  return data;
}

// Create a social media post via Zernio
export interface ZernioPostInput {
  content: string;
  platforms: Array<{ platform: string; accountId: string }>;
  scheduledFor?: string;
  publishNow?: boolean;
}

export async function createZernioPost(input: ZernioPostInput) {
  const zernio = getZernioClient();
  const { data } = await zernio.posts.createPost({
    body: {
      content: input.content,
      platforms: input.platforms,
      ...(input.scheduledFor ? { scheduledFor: input.scheduledFor } : {}),
      ...(input.publishNow ? { publishNow: true } : {}),
    },
  });
  return data.post;
}

export default getZernioClient;

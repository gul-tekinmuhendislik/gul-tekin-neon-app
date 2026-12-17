import { NextResponse } from 'next/server';
import { isZernioConfigured, listZernioAccounts, createZernioPost } from '@/lib/zernio';
import { isAgentApiAuthorized } from '@/lib/agent-api-auth';

export async function GET(request: Request) {
  if (!isAgentApiAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isZernioConfigured()) {
    return NextResponse.json({ error: 'Zernio not configured' }, { status: 400 });
  }

  try {
    const accounts = await listZernioAccounts();
    return NextResponse.json({ accounts });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to list accounts' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  if (!isAgentApiAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isZernioConfigured()) {
    return NextResponse.json({ error: 'Zernio not configured' }, { status: 400 });
  }

  try {
    const body = await req.json();
    const post = await createZernioPost({
      content: body.content,
      platforms: body.platforms,
      scheduledFor: body.scheduledFor,
      publishNow: body.publishNow,
    });
    return NextResponse.json({ post });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create post' },
      { status: 500 }
    );
  }
}

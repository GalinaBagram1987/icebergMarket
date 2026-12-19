import { NextRequest, NextResponse } from 'next/server';

const API_ORIGIN = process.env.API_ORIGIN || 'https://testback.ru';
const API_TOKEN = process.env.API_TOKEN;

const proxyRequest = async (req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) => {
  const { path } = await params;
  const joinedPath = path.join('/');
  const search = req.nextUrl.search;

  const targetUrl = `${API_ORIGIN}/api/v1/${joinedPath}${search}`;

  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const rawBody = hasBody ? await req.text() : undefined;

  let backendResponse;

  try {
    backendResponse = await fetch(targetUrl, {
      method: req.method,
      headers: {
        'Content-Type': req.headers.get('content-type') || 'application/json',
        ...(API_TOKEN && { 'X-API-Token': API_TOKEN }),
        ...(req.headers.get('cookie') && { Cookie: req.headers.get('cookie')! }),
      },
      body: rawBody || undefined,
      signal: AbortSignal.timeout(30000), // <-- таймаут 30 секунд (вместо 10)
    });
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === 'TimeoutError';
    return NextResponse.json({ error: isTimeout ? 'Backend timeout' : 'Backend unavailable' }, { status: isTimeout ? 504 : 502 });
  }

  const responseText = await backendResponse.text();
  const response = new NextResponse(responseText, {
    status: backendResponse.status,
    headers: {
      'Content-Type': backendResponse.headers.get('content-type') || 'application/json',
    },
  });

  const setCookies = backendResponse.headers.getSetCookie?.() || [];
  setCookies.forEach((cookie) => {
    response.headers.append('Set-Cookie', cookie);
  });

  return response;
};

export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;

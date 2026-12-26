import { NextRequest, NextResponse } from 'next/server';

const API_ORIGIN = process.env.API_ORIGIN || 'https://testback.ru';
const API_TOKEN = process.env.API_TOKEN;

export const GET = async (req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) => {
  const { path } = await params;
  const joinedPath = path.join('/');
  const search = req.nextUrl.search;

  const targetUrl = `${API_ORIGIN}/api/v1/users/${joinedPath}${search}`;
  const cookie = req.headers.get('cookie');

  let backendResponse: Response;

  try {
    backendResponse = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        ...(API_TOKEN && { 'X-API-Token': API_TOKEN }),
        ...(cookie && { Cookie: cookie }),
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    });
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === 'TimeoutError';
    return NextResponse.json({ error: isTimeout ? 'Backend timeout' : 'Backend unavailable' }, { status: isTimeout ? 504 : 502 });
  }

  const responseBody = backendResponse.status === 204 ? null : await backendResponse.arrayBuffer();

  const response = new NextResponse(responseBody, {
    status: backendResponse.status,
    headers: {
      ...(backendResponse.headers.get('content-type') && {
        'Content-Type': backendResponse.headers.get('content-type')!,
      }),
    },
  });

  const setCookies = backendResponse.headers.getSetCookie?.() || [];
  setCookies.forEach((setCookie) => {
    response.headers.append('Set-Cookie', setCookie);
  });

  return response;
};

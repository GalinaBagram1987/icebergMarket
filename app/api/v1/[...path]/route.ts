import { NextRequest, NextResponse } from 'next/server';

const API_ORIGIN = process.env.API_ORIGIN || 'https://testback.ru';
const API_TOKEN = process.env.API_TOKEN;

export const proxyRequest = async (req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) => {
  const { path } = await params;
  const joinedPath = path.join('/');
  const search = req.nextUrl.search;

  const isAuthEndpoint = ['registration', 'login', 'logout', 'refresh', 'user-confirm'].includes(joinedPath) || joinedPath.startsWith('users/');

  const targetUrl = `${API_ORIGIN}/api/v1/${joinedPath}${isAuthEndpoint ? '' : '/'}${search}`;
  const body = await req.text();

  const backendRes = await fetch(targetUrl, {
    method: 'POST',
    headers: {
      'Content-Type': req.headers.get('content-type') || 'application/json',
      ...(API_TOKEN && { 'X-API-Token': API_TOKEN }),
      ...(req.headers.get('cookie') && { Cookie: req.headers.get('cookie')! }),
    },
    body,
    signal: AbortSignal.timeout(30000), // <-- таймаут 30 секунд (вместо 10)
  });

  const responseText = await backendRes.text();
  const response = new NextResponse(responseText, {
    status: backendRes.status,
    headers: {
      'Content-Type': backendRes.headers.get('content-type') || 'application/json',
    },
  });

  const setCookies = backendRes.headers.getSetCookie?.() || [];
  setCookies.forEach((cookie) => {
    response.headers.append('Set-Cookie', cookie);
  });

  return response;
};

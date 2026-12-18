// Password gate for the whole site (every page, image and font file).
// Any username works; the password is the SITE_PASSWORD environment variable in Vercel.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const auth = request.headers.get('authorization') || '';
  const [scheme, encoded] = auth.split(' ');
  if (scheme === 'Basic' && encoded) {
    const decoded = atob(encoded);
    const password = decoded.slice(decoded.indexOf(':') + 1);
    if (process.env.SITE_PASSWORD && password === process.env.SITE_PASSWORD) return; // let the request through
  }
  return new Response('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Brill Brill Prototype", charset="UTF-8"' },
  });
}

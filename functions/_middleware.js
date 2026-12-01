// 30/11/2026: o endereço automático do Cloudflare Pages (*.pages.dev) não pode ser apagado
// e estava indexado no lugar do domínio. Todo acesso a ele vai para felipesztutman.com.
export const onRequest = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname.endsWith('.pages.dev')) {
    url.hostname = 'felipesztutman.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
};

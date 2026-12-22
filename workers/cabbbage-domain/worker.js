/**
 * cabbbage.ixxj.com 主域名入口（Cloudflare Worker 反向代理）
 * 官方站点统一由 Cloudflare Pages 项目 cabbbage 提供，
 * 这里把 cabbbage.ixxj.com 的请求原样转发到 Pages 生产域名，
 * 从而在不直接编辑 DNS 记录的前提下绑定自定义域名并自动签发证书。
 */
const UPSTREAM_ORIGIN = 'https://cabbbage.pages.dev';

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    const url = new URL(request.url);
    const upstream = new URL(`${url.pathname}${url.search}`, UPSTREAM_ORIGIN);
    return fetch(upstream.toString(), { method: request.method });
  },
};

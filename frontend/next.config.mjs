// The homepage is the static page in public/index.html. On Cloudflare the asset
// server returns it for "/"; this rewrite does the same for `next dev`/`next start`.
export default {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
};

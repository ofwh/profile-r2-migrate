const style = `<style id="loon-hide-ads">
  #billboard-modal,
  div.modal-backdrop,
  div[style*="position"],
  #episode-block + div,
  div.tab-content + div.row,
  div.panel-heading + div,
  div.panel-body + div,
  div.thewayhome {
    display: none !important;
  }

  /* 避免不支持 :has() 的浏览器丢弃整组选择器。 */
  div.row:has(.mobile-ad) {
    display: none !important;
  }
</style>`;

function filterPage() {
  const { headers = {}, body } = $response;
  const type = headers['content-type'] || headers['Content-Type'];
  if (!/^text\/html\b/i.test(type) || typeof body !== 'string') return {};

  // 样式插在 head 内，查重时无需扫描正文。
  const end = body.search(/<\/head\s*>/i);
  if (end < 0) return {};

  const head = body.slice(0, end);
  if (head.includes('id="loon-hide-ads"')) return {};

  return { body: head + style + body.slice(end) };
}

$done(filterPage());

async (page) => {
  if (!page.__qaNet) {
    page.__qaNet = [];
    page.on('response', (r) => {
      const u = r.url();
      if (u.includes('/service-sites/101/accounts')) {
        page.__qaNet.push({ t: new Date().toISOString(), status: r.status(), q: u.slice(u.indexOf('?') + 1) });
      }
    });
  }
  return 'listener installed, entries=' + page.__qaNet.length;
}

async (page) => {
  const out = (page.__qaNet || []).map((e) => {
    const p = new URLSearchParams(e.q);
    return { t: e.t, status: e.status, page: p.get('page'), sort_by: p.get('sort_by'), sort_order: p.get('sort_order'), has_search_param: p.has('filter_full_name_or_mailbox_number'), search: p.get('filter_full_name_or_mailbox_number') };
  });
  return JSON.stringify(out);
}

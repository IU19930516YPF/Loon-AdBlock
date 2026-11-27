// Douyin feed ad filter (CN Douyin only; not TikTok).
// Source idea: xiaoyinge/Loon-Douyin-AdBlock, adapted to a hosted Loon script.
(function () {
  if (typeof $request === 'undefined' || typeof $response === 'undefined') {
    if (typeof $done === 'function') $done({});
    return;
  }

  var url = ($request && $request.url) || '';
  var body = ($response && $response.body) || '';

  // Douyin ad delivery endpoints: return an empty JSON object so the app treats it as no fill.
  if (/\/api\/ad\//.test(url) || /^https:\/\/zlink\.ugsdk\.cn\/ad\//.test(url)) {
    $done({ status: 'HTTP/1.1 200 OK', body: '{}' });
    return;
  }

  if (!body) {
    $done({ body: body });
    return;
  }

  var data;
  try {
    data = JSON.parse(body);
  } catch (e) {
    $done({ body: body });
    return;
  }
  if (!data || typeof data !== 'object') {
    $done({ body: body });
    return;
  }

  function isAd(x) {
    if (!x || typeof x !== 'object') return false;
    if (x.is_ads === true) return true;
    if (x.raw_ad_data) return true;
    if (x.ad_candidates) return true;
    if (x.ad_aweme_source) return true;
    if (Array.isArray(x.commerce_top_labels) && x.commerce_top_labels.length > 0) return true;
    if (Array.isArray(x.simple_promotions) && x.simple_promotions.length > 0) return true;
    return false;
  }

  var removed = 0;
  function filterList(a) {
    if (!Array.isArray(a)) return;
    var kept = a.filter(function (x) { return !isAd(x); });
    removed += a.length - kept.length;
    if (kept.length !== a.length) {
      a.length = 0;
      for (var i = 0; i < kept.length; i++) a.push(kept[i]);
    }
  }

  filterList(data.aweme_list);
  if (data.data && typeof data.data === 'object') {
    filterList(data.data.aweme_list);
    filterList(data.data.feed);
  }

  if (removed > 0) {
    $done({ status: 'HTTP/1.1 200 OK', body: JSON.stringify(data) });
    return;
  }
  $done({ body: body });
})();

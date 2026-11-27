// Qishui Music cleanup script (Loon adaptation of ddgksf2013 QiShuiMusicAds jq rules).
(function () {
  if (typeof $request === 'undefined' || typeof $response === 'undefined') {
    if (typeof $done === 'function') $done({});
    return;
  }
  var url = ($request && $request.url) || '';
  var body = ($response && $response.body) || '';
  if (!body) { $done({ body: body }); return; }
  var data;
  try { data = JSON.parse(body); } catch (e) { $done({ body: body }); return; }
  if (!data || typeof data !== 'object') { $done({ body: body }); return; }
  var changed = false;
  function delKey(k) { if (Object.prototype.hasOwnProperty.call(data, k)) { delete data[k]; changed = true; } }
  if (/\/luna\/me\?/.test(url)) delKey('reward_ad_banner');
  if (/\/luna\/card/.test(url)) delKey('preview_guide');
  if (/\/luna\/search-block/.test(url)) delKey('search_chart_block');
  if (/\/luna\/activities/.test(url)) delKey('activity_map');
  if (/\/luna\/feed\/song-tab/.test(url) && Array.isArray(data.items)) {
    var kept = data.items.filter(function (x) { return x && x.type === 'track'; });
    if (kept.length !== data.items.length) { data.items = kept; changed = true; }
  }
  if (changed) { $done({ status: 'HTTP/1.1 200 OK', body: JSON.stringify(data) }); return; }
  $done({ body: body });
})();

// Douyin feed ad filter (CN Douyin only; not TikTok).
// Source idea: xiaoyinge/Loon-Douyin-AdBlock, adapted to a hosted Loon script.
// Followed upstream 2026-12-03: 6f70ad7 recursive sweep + multi-field detection,
// f68ff63 diagnostic logging (DBG off by default in production; drop log kept).
(function () {
  if (typeof $request === 'undefined' || typeof $response === 'undefined') {
    if (typeof $done === 'function') $done({});
    return;
  }

  var DBG = false;
  var url = ($request && $request.url) || '';
  var body = ($response && $response.body) || '';

  // Binary/media paths are never JSON ad lists; pass through untouched.
  if (url.indexOf('/play/') >= 0 || url.indexOf('playwm') >= 0 ||
      url.indexOf('/media/') >= 0 || url.indexOf('/obj/') >= 0 ||
      url.indexOf('/stream/') >= 0) {
    $done({ body: body });
    return;
  }

  // Douyin ad delivery endpoints: return an empty JSON object so the app
  // treats it as no fill. Covers /api/ad/, /aweme/v1/ad/, /series/ad/
  // and the zlink ad domain.
  if (/\/api\/ad\//.test(url) || /\/aweme\/v1\/ad\//.test(url) ||
      /\/series\/ad\//.test(url) || /^https:\/\/zlink\.ugsdk\.cn\/ad\//.test(url)) {
    $done({ status: 'HTTP/1.1 200 OK', body: '{}' });
    return;
  }

  if (typeof body !== 'string' || !body) {
    $done({ body: body });
    return;
  }

  // Only JSON objects/arrays are swept; anything else passes through.
  var start = -1;
  for (var i = 0; i < body.length; i++) {
    var c = body.charAt(i);
    if (c === ' ' || c === '\n' || c === '\r' || c === '\t') continue;
    start = i;
    break;
  }
  if (start < 0 || (body.charAt(start) !== '{' && body.charAt(start) !== '[')) {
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

  function truthy(x) {
    return x !== undefined && x !== null && x !== false && x !== 0 &&
      x !== '' && x !== '0' && x !== 'false';
  }
  function isEmpty(x) {
    if (Array.isArray(x)) return x.length === 0;
    if (x && typeof x === 'object') return Object.keys(x).length === 0;
    return false;
  }
  function on(x) { return truthy(x) && !isEmpty(x); }

  var KEY_AD = /^(?:ad|ads)$|(?:^|_)ads?(?:_|$)/i;
  var KEY_AD_CAMEL = /(?:^|[^a-z])ads?(?:[^a-z]|$)/i;

  function isAd(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
    if (on(x.is_ads) || on(x.is_ad) || on(x.has_ad) || on(x.is_advertisement)) return true;
    if (on(x.ad_info) || on(x.raw_ad_data) || on(x.ad_candidates) ||
        on(x.ad_aweme_source) || on(x.ad_data) || on(x.ad_extra)) return true;
    if (on(x.commerce_top_labels) || on(x.simple_promotions) || on(x.promotions)) return true;
    for (var k in x) {
      if ((KEY_AD.test(k) || KEY_AD_CAMEL.test(k)) && on(x[k])) return true;
    }
    if (x.aweme && typeof x.aweme === 'object' && isAd(x.aweme)) return true;
    if (x.item && typeof x.item === 'object' && isAd(x.item)) return true;
    return false;
  }

  var removed = 0;
  var firstKeys = '';
  var seen = (typeof WeakSet !== 'undefined') ? new WeakSet() : null;

  function sweep(o, depth) {
    if (depth > 10 || !o || typeof o !== 'object') return;
    if (seen) {
      if (seen.has(o)) return;
      seen.add(o);
    }
    if (Array.isArray(o)) {
      for (var j = o.length - 1; j >= 0; j--) {
        var v = o[j];
        if (v && typeof v === 'object' && !Array.isArray(v) && isAd(v)) {
          if (!firstKeys) firstKeys = Object.keys(v).slice(0, 50).join(',');
          o.splice(j, 1);
          removed++;
        } else {
          sweep(v, depth + 1);
        }
      }
      return;
    }
    for (var k in o) {
      sweep(o[k], depth + 1);
    }
  }

  sweep(data, 0);

  var qi = url.indexOf('?');
  var path = qi >= 0 ? url.slice(0, qi) : url;

  if (removed > 0) {
    if (typeof console !== 'undefined' && console.log) {
      console.log('[DYXJ] drop ' + removed + ' ad item(s) @ ' + path + ' keys=' + firstKeys);
    }
    $done({ status: 'HTTP/1.1 200 OK', body: JSON.stringify(data) });
    return;
  }

  if (DBG && (path.indexOf('/series/') >= 0 || path.indexOf('/episode/') >= 0 ||
      path.indexOf('/mix/') >= 0)) {
    var info = [];
    var probe = function (o, depth) {
      if (depth > 8 || info.length >= 4 || !o || typeof o !== 'object') return;
      if (Array.isArray(o)) {
        var first = null;
        var count = 0;
        for (var a = 0; a < o.length; a++) {
          var e = o[a];
          if (e && typeof e === 'object' && !Array.isArray(e)) {
            count++;
            if (!first) first = e;
          }
        }
        if (count) {
          info.push('[' + o.length + ']{' + Object.keys(first).slice(0, 50).join(',') + '}');
          probe(first, depth + 1);
        }
        for (var b = 0; b < o.length; b++) {
          if (Array.isArray(o[b])) probe(o[b], depth + 1);
        }
        return;
      }
      for (var k2 in o) probe(o[k2], depth + 1);
    };
    probe(data, 0);
    if (typeof console !== 'undefined' && console.log) {
      console.log('[DYXJ] keys ' + path + ' :: ' + info.join(' | ').slice(0, 800));
    }
  }

  $done({ body: body });
})();

/* HTTP status codes (RFC 9110 and friends). Browser: window.Statuses. Node: require('./statuses.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Statuses = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // [code, name, meaning, common causes, what to do, spec, tags]
  var D = [
    [100, 'Continue', 'The server got the request headers and the client may send the body.', 'Client sent Expect: 100-continue before a large upload.', 'Nothing; clients handle it automatically.', 'RFC 9110', ''],
    [101, 'Switching Protocols', 'The server agrees to switch protocol, for example to WebSocket.', 'A WebSocket handshake.', 'Expected for WebSockets.', 'RFC 9110', 'websocket'],
    [102, 'Processing', 'The server is still working on a long request (WebDAV).', 'Slow WebDAV operations.', 'Wait for the final response.', 'RFC 2518', 'webdav'],
    [103, 'Early Hints', 'Preload hints sent before the final response.', 'Servers sending Link: preload headers early.', 'Nothing; browsers use the hints to load faster.', 'RFC 8297', 'performance'],
    [200, 'OK', 'The request worked.', 'Normal successful request.', 'Nothing to fix.', 'RFC 9110', 'success'],
    [201, 'Created', 'A new resource was created.', 'POST or PUT that created a record.', 'Read the Location header for the new resource URL.', 'RFC 9110', 'api'],
    [202, 'Accepted', 'The request was accepted but is not finished yet.', 'Background jobs, queues.', 'Poll a status URL or wait for a callback.', 'RFC 9110', 'api async'],
    [203, 'Non-Authoritative Information', 'The response was changed by a proxy.', 'A transforming proxy in the middle.', 'Usually nothing.', 'RFC 9110', 'proxy'],
    [204, 'No Content', 'Success, with no body to return.', 'DELETE or save actions; CORS preflight replies.', 'Do not try to parse a body.', 'RFC 9110', 'api'],
    [205, 'Reset Content', 'Success; the client should reset the form or view.', 'Rare; form submissions.', 'Clear the form.', 'RFC 9110', ''],
    [206, 'Partial Content', 'Only part of the file was sent, as requested with Range.', 'Video streaming, resumed downloads.', 'Expected for range requests.', 'RFC 9110', 'download video'],
    [207, 'Multi-Status', 'Several results in one response (WebDAV).', 'WebDAV batch operations.', 'Read each status in the XML body.', 'RFC 4918', 'webdav'],
    [208, 'Already Reported', 'Members already listed earlier in a WebDAV response.', 'WebDAV bindings.', 'Nothing.', 'RFC 5842', 'webdav'],
    [226, 'IM Used', 'The response is a delta applied to the current resource.', 'Delta encoding (rare).', 'Nothing.', 'RFC 3229', ''],
    [300, 'Multiple Choices', 'Several representations are available.', 'Content negotiation with no clear winner.', 'Pick one of the listed options.', 'RFC 9110', 'redirect'],
    [301, 'Moved Permanently', 'The page has a new permanent URL.', 'Site moved, http to https, renamed pages.', 'Update links and bookmarks; search engines pass ranking to the new URL. Browsers may change POST to GET.', 'RFC 9110', 'redirect seo'],
    [302, 'Found', 'Temporary redirect.', 'Login redirects, short-term moves.', 'Keep using the original URL. Use 307 if the method must stay the same.', 'RFC 9110', 'redirect'],
    [303, 'See Other', 'Go to another URL with GET.', 'After a form POST (Post/Redirect/Get pattern).', 'Follow with GET.', 'RFC 9110', 'redirect forms'],
    [304, 'Not Modified', 'Your cached copy is still valid.', 'If-None-Match or If-Modified-Since matched.', 'Use the cached copy; this saves bandwidth.', 'RFC 9110', 'cache performance'],
    [305, 'Use Proxy', 'Deprecated: access through a proxy.', 'Very old servers.', 'Ignore; browsers do not support it.', 'RFC 9110', 'deprecated'],
    [307, 'Temporary Redirect', 'Temporary redirect that keeps the method and body.', 'HSTS upgrades, maintenance moves.', 'Repeat the same request at the new URL.', 'RFC 9110', 'redirect'],
    [308, 'Permanent Redirect', 'Permanent redirect that keeps the method and body.', 'APIs that moved; GitHub Pages custom domains.', 'Update clients to the new URL.', 'RFC 9110', 'redirect seo api'],
    [400, 'Bad Request', 'The server could not understand the request.', 'Invalid JSON, missing fields, bad query string, cookies too large.', 'Check the request body and parameters against the API docs; clear cookies for the site.', 'RFC 9110', 'client api'],
    [401, 'Unauthorized', 'You need to sign in or send valid credentials.', 'Missing or expired token, wrong API key.', 'Log in again or refresh the token; check the Authorization header.', 'RFC 9110', 'auth api'],
    [402, 'Payment Required', 'Reserved; some APIs use it when a plan or credit has run out.', 'Unpaid subscription, used-up credits.', 'Check billing for the service.', 'RFC 9110', 'billing'],
    [403, 'Forbidden', 'You are known but not allowed to do this.', 'Missing permission, IP blocked, wrong file permissions, firewall or WAF rule.', 'Ask for access, check roles and file permissions, review firewall rules.', 'RFC 9110', 'auth security'],
    [404, 'Not Found', 'Nothing exists at this URL.', 'Typo, deleted page, wrong route, case-sensitive file names on Linux or GitHub Pages.', 'Fix the link, add a redirect, check the file name and case.', 'RFC 9110', 'client seo'],
    [405, 'Method Not Allowed', 'The URL exists but not for this method.', 'POST to a GET-only route; forms posting to static hosting.', 'Use a method listed in the Allow header.', 'RFC 9110', 'api'],
    [406, 'Not Acceptable', 'No response matches the Accept headers.', 'Asking for XML from a JSON-only API.', 'Change the Accept header.', 'RFC 9110', 'api'],
    [407, 'Proxy Authentication Required', 'The proxy needs you to sign in.', 'Company proxy.', 'Configure proxy credentials.', 'RFC 9110', 'proxy auth'],
    [408, 'Request Timeout', 'The server waited too long for the request.', 'Slow or dropped connection while sending.', 'Retry; check the network.', 'RFC 9110', 'network'],
    [409, 'Conflict', 'The request clashes with the current state.', 'Duplicate record, edit conflict, version mismatch.', 'Reload the latest data and try again.', 'RFC 9110', 'api'],
    [410, 'Gone', 'The resource was removed on purpose and will not return.', 'Deleted products or pages.', 'Remove links; search engines drop it faster than 404.', 'RFC 9110', 'seo'],
    [411, 'Length Required', 'The server needs a Content-Length header.', 'Chunked upload to a server that refuses it.', 'Send Content-Length.', 'RFC 9110', ''],
    [412, 'Precondition Failed', 'A condition in the headers was false.', 'If-Match ETag no longer matches (someone else edited).', 'Fetch the latest version and retry.', 'RFC 9110', 'cache api'],
    [413, 'Content Too Large', 'The body is bigger than the server allows.', 'Large upload; nginx client_max_body_size or PHP upload limits.', 'Send a smaller file or raise the server limit.', 'RFC 9110', 'upload'],
    [414, 'URI Too Long', 'The URL is too long.', 'Huge query strings, redirect loops adding parameters.', 'Use POST with a body; fix the loop.', 'RFC 9110', ''],
    [415, 'Unsupported Media Type', 'The body format is not supported.', 'Wrong Content-Type, for example form data to a JSON API.', 'Set Content-Type: application/json (or what the API expects).', 'RFC 9110', 'api'],
    [416, 'Range Not Satisfiable', 'The requested byte range is outside the file.', 'Resuming a download that changed size.', 'Restart the download without Range.', 'RFC 9110', 'download'],
    [417, 'Expectation Failed', 'The server cannot meet the Expect header.', 'Expect: 100-continue not supported.', 'Remove the Expect header.', 'RFC 9110', ''],
    [418, "I'm a Teapot", 'An April Fools joke code; some sites use it to refuse bots.', 'Joke endpoints, bot blocking.', 'Nothing to fix.', 'RFC 2324', 'fun'],
    [421, 'Misdirected Request', 'The request reached a server that cannot answer for this host.', 'HTTP/2 connection reuse across domains, TLS certificate mix-ups.', 'Check virtual host and certificate settings.', 'RFC 9110', 'tls'],
    [422, 'Unprocessable Content', 'The body is well-formed but has invalid values.', 'Validation errors: bad email, missing required field.', 'Read the error details and fix the fields.', 'RFC 9110', 'api validation'],
    [423, 'Locked', 'The resource is locked (WebDAV).', 'Another user holds a lock.', 'Wait or remove the lock.', 'RFC 4918', 'webdav'],
    [424, 'Failed Dependency', 'Failed because an earlier action failed (WebDAV).', 'Batch with a failing step.', 'Fix the earlier failure.', 'RFC 4918', 'webdav'],
    [425, 'Too Early', 'The server will not risk replaying this early-data request.', 'TLS 1.3 0-RTT.', 'Retry after the handshake.', 'RFC 8470', 'tls'],
    [426, 'Upgrade Required', 'Switch to another protocol to continue.', 'Server needs TLS or HTTP/2.', 'Upgrade as the Upgrade header says.', 'RFC 9110', ''],
    [428, 'Precondition Required', 'The server needs a conditional request.', 'API requires If-Match to prevent lost updates.', 'Send If-Match with the ETag.', 'RFC 6585', 'api'],
    [429, 'Too Many Requests', 'You sent too many requests too quickly.', 'API rate limits, scraping, retry loops.', 'Wait for Retry-After, add backoff, cache results.', 'RFC 6585', 'api rate-limit'],
    [431, 'Request Header Fields Too Large', 'The headers are too big.', 'Too many or too large cookies.', 'Clear cookies for the site; reduce header size.', 'RFC 6585', 'cookies'],
    [451, 'Unavailable For Legal Reasons', 'Blocked for legal reasons in your region.', 'Court orders, regional restrictions.', 'Nothing you can fix from the client.', 'RFC 7725', 'legal'],
    [500, 'Internal Server Error', 'Something broke on the server.', 'Unhandled exception, bad config, database error, PHP fatal error.', 'Check server logs; on WordPress, disable the last plugin added.', 'RFC 9110', 'server'],
    [501, 'Not Implemented', 'The server does not support this feature or method.', 'Unsupported HTTP method.', 'Use a supported method or server.', 'RFC 9110', 'server'],
    [502, 'Bad Gateway', 'A proxy or gateway got a bad answer from the app server.', 'App crashed or restarting behind nginx/Cloudflare, wrong upstream port.', 'Restart the app, check upstream address and logs.', 'RFC 9110', 'server proxy'],
    [503, 'Service Unavailable', 'The server is overloaded or down for maintenance.', 'Traffic spikes, deployments, maintenance mode.', 'Retry later (see Retry-After); scale up.', 'RFC 9110', 'server'],
    [504, 'Gateway Timeout', 'A proxy waited too long for the app server.', 'Slow database queries, long-running requests, upstream down.', 'Speed up the request, raise proxy timeouts, move work to background jobs.', 'RFC 9110', 'server proxy performance'],
    [505, 'HTTP Version Not Supported', 'The HTTP version is not supported.', 'Very old or very new protocol versions.', 'Use HTTP/1.1 or newer that the server supports.', 'RFC 9110', ''],
    [506, 'Variant Also Negotiates', 'Server content negotiation is misconfigured.', 'Circular negotiation config.', 'Fix the server config.', 'RFC 2295', 'server'],
    [507, 'Insufficient Storage', 'The server is out of space (WebDAV).', 'Full disk or quota.', 'Free space or raise the quota.', 'RFC 4918', 'webdav server'],
    [508, 'Loop Detected', 'An infinite loop was found (WebDAV).', 'Recursive bindings.', 'Fix the loop.', 'RFC 5842', 'webdav'],
    [509, 'Bandwidth Limit Exceeded', 'Unofficial: the hosting bandwidth limit was reached.', 'cPanel/shared hosting monthly limits.', 'Upgrade the plan or wait for the reset.', 'Unofficial (cPanel)', 'hosting unofficial'],
    [510, 'Not Extended', 'More extensions are needed (obsolete).', 'Rare.', 'Nothing.', 'RFC 2774', 'deprecated'],
    [511, 'Network Authentication Required', 'You must sign in to the network first.', 'Hotel, airport or café Wi-Fi login page.', 'Open any page to see the Wi-Fi login.', 'RFC 6585', 'network wifi'],
    [520, 'Web Server Returned an Unknown Error', 'Cloudflare: the origin returned something unexpected.', 'Origin crash, empty response, headers too big.', 'Check the origin server logs.', 'Unofficial (Cloudflare)', 'cloudflare unofficial'],
    [521, 'Web Server Is Down', 'Cloudflare: the origin refused the connection.', 'Server off or firewall blocking Cloudflare IPs.', 'Start the server and allow Cloudflare IP ranges.', 'Unofficial (Cloudflare)', 'cloudflare unofficial'],
    [522, 'Connection Timed Out', 'Cloudflare: could not reach the origin in time.', 'Overloaded server, firewall dropping packets.', 'Check server load and firewall.', 'Unofficial (Cloudflare)', 'cloudflare unofficial'],
    [523, 'Origin Is Unreachable', 'Cloudflare: no route to the origin.', 'Wrong DNS record IP.', 'Fix the DNS A/AAAA record.', 'Unofficial (Cloudflare)', 'cloudflare unofficial'],
    [524, 'A Timeout Occurred', 'Cloudflare: the origin took over 100 seconds to respond.', 'Long-running scripts or reports.', 'Make the request faster or run it in the background.', 'Unofficial (Cloudflare)', 'cloudflare unofficial'],
    [525, 'SSL Handshake Failed', 'Cloudflare: TLS handshake with the origin failed.', 'No certificate on origin, wrong SSL mode.', 'Install a certificate on the origin; check SSL/TLS mode.', 'Unofficial (Cloudflare)', 'cloudflare tls unofficial'],
    [526, 'Invalid SSL Certificate', 'Cloudflare: the origin certificate is not valid (Full strict mode).', 'Expired or self-signed origin certificate.', 'Renew the certificate or use a Cloudflare Origin CA certificate.', 'Unofficial (Cloudflare)', 'cloudflare tls unofficial']
  ];
  var CLASSES = { 1: 'Informational', 2: 'Success', 3: 'Redirection', 4: 'Client error', 5: 'Server error' };
  var LIST = D.map(function (r) { return { code: r[0], name: r[1], meaning: r[2], causes: r[3], fix: r[4], spec: r[5], tags: r[6] ? r[6].split(' ') : [], cls: CLASSES[Math.floor(r[0] / 100)], official: !/Unofficial/.test(r[5]) }; });
  function get(code) { code = Number(code); for (var i = 0; i < LIST.length; i++) if (LIST[i].code === code) return LIST[i]; return null; }
  /** search by number prefix or words in any field; numbers first */
  function search(q, opts) {
    opts = opts || {}; var s = String(q || '').trim().toLowerCase(), words = s.split(/\s+/).filter(Boolean);
    return LIST.filter(function (x) {
      if (opts.cls && Math.floor(x.code / 100) !== Number(opts.cls)) return false;
      if (opts.officialOnly && !x.official) return false;
      if (!s) return true;
      if (/^\d+x*$/.test(s)) return String(x.code).indexOf(s.replace(/x/g, '')) === 0;
      var hay = (x.code + ' ' + x.name + ' ' + x.meaning + ' ' + x.causes + ' ' + x.fix + ' ' + x.tags.join(' ')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
  }
  return { LIST: LIST, CLASSES: CLASSES, get: get, search: search };
});

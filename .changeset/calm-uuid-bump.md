---
'@signalwire/core': patch
'@signalwire/js': patch
'@signalwire/webrtc': patch
'@signalwire/realtime-api': patch
'@signalwire/node': patch
---

Require Node.js 16 or newer. `@signalwire/core` now depends on `uuid@^11.1.1` to resolve GHSA-w5hq-g745-h8pq, and that version no longer runs on Node.js 14.

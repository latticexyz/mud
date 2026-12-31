---
"solhint-config-mud": patch
"solhint-plugin-mud": patch
---

Fixed `solhint-config-mud` and `solhint-plugin-mud` failing to load in solhint and Node. Both packages now build CommonJS output again, so the published `dist/index.js` matches the package exports.

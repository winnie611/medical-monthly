# Review rasters — provenance

All files in this directory were captured from the built `index.html` (single-file H5 report) served from a local static server at `http://127.0.0.1:8765/`, using headless Google Chrome (`--headless=new`) driven over the DevTools Protocol with `Page.captureScreenshot` (PNG, `captureBeyondViewport` for the full-page raster).

- `index.html` sha256: `9ff8671749c4d01a1c34488577e497193a04630a167aff258a8dd0e1879f45d6`
- `src/data.js` sha256: `66e724f3f8bff66b45411b3f4c84cc5572d96499f59911244a37598da5dd953f`
- Chrome: Chrome/158.0.8127.108

| file | viewport / state | bytes | sha256 |
| --- | --- | ---: | --- |
| `01-mobile-390-top.png` | 390x844 @2x, initial view: cover, search dock, TOC | 140770 | `953e29c37ec810a71b324e2f67f29673cbf4f94f4e8c8c98976403704a5dbf10` |
| `02-mobile-390-toc-notice.png` | 390x844 @2x, TOC tail + verification notice | 133281 | `d2b7e27440d6d59ad3a2c11090a72559a5cd07c18033246374df68e7ce35f2af` |
| `03-mobile-390-dept.png` | 390x844 @2x, after TOC click: sticky rail + endocrinology section | 161857 | `a7bf4a1f5075936ab53b3c12a4c3dced91a67b4b0d496088d4f239ef968abf84` |
| `04-mobile-390-item-open.png` | 390x844 @2x, first endocrinology item expanded | 207265 | `70d57c0d56f709966443fc5e2fe78a3c48232b721b4b140d74be618427956dde` |
| `05-mobile-390-search.png` | 390x844 @2x, search "糖尿病" active state | 160626 | `d4623f5137bfa1da943b909d13c280e3e16d9f8d2177813842b742348756683b` |
| `06-mobile-390-empty.png` | 390x844 @2x, empty search state | 125546 | `23052bb2ac31bfde3f29aa02a313ee1cee896dd4e2c80ab5110e1b74418c7a7c` |
| `07-mobile-390-footer.png` | 390x844 @2x, page bottom: footer, back-to-top visible | 143892 | `b1182caf03cc0311c5e7228744f15c6764c7c68eb5fa6a246b1c4e86664cbe14` |
| `08-mobile-360-top.png` | 360x740 @2x, initial view | 126403 | `508d945a1fcff2b7d09c2f2581dc3134cc78c733dc4318ebe475259216d20b25` |
| `09-mobile-430-top.png` | 430x932 @2x, initial view | 163071 | `dfada05d92eb53b12006227b7c44e51ab551f0b74b3610bd36c307ca2b80e06d` |
| `12-mobile-390-full.png` | 390 wide @1x, full page, all items collapsed | 767998 | `e9ba570bc7f6429b03ca844c0ba820970f8dd20884e97175b2a229bc5c4930e2` |
| `10-desktop-1280-top.png` | 1280x900 @1x, initial view | 62424 | `483881b95eadfe6ea423815ac21a638a8a9a44b0948332d463c8d122a8e3f43c` |
| `11-desktop-1280-item-open.png` | 1280x900 @1x, first cardiology item expanded | 95579 | `316a6675e0f61a9270e74e9ce53f75f0a0f4d4008bb98e491f5652d43d517a34` |

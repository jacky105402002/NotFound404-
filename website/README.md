# NotFound404 V2 本機預覽
## 開啟
從專案根目錄執行 `node website/server.mjs`，或雙擊本資料夾的 `start-preview.cmd`，然後開啟 http://127.0.0.1:4174/ 。Ctrl+C 停止伺服器。
Port 已使用時，PowerShell 可先設 `$env:PORT = '4175'` 再啟動，瀏覽對應位址。不要直接以 file:// 開啟 HTML：ES modules 需要 HTTP。
## 實際功能
- 滑鼠移動顯示淡藍光暈，主鍵點擊顯示波紋，遵循減少動態效果設定。
- 錨點導覽、目前區段標示、手機固定底部導覽。
- 四張作品卡連到 public/projects/ 下的獨立 HTML。judy.html 介紹永香工作室的桌機及手機選課流程，其他三頁保留標題與返回入口。補上內文後可移除對應預留頁的 noindex。
- 稱呼及 Email 驗證、十項服務複選（含可自填的其他服務）、需求摘要與返回修改。
- 可直接寫信，或將表單摘要帶入郵件程式自行寄出。網站不儲存表單內容。停用 JavaScript 時仍可使用聯絡信箱連結。
## 檔案
public/index.html 是語意結構與文案；styles.css 是 V2 樣式；app.js 是互動；validation.mjs 是共用驗證。server.mjs 只服務 public/。
public/assets 是本機設計素材與字體；asset-manifest.json 保存 Figma 原始 URL 與呼叫對應。暫時 URL 僅供來源追蹤，不作 runtime 來源。font-sources/ 保留字體供應 CSS；licenses/ 保留官方字體及圖示授權。
download-assets.ps1 可在 Figma URL 有效時重取素材；過期後需重新呼叫 Figma MCP，不可用失效網址當 runtime。download-fonts.ps1 由 Google Fonts 重新產生本機字體子集。修改文案加入新字時可重生字體，其他字有系統 fallback。
## 測試
```powershell
node --test website/tests/*.test.mjs
playwright-cli -s=studio open http://127.0.0.1:4174/ --browser=msedge
powershell -NoProfile -File website/tests/run-browser-tests.ps1
```
測試使用已安裝 Playwright CLI 0.1.18 與 Microsoft Edge，產品沒有 npm 依賴。browser-check.js 的測試網址為 4174；若改測試埠需同步修改。
瀏覽器證據涵蓋 320、390、700、701、768、950、1024、1280、1440、1920 寬度、導覽、預覽表單、Escape、焦點與無外送。
qa/ 存畫面及測試輸出，正式證據見 ../tasks/current/reports/node-001/（最新輪次以 state.json 為準）。不是 Safari／Firefox 認證，也不是完整 WCAG 稽核。

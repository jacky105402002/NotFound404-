# NotFound404 工作室網站
依 Figma V2 製作的繁體中文網站，本機可操作預覽。使用 MingMing AI Product Engineering Loop v1.1.3；2026-11-06 再次查核 GitHub latest release，仍為 v1.1.3。
## 啟動
需要 Node.js 22 或更新版本，無須安裝 npm 套件。在專案根目錄執行：
```powershell
node website/server.mjs
```
開啟 http://127.0.0.1:4174/ 。結束時 Ctrl+C。也可在 Windows 執行 website/start-preview.cmd。
## 內容
[官網](https://notfound404-production.up.railway.app/) 提供四項服務、Judy 永香工作室委託案例、三個示範作品的預留子頁及 Email 專案諮詢。訪客可直接寫信，或從需求摘要開啟信稿並自行寄出。
## 驗證與接續
操作及測試見 [網站說明](website/README.md)，設計見 [實作設計](docs/website-design.md)。唯一狀態在 tasks/current/state.json，驗證紀錄在 tasks/current/reports/node-001/。
main 連動 Railway 自動部署，詳見 [部署說明](DEPLOYMENT.md)。上游 tasks/validation 與 docs/releases 仍只代表工作流測試。


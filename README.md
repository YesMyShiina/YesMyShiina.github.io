# YesMyShiina.github.io

Mahiru 的個人首頁 — **<https://yesmyshiina.github.io/>**

一個不用框架、不用建置的單頁靜態網站，直接由 GitHub Pages 從 `main` 分支發佈。
配色「奶油白、蜜糖金、葡萄酒紅」延伸自替 Brave 做的「真晝 · 天使的窗邊」主題。

## 特色

- **中／英雙語**：所有文案都有 `.lang-en` / `.lang-zh` 兩份，右上角可切換；預設跟隨瀏覽器語言，選擇會存在 `localStorage`。
- **日／夜主題**：`day`「天使的窗邊」與 `dusk`「夜裡的窗邊」，預設跟隨系統 `prefers-color-scheme`，可手動切換並記住。
- **響應式**：桌面、平板、手機（390px 實測無橫向溢出）。
- **無障礙**：語意標籤、skip link、鍵盤 focus 樣式、`aria-label` 跟隨語言更新、`aria-pressed` 語言切換、`prefers-reduced-motion` 時停用所有動態。
- **分享預覽**：`assets/og.png`（1200×630）Open Graph / Twitter Card、JSON-LD `Person`、canonical、sitemap。
- **零依賴**：沒有 npm、沒有 CDN 以外的資源；Google Fonts 失效時會退回系統襯線／無襯線字體。

## 檔案結構

```
index.html            頁面內容（雙語並存）
styles.css            設計 token、版面與動態樣式
main.js               語言／主題切換、複製帳號、捲動進場、導覽列高亮
favicon.svg           網站圖標
assets/
  avatar.jpg          GitHub 頭像
  hesper-video.png    Hesper Video 圖標（來自 hesper repo）
  hesper-music.png    Hesper Music 圖標
  mirrpane.png        MirrPane 圖標（來自 MirrPane repo）
  og.png              社群分享圖（1200×630）
  favicon-32.png / apple-touch-icon.png
robots.txt, sitemap.xml, .nojekyll
```

## 本機預覽

```powershell
# 在 repo 根目錄
python -m http.server 8000
# 開 http://localhost:8000/
```

直接雙擊 `index.html`（`file://`）也可以運作。

### 測試用網址參數

| 參數 | 值 | 說明 |
| --- | --- | --- |
| `?lang=` | `en` / `zh` | 強制語言（不會寫入 `localStorage`） |
| `?theme=` | `day` / `dusk` | 強制主題（不會寫入 `localStorage`） |

例如 `index.html?lang=zh&theme=dusk`。

## 修改內容

- **文字**：在 `index.html` 找到對應區塊，成對修改 `.lang-en` 與 `.lang-zh` 的內容即可；兩者數量要維持一致（目前各 65 個）。
- **配色**：`styles.css` 開頭 `:root` 是共用字體與尺寸；`html[data-theme="day"]` 與 `html[data-theme="dusk"]` 各自是一組 CSS 變數，改變數就能整體換色。
- **作品卡片**：`#work` 區塊的 `article.project-featured`（Hesper）與 `.work-grid`（MirrPane、GitHub 卡片）。
- **近況**：`#now` 區塊（2026 年 12 月的快照，之後記得更新）。
- **社群分享圖**：`assets/og.png` 是 1200×630 的靜態圖，改版後可重新產一張取代。

## 部署

推到 `main` 就會自動觸發 GitHub Pages（Settings → Pages：Deploy from a branch，`main` / `/ (root)`）。

目前**沒有** `CNAME`，網址是 `https://yesmyshiina.github.io/`。若要接回自訂網域（之前的 `yesmymahiru.me`），把 `CNAME` 檔加回來、設定 DNS，並一併更新 `index.html` 內的 canonical / Open Graph 網址、`robots.txt`、`sitemap.xml`。

## 素材與致謝

- 頭像：GitHub 帳號頭像（椎名真晝插畫）。
- Hesper 圖標：來自 [YesMyShiina/hesper](https://github.com/YesMyShiina/hesper)（MIT）。
- MirrPane 圖標：來自 [Miku0139oao/MirrPane](https://github.com/Miku0139oao/MirrPane)（GPL-3.0）。
- 字體（Google Fonts，SIL OFL）：Cormorant Garamond、Manrope、Noto Serif TC、Noto Sans TC、JetBrains Mono。
- 翅膀、光環、羽毛、印章與版面皆為本頁原創。

© 2026 Mahiru · YesMyShiina

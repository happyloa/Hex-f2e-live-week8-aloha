# ALOHA 旅館訂房

六角學院切版直播班第八週作業。使用 Vinext 1.4.9、React 19 和 Tailwind CSS 4.3.5 製作旅館訂房網站，部署於 Cloudflare Workers。

[線上展示](https://hex-f2e-live-week8-aloha.piafyoyo06.workers.dev) · [Adobe XD 設計稿](https://xd.adobe.com/view/0cf6ec93-07a3-492f-58f2-9767ba1cfdfb-7ac7/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-booking)

## 本機開發

建議使用 `.nvmrc` 指定的 Node.js 24。

```sh
npm ci
npm run dev
```

`npm run verify` 會檢查型別並建置網站。建置完成後可用 `npm run preview` 預覽。

## 頁面與流程

| 路由                                        | 內容                       |
| ------------------------------------------- | -------------------------- |
| `/`                                         | 首頁                       |
| `/results?destination=…`                    | 搜尋結果，每個城市各有列表 |
| `/hotel/[slug]`                             | 飯店詳情與選房             |
| `/reserve`、`/reserve/success`              | 訂房、訂房完成             |
| `/login`、`/member`                         | 登入、會員中心             |
| `/inspiration`、`/inspiration/[slug]`       | 靈感文章（設計稿外補做）   |
| `/faqs`、`/terms-of-use`、`/privacy-policy` | 條款頁（設計稿外補做）     |

全部支援桌機、平板、手機。資料都是前端示範，不會真的訂房、登入或付款；結果頁的頁碼、排序與篩選會記在網址裡，重新整理或按上一頁都會保留；分頁可以操作，但每一頁列出的是同一批示範飯店。設計稿只有連結的項目放在 `/info/[slug]` 佔位頁。

## 專案結構

- `app/globals.css`：設計 tokens（Raleway、Open Sans、Roboto，主色 `#6C51E2`）與頁首、頁尾、按鈕等共用樣式
- `app/motion.css`、`app/search.css`：動畫與搜尋列，由 `globals.css` 載入
- `app/home.css`、`results.css`、`detail.css`、`account.css`、`legal.css`、`inspiration.css`：各頁樣式，只在用到的頁面載入
- `components/dialog.tsx`、`components/carousel.tsx`：對話框（off canvas 選單、篩選、燈箱共用）與輪播
- `lib/catalog.ts`：目的地與飯店列表
- `lib/hotels.ts`：飯店詳情、房型與房價計算
- `lib/articles.ts`、`lib/legal.ts`：文章與條款頁文案

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。推送到 `main` 時，Cloudflare Workers Builds 會自動建置並部署。有部署權限時，可在本機建置後執行 `npm run deploy`。

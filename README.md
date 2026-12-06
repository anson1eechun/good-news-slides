# 好消息見報之後，誰在買、誰在賣？

經濟學 PBL「資訊不對稱的賽局」期末簡報：用南亞科、華邦電、台積電 2026 年 7 月營收公告前後的股價和三大法人籌碼，檢查「散戶追利多 → 法人趁機倒貨 → 散戶被套牢」這個說法。

- 線上簡報：https://anson1eechun.github.io/good-news-slides/s/good-news-game
- 簡報者模式（含講稿）：https://anson1eechun.github.io/good-news-slides/s/good-news-game/presenter

用 [open-slide](https://open-slide.dev) 製作，簡報原始碼在 `slides/good-news-game/index.tsx`。

## 本機編輯

```bash
npm install
npx open-slide dev
```

PPTX、PDF 可以從簡報頁右上角的下載選單匯出。

## 講稿與規劃

講稿在 `humanize/speech-script.md`，用【第 N 頁】分頁；每頁規劃在 `humanize/plan.py`。改完講稿後執行 `python3 humanize/plan.py`，它會把講稿寫進 `index.tsx` 的備忘稿（簡報者模式看得到），也會更新 `humanize/run/` 裡的大綱。演講體檢紀錄在 `humanize/run/outputs/qa/presentation-checkup.md`。

## 更新網站

改完投影片、commit 之後：

```bash
sh scripts/deploy-pages.sh
```

它會重新建置，然後推到 `gh-pages` 分支，GitHub Pages 約一分鐘後更新。

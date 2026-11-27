# stream.elilin.dev

Eli's stream page: Apex Legends, League of Legends and Valorant on Twitch and YouTube. In English, Chinese and Japanese.

**Live:** [stream.elilin.dev](https://stream.elilin.dev) · [中文](https://stream.elilin.dev/zh/) · [日本語](https://stream.elilin.dev/ja/)
**Watch:** [Twitch](https://www.twitch.tv/elideusu) · [YouTube](https://www.youtube.com/@eli%E3%81%88%E3%82%8A)
**Main site:** [elilin.dev](https://elilin.dev) ([source](https://github.com/elilin0610/my-website))

[中文說明](#中文說明)

## What's on it

- A big ELI hero with links to Twitch and YouTube, and a scrolling strip of the games.
- The Twitch player, embedded. When the channel is offline Twitch shows the channel page instead.
- The three games, the schedule (no fixed times, follow for notifications) and the channel links.

## How it's built

| | |
|---|---|
| Framework | [Astro 7](https://astro.build), static output |
| Languages | Astro i18n routing: English at `/`, Chinese at `/zh/`, Japanese at `/ja/`; first visit follows the browser language, a pick in the switcher is remembered |
| Twitch embed | Built on the client with `parent=` set to the page's own host, and loaded only when it scrolls near the screen |
| Look | Dark arena, acid-lime signal, OKLCH colours; Chakra Petch over IBM Plex Sans, Noto Sans TC/JP for CJK |
| Motion | CSS marquee, hero intro, scroll-driven reveals (`animation-timeline: view()`), cross-document view transitions; all off under `prefers-reduced-motion` |

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

## Where things live

```
src/
  i18n/strings.ts           all copy for all three languages, plus the channel links
  components/Stream.astro   the page, shared by every language
  pages/                    index.astro, zh/index.astro, ja/index.astro
  styles/stream.css         colours, fonts, layout and motion
public/favicon.svg
```

## Deploy

Cloudflare Pages from the `main` branch: `npm run build`, output `dist/`.

---

## 中文說明

Eli 的實況介紹頁，有英文、中文、日文三種語言。

- **內容**：Twitch、YouTube 連結；內嵌 Twitch 播放器；玩的遊戲（Apex、LoL、特戰英豪）；開台時間（不定時）。
- **修改文字**：所有文字和頻道連結都在 `src/i18n/strings.ts`。
- **本機執行**：`npm install` 後執行 `npm run dev`。
- **部署**：推送到 `main` 後，Cloudflare Pages 會自動建置並上線。

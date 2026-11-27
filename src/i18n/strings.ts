export type Lang = 'en' | 'zh' | 'ja';

export const langs: { id: Lang; label: string; html: string; path: string }[] = [
  { id: 'en', label: 'English', html: 'en', path: '/' },
  { id: 'zh', label: '中文（繁體）', html: 'zh-Hant-TW', path: '/zh/' },
  { id: 'ja', label: '日本語', html: 'ja', path: '/ja/' },
];

export const twitch = 'https://www.twitch.tv/elideusu';
export const twitchChannel = 'elideusu';
export const youtube = 'https://www.youtube.com/@eli%E3%81%88%E3%82%8A';
export const home = 'https://elilin.dev';

type Game = { id: 'apex' | 'lol' | 'val'; name: string; genre: string };

export type Strings = {
  title: string; description: string; skip: string; langLabel: string; settings: string;
  kicker: string; lead: string; watchTwitch: string; watchYoutube: string;
  playerH: string; playerNote: string; playerLabel: string;
  gamesH: string; games: Game[];
  scheduleH: string; scheduleBig: string; scheduleP: string; follow: string;
  whereH: string; twitchNote: string; youtubeNote: string;
  foot: { home: string; top: string };
};

export const strings: Record<Lang, Strings> = {
  en: {
    title: 'Eli · Live',
    description: 'Eli streams Apex Legends, League of Legends and Valorant on Twitch and YouTube.',
    skip: 'Skip to content', langLabel: 'Language', settings: 'Settings',
    kicker: 'Streaming on Twitch and YouTube',
    lead: 'Apex, League and Valorant. Come hang out in chat.',
    watchTwitch: 'Watch on Twitch', watchYoutube: 'YouTube channel',
    playerH: 'Watch here', playerNote: 'If Eli is offline, the player shows the channel instead.', playerLabel: 'Eli’s Twitch stream',
    gamesH: 'What I play',
    games: [
      { id: 'apex', name: 'Apex Legends', genre: 'Battle royale' },
      { id: 'lol', name: 'League of Legends', genre: 'MOBA' },
      { id: 'val', name: 'Valorant', genre: 'Tactical shooter' },
    ],
    scheduleH: 'Schedule', scheduleBig: 'Whenever I can.',
    scheduleP: 'There is no fixed schedule. Follow on Twitch and you get a notification the moment I go live.',
    follow: 'Follow on Twitch',
    whereH: 'Find me',
    twitchNote: 'Live streams and chat', youtubeNote: 'Videos and past streams',
    foot: { home: 'elilin.dev', top: 'Back to top' },
  },
  zh: {
    title: 'Eli · 實況',
    description: 'Eli 在 Twitch 和 YouTube 實況 Apex 英雄、英雄聯盟和特戰英豪。',
    skip: '跳到主要內容', langLabel: '語言', settings: '設定',
    kicker: '在 Twitch 和 YouTube 開台',
    lead: 'Apex、LoL、瓦。來聊天室一起玩。',
    watchTwitch: '到 Twitch 看', watchYoutube: 'YouTube 頻道',
    playerH: '在這裡看', playerNote: '沒開台的時候，這裡會顯示頻道頁面。', playerLabel: 'Eli 的 Twitch 直播',
    gamesH: '我玩什麼',
    games: [
      { id: 'apex', name: 'Apex 英雄', genre: '大逃殺' },
      { id: 'lol', name: '英雄聯盟', genre: 'MOBA' },
      { id: 'val', name: '特戰英豪', genre: '戰術射擊' },
    ],
    scheduleH: '開台時間', scheduleBig: '不定時開台。',
    scheduleP: '沒有固定時間。在 Twitch 追隨，開台的時候就會收到通知。',
    follow: '在 Twitch 追隨',
    whereH: '在這裡找到我',
    twitchNote: '直播和聊天室', youtubeNote: '影片和過去的直播',
    foot: { home: 'elilin.dev', top: '回到頂端' },
  },
  ja: {
    title: 'Eli · 配信',
    description: 'Eli は Twitch と YouTube で Apex Legends、リーグ・オブ・レジェンド、VALORANT を配信しています。',
    skip: '本文へ移動', langLabel: '言語', settings: '設定',
    kicker: 'Twitch と YouTube で配信中',
    lead: 'Apex、LoL、VALORANT。チャットで気軽に話しかけてください。',
    watchTwitch: 'Twitch で見る', watchYoutube: 'YouTube チャンネル',
    playerH: 'ここで見る', playerNote: 'オフラインのときはチャンネルが表示されます。', playerLabel: 'Eli の Twitch 配信',
    gamesH: 'プレイしているゲーム',
    games: [
      { id: 'apex', name: 'Apex Legends', genre: 'バトルロイヤル' },
      { id: 'lol', name: 'リーグ・オブ・レジェンド', genre: 'MOBA' },
      { id: 'val', name: 'VALORANT', genre: 'タクティカルシューター' },
    ],
    scheduleH: '配信スケジュール', scheduleBig: '不定期配信。',
    scheduleP: '決まった時間はありません。Twitch でフォローすると、配信開始時に通知が届きます。',
    follow: 'Twitch でフォロー',
    whereH: 'リンク',
    twitchNote: 'ライブ配信とチャット', youtubeNote: '動画と過去の配信',
    foot: { home: 'elilin.dev', top: 'トップへ戻る' },
  },
};

export function localeFor(languages) {
  for (const tag of languages ?? []) {
    const language = tag.toLowerCase().split("-")[0];
    if (language === "ja" || language === "en") {
      return language;
    }
  }
  return "ja";
}
export const copy = {
  ja: {
    title: "チンするな",
    hint: "残り1秒で、扉を開ける。",
    home: "タイトルに戻る",
    sound: "効果音",
    board: "電子レンジ",
    impact: "めちゃくちゃ壁ドンされた",
    knock: "右隣から始まり、周囲の8部屋から壁ドン",
    bell: "チン！",
    wall: "ドン！",
    start: "はじめる",
    replay: "もう一度",
    share: "Xで共有",
    early: "早すぎた。まだ冷たい。",
    round: (n) => n + "台",
    next: (n) => "次は" + n + "台",
    retry: (n) => n + "台で再挑戦",
    cleared: (n) => "最高クリア " + n + "台",
    result: (n, total) => n + " / " + total + "台 止めた",
    oven: (i, msg) => i + "番　" + msg,
    opened: "開いた",
    remain: (t) => "残り" + t + "秒",
    shareText: (best, n, total) =>
      "「チンするな」で遊びました。\n\n" +
      best +
      "台をクリア！" +
      (n || total ? " " + total + "台に挑戦して" + n + "台止めた。" : ""),
  },
  en: {
    title: "Don’t Let It Ding",
    hint: "Open each door in the final second.",
    home: "Back to title",
    sound: "Sound effects",
    board: "Microwaves",
    impact: "THE NEIGHBORS POUNDED THE WALLS!",
    knock: "The neighbor to the right starts pounding, followed by eight rooms around you",
    bell: "DING!",
    wall: "BANG!",
    start: "Start",
    replay: "Play again",
    share: "Share on X",
    early: "Too soon. It’s still cold.",
    round: (n) => n + " microwaves",
    next: (n) => "Next: " + n + " microwaves",
    retry: (n) => "Retry " + n + " microwaves",
    cleared: (n) => "Best round cleared: " + n,
    result: (n, total) => n + " of " + total + " stopped",
    oven: (i, msg) => "Microwave " + i + ": " + msg,
    opened: "door open",
    remain: (t) => t + " s left",
    shareText: (best, n, total) =>
      "I played Don’t Let It Ding.\n\nI stopped a full round of " +
      best +
      " microwaves! " +
      n +
      " of " +
      total +
      " stopped in the final round.",
  },
};

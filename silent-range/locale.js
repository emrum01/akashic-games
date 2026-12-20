export function localeFor(languages) {
  for (const tag of languages ?? []) {
    try {
      const { language, script, region } = new Intl.Locale(tag);
      if (language === "zh") {
        const traditional = script ? script === "Hant" : ["TW", "HK", "MO"].includes(region);
        return traditional ? "zh-Hant" : "zh-Hans";
      }
      if (language === "pt") {
        return "pt-BR";
      }
      if (Object.hasOwn(copy, language)) {
        return language;
      }
    } catch {
      // Ignore an invalid language tag and try the next preference.
    }
  }
  return "ja";
}

const microwaves = (n) => n + (n === 1 ? " microwave" : " microwaves");
const mikrowellen = (n) => n + (n === 1 ? " Mikrowelle" : " Mikrowellen");
export const copy = {
  ja: {
    name: "日本語",
    language: "言語",
    auto: "自動",
    title: "チンするな",
    description: "残り1秒で電子レンジの扉を開けて、壁ドンを避けよう。",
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
      "台をクリア！ " +
      total +
      "台に挑戦して" +
      n +
      "台止めた。",
  },
  en: {
    name: "English",
    language: "Language",
    auto: "Automatic",
    title: "Don’t Let It Ding",
    description:
      "Open the microwave doors in the last second so the neighbors won’t bang on the walls.",
    hint: "Open each door in the final second.",
    home: "Back to title",
    sound: "Sound effects",
    board: "Microwaves",
    impact: "The neighbors pounded the walls!",
    knock: "The neighbor on the right bangs first, then all eight rooms join in.",
    bell: "DING!",
    wall: "BANG!",
    start: "Start",
    replay: "Play again",
    share: "Share on X",
    early: "Too soon. It’s still cold.",
    round: microwaves,
    next: (n) => "Next: " + microwaves(n),
    retry: (n) => "Retry " + microwaves(n),
    cleared: (n) => "Best round cleared: " + n,
    result: (n, total) => n + " of " + total + " stopped",
    oven: (i, msg) => "Microwave " + i + ": " + msg,
    opened: "door open",
    remain: (t) => t + " s left",
    shareText: (best, n, total) =>
      "I played Don’t Let It Ding.\n\nBest round: " +
      microwaves(best) +
      ". I stopped " +
      n +
      " of " +
      total +
      " in the final round.",
  },
  "zh-Hans": {
    name: "简体中文",
    language: "语言",
    auto: "自动",
    title: "别让它叮！",
    description: "还剩1秒时打开微波炉门，别让邻居气得捶墙！",
    hint: "还剩1秒时，打开微波炉门。",
    home: "返回标题画面",
    sound: "音效",
    board: "微波炉",
    impact: "邻居们都在捶墙！",
    knock: "右边的邻居先捶墙，接着周围八户人家都捶了起来。",
    bell: "叮！",
    wall: "咚！",
    start: "开始",
    replay: "再来一次",
    share: "分享到 X",
    early: "太早了，还没热呢。",
    round: (n) => n + "台",
    next: (n) => "下一轮：" + n + "台",
    retry: (n) => "重试" + n + "台",
    cleared: (n) => "最高通关记录：" + n + "台",
    result: (n, total) => "已停下 " + n + " / " + total + " 台",
    oven: (i, msg) => "微波炉" + i + "号，" + msg,
    opened: "门已打开",
    remain: (t) => "还剩" + t + "秒",
    shareText: (best, n, total) =>
      "我玩了《别让它叮！》\n\n最高通关记录：" +
      best +
      "台。最后一轮共" +
      total +
      "台，我停下了" +
      n +
      "台！",
  },
  "zh-Hant": {
    name: "繁體中文",
    language: "語言",
    auto: "自動",
    title: "別讓它叮！",
    description: "剩下1秒時打開微波爐門，別讓鄰居氣得捶牆！",
    hint: "剩下1秒時，打開微波爐門。",
    home: "回到標題畫面",
    sound: "音效",
    board: "微波爐",
    impact: "鄰居全都在捶牆！",
    knock: "右邊的鄰居先捶牆，接著周圍八戶人家都捶了起來。",
    bell: "叮！",
    wall: "咚！",
    start: "開始",
    replay: "再玩一次",
    share: "分享到 X",
    early: "太早了，還是冷的。",
    round: (n) => n + "台",
    next: (n) => "下一輪：" + n + "台",
    retry: (n) => "再挑戰" + n + "台",
    cleared: (n) => "最高過關紀錄：" + n + "台",
    result: (n, total) => "已停下 " + n + " / " + total + " 台",
    oven: (i, msg) => "第" + i + "台微波爐，" + msg,
    opened: "門已開啟",
    remain: (t) => "剩下" + t + "秒",
    shareText: (best, n, total) =>
      "我玩了《別讓它叮！》\n\n最高過關紀錄：" +
      best +
      "台。最後一輪共" +
      total +
      "台，我停下了" +
      n +
      "台！",
  },
  ko: {
    name: "한국어",
    language: "언어",
    auto: "자동",
    title: "땡 소리 금지!",
    description: "1초 남았을 때 전자레인지 문을 열어야 이웃이 벽을 두드리지 않아요.",
    hint: "1초 남았을 때 문을 여세요.",
    home: "첫 화면으로",
    sound: "효과음",
    board: "전자레인지",
    impact: "온 이웃이 벽을 두드려요!",
    knock: "오른쪽 집을 시작으로 주변 여덟 집에서 벽을 두드립니다.",
    bell: "땡!",
    wall: "쿵!",
    start: "시작",
    replay: "다시 하기",
    share: "X에 공유",
    early: "너무 빨라요. 아직 차가워요.",
    round: (n) => n + "대",
    next: (n) => "다음은 " + n + "대",
    retry: (n) => n + "대 재도전",
    cleared: (n) => "최고 기록 " + n + "대",
    result: (n, total) => total + "대 중 " + n + "대 정지",
    oven: (i, msg) => i + "번 전자레인지, " + msg,
    opened: "문 열림",
    remain: (t) => t + "초 남음",
    shareText: (best, n, total) =>
      "「땡 소리 금지!」를 해 봤어요.\n\n최고 기록은 " +
      best +
      "대! 마지막 판에는 " +
      total +
      "대 중 " +
      n +
      "대를 멈췄어요.",
  },
  "pt-BR": {
    name: "Português (Brasil)",
    language: "Idioma",
    auto: "Automático",
    title: "Não deixe apitar!",
    description: "Abra cada micro-ondas no último segundo para os vizinhos não baterem na parede.",
    hint: "Abra cada porta no último segundo.",
    home: "Voltar ao início",
    sound: "Efeitos sonoros",
    board: "Micro-ondas",
    impact: "Os vizinhos bateram na parede!",
    knock:
      "O vizinho da direita começa a bater na parede e logo os oito apartamentos fazem o mesmo.",
    bell: "PIM!",
    wall: "TUM!",
    start: "Jogar",
    replay: "Jogar de novo",
    share: "Compartilhar no X",
    early: "Cedo demais. Ainda está frio.",
    round: (n) => n + " micro-ondas",
    next: (n) => "A seguir: " + n + " micro-ondas",
    retry: (n) => "Tentar com " + n,
    cleared: (n) => "Recorde: " + n + " micro-ondas",
    result: (n, total) => "Você parou " + n + " de " + total,
    oven: (i, msg) => "Micro-ondas " + i + ", " + msg,
    opened: "porta aberta",
    remain: (t) => "Tempo restante: " + t + " s",
    shareText: (best, n, total) =>
      "Joguei Não deixe apitar!\n\nMeu recorde foi de " +
      best +
      " micro-ondas. Na última rodada, parei " +
      n +
      " de " +
      total +
      ".",
  },
  es: {
    name: "Español",
    language: "Idioma",
    auto: "Automático",
    title: "¡Que no suene!",
    description:
      "Abre cada microondas en el último segundo para que los vecinos no golpeen la pared.",
    hint: "Abre cada puerta en el último segundo.",
    home: "Volver al inicio",
    sound: "Efectos de sonido",
    board: "Microondas",
    impact: "¡Los vecinos golpearon la pared!",
    knock:
      "El vecino de la derecha golpea primero. Luego se oyen golpes en los ocho pisos de alrededor.",
    bell: "¡TIN!",
    wall: "¡PUM!",
    start: "Jugar",
    replay: "Otra vez",
    share: "Compartir en X",
    early: "Demasiado pronto. Aún está frío.",
    round: (n) => n + " microondas",
    next: (n) => "Ahora, " + n + " microondas",
    retry: (n) => "Reintentar con " + n,
    cleared: (n) => "Récord: " + n + " microondas",
    result: (n, total) => "Paraste " + n + " de " + total,
    oven: (i, msg) => "Microondas " + i + ", " + msg,
    opened: "puerta abierta",
    remain: (t) => "Tiempo restante: " + t + " s",
    shareText: (best, n, total) =>
      "Jugué a «¡Que no suene!»\n\nMi récord es de " +
      best +
      " microondas. En la última ronda paré " +
      n +
      " de " +
      total +
      ".",
  },
  fr: {
    name: "Français",
    language: "Langue",
    auto: "Automatique",
    title: "Pas de bip !",
    description:
      "Ouvrez chaque micro-ondes à la dernière seconde pour éviter que les voisins ne tapent au mur.",
    hint: "Ouvrez chaque porte à la dernière seconde.",
    home: "Retour au titre",
    sound: "Effets sonores",
    board: "Micro-ondes",
    impact: "Les voisins tapent au mur !",
    knock: "Le voisin de droite commence à taper au mur, puis les huit appartements s’y mettent.",
    bell: "BIP !",
    wall: "BOUM !",
    start: "Jouer",
    replay: "Rejouer",
    share: "Partager sur X",
    early: "Trop tôt ! C’est encore froid.",
    round: (n) => n + " micro-ondes",
    next: (n) => "À suivre : " + n + " micro-ondes",
    retry: (n) => "Réessayer avec " + n,
    cleared: (n) => "Record : " + n + " micro-ondes",
    result: (n, total) => "Arrêts : " + n + " sur " + total,
    oven: (i, msg) => "Micro-ondes " + i + ", " + msg,
    opened: "porte ouverte",
    remain: (t) => "Temps restant : " + t + " s",
    shareText: (best, n, total) =>
      "J’ai joué à « Pas de bip ! »\n\nMon record : " +
      best +
      " micro-ondes. Au dernier tour, j’en ai arrêté " +
      n +
      " sur " +
      total +
      ".",
  },
  de: {
    name: "Deutsch",
    language: "Sprache",
    auto: "Automatisch",
    title: "Bloß kein Pieps!",
    description:
      "Öffne jede Mikrowelle in der letzten Sekunde, sonst hämmern die Nachbarn gegen die Wand.",
    hint: "Öffne jede Tür in der letzten Sekunde.",
    home: "Zum Titelbild",
    sound: "Soundeffekte",
    board: "Mikrowellen",
    impact: "Die Nachbarn hämmern gegen die Wand!",
    knock: "Erst klopft der Nachbar rechts, dann hämmert es aus allen acht Wohnungen.",
    bell: "PIEP!",
    wall: "BUMM!",
    start: "Start",
    replay: "Nochmal",
    share: "Auf X teilen",
    early: "Zu früh. Noch ist alles kalt.",
    round: mikrowellen,
    next: (n) => "Weiter mit " + n + " Mikrowellen",
    retry: (n) => "Nochmal mit " + n,
    cleared: (n) => "Rekord: " + mikrowellen(n),
    result: (n, total) => n + " von " + total + " gestoppt",
    oven: (i, msg) => "Mikrowelle " + i + ", " + msg,
    opened: "Tür offen",
    remain: (t) => "Noch " + t + " s",
    shareText: (best, n, total) =>
      "Ich habe „Bloß kein Pieps!“ gespielt.\n\nMein Rekord: " +
      mikrowellen(best) +
      ". In der letzten Runde habe ich " +
      n +
      " von " +
      total +
      " gestoppt.",
  },
  id: {
    name: "Bahasa Indonesia",
    language: "Bahasa",
    auto: "Otomatis",
    title: "Jangan Bunyi!",
    description:
      "Buka pintu setiap microwave pada detik terakhir agar tetangga tidak menggedor dinding.",
    hint: "Buka setiap pintu saat tersisa 1 detik.",
    home: "Kembali ke judul",
    sound: "Efek suara",
    board: "Microwave",
    impact: "Tetangga menggedor dinding!",
    knock:
      "Tetangga di sebelah kanan mulai menggedor dinding, lalu kedelapan tetangga ikut menggedor.",
    bell: "TING!",
    wall: "DUG!",
    start: "Mulai",
    replay: "Main lagi",
    share: "Bagikan di X",
    early: "Terlalu cepat. Masih dingin.",
    round: (n) => n + " microwave",
    next: (n) => "Berikutnya: " + n + " microwave",
    retry: (n) => "Ulangi dengan " + n,
    cleared: (n) => "Rekor: " + n + " microwave",
    result: (n, total) => "Berhasil dihentikan: " + n + " dari " + total,
    oven: (i, msg) => "Microwave " + i + ", " + msg,
    opened: "pintu terbuka",
    remain: (t) => "Tersisa " + t + " detik",
    shareText: (best, n, total) =>
      "Aku main Jangan Bunyi!\n\nRekorku " +
      best +
      " microwave. Di ronde terakhir, aku berhasil menghentikan " +
      n +
      " dari " +
      total +
      " microwave.",
  },
};

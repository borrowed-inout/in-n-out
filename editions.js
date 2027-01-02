/*
 * IN 'N OUT — Archive Editions Registry
 * -------------------------------------------------------------
 * 新しい号（Vol.02, Vol.03, Vol.04...）を追加する手順：
 *   1. vol02/index.html（または vol03/index.html 等）を配置する
 *   2. 下の配列 IN_N_OUT_EDITIONS にオブジェクトを1件追記する：
 *      {
 *        number: "02", code: "INO-002", status: "published",
 *        href: "./vol02/", playlistUrl: "https://music.apple.com/...",
 *        title: "Vibraphone & Marimba — Side B",
 *        tracks: 22, duration: "100:00",
 *        summary: "...", acts: [], artists: [], covers: []
 *      }
 *   ※ 準備中予告を出したい場合は status: "forthcoming", label: "FORTHCOMING" を指定
 */
window.IN_N_OUT_EDITIONS = [
  {
    "number": "01",
    "code": "INO-001",
    "status": "published",
    "href": "./vol01/",
    "playlistUrl": "https://music.apple.com/jp/playlist/in-n-out-vol-01-vibraphone-mist-spiral-reed/pl.u-zZ2LuZMX3DR",
    "title": "Vibraphone, Mist & Spiral Reed",
    "tracks": 22,
    "duration": "105:31",
    "summary": "曇天のヴィブラフォンからシカゴの交差点、螺旋の深層ジャズ、そして深夜の霧へ。4つの幕と4つの磁場が交差する、105分半の円環ディスクガイド。",
    "acts": [
      {
        "code": "ACT I",
        "title": "曇天の水脈と乾いた脈動",
        "range": "01–05"
      },
      {
        "code": "ACT II",
        "title": "変拍子の幾何学とシカゴの交差点",
        "range": "06–11"
      },
      {
        "code": "ACT III",
        "title": "冷たいサックスと螺旋を描く深層ジャズ",
        "range": "12–17"
      },
      {
        "code": "ACT IV",
        "title": "ハープの冷却と深夜の霧への着地",
        "range": "18–22"
      }
    ],
    "artists": [
      "吉村弘",
      "Fuubutsushi",
      "Tortoise",
      "The Sea and Cake",
      "mouse on the keys",
      "Yusef Lateef",
      "Wayne Shorter",
      "Mary Lattimore & Jeff Zeigler",
      "Talk Talk",
      "Grouper"
    ],
    "covers": [
      {
        "src": "./assets/covers/vol01_01_green.jpg",
        "alt": "吉村弘 — GREEN"
      },
      {
        "src": "./assets/covers/vol01_05_tnt.jpg",
        "alt": "Tortoise — TNT"
      },
      {
        "src": "./assets/covers/vol01_16_illusions.jpg",
        "alt": "アーサー・ブライス — Illusions"
      },
      {
        "src": "./assets/covers/vol01_18_slant_of_light.jpg",
        "alt": "Mary Lattimore & Jeff Zeigler — Slant of Light"
      }
    ]
  },
  {
    "number": "02",
    "code": "INO-002",
    "status": "published",
    "href": "./vol02/",
    "playlistUrl": "https://music.apple.com/jp/playlist/in-n-out-vol-02-mallet-phase-grain/pl.u-qmkDi2XKEgb",
    "title": "Mallet, Phase & Grain",
    "tracks": 22,
    "duration": "111:44",
    "summary": "プリペアド・ヴィブラフォンと日本の環境打楽器で開いた余白から、親指ピアノとミニマル位相、1960年代新主流派ジャズ、そして極小粒子を経て鏡面へ還る111分の円環ディスクガイド。",
    "acts": [
      {
        "code": "ACT I",
        "title": "木と水とプリペアド",
        "range": "01–05"
      },
      {
        "code": "ACT II",
        "title": "循環と位相の幾何学",
        "range": "06–10"
      },
      {
        "code": "ACT III",
        "title": "新主流派と金属の残像",
        "range": "11–16"
      },
      {
        "code": "ACT IV",
        "title": "解体と粒子、鏡面へ",
        "range": "17–22"
      }
    ],
    "artists": [
      "芦川聡",
      "藤田正嘉",
      "ムクワジュ・アンサンブル（高田みどり）",
      "スティーヴ・ライヒ",
      "Codona",
      "Nik Bärtsch's Ronin",
      "ボビー・ハッチャーソン",
      "Miles Davis",
      "Jan Jelinek",
      "Brian Eno & Harold Budd"
    ],
    "covers": [
      {
        "src": "./assets/covers/vol02_03_substantial.jpg",
        "alt": "ハウシュカ — Substantial"
      },
      {
        "src": "./assets/covers/vol02_06_khali.jpg",
        "alt": "アレハンドロ・フラノフ — KHALI"
      },
      {
        "src": "./assets/covers/vol02_15_return_to_forever.jpg",
        "alt": "チック・コリア — Return To Forever"
      },
      {
        "src": "./assets/covers/vol02_19_loop_finding.jpg",
        "alt": "Jan Jelinek — Loop-Finding-Jazz-Records"
      }
    ]
  }
];

// ==UserScript==
// @name         BC Godfat Translator - Testing
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Replace JP cat names with EN names (minimal, no observer, no debug)
// @match        *://bc.godfat.org/?seed=*&*lang=jp*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    // ==============================
    // JP → EN Name Mapping
    // ==============================
    const glossary = {
        //Rare(auto)
        "ネコ武闘家":"Wushu Cat",
        "ネコマタドール":"Matador Cat",
        "ネコ探査機":"Rover Cat",
        "ネコボクサー":"Welterweight Cat",
        "ネコバサミ":"Gardener Cat",
        "ねこ陰陽師":"Onmyoji Cat",
        "サイキックネコ":"Psychocat",
        "ねこ人魚":"Mer-Cat",
        "ねこロッカー":"Rocker Cat",
        "ブリキネコ":"Tin Cat",
        "たけうまねこ":"Stilts Cat",
        "ねこガンマン":"Cat Gunslinger",
        "ネコ魔剣士":"Swordman Cat",
        "ネコアーチャー":"Archer Cat",
        "ネコ魔女":"Witch Cat",
        "ネコシャーマン":"Shaman Cat",
        "ねこ占い師":"Fortune Teller Cat",
        "ねこ僧侶":"Bishop Cat",
        "ねこ泥棒":"Thief Cat",
        "ねこ海賊":"Pirate Cat",
        "ねこファイター":"Viking Cat",
        "ねこジュラ":"Jurassic Cat",
        "ネコエステ":"Salon Cat",
        "ネコ車輪":"Wheel Cat",
        "ネコホッピング":"Pogo Cat",
        //SuperRare(auto)
        "戦隊チャッソ":"Miter Saw Cat",
        "戦隊ショベリン":"Backhoe Cat",
        "戦隊チョキンドス":"Cutter Cat",
        "戦隊ウチコンガ":"Piledriver Cat",
        "戦隊ドリラ":"Driller Cat",
        "メタルネコ":"Metal Cat",
        "にゃんこ城Mini":"Cat Base Mini",
        "金ネコ":"Gold Cat",
        "おかめはちもくネコ":"Freshman Cat Jobs",
        "ボンボンネコ":"Rich Cat III",
        "見習いスニャイパー":"Sniper the Recruit",
        "泉のネコ女神":"Nymph Cat",
        "ネコフェンシング":"Fencer Cat",
        "ネコジャンパー":"Vaulter Cat",
        "ネコサーファー":"Surfer Cat",
        "ネコトースター":"Cat Toaster",
        "ネコスケート":"Figure Skating Cats",
        "ネコバーベル":"Weightlifter Cat",
        "窓辺の乙女ネコ":"Juliet Cat",
        "ねこ寿司":"Sushi Cat",
        "ネコバスたぶ":"Bath Cat",
        "ネコリンゴ":"Apple Cat",
        "ネコスイマー":"Swimmer Cat",
        "オタネコ":"Nerd Cat",
        "ねこタツ":"Kotatsu Cat",
        "ネコザイル":"Hip Hop Cat",
        "ネコ番長":"Delinquent Cat",
        "ネコぼさつ":"Bodhisattva Cat",
         //Brainwashed(make branwashed cat last)
        "洗脳されし巨神ネコ":"Brainwashed Titan Cat",
        "洗脳されしネコトカゲ":"Brainwashed Lizard Cat",
        "洗脳されしネコフィッシュ":"Brainwashed Fish Cat",
        "洗脳されしネコノトリ":"Brainwashed Bird Cat",
        "洗脳されしウシネコ":"Brainwashed Cow Cat",
        "洗脳されしキモネコ":"Brainwashed Gross Cat",
        "洗脳されしバトルネコ":"Brainwashed Axe Cat",
        "洗脳されしタンクネコ":"Brainwashed Tank Cat",
        "洗脳されしネコ":"Brainwashed Cat",
        //NenekoVariants(make neneko last)
        "バレンタインねねこ":"Valentine's Neneko",
        "イースターねねこ":"Easter Neneko",
        "大掃除ねねこ":"Years-End Neneko",
        "夏色ねねこ":"Sunny Neneko",
        "ハロウィンねねこ":"Gloomy Neneko",
        "ねねこ":"Neneko",
        //Seasonal Super Rare Gacha
        "ネコ七福神":"Good-Luck Ebisu",
        "日焼けネコ":"Suntan Cat",
        "救命にゃんこ":"Lifeguard Cats",
        "スモウ・ザ・ミイラ":"Mummy Sumo",
        //------SEASONAL UBER------//
        //Valentine Gals
        "恋女神ショコラディーテ":"Sweet Aphrodite",
        "初恋令嬢メルシュ":"First-Love Myrcia",
        "白い恋人メカ子":"Sweet Love Mekako",
        //Whiteday
        "恋番長・鬼にゃんま":"Lovestruck Lesser Demon",
        "白執事探偵ヴィグラー":"White Butler Vigler",
        "ネコアイスホワイトスター":"Frozen Rose Cat",
        "マジシャンキャットマン":"The Amazing Catman",
        //Easter Carnival
        "上杉謙信・春":"Springtime Kenshin",
        "道化師エッグダック":"Bunny & Canard",
        "春龍かむくら":"Blooming Kamukura",
        "決闘少年ラビットサトル":"Rabbit Satoru",
        "スプリングカリファ":"Floral Kalisa",
        //June Bride
        "祝福神クロノス":"Chronos the Bride",
        "バララガの誓い":"Betrothed Balaluga",
        "ネコケーキマシン挙式":"Cake Machine",
        //Gals of Summer
        "トロピカルカリファ": "Tropical Kalisa",
        "真夏のホワイトラビット": "Midsummer Rabbit",
        "常夏の果実カイ": "Seashore Kai",
        "灼熱のビーチクウ": "Waverider Kuu",
        "潮風のセーラーカッパー": "Seabreeze Coppermine",
        "アクアシューター・サキ": "Squirtgun Saki",
        "ネコルガの夏": "Summerluga",
        "渚のかぐやひめ": "Kaguya of the Coast",
        "ナイトビーチリリン": "Night Beach Lilin",
        "波打ち際の冒険家カンナ": "Coastal Explorer Kanna",
        "サマーフェスサンディア": "Music Fest Thundia",
        "シーサイドペガサ": "Seaside Pegasa",
        //Halloween
        "ウィンディスイート":"Hallowindy",
        "デビルサンディア":"Spooky Thundia",
        "ネコアイスゴースト":"Lilith Cat",
        "竜騎士スカルバルス":"Skull Rider Vars",
        "伯爵・真田幸村":"Count Yukimura",
        "パンプキンソドム":"Pumpkin Sodom",
        //Xmas Gals
        "雪だるまのスノーカイ":"Frosty Kai",
        "サンタのメリークウ":"Santa Kuu",
        "聖夜のシスターカッパー":"Holy Coppermine",
        "ネコナースキャンドル":"Yuletide Nurse",
        "冬天使のシシル＆コマリ":"Snow Angel Twinstars",
        "前田サンタ慶次":"Keiji Claus",
        "トナカイ娘テルン":"Reindeer Terun",
        "冬将軍・成田甲斐":"Winter General Kaihime",
        //-------Collab Ubers-------//
        //Princess Punt Sweets
        "KHM48": "PPT48",
        "狂乱のケリ姫": "Crazed Princess Punt",
        "プリンセスケリ姫号": "HMS Princess",
        "カレット": "Calette",
        "エルメ": "Herme",
        //Survive! Mola Mola!
        "マンボ王": "Mola King",
        //Metal Slug
        "ヒュージハーミット": "HUGE HERMIT",
        "ジュピターキング": "JUPITER KING",
        "モーデン元帥": "DONALD MORDEN",
        "ハイ・ドゥ": "HI-DO",
        "ソル・デ・ロカ": "SOL DAE ROKKER",
        //PM Madoka Magica
        "ネコまどか＆ほむら": "Madoka Cat & Homura",
        "暁美ほむら": "Homura Akemi",
        "美樹さやか": "Sayaka Miki",
        "巴マミ": "Mami Tomoe",
        "佐倉杏子": "Kyoko Sakura",
        "ベベ": "Bebe",
        "鹿目まどか": "Madoka Kaname",
        //Fate/stay night: HF
        "セイバー": "Saber",
        "遠坂 凛": "Rin Tohsaka",
        "イリヤスフィール": "Illyasviel",
        "アーチャー": "Archer",
        "ランサー": "Lancer",
        "ライダー": "Rider",
        "ギルガメッシュ": "Gilgamesh",
        "間桐 桜": "Sakura Matou",
        //Power Pro Baseball
        "新島早紀": "Saki Nijima",
        "星井スバル": "Subaru Hoshi",
        "小山雅": "Miyabi Oyama",
        //Neon Genesis Evangelion
        "エヴァ零号機": "EVA Unit-00",
        "エヴァ初号機": "EVA Unit-01",
        "エヴァ２号機": "EVA Unit-02",
        "ネコシンジ": "Shinji Cat",
        "ゼロムーンオペレーターズ": "Moon Operators",
        "エヴァ８号機": "EVA Unit-08",
        "空中艦艇ネコヴンダー": "AAA Wunder",
        "白夜姫のレイ": "Night Oracle Rei",
        "第４の使徒": "The 4th Angel",
        "第６の使徒": "The 6th Angel",
        "第９の使徒": "The 9th Angel",
        "第１０の使徒": "The 10th Angel",
        "エヴァ第１３号機": "EVA Unit-13",
        "隻眼の少女アスカ": "One-Eyed Asuka",
        "エヴァ量産機": "Mass Production EVA",
        //Bikkuriman
        "スーパーゼウス": "Super Zeus",
        "聖フェニックス": "Holy Phoenix",
        "スーパーデビル": "Super Devil",
        "サタンマリア": "Satanmaria",
        "ヘラクライスト": "Heracrist",
        "シャーマンカーン": "Shaman Khan",
        "天空神スーパーゼウス": "Heavenly God Super Zeus",
        //Street Fighter
        "リュウ": "Ryu",
        "春麗": "Chun-Li",
        "ガイル": "Guile",
        "ザンギエフ": "Zangief",
        "ブランカ": "Blanka",
        "ダルシム": "Dhalsim",
        "ケン": "Ken",
        "エドモンド本田": "E. Honda",
        "バイソン": "Balrog",
        "バルログ": "Vega",
        "サガット": "Sagat",
        "ベガ": "M. Bison",
        "さくら": "Sakura",
        "ルーク": "Luke",
        "キャミィ": "Cammy",
        "ジュリ": "Juri",
        //Hatsune Miku (normal miku last)
        "桜ミク": "Sakura Miku",
        "鏡音リン＆レン": "Kagamine Rin & Len",
        "巡音ルカ": "Megurine Luka",
        "初音ミク マジカルミライ2020大阪": "Hatsune Miku: MM2020 Osaka",
        "初音ミク マジカルミライ2020東京": "Hatsune Miku: MM2020 Tokyo",
        "雪ミク 2021": "Snow Miku 2021",
        "初音ミク 16th": "Hatsune Miku XVI",
        "初音ミク": "Hatsune Miku",
        //Ranma 1/2
        "早乙女乱馬(男)": "Ranma Saotome (M)",
        "天道あかね": "Akane Tendo",
        "響良牙(ブタ)": "Ryoga Hibiki (Pig)",
        "シャンプー(猫)": "Shampoo (Cat)",
        "ムース(アヒル)": "Mousse (Duck)",
        "早乙女らんま(レオタード)": "Ranma Saotome (Leotard)",
        //River City Clash
        "熱血硬派くにおくん": "Kunio-kun",
        "花園高校番長りき": "High School Kingpin Riki",
        //Tower of Saviors(ENGLISH EXCLUSIVE)
        //Rurouni Kenshin
        "緋村剣心": "Kenshin Himura",
        "相楽左之助": "Sanosuke Sagara",
        "四乃森蒼紫": "Aoshi Shinomori",
        "斎藤一": "Hajime Saito",
        //Baki Hanma
        "範馬刃牙": "Baki Hanma",
        "烈海王": "Retsu Kaioh",
        "花山薫": "Kaoru Hanayama",
        "愚地克巳": "Katsumi Orochi",
        "ジャック・ハンマー": "Jack Hammer",
        //Sonic the Hedgehog
        "ソニック": "Sonic",
        "テイルス": "Tails",
        "ナックルズ": "Knuckles",
        "シャドウ": "Shadow",
        //Dragon Poker (JP only)
        "猿王": "Monkey King",
        //Yurudrasil (JP only)
        "軍神オーディン": "God of War - Odin",
        //Gudetama (JP only)
        "ニセたま軍団": "Nisetama Army",
        "ぐでネコマシン": "Gude-Cat Machine",
        //Million Arthur (shut down, JP only)
        "ニムエ": "Nimue",
        //Merc Storia (shut down)
        "ワイバーン": "Wyvern",
        "ハルシュト": "Hearscht",
        "コーネリア": "Cornelia",
        "ユーヴェンス": "Juvens",
        "ミスティカ": "Mystica",
        "ミシェリア": "Michelia",
        "とどめき": "Todomeki",
        "アイウォルツ": "Eyewaltz",
        "たいてんき": "Taitenki",
        //Shoumetsu Toshi (shut down)
        "謎の少女ユキ": "Mystery Girl Yuki",
        "狂乱のユキ": "Crazed Yuki",
        "失われし世界のユキ": "Lost World Yuki",
        "幸せを願った少年ソウマ": "Benevolent Souma",
        //Crash Fever (shut down)
        "メビウス": "Mobius",
        //UberRare(auto)
        "獅子番長ラクレス":"830_*new",
        "樹の精霊コモリ":"Komori",
        "韋駄天スカンダ":"Victorious Skanda",
        "曲射砲台ランチャーズ":"Mighty Morta-Loncha",
        "冥護の天女ルナーシャ":"Netherworld Nymph Lunacia",
        "マモルガ": "Mamoluga",
        "幼天女ルーナ": "Celestial Child Luna",
        "特命機動アクセル": "Mech Patrol Axel",
        "花咲かじいさん": "Hanasaka Cat",
        "ネコダイナザウルス": "Dynasaurus Cat",
        "砲龍ガンドロス": "Gunduros",
        "明智光秀": "Akechi Mitsuhide",
        "鉄籠のペガサ": "Pegasa",
        "光翼神イシス": "Lightmother Aset",
        "鉄の精霊カッチン": "Tekachi",
        "建築兵団スフィンクス": "Mighty Sphinx Korps",
        "カオルガ": "Kaoluga",
        "非命の王フォノウ": "King of Doom Phono",
        "サンダージャック": "Thunder Jack",
        "いっすん法師": "Issun Boshi",
        "運命の子フォノ": "Child of Destiny Phono",
        "光の女神シリウス": "Goddess of Light Sirius",
        "周遊芸団カルーセルズ": "Mighty Carrowsell",
        "ネコ天狗": "Cat Tengu",
        "海龍ダライアサン": "Sea Serpent Daliasan",
        "悲嘆の踊り子イズ": "Iz the Dancer of Grief",
        "氷の精霊フリズ": "Bliza",
        "服部半蔵": "Hattori Hanzo",
        "狩猟娘テルン": "Huntress Terun",
        "堕天神ルシファー": "Lucifer the Fallen",
        "踊り子イズ": "Iz the Dancer",
        "白騎士キュクロプス": "White Knight Cyclops",
        "舌切りすずめ": "Shitakiri Sparrow",
        "超竜戦機デス・トロイ": "Mighty Deth-Troy-R",
        "闇の精霊ヤミィ": "Yamii",
        "オコルガ": "Furiluga",
        "邪龍ヘヴィジャーク": "Hevijak the Wicked",
        "妖賢女リリン": "Lilin",
        "天草四郎": "Shiro Amakusa",
        "召喚少年サトル": "Summoner Satoru",
        "ネコ王女": "Princess Cat",
        "黒獣ガルディアン": "Dark Aegis Garu",
        "空中商会コロンブス": "Mighty Aethur Ltd.",
        "幼獣ガル": "Baby Garu",
        "石の精霊ゴロー": "Gravi",
        "地獄警官エマ": "Hell Warden Emma",
        "オイルガ": "Papaluga",
        "禍根の魔女キャスリィ": "Kasli the Bane",
        "冥界神ハデス": "Hades the Punisher",
        "マッドシューター・サキ": "Sharpshooter Saki",
        "厄災の子キャスリィ": "Kasli the Scourge",
        "きんたろう": "Kintaro",
        "ラスヴォース": "Lasvoss",
        "角龍グラディオス": "Relentless Gladios",
        "英雄令嬢メルシュ": "Myrcia",
        "成田甲斐": "Narita Kaihime",
        "影傑ダークダルターニャ": "D'arktanyan",
        "時空神クロノス": "Empress Chronos",
        "ノビルガ": "Nobiluga",
        "亡者探偵ヴィグラー": "Detective Vigler",
        "ネコクエスト": "Cat Clan Heroes",
        "温泉天国テルマエ": "Mighty Thermae D-Lux",
        "雷の精霊ボルト": "Voli",
        "風隼さくら": "Sakura Sonic",
        "古龍ガングリオン": "Ganglion",
        "幼傑ダルターニャ": "D'artanyan",
        "黒無垢のミタマ": "Dark Mitama",
        "風の精霊エアル": "Aer",
        "水の精霊ミズリィ": "Mizli",
        "火の精霊メララ": "Bora",
        "観測兵器ガリレオ": "Mighty Rekon Korps",
        "双掌星のシシル＆コマリ": "Twinstars",
        "今川義元": "Imagawa Yoshimoto",
        "黒獣ガオウ": "Shadow Gao",
        "さるかに合戦": "Sarukani",
        "巫女姫ミタマ": "Miko Mitama",
        "海王神ポセイドン": "Wrathful Poseidon",
        "飛空襲撃ボンバーズ": "Mighty Bomburr",
        "古代軍船ガレーズ": "Mighty Drednot",
        "帝国陸軍カタパルズ": "Mighty Kat-A-Pult",
        "閃雷機兵レイ": "Strike Unit R.E.I.",
        "猫飯拳パイパイ": "Pai-Pai",
        "幼獣ガオ": "Baby Gao",
        "ネコルガ": "Nekoluga",
        "アシルガ": "Asiluga",
        "クビルガ": "Kubiluga",
        "テコルガ": "Tecoluga",
        "バララガ": "Balaluga",
        "トゲルガ": "Togeluga",
        "ネコアイス": "Ice Cat",
        "ネコマシン": "Cat Machine",
        "鬼にゃんま": "Lesser Demon Cat",
        "ネコシュバリエ": "Marauder Cat",
        "ねこベビー": "Baby Cat",
        "ねこナース": "Nurse Cat",
        "真田幸村": "Sanada Yukimura",
        "前田慶次": "Maeda Keiji",
        "織田信長": "Oda Nobunaga",
        "伊達政宗": "Date Masamune",
        "武田信玄": "Takeda Shingen",
        "上杉謙信": "Uesugi Kenshin",
        "風神のウィンディ": "Windy",
        "雷神のサンディア": "Thundia",
        "猿帝のクウ": "Kuu",
        "召し豚のカイ": "Kai",
        "宝杖のカッパーマイン": "Coppermine",
        "冥界のカリファ": "Kalisa",
        "地龍ソドム": "Sodom",
        "聖龍メギドラ": "Megidora",
        "竜騎士バルス": "Vars",
        "神龍かむくら": "Kamukura",
        "竜戦機ライデン": "Raiden",
        "覇龍ディオラムス": "Dioramos",
        "うらしまタロウ": "Urashima Taro",
        "ツルの恩返し": "The Grateful Crane",
        "ももたろう": "Momotaro",
        "かさじぞう": "Kasa Jizo",
        "かぐやひめ": "Princess Kaguya",
        "カチカチヤマンズ": "Kachi-Kachi",
        "アキラ": "Akira",
        "西園寺メカ子": "Mekako Saionji",
        "キャットマンダディ": "Catman",
        "ホワイトラビット": "The White Rabbit",
        "呪術師デスピエロ": "Warlock and Pierre",
        "天誅ハヤブサ": "Hayabusa",
        "天空神ゼウス": "Thunder God Zeus",
        "守護神アヌビス": "Anubis the Protector",
        "美女神アフロディーテ": "Radiant Aphrodite",
        "太陽神アマテラス": "Shining Amaterasu",
        "繁栄神ガネーシャ": "Splendid Ganesha",
        //MonsterGirls
        "魔導師シドミ":"Sorceress Sidmi",
        "忍者娘トモエ": "Ninja Girl Tomoe",
        "女神ベガ": "Spectral Goth Vega",
        "冒険家カンナ": "Adventurer Kanna",
        "ゾンビ娘ヴェルヴェーヌ": "Graveflower Verbena",
        "狼娘ディル": "Wolfchild Deale",
        "ミイラ娘レイカ": "Queen Reika",
        "人魚娘ルリィ": "Sea Maiden Ruri",
        "狐娘ヒメユリ": "Trickster Himeyuri",
        //Best_of_the_Best
        "ちびネコヴァルキリー":"Li'l Valkyrie",
        "謎の傭兵トリクシー":"Trixi the Merc",
        "黒ちびネコヴァルキリー":"Li'l Valkyrie Dark",
        "エージェント・スタール":"Agent Staal",
        "こねこ":"Koneko",
        //Collab Uber
        //LegendRare(auto)
        "宵のイザナミ": "Izanami of Dusk",
        "暁のイザナギ": "Daybreaker Izanagi",
        "ネコ王子": "Emperor Cat",
        "創造神ガイア": "Gaia the Creator",
        "超越科学者ヘヴン博士": "Doktor Heaven",
        "幻の精霊ルミナ": "Lumina",
        "終末兵器ムー": "Mighty Kristul Muu",
        "レジェルガ": "Legeluga",
        "ワンダー・モモコ": "Wonder MOMOCO",
        "うしわか丸": "Ushiwakamaru",
        "天城龍バベル": "High Lord Babel",
        "聖会長ジャンヌダルク": "Headmistress Jeanne",
        "宮本武蔵": "Musashi Miyamoto",
        //Fest;Collab Legend
        "京坂七穂":"Kyosaka Nanaho",
        "ネコ王子":"Emperor Cat",
        "ブラックゼウス":"Black Zeus",
        "豪鬼":"Akuma",
        "月影の少年カヲル":"Moonshade Kaworu",
    };

    // ==============================
    // Precompile regex
    // ==============================
    const patterns = Object.entries(glossary).map(([jp, en]) => ({
        re: new RegExp(jp.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gu'),
        en
    }));

    // ==============================
    // Text node filter
    // ==============================
    function isTextNodeValid(node) {
        if (!node.nodeValue?.trim()) return false;
        const parentTag = node.parentNode?.nodeName;
        return parentTag && !['SCRIPT','STYLE','TEXTAREA','INPUT','CODE','PRE'].includes(parentTag);
    }

    // ==============================
    // Replace text in a node
    // ==============================
    function replaceTextNode(node) {
        let text = node.nodeValue;
        let replaced = false;
        for (const {re, en} of patterns) {
            if (re.test(text)) {
                text = text.replace(re, en);
                replaced = true;
            }
        }
        if (replaced) node.nodeValue = text;
        return replaced;
    }

    // ==============================
    // Run replacement on the whole page
    // ==============================
    function runReplacement(root = document.body) {
        if (!root) return 0;
        let count = 0;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: node => isTextNodeValid(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        while (walker.nextNode()) {
            if (replaceTextNode(walker.currentNode)) count++;
        }
        return count;
    }

    // ==============================
    // Execute once
    // ==============================
    runReplacement();

})();

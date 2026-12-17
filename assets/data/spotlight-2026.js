// Official event snapshots; EXP and spawn rows are kept in spotlight-2026.json.
const SPOTLIGHT_EVENTS = [
  {
    "id": "2025-12-03_unicorn",
    "name": "Spotlight · Year of Unicorn",
    "start": "2025-12-03",
    "end": "2026-01-07",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-year-of-unicorn-edition-3-dec-2025/",
    "image": "assets/spotlight/2025-12-03_unicorn.jpg",
    "rules": [
      {
        "map": "lasa_dun03",
        "name": "Charge Basilisk",
        "normalExp": 12815,
        "eventExp": 51260
      },
      {
        "map": "*",
        "name": "Fruit Pom Spider",
        "normalExp": 8809,
        "eventExp": 35236
      },
      {
        "map": "*",
        "name": "Diligent Andre",
        "normalExp": 96141,
        "eventExp": 384564
      },
      {
        "map": "*",
        "name": "Diligent Deniro",
        "normalExp": 81114,
        "eventExp": 324456
      },
      {
        "map": "*",
        "name": "Chaotic Stem Worm",
        "normalExp": 93370,
        "eventExp": 373480
      },
      {
        "map": "*",
        "name": "Chaos Hunter Fly",
        "normalExp": 95008,
        "eventExp": 380032
      },
      {
        "map": "*",
        "name": "Limacina",
        "normalExp": 302265,
        "eventExp": 906795
      },
      {
        "map": "*",
        "name": "Cave Calmaring",
        "normalExp": 495027,
        "eventExp": 1485081
      },
      {
        "map": "*",
        "name": "Cave Flower",
        "normalExp": 511759,
        "eventExp": 1535277
      },
      {
        "map": "*",
        "name": "Discarded Primitive Rgan",
        "normalExp": 525915,
        "eventExp": 1577745
      },
      {
        "map": "*",
        "name": "Hallucigenia Baby",
        "normalExp": 513505,
        "eventExp": 1540515
      },
      {
        "map": "*",
        "name": "Renovated Superior Rgan",
        "normalExp": 518457,
        "eventExp": 1555371
      },
      {
        "map": "*",
        "name": "One Eye Dollocaris",
        "normalExp": 707510,
        "eventExp": 2122530
      },
      {
        "map": "*",
        "name": "Hallucigenia",
        "normalExp": 707510,
        "eventExp": 2122530
      },
      {
        "map": "*",
        "name": "Entangled Intermediate Rgan",
        "normalExp": 723723,
        "eventExp": 2171169
      },
      {
        "map": "*",
        "name": "Discarded Intermediate Rgan",
        "normalExp": 729743,
        "eventExp": 2189229
      },
      {
        "map": "*",
        "name": "Two Eyes Dollocaris",
        "normalExp": 729743,
        "eventExp": 2189229
      },
      {
        "map": "*",
        "name": "Plain Pinguicula",
        "normalExp": 1308495,
        "eventExp": 3925485
      },
      {
        "map": "*",
        "name": "Plain Savage",
        "normalExp": 1336711,
        "eventExp": 4010133
      },
      {
        "map": "*",
        "name": "Plain Hill Wind",
        "normalExp": 1327922,
        "eventExp": 3983766
      },
      {
        "map": "*",
        "name": "Plain Rocker",
        "normalExp": 1347253,
        "eventExp": 4041759
      },
      {
        "map": "*",
        "name": "Plain Cornus",
        "normalExp": 1380517,
        "eventExp": 4141551
      },
      {
        "map": "*",
        "name": "Plain Flora",
        "normalExp": 1352885,
        "eventExp": 4058655
      },
      {
        "map": "*",
        "name": "Plain Hunter Fly",
        "normalExp": 1373213,
        "eventExp": 4119639
      },
      {
        "map": "*",
        "name": "Rocker",
        "normalExp": 174,
        "eventExp": 696
      },
      {
        "map": "*",
        "name": "Poporing",
        "normalExp": 229,
        "eventExp": 916
      },
      {
        "map": "*",
        "name": "Orc Warrior",
        "normalExp": 361,
        "eventExp": 1444
      },
      {
        "map": "*",
        "name": "Orc Lady",
        "normalExp": 369,
        "eventExp": 1476
      },
      {
        "map": "*",
        "name": "Hode",
        "normalExp": 617,
        "eventExp": 2468
      },
      {
        "map": "*",
        "name": "Sandman",
        "normalExp": 592,
        "eventExp": 2368
      },
      {
        "map": "*",
        "name": "Sleeper",
        "normalExp": 1001,
        "eventExp": 4004
      },
      {
        "map": "*",
        "name": "Harpy",
        "normalExp": 986,
        "eventExp": 3944
      },
      {
        "map": "*",
        "name": "Stapo",
        "normalExp": 1356,
        "eventExp": 5424
      },
      {
        "map": "*",
        "name": "Luciola Vespa",
        "normalExp": 1887,
        "eventExp": 7548
      },
      {
        "map": "*",
        "name": "Naga",
        "normalExp": 2712,
        "eventExp": 10848
      },
      {
        "map": "*",
        "name": "Cornus",
        "normalExp": 2652,
        "eventExp": 10608
      },
      {
        "map": "*",
        "name": "Gold Acidus",
        "normalExp": 3739,
        "eventExp": 14956
      },
      {
        "map": "*",
        "name": "Blue Acidus",
        "normalExp": 3739,
        "eventExp": 14956
      },
      {
        "map": "*",
        "name": "Contaminated Raydric Archer",
        "normalExp": 168266,
        "eventExp": 673064
      },
      {
        "map": "*",
        "name": "Flame Ghost",
        "normalExp": 172163,
        "eventExp": 688652
      },
      {
        "map": "*",
        "name": "Bone Ferus",
        "normalExp": 248173,
        "eventExp": 744519
      },
      {
        "map": "*",
        "name": "Bone Acidus",
        "normalExp": 249407,
        "eventExp": 748221
      },
      {
        "map": "*",
        "name": "Ice Straw",
        "normalExp": 293285,
        "eventExp": 879855
      },
      {
        "map": "*",
        "name": "Unfrost Flower",
        "normalExp": 295309,
        "eventExp": 885927
      }
    ],
    "amountMaps": [],
    "notes": "ประกาศ Unicorn ไม่ระบุแมพ; Charge Basilisk Lv148 / 12,815 จับคู่กับ lasa_dun03"
  },
  {
    "id": "2026-01-14_flame",
    "name": "Spotlight · Flame",
    "start": "2026-01-14",
    "end": "2026-02-18",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-flame-edition-14-jan-2025/",
    "image": "assets/spotlight/2026-01-14_flame.jpg",
    "rules": [
      {
        "map": "tur_d04_i",
        "name": "Ominous Solider",
        "normalExp": 59190,
        "eventExp": 236760
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Heater",
        "normalExp": 52699,
        "eventExp": 210796
      },
      {
        "map": "oz_dun01",
        "name": "Ash Toad",
        "normalExp": 109122,
        "eventExp": 436488
      },
      {
        "map": "oz_dun01",
        "name": "Spark",
        "normalExp": 154226,
        "eventExp": 616904
      },
      {
        "map": "jor_dun01",
        "name": "Primitive Rgan",
        "normalExp": 318751,
        "eventExp": 956253
      },
      {
        "map": "jor_dun01",
        "name": "Heart Hunter AT",
        "normalExp": 319499,
        "eventExp": 958497
      },
      {
        "map": "jor_dun01",
        "name": "Lowest Rgan",
        "normalExp": 333500,
        "eventExp": 1000500
      },
      {
        "map": "jor_dun01",
        "name": "Junior Rgan",
        "normalExp": 346392,
        "eventExp": 1039176
      },
      {
        "map": "amicitia1",
        "name": "Amitera",
        "normalExp": 297411,
        "eventExp": 892233
      },
      {
        "map": "amicitia1",
        "name": "Fillia",
        "normalExp": 293478,
        "eventExp": 880434
      },
      {
        "map": "amicitia1",
        "name": "Vanilaqus",
        "normalExp": 296635,
        "eventExp": 889905
      },
      {
        "map": "amicitia1",
        "name": "Litus",
        "normalExp": 294168,
        "eventExp": 882504
      },
      {
        "map": "amicitia2",
        "name": "Lavaeter",
        "normalExp": 317899,
        "eventExp": 953697
      },
      {
        "map": "amicitia2",
        "name": "Galensis",
        "normalExp": 316687,
        "eventExp": 950061
      },
      {
        "map": "amicitia2",
        "name": "Napeo",
        "normalExp": 315666,
        "eventExp": 946998
      },
      {
        "map": "amicitia2",
        "name": "Fulgor",
        "normalExp": 314774,
        "eventExp": 944322
      },
      {
        "map": "bl_lava",
        "name": "Inferno Explosion",
        "normalExp": 1332273,
        "eventExp": 3996819
      },
      {
        "map": "bl_lava",
        "name": "Inferno Deleter",
        "normalExp": 1340379,
        "eventExp": 4021137
      },
      {
        "map": "bl_lava",
        "name": "Inferno Jakk",
        "normalExp": 1322755,
        "eventExp": 3968265
      },
      {
        "map": "bl_lava",
        "name": "Inferno Lava Golem",
        "normalExp": 1376698,
        "eventExp": 4130094
      },
      {
        "map": "bl_lava",
        "name": "Inferno Majoruros",
        "normalExp": 1356696,
        "eventExp": 4070088
      },
      {
        "map": "bl_lava",
        "name": "Inferno Hydrolancer",
        "normalExp": 1414382,
        "eventExp": 4243146
      },
      {
        "map": "bl_lava",
        "name": "Inferno Acidus of Fire",
        "normalExp": 1393537,
        "eventExp": 4180611
      },
      {
        "map": "moc_fild11",
        "name": "Scorpion",
        "normalExp": 169,
        "eventExp": 676
      },
      {
        "map": "prt_fild10",
        "name": "Elder Willow",
        "normalExp": 259,
        "eventExp": 1036
      },
      {
        "map": "um_fild02",
        "name": "Choco",
        "normalExp": 379,
        "eventExp": 1516
      },
      {
        "map": "um_fild02",
        "name": "Stone Shooter",
        "normalExp": 600,
        "eventExp": 2400
      },
      {
        "map": "yuno_fild08",
        "name": "Grand Peco",
        "normalExp": 794,
        "eventExp": 3176
      },
      {
        "map": "yuno_fild08",
        "name": "Goat",
        "normalExp": 869,
        "eventExp": 3476
      },
      {
        "map": "gon_dun03",
        "name": "Hermit Plant",
        "normalExp": 1103,
        "eventExp": 4412
      },
      {
        "map": "gon_dun03",
        "name": "Taoist Hermit",
        "normalExp": 1311,
        "eventExp": 5244
      },
      {
        "map": "mag_dun02",
        "name": "Deleter",
        "normalExp": 1625,
        "eventExp": 6500
      },
      {
        "map": "moc_prydn1",
        "name": "Mummy (Nightmare)",
        "normalExp": 2841,
        "eventExp": 11364
      },
      {
        "map": "moc_prydn1",
        "name": "Minorous (Nightmare)",
        "normalExp": 3047,
        "eventExp": 12188
      },
      {
        "map": "lhz_dun02",
        "name": "Armeyer Dinze",
        "normalExp": 3182,
        "eventExp": 12728
      },
      {
        "map": "lhz_dun02",
        "name": "Egnigem Cenia",
        "normalExp": 3699,
        "eventExp": 14796
      },
      {
        "map": "iz_d04_i",
        "name": "Abysmal Sropho",
        "normalExp": 30314,
        "eventExp": 121256
      },
      {
        "map": "iz_d04_i",
        "name": "Abysmal Marse",
        "normalExp": 30163,
        "eventExp": 120652
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Sedora",
        "normalExp": 191676,
        "eventExp": 766704
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Swordfish",
        "normalExp": 199827,
        "eventExp": 799308
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Phen",
        "normalExp": 193144,
        "eventExp": 772576
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Strouf",
        "normalExp": 197828,
        "eventExp": 791312
      },
      {
        "map": "clock_01",
        "name": "Sieglouse",
        "normalExp": 742800,
        "eventExp": 2228400
      },
      {
        "map": "clock_01",
        "name": "Erzsebet",
        "normalExp": 748788,
        "eventExp": 2246364
      },
      {
        "map": "clock_01",
        "name": "Jennifer",
        "normalExp": 755552,
        "eventExp": 2266656
      },
      {
        "map": "clock_01",
        "name": "General Orc",
        "normalExp": 767150,
        "eventExp": 2301450
      },
      {
        "map": "clock_01",
        "name": "Extra Joker",
        "normalExp": 755552,
        "eventExp": 2266656
      }
    ],
    "amountMaps": [],
    "notes": "ยึดแมพในภาพ Flame: Junior Rgan ที่ jor_dun01 และ Lavaeter ที่ amicitia2"
  },
  {
    "id": "2026-02-25_new_specimen",
    "name": "Spotlight · New Specimen",
    "start": "2026-02-25",
    "end": "2026-03-18",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-varmundts-biosphere-new-specimen/",
    "image": "assets/spotlight/2026-02-25_new_specimen.jpg",
    "rules": [
      {
        "map": "bl_temple",
        "name": "Temple Rudo",
        "normalExp": 1360016,
        "eventExp": 4080048
      },
      {
        "map": "bl_temple",
        "name": "Temple Arc Angeling",
        "normalExp": 1357745,
        "eventExp": 4073235
      },
      {
        "map": "bl_temple",
        "name": "Temple False Angel",
        "normalExp": 1360833,
        "eventExp": 4082499
      },
      {
        "map": "bl_temple",
        "name": "Temple Plasma",
        "normalExp": 1374116,
        "eventExp": 4122348
      },
      {
        "map": "bl_temple",
        "name": "Temple Solace",
        "normalExp": 1384784,
        "eventExp": 4154352
      },
      {
        "map": "bl_temple",
        "name": "Temple Anopheles",
        "normalExp": 1348511,
        "eventExp": 4045533
      },
      {
        "map": "bl_temple",
        "name": "Temple Gryphon",
        "normalExp": 1405103,
        "eventExp": 4215309
      },
      {
        "map": "bl_venom",
        "name": "Venom Comodo",
        "normalExp": 1361942,
        "eventExp": 4085826
      },
      {
        "map": "bl_venom",
        "name": "Venom Poison Toad",
        "normalExp": 1369807,
        "eventExp": 4109421
      },
      {
        "map": "bl_venom",
        "name": "Venom Side Winder",
        "normalExp": 1360016,
        "eventExp": 4080048
      },
      {
        "map": "bl_venom",
        "name": "Venom Cramp",
        "normalExp": 1384784,
        "eventExp": 4154352
      },
      {
        "map": "bl_venom",
        "name": "Venom Kukre",
        "normalExp": 1362287,
        "eventExp": 4086861
      },
      {
        "map": "bl_venom",
        "name": "Venom Nephentes",
        "normalExp": 1359286,
        "eventExp": 4077858
      },
      {
        "map": "bl_venom",
        "name": "Venom Angra Mantis",
        "normalExp": 1375335,
        "eventExp": 4126005
      },
      {
        "map": "bl_soul",
        "name": "Soul Nightmare",
        "normalExp": 1359262,
        "eventExp": 4077786
      },
      {
        "map": "bl_soul",
        "name": "Soul Whisper",
        "normalExp": 1350324,
        "eventExp": 4050972
      },
      {
        "map": "bl_soul",
        "name": "Soul Marionette",
        "normalExp": 1349481,
        "eventExp": 4048443
      },
      {
        "map": "bl_soul",
        "name": "Soul Noxious",
        "normalExp": 1359180,
        "eventExp": 4077540
      },
      {
        "map": "bl_soul",
        "name": "Soul The Paper",
        "normalExp": 1363447,
        "eventExp": 4090341
      },
      {
        "map": "bl_soul",
        "name": "Soul Gajomart",
        "normalExp": 1366759,
        "eventExp": 4100277
      },
      {
        "map": "bl_soul",
        "name": "Soul Odium of Thanatos",
        "normalExp": 1386181,
        "eventExp": 4158543
      }
    ],
    "amountMaps": [],
    "notes": "เพิ่ม EXP เฉพาะมอนสเตอร์และแมพที่ระบุในประกาศ"
  },
  {
    "id": "2026-03-25_summer",
    "name": "Spotlight · Summer",
    "start": "2026-03-25",
    "end": "2026-04-29",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-summer-edition-25-mar-2025/",
    "image": "assets/spotlight/2026-03-25_summer.jpg",
    "rules": [
      {
        "map": "ein_d02_i",
        "name": "Blue Teddy Bear",
        "normalExp": 18300,
        "eventExp": 73200
      },
      {
        "map": "ein_d02_i",
        "name": "Red Teddy Bear",
        "normalExp": 19972,
        "eventExp": 79888
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Poporing",
        "normalExp": 93876,
        "eventExp": 375504
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Baphomet Jr",
        "normalExp": 96161,
        "eventExp": 384644
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Killer Mantis",
        "normalExp": 96197,
        "eventExp": 384788
      },
      {
        "map": "jor_back3",
        "name": "Ice Gangu",
        "normalExp": 269913,
        "eventExp": 1079652
      },
      {
        "map": "jor_back3",
        "name": "Calmaring",
        "normalExp": 275888,
        "eventExp": 1103552
      },
      {
        "map": "jor_back3",
        "name": "Primitive Rgan",
        "normalExp": 318751,
        "eventExp": 1275004
      },
      {
        "map": "jor_back3",
        "name": "Lowest Rgan",
        "normalExp": 333500,
        "eventExp": 1334000
      },
      {
        "map": "jor_back3",
        "name": "Limacina",
        "normalExp": 302265,
        "eventExp": 1209060
      },
      {
        "map": "jor_ab01",
        "name": "Cave Calmaring",
        "normalExp": 495027,
        "eventExp": 1485081
      },
      {
        "map": "jor_ab01",
        "name": "Cave Flower",
        "normalExp": 511759,
        "eventExp": 1535277
      },
      {
        "map": "jor_ab01",
        "name": "Discarded Primitive Rgan",
        "normalExp": 525915,
        "eventExp": 1577745
      },
      {
        "map": "jor_ab01",
        "name": "Hallucigenia Baby",
        "normalExp": 513505,
        "eventExp": 1540515
      },
      {
        "map": "jor_ab02",
        "name": "One Eye Dolocaris",
        "normalExp": 707510,
        "eventExp": 2122530
      },
      {
        "map": "jor_ab02",
        "name": "Hallucigenia",
        "normalExp": 707510,
        "eventExp": 2122530
      },
      {
        "map": "jor_ab02",
        "name": "Two Eyes Dolocaris",
        "normalExp": 729743,
        "eventExp": 2189229
      },
      {
        "map": "jor_ab02",
        "name": "Discarded Intermediate Rgan",
        "normalExp": 729743,
        "eventExp": 2189229
      },
      {
        "map": "bl_grass",
        "name": "Plain Pinguicula",
        "normalExp": 1308495,
        "eventExp": 3925485
      },
      {
        "map": "bl_grass",
        "name": "Plain Savage",
        "normalExp": 1336711,
        "eventExp": 4010133
      },
      {
        "map": "bl_grass",
        "name": "Plain Hill Wind",
        "normalExp": 1327922,
        "eventExp": 3983766
      },
      {
        "map": "bl_grass",
        "name": "Plain Rocker",
        "normalExp": 1347253,
        "eventExp": 4041759
      },
      {
        "map": "bl_grass",
        "name": "Plain Cornus",
        "normalExp": 1380517,
        "eventExp": 4141551
      },
      {
        "map": "bl_grass",
        "name": "Plain Flora",
        "normalExp": 1352885,
        "eventExp": 4058655
      },
      {
        "map": "bl_grass",
        "name": "Plain Hunter Fly",
        "normalExp": 1373213,
        "eventExp": 4119639
      },
      {
        "map": "cmd_fild04",
        "name": "Galapago",
        "normalExp": 369,
        "eventExp": 1476
      },
      {
        "map": "cmd_fild04",
        "name": "Sea Otter",
        "normalExp": 379,
        "eventExp": 1516
      },
      {
        "map": "ayo_dun01",
        "name": "Leaf Cat",
        "normalExp": 630,
        "eventExp": 2520
      },
      {
        "map": "ayo_dun02",
        "name": "Kraben",
        "normalExp": 610,
        "eventExp": 2440
      },
      {
        "map": "lhz_fild01",
        "name": "Rafflesia",
        "normalExp": 1086,
        "eventExp": 4344
      },
      {
        "map": "lhz_fild03",
        "name": "Breeze",
        "normalExp": 1238,
        "eventExp": 4952
      },
      {
        "map": "ice_dun03",
        "name": "Gazeti",
        "normalExp": 1824,
        "eventExp": 7296
      },
      {
        "map": "ice_dun03",
        "name": "Ice Titan",
        "normalExp": 1908,
        "eventExp": 7632
      },
      {
        "map": "abyss_03",
        "name": "Green Ferus",
        "normalExp": 3820,
        "eventExp": 15280
      },
      {
        "map": "abyss_03",
        "name": "Gold Acidus",
        "normalExp": 3739,
        "eventExp": 14956
      },
      {
        "map": "odin_past",
        "name": "Angelgolt",
        "normalExp": 179216,
        "eventExp": 716864
      },
      {
        "map": "odin_past",
        "name": "Holy Frus",
        "normalExp": 183728,
        "eventExp": 734912
      },
      {
        "map": "odin_past",
        "name": "Holy Skogul",
        "normalExp": 184690,
        "eventExp": 738760
      },
      {
        "map": "odin_past",
        "name": "Angelgolt",
        "normalExp": 179251,
        "eventExp": 717004
      },
      {
        "map": "nif_dun02",
        "name": "Grote",
        "normalExp": 346622,
        "eventExp": 1039866
      },
      {
        "map": "nif_dun02",
        "name": "Disguiser",
        "normalExp": 335956,
        "eventExp": 1007868
      },
      {
        "map": "nif_dun02",
        "name": "Blue Moon Loli Ruri",
        "normalExp": 339785,
        "eventExp": 1019355
      },
      {
        "map": "nif_dun02",
        "name": "Pierrotzoist",
        "normalExp": 339451,
        "eventExp": 1018353
      },
      {
        "map": "clock_01",
        "name": "Sieglouse",
        "normalExp": 742800,
        "eventExp": 2228400
      },
      {
        "map": "clock_01",
        "name": "Erzsebet",
        "normalExp": 748788,
        "eventExp": 2246364
      },
      {
        "map": "clock_01",
        "name": "Jennifer",
        "normalExp": 755552,
        "eventExp": 2266656
      },
      {
        "map": "clock_01",
        "name": "General Orc",
        "normalExp": 767150,
        "eventExp": 2301450
      },
      {
        "map": "clock_01",
        "name": "Extra Joker",
        "normalExp": 755552,
        "eventExp": 2266656
      }
    ],
    "amountMaps": [],
    "notes": "เพิ่ม EXP เฉพาะมอนสเตอร์และแมพที่ระบุในประกาศ"
  },
  {
    "id": "2026-04-29_rainy",
    "name": "Spotlight · Rainy Season",
    "start": "2026-04-29",
    "end": "2026-05-27",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-rainy-season-29-apr-2025/",
    "image": "assets/spotlight/2026-04-29_rainy.jpg",
    "rules": [
      {
        "map": "ba_lost",
        "name": "Red Pitaya",
        "normalExp": 54002,
        "eventExp": 216008
      },
      {
        "map": "ba_lost",
        "name": "Yellow Pitaya",
        "normalExp": 54884,
        "eventExp": 219536
      },
      {
        "map": "ba_lost",
        "name": "Blue Pitaya",
        "normalExp": 47351,
        "eventExp": 189404
      },
      {
        "map": "ba_lost",
        "name": "Violet Pitaya",
        "normalExp": 47536,
        "eventExp": 190144
      },
      {
        "map": "ba_lost",
        "name": "Green Pitaya",
        "normalExp": 44559,
        "eventExp": 178236
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Explosion",
        "normalExp": 106026,
        "eventExp": 424104
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Earth Deleter",
        "normalExp": 107518,
        "eventExp": 430072
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Kaho",
        "normalExp": 107162,
        "eventExp": 428648
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Sky Deleter",
        "normalExp": 108139,
        "eventExp": 432556
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Nightmare Terror",
        "normalExp": 110791,
        "eventExp": 443164
      },
      {
        "map": "ba_pw03",
        "name": "Spell Addicted Plaga",
        "normalExp": 196446,
        "eventExp": 785784
      },
      {
        "map": "ba_pw03",
        "name": "Powerful Spell",
        "normalExp": 197418,
        "eventExp": 789672
      },
      {
        "map": "ba_pw03",
        "name": "Sharp Spell",
        "normalExp": 197350,
        "eventExp": 789400
      },
      {
        "map": "ba_pw03",
        "name": "Spell Addicted Sanare",
        "normalExp": 198605,
        "eventExp": 794420
      },
      {
        "map": "nif_dun01",
        "name": "Ghost Cube",
        "normalExp": 261542,
        "eventExp": 784626
      },
      {
        "map": "nif_dun01",
        "name": "Lude Gal",
        "normalExp": 259877,
        "eventExp": 779631
      },
      {
        "map": "nif_dun01",
        "name": "Brutal Murderer",
        "normalExp": 269952,
        "eventExp": 809856
      },
      {
        "map": "nif_dun01",
        "name": "Gan Ceann",
        "normalExp": 267854,
        "eventExp": 803562
      },
      {
        "map": "amicitia1",
        "name": "Amitera",
        "normalExp": 297411,
        "eventExp": 892233
      },
      {
        "map": "amicitia1",
        "name": "Litus",
        "normalExp": 294168,
        "eventExp": 882504
      },
      {
        "map": "amicitia1",
        "name": "Fillia",
        "normalExp": 293478,
        "eventExp": 880434
      },
      {
        "map": "amicitia1",
        "name": "Vanilaqus",
        "normalExp": 296635,
        "eventExp": 889905
      },
      {
        "map": "amicitia2",
        "name": "Lavaeter",
        "normalExp": 317899,
        "eventExp": 953697
      },
      {
        "map": "amicitia2",
        "name": "Fulgor",
        "normalExp": 314774,
        "eventExp": 944322
      },
      {
        "map": "amicitia2",
        "name": "Napeo",
        "normalExp": 315666,
        "eventExp": 946998
      },
      {
        "map": "amicitia2",
        "name": "Galensis",
        "normalExp": 316687,
        "eventExp": 950061
      },
      {
        "map": "nif_dun02",
        "name": "Grote",
        "normalExp": 346622,
        "eventExp": 1039866
      },
      {
        "map": "nif_dun02",
        "name": "Disguiser",
        "normalExp": 335956,
        "eventExp": 1007868
      },
      {
        "map": "nif_dun02",
        "name": "Blue Moon Loli Ruri",
        "normalExp": 339785,
        "eventExp": 1019355
      },
      {
        "map": "nif_dun02",
        "name": "Pierrotzoist",
        "normalExp": 339451,
        "eventExp": 1018353
      },
      {
        "map": "bl_temple",
        "name": "Temple Rudo",
        "normalExp": 1360016,
        "eventExp": 4080048
      },
      {
        "map": "bl_temple",
        "name": "Temple Arc Angeling",
        "normalExp": 1357745,
        "eventExp": 4073235
      },
      {
        "map": "bl_temple",
        "name": "Temple False Angel",
        "normalExp": 1360833,
        "eventExp": 4082499
      },
      {
        "map": "bl_temple",
        "name": "Temple Plasma",
        "normalExp": 1374116,
        "eventExp": 4122348
      },
      {
        "map": "bl_temple",
        "name": "Temple Solace",
        "normalExp": 1384784,
        "eventExp": 4154352
      },
      {
        "map": "bl_temple",
        "name": "Temple Anopheles",
        "normalExp": 1348511,
        "eventExp": 4045533
      },
      {
        "map": "bl_temple",
        "name": "Temple Gryphon",
        "normalExp": 1405103,
        "eventExp": 4215309
      },
      {
        "map": "anthell01",
        "name": "Ant Egg",
        "normalExp": 219,
        "eventExp": 876
      },
      {
        "map": "anthell01",
        "name": "Deniro",
        "normalExp": 253,
        "eventExp": 1012
      },
      {
        "map": "anthell01",
        "name": "Piere",
        "normalExp": 259,
        "eventExp": 1036
      },
      {
        "map": "iz_dun03",
        "name": "Phen",
        "normalExp": 436,
        "eventExp": 1744
      },
      {
        "map": "iz_dun03",
        "name": "Marc",
        "normalExp": 477,
        "eventExp": 1908
      },
      {
        "map": "iz_dun03",
        "name": "Swordfish",
        "normalExp": 488,
        "eventExp": 1952
      },
      {
        "map": "bra_fild01",
        "name": "Curupira",
        "normalExp": 683,
        "eventExp": 2732
      },
      {
        "map": "bra_fild01",
        "name": "Toucan",
        "normalExp": 677,
        "eventExp": 2708
      },
      {
        "map": "bra_fild01",
        "name": "Jaguar",
        "normalExp": 774,
        "eventExp": 3096
      },
      {
        "map": "lhz_fild02",
        "name": "Metaling",
        "normalExp": 954,
        "eventExp": 3816
      },
      {
        "map": "lhz_fild02",
        "name": "Stem Worm",
        "normalExp": 1002,
        "eventExp": 4008
      },
      {
        "map": "lhz_fild02",
        "name": "Breeze",
        "normalExp": 1238,
        "eventExp": 4952
      },
      {
        "map": "ma_fild02",
        "name": "Mangkukulam",
        "normalExp": 1908,
        "eventExp": 7632
      },
      {
        "map": "ma_fild02",
        "name": "Bungisngis",
        "normalExp": 3199,
        "eventExp": 12796
      },
      {
        "map": "ma_fild02",
        "name": "Engkanto",
        "normalExp": 3143,
        "eventExp": 12572
      },
      {
        "map": "ice_d03_i",
        "name": "Angry Gazeti",
        "normalExp": 6755,
        "eventExp": 27020
      },
      {
        "map": "ice_d03_i",
        "name": "Angry Snowier",
        "normalExp": 7106,
        "eventExp": 28424
      },
      {
        "map": "ice_d03_i",
        "name": "Angry Ice Titan",
        "normalExp": 7519,
        "eventExp": 30076
      },
      {
        "map": "ecl_fild01",
        "name": "Petal",
        "normalExp": 4058,
        "eventExp": 16232
      },
      {
        "map": "ecl_fild01",
        "name": "Menblatt",
        "normalExp": 4150,
        "eventExp": 16600
      }
    ],
    "amountMaps": [],
    "notes": "เพิ่ม EXP เฉพาะมอนสเตอร์และแมพที่ระบุในประกาศ"
  },
  {
    "id": "2026-06-24_varmundx2",
    "name": "Spotlight · June + Varmundt x2",
    "start": "2026-06-24",
    "end": "2026-07-15",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-varmundx2-event/",
    "image": "assets/spotlight/2026-06-24_varmundx2.jpg",
    "rules": [
      {
        "map": "lasa_dun03",
        "name": "Charge Basilisk",
        "normalExp": 12815,
        "eventExp": 51260
      },
      {
        "map": "lasa_dun03",
        "name": "Fruit Pom Spider",
        "normalExp": 8809,
        "eventExp": 35236
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Andre",
        "normalExp": 96141,
        "eventExp": 384564
      },
      {
        "map": "clock_01",
        "name": "Extra Joker",
        "normalExp": 755552,
        "eventExp": 2266656
      },
      {
        "map": "ra_pol01",
        "name": "Burning Night",
        "normalExp": 1065428,
        "eventExp": 2130856
      },
      {
        "map": "ra_pol01",
        "name": "Deadween",
        "normalExp": 1054194,
        "eventExp": 2108388
      },
      {
        "map": "ra_pol01",
        "name": "Deadsera",
        "normalExp": 995893,
        "eventExp": 1991786
      },
      {
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "normalExp": 1023843,
        "eventExp": 2047686
      },
      {
        "map": "mjo_wst01",
        "name": "Aferde",
        "normalExp": 1027707,
        "eventExp": 2055414
      },
      {
        "map": "mjo_wst01",
        "name": "Dispol",
        "normalExp": 1039283,
        "eventExp": 2078566
      },
      {
        "map": "mjo_wst01",
        "name": "Punch Bug",
        "normalExp": 999230,
        "eventExp": 1998460
      },
      {
        "map": "mjo_wst01",
        "name": "Timbers",
        "normalExp": 1043994,
        "eventExp": 2087988
      },
      {
        "map": "prt_fild07",
        "name": "Rocker",
        "normalExp": 174,
        "eventExp": 696
      },
      {
        "map": "pay_fild04",
        "name": "Poporing",
        "normalExp": 229,
        "eventExp": 916
      },
      {
        "map": "gef_fild10",
        "name": "Orc Warrior",
        "normalExp": 361,
        "eventExp": 1444
      },
      {
        "map": "gef_fild10",
        "name": "Orc Lady",
        "normalExp": 369,
        "eventExp": 1476
      },
      {
        "map": "moc_fild17",
        "name": "Hode",
        "normalExp": 617,
        "eventExp": 2468
      },
      {
        "map": "moc_fild17",
        "name": "Sandman",
        "normalExp": 592,
        "eventExp": 2368
      },
      {
        "map": "yuno_fild03",
        "name": "Sleeper",
        "normalExp": 1001,
        "eventExp": 4004
      },
      {
        "map": "yuno_fild03",
        "name": "Harpy",
        "normalExp": 986,
        "eventExp": 3944
      },
      {
        "map": "ve_fild07",
        "name": "Stapo",
        "normalExp": 1356,
        "eventExp": 5424
      },
      {
        "map": "spl_fild03",
        "name": "Luciola Vespa",
        "normalExp": 1887,
        "eventExp": 7548
      },
      {
        "map": "spl_fild03",
        "name": "Naga",
        "normalExp": 2712,
        "eventExp": 10848
      },
      {
        "map": "spl_fild03",
        "name": "Cornus",
        "normalExp": 2652,
        "eventExp": 10608
      },
      {
        "map": "abyss_03",
        "name": "Gold Acidus",
        "normalExp": 3739,
        "eventExp": 14956
      },
      {
        "map": "abyss_03",
        "name": "Blue Acidus",
        "normalExp": 3739,
        "eventExp": 14956
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Deniro",
        "normalExp": 81114,
        "eventExp": 324456
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Piere",
        "normalExp": 82688,
        "eventExp": 330752
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Soldier Andre",
        "normalExp": 83348,
        "eventExp": 333392
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Vitata",
        "normalExp": 83348,
        "eventExp": 333392
      },
      {
        "map": "ant_d02_i",
        "name": "Intrepid Giearth",
        "normalExp": 81566,
        "eventExp": 326264
      },
      {
        "map": "abyss_04",
        "name": "Bone Ferus",
        "normalExp": 248173,
        "eventExp": 744519
      },
      {
        "map": "abyss_04",
        "name": "Bone Acidus",
        "normalExp": 249407,
        "eventExp": 748221
      },
      {
        "map": "abyss_04",
        "name": "Purple Ferus",
        "normalExp": 243162,
        "eventExp": 729486
      },
      {
        "map": "abyss_04",
        "name": "Black Acidus",
        "normalExp": 246822,
        "eventExp": 740466
      },
      {
        "map": "abyss_04",
        "name": "Silver Acidus",
        "normalExp": 246822,
        "eventExp": 740466
      },
      {
        "map": "ein_dun03",
        "name": "Green Mineral",
        "normalExp": 173979,
        "eventExp": 521937
      },
      {
        "map": "ein_dun03",
        "name": "Purple Mineral",
        "normalExp": 173967,
        "eventExp": 521901
      },
      {
        "map": "ein_dun03",
        "name": "Red Mineral",
        "normalExp": 173979,
        "eventExp": 521937
      },
      {
        "map": "ein_dun03",
        "name": "White Mineral",
        "normalExp": 174013,
        "eventExp": 522039
      },
      {
        "map": "ein_dun03",
        "name": "Poisonous",
        "normalExp": 171935,
        "eventExp": 515805
      },
      {
        "map": "ein_dun03",
        "name": "White Porcellio",
        "normalExp": 171666,
        "eventExp": 514998
      },
      {
        "map": "ein_dun03",
        "name": "Toxious",
        "normalExp": 171968,
        "eventExp": 515904
      },
      {
        "map": "clock_01",
        "name": "Sieglouse",
        "normalExp": 742800,
        "eventExp": 2228400
      },
      {
        "map": "clock_01",
        "name": "Erzsebet",
        "normalExp": 748788,
        "eventExp": 2246364
      },
      {
        "map": "clock_01",
        "name": "Jennifer",
        "normalExp": 755552,
        "eventExp": 2266656
      },
      {
        "map": "clock_01",
        "name": "General Orc",
        "normalExp": 767150,
        "eventExp": 2301450
      }
    ],
    "amountMaps": [
      "bl_lava",
      "bl_grass",
      "bl_ice",
      "bl_death",
      "bl_temple",
      "bl_venom",
      "bl_soul"
    ],
    "notes": "Varmundt 7 แมพเพิ่มจำนวนมอน x2; EXP เพิ่มเฉพาะมอนในตาราง Spotlight"
  },
  {
    "id": "2026-07-15_spotlight",
    "name": "Spotlight · July",
    "start": "2026-07-15",
    "end": "2026-08-05",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-event-15-july-2026/",
    "image": "assets/spotlight/2026-07-15_spotlight.jpg",
    "rules": [
      {
        "map": "tur_d04_i",
        "name": "Ominous Assaulter",
        "normalExp": 54213,
        "eventExp": 216852
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Solider",
        "normalExp": 59190,
        "eventExp": 236760
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Heater",
        "normalExp": 52699,
        "eventExp": 210796
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Hunter Fly",
        "normalExp": 95008,
        "eventExp": 380032
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Side Winder",
        "normalExp": 95635,
        "eventExp": 382540
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Baphomet Jr",
        "normalExp": 96161,
        "eventExp": 384644
      },
      {
        "map": "prt_mz03_i",
        "name": "Chaos Killer Mantis",
        "normalExp": 96197,
        "eventExp": 384788
      },
      {
        "map": "jor_dun01",
        "name": "Primitive Rgan",
        "normalExp": 318751,
        "eventExp": 956253
      },
      {
        "map": "jor_dun01",
        "name": "Lowest Rgan",
        "normalExp": 333500,
        "eventExp": 1000500
      },
      {
        "map": "jor_dun02",
        "name": "Junior Rgan",
        "normalExp": 346392,
        "eventExp": 1039176
      },
      {
        "map": "jor_dun02",
        "name": "Intermediate Rgan",
        "normalExp": 353963,
        "eventExp": 1061889
      },
      {
        "map": "prt_fild05",
        "name": "Hornet",
        "normalExp": 158,
        "eventExp": 632
      },
      {
        "map": "pay_fild09",
        "name": "Horn",
        "normalExp": 259,
        "eventExp": 1036
      },
      {
        "map": "gef_fild11",
        "name": "Goblin",
        "normalExp": 379,
        "eventExp": 1516
      },
      {
        "map": "mjolnir_12",
        "name": "Dustiness",
        "normalExp": 576,
        "eventExp": 2304
      },
      {
        "map": "mjolnir_12",
        "name": "Hunter Fly",
        "normalExp": 588,
        "eventExp": 2352
      },
      {
        "map": "bra_fild01",
        "name": "Toucan",
        "normalExp": 677,
        "eventExp": 2708
      },
      {
        "map": "bra_fild01",
        "name": "Headless Mule",
        "normalExp": 869,
        "eventExp": 3476
      },
      {
        "map": "hu_fild01",
        "name": "Novus",
        "normalExp": 1103,
        "eventExp": 4412
      },
      {
        "map": "gl_dun01",
        "name": "Sting",
        "normalExp": 1685,
        "eventExp": 6740
      },
      {
        "map": "gl_dun01",
        "name": "Arclouze",
        "normalExp": 1937,
        "eventExp": 7748
      },
      {
        "map": "gl_knt02",
        "name": "Raydric",
        "normalExp": 2246,
        "eventExp": 8984
      },
      {
        "map": "gl_knt02",
        "name": "Khalitzburg",
        "normalExp": 2866,
        "eventExp": 11464
      },
      {
        "map": "ra_san03",
        "name": "Hodremlin",
        "normalExp": 3071,
        "eventExp": 12284
      },
      {
        "map": "ra_san04",
        "name": "Echio",
        "normalExp": 3639,
        "eventExp": 14556
      },
      {
        "map": "ra_san05",
        "name": "Agav",
        "normalExp": 3689,
        "eventExp": 14756
      },
      {
        "map": "lhz_dun04",
        "name": "Randel Lawrence",
        "normalExp": 32367,
        "eventExp": 129468
      },
      {
        "map": "lhz_dun04",
        "name": "Flamel Emure",
        "normalExp": 26397,
        "eventExp": 105588
      },
      {
        "map": "lhz_dun04",
        "name": "Celia Alde",
        "normalExp": 22107,
        "eventExp": 88428
      },
      {
        "map": "lhz_dun04",
        "name": "Chen Liu",
        "normalExp": 25684,
        "eventExp": 102736
      },
      {
        "map": "lhz_dun04",
        "name": "Gertie",
        "normalExp": 24267,
        "eventExp": 97068
      },
      {
        "map": "lhz_dun04",
        "name": "Alphoccio",
        "normalExp": 22192,
        "eventExp": 88768
      },
      {
        "map": "lhz_dun04",
        "name": "Trentini",
        "normalExp": 15995,
        "eventExp": 63980
      },
      {
        "map": "iz_d04_i",
        "name": "Abysmal Merman",
        "normalExp": 30378,
        "eventExp": 121512
      },
      {
        "map": "iz_d04_i",
        "name": "Abysmal Obeaune",
        "normalExp": 30621,
        "eventExp": 122484
      },
      {
        "map": "iz_d04_i",
        "name": "Abysmal Deviace",
        "normalExp": 31352,
        "eventExp": 125408
      },
      {
        "map": "gef_fild11",
        "name": "Goblin",
        "normalExp": 344,
        "eventExp": 1376
      },
      {
        "map": "hu_fild01",
        "name": "Novus",
        "normalExp": 1002,
        "eventExp": 4008
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Swordfish",
        "normalExp": 199827,
        "eventExp": 599481
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Phen",
        "normalExp": 193144,
        "eventExp": 579432
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal Strouf",
        "normalExp": 197828,
        "eventExp": 593484
      },
      {
        "map": "iz_d05_i",
        "name": "Abysmal King Dramoh",
        "normalExp": 207713,
        "eventExp": 623139
      },
      {
        "map": "amicitia2",
        "name": "Lavaeter",
        "normalExp": 317899,
        "eventExp": 953697
      },
      {
        "map": "amicitia2",
        "name": "Fulgor",
        "normalExp": 314774,
        "eventExp": 944322
      },
      {
        "map": "amicitia2",
        "name": "Napeo",
        "normalExp": 315666,
        "eventExp": 946998
      },
      {
        "map": "amicitia2",
        "name": "Galensis",
        "normalExp": 316687,
        "eventExp": 950061
      },
      {
        "map": "nif_dun02",
        "name": "Grote",
        "normalExp": 346622,
        "eventExp": 1039866
      },
      {
        "map": "nif_dun02",
        "name": "Disguiser",
        "normalExp": 335956,
        "eventExp": 1007868
      },
      {
        "map": "nif_dun02",
        "name": "Blue Moon Loli Ruri",
        "normalExp": 339785,
        "eventExp": 1019355
      },
      {
        "map": "nif_dun02",
        "name": "Pierrotzoist",
        "normalExp": 339451,
        "eventExp": 1018353
      },
      {
        "map": "ra_pol01",
        "name": "Burning Night",
        "normalExp": 1065428,
        "eventExp": 2130856
      },
      {
        "map": "ra_pol01",
        "name": "Deadween",
        "normalExp": 1054194,
        "eventExp": 2108388
      },
      {
        "map": "ra_pol01",
        "name": "Deadsera",
        "normalExp": 995893,
        "eventExp": 1991786
      },
      {
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "normalExp": 1023843,
        "eventExp": 2047686
      },
      {
        "map": "mjo_wst01",
        "name": "Aferde",
        "normalExp": 1027707,
        "eventExp": 2055414
      },
      {
        "map": "mjo_wst01",
        "name": "Dispol",
        "normalExp": 1039283,
        "eventExp": 2078566
      },
      {
        "map": "mjo_wst01",
        "name": "Punch Bug",
        "normalExp": 999230,
        "eventExp": 1998460
      },
      {
        "map": "mjo_wst01",
        "name": "Timbers",
        "normalExp": 1043994,
        "eventExp": 2087988
      }
    ],
    "amountMaps": [],
    "notes": "เพิ่ม EXP เฉพาะมอนสเตอร์และแมพที่ระบุในประกาศ"
  },
  {
    "id": "2026-08-26_spotlight",
    "name": "Spotlight · August",
    "start": "2026-08-26",
    "end": "2026-09-23",
    "sourceUrl": "https://ro.gnjoy.in.th/monster-spotlight-event-26-august-2026/",
    "image": "assets/spotlight/2026-08-26_spotlight.jpg",
    "rules": [
      {
        "map": "oz_dun01",
        "name": "Rakehand",
        "normalExp": 108187,
        "eventExp": 324561
      },
      {
        "map": "oz_dun01",
        "name": "Ash Toad",
        "normalExp": 109122,
        "eventExp": 327366
      },
      {
        "map": "oz_dun01",
        "name": "Spark",
        "normalExp": 154226,
        "eventExp": 462678
      },
      {
        "map": "tha_t11",
        "name": "Empathizer",
        "normalExp": 252562,
        "eventExp": 757686
      },
      {
        "map": "tha_t11",
        "name": "Smile Giver",
        "normalExp": 253895,
        "eventExp": 761685
      },
      {
        "map": "tha_t11",
        "name": "Pray Giver",
        "normalExp": 256381,
        "eventExp": 769143
      },
      {
        "map": "bl_temple",
        "name": "Temple Rudo",
        "normalExp": 1360016,
        "eventExp": 2720032
      },
      {
        "map": "bl_temple",
        "name": "Temple Arc Angeling",
        "normalExp": 1357745,
        "eventExp": 2715490
      },
      {
        "map": "bl_temple",
        "name": "Temple False Angel",
        "normalExp": 1360833,
        "eventExp": 2721666
      },
      {
        "map": "bl_temple",
        "name": "Temple Plasma",
        "normalExp": 1374116,
        "eventExp": 2748232
      },
      {
        "map": "bl_temple",
        "name": "Temple Solace",
        "normalExp": 1384784,
        "eventExp": 2769568
      },
      {
        "map": "bl_temple",
        "name": "Temple Anopheles",
        "normalExp": 1348511,
        "eventExp": 2697022
      },
      {
        "map": "bl_temple",
        "name": "Temple Gryphon",
        "normalExp": 1405103,
        "eventExp": 2810206
      },
      {
        "map": "mjo_wst01",
        "name": "Punch Bug",
        "normalExp": 1998460,
        "eventExp": 3996920
      },
      {
        "map": "mjo_wst01",
        "name": "Dispol",
        "normalExp": 2078566,
        "eventExp": 4157132
      },
      {
        "map": "mjo_wst01",
        "name": "Aferde",
        "normalExp": 2055414,
        "eventExp": 4110828
      },
      {
        "map": "mjo_wst01",
        "name": "Timbers",
        "normalExp": 2087988,
        "eventExp": 4175976
      },
      {
        "map": "gef_fild04",
        "name": "Mandragora",
        "normalExp": 170,
        "eventExp": 680
      },
      {
        "map": "moc_fild02",
        "name": "Peco Peco",
        "normalExp": 204,
        "eventExp": 816
      },
      {
        "map": "gef_fild10",
        "name": "Orc Baby",
        "normalExp": 352,
        "eventExp": 1408
      },
      {
        "map": "gef_fild10",
        "name": "Orc Warrior",
        "normalExp": 361,
        "eventExp": 1444
      },
      {
        "map": "moc_pryd03",
        "name": "Mummy",
        "normalExp": 512,
        "eventExp": 2048
      },
      {
        "map": "moc_pryd03",
        "name": "Verit",
        "normalExp": 479,
        "eventExp": 1916
      },
      {
        "map": "gl_church",
        "name": "Evil Druid",
        "normalExp": 955,
        "eventExp": 3820
      },
      {
        "map": "gl_church",
        "name": "Wraith",
        "normalExp": 906,
        "eventExp": 3624
      },
      {
        "map": "slabw01",
        "name": "Human Chimera",
        "normalExp": 3798,
        "eventExp": 15192
      },
      {
        "map": "slabw01",
        "name": "Material Chimera",
        "normalExp": 3798,
        "eventExp": 15192
      },
      {
        "map": "odin_tem02",
        "name": "Skogul",
        "normalExp": 3639,
        "eventExp": 14556
      },
      {
        "map": "odin_tem02",
        "name": "Frus",
        "normalExp": 3689,
        "eventExp": 14756
      },
      {
        "map": "lasa_dun03",
        "name": "Charge Basilisk",
        "normalExp": 12815,
        "eventExp": 51260
      },
      {
        "map": "lasa_dun03",
        "name": "Fruit Pom Spider",
        "normalExp": 8809,
        "eventExp": 35236
      },
      {
        "map": "com_d02_i",
        "name": "Ancient Wootan Shooter",
        "normalExp": 76669,
        "eventExp": 306676
      },
      {
        "map": "com_d02_i",
        "name": "Ancient Stone Shooter",
        "normalExp": 75621,
        "eventExp": 302484
      },
      {
        "map": "com_d02_i",
        "name": "Ancient Wootan Fighter",
        "normalExp": 79225,
        "eventExp": 316900
      },
      {
        "map": "jor_back3",
        "name": "Calmaring",
        "normalExp": 275888,
        "eventExp": 827664
      },
      {
        "map": "jor_back3",
        "name": "Limacina",
        "normalExp": 302265,
        "eventExp": 906795
      },
      {
        "map": "jor_back2",
        "name": "Unfrost Flower",
        "normalExp": 295309,
        "eventExp": 885927
      },
      {
        "map": "jor_back6",
        "name": "Susp. Awin Sp. Private",
        "normalExp": 421114,
        "eventExp": 1263342
      },
      {
        "map": "jor_back6",
        "name": "Bear Bug",
        "normalExp": 586912,
        "eventExp": 1760736
      },
      {
        "map": "jor_back6",
        "name": "Armored Copo",
        "normalExp": 593294,
        "eventExp": 1779882
      },
      {
        "map": "jor_back6",
        "name": "Icewind",
        "normalExp": 604691,
        "eventExp": 1814073
      },
      {
        "map": "jor_root3",
        "name": "Melibe Slug",
        "normalExp": 619701,
        "eventExp": 1859103
      },
      {
        "map": "jor_root3",
        "name": "Jormungandr Sanctuary Cleaner",
        "normalExp": 625452,
        "eventExp": 1876356
      }
    ],
    "amountMaps": [],
    "notes": "mjo_wst01 ใช้ Event EXP ตามประกาศ August ซึ่งลงฐานสูงกว่า June/July"
  },
  {
    "id": "2026-09-23_triple_exp_double_monster",
    "name": "Triple EXP & Double Monster · Sep 2026",
    "start": "2026-09-23",
    "end": "2026-10-21",
    "sourceUrl": "https://ro.gnjoy.in.th/triple-exp-double-monster-event-23-sep-2026/",
    "sourceImageUrl": "https://img.gnjoy.in.th/2026/09/60b2bf6244-scaled.jpg",
    "image": "assets/spotlight/2026-09-23_triple_exp.jpg",
    "notes": "EXP ตามตารางภาพประกาศ: มอนที่ระบุได้ 3x หรือ 2x ตามแถว; จำนวนเกิดช่วงกิจกรรมใช้ค่ารายมอนใน 5 แมพจากตาราง HTML ไม่ใช่ x2 ทั้งแมพ",
    "rules": [
      {
        "map": "prt_fild05",
        "name": "Hornet",
        "normalExp": 158,
        "eventExp": 474
      },
      {
        "map": "prt_sewb2",
        "name": "Tarou",
        "normalExp": 192,
        "eventExp": 576
      },
      {
        "map": "pay_dun01",
        "name": "Soldier Skeleton",
        "normalExp": 284,
        "eventExp": 852
      },
      {
        "map": "mjo_dun03",
        "name": "Skeleton Worker",
        "normalExp": 378,
        "eventExp": 1134
      },
      {
        "map": "cmd_fild01",
        "name": "Grove",
        "normalExp": 489,
        "eventExp": 1467
      },
      {
        "map": "mjolnir_04",
        "name": "Driller",
        "normalExp": 642,
        "eventExp": 1926
      },
      {
        "map": "mjolnir_05",
        "name": "Argiope",
        "normalExp": 794,
        "eventExp": 2382
      },
      {
        "map": "gl_prison",
        "name": "Zombie Prisoner",
        "normalExp": 1194,
        "eventExp": 3582
      },
      {
        "map": "gl_prison",
        "name": "Skeleton Prisoner",
        "normalExp": 1342,
        "eventExp": 4026
      },
      {
        "map": "ra_fild05",
        "name": "Mace Kobold",
        "normalExp": 1545,
        "eventExp": 4635
      },
      {
        "map": "ra_fild05",
        "name": "Hammer Kobold",
        "normalExp": 1565,
        "eventExp": 4695
      },
      {
        "map": "ra_fild05",
        "name": "Axe Kobold",
        "normalExp": 1845,
        "eventExp": 5535
      },
      {
        "map": "moc_prydn1",
        "name": "Verit (Nightmare)",
        "normalExp": 2470,
        "eventExp": 7410
      },
      {
        "map": "moc_prydn1",
        "name": "Minorous (Nightmare)",
        "normalExp": 3047,
        "eventExp": 9141
      },
      {
        "map": "abyss_02",
        "name": "Red Ferus",
        "normalExp": 3639,
        "eventExp": 10917
      },
      {
        "map": "abyss_02",
        "name": "Blue Acidus",
        "normalExp": 3739,
        "eventExp": 11217
      },
      {
        "map": "abyss_02",
        "name": "Gold Acidus",
        "normalExp": 3739,
        "eventExp": 11217
      },
      {
        "map": "lasa_dun02",
        "name": "Charge Basilisk",
        "normalExp": 10679,
        "eventExp": 32037
      },
      {
        "map": "lasa_dun02",
        "name": "Jungle Mandragora",
        "normalExp": 11100,
        "eventExp": 33300
      },
      {
        "map": "iz_d04_i",
        "name": "Abyssmal Sropho",
        "normalExp": 30314,
        "eventExp": 90942
      },
      {
        "map": "iz_d04_i",
        "name": "Abyssmal Merman",
        "normalExp": 30378,
        "eventExp": 91134
      },
      {
        "map": "iz_d04_i",
        "name": "Abyssmal Marse",
        "normalExp": 30163,
        "eventExp": 90489
      },
      {
        "map": "iz_d04_i",
        "name": "Abyssmal Obeaune",
        "normalExp": 30621,
        "eventExp": 91863
      },
      {
        "map": "iz_d04_i",
        "name": "Abyssmal Deviace",
        "normalExp": 31352,
        "eventExp": 94056
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Permeter",
        "normalExp": 50806,
        "eventExp": 152418
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Freezer",
        "normalExp": 54892,
        "eventExp": 164676
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Assaulter",
        "normalExp": 54213,
        "eventExp": 162639
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Solider",
        "normalExp": 59190,
        "eventExp": 177570
      },
      {
        "map": "tur_d04_i",
        "name": "Ominous Heater",
        "normalExp": 52699,
        "eventExp": 158097
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Andre Larva",
        "normalExp": 64798,
        "eventExp": 194394
      },
      {
        "map": "ant_d02_i",
        "name": "Intrepid Familiar",
        "normalExp": 79844,
        "eventExp": 239532
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Andre",
        "normalExp": 96141,
        "eventExp": 288423
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Deniro",
        "normalExp": 81114,
        "eventExp": 243342
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Piere",
        "normalExp": 82688,
        "eventExp": 248064
      },
      {
        "map": "ant_d02_i",
        "name": "Intrepid Giearth",
        "normalExp": 81566,
        "eventExp": 244698
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Soldier Andre",
        "normalExp": 83348,
        "eventExp": 250044
      },
      {
        "map": "ant_d02_i",
        "name": "Diligent Vitata",
        "normalExp": 83348,
        "eventExp": 250044
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Explosion",
        "normalExp": 106026,
        "eventExp": 318078
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Earth Deleter",
        "normalExp": 107518,
        "eventExp": 322554
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Kaho",
        "normalExp": 107162,
        "eventExp": 321486
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Sky Deleter",
        "normalExp": 108139,
        "eventExp": 324417
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Lava Golem",
        "normalExp": 111248,
        "eventExp": 333744
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Blazer",
        "normalExp": 110733,
        "eventExp": 332199
      },
      {
        "map": "mag_dun03",
        "name": "Rigid Nightmare Terror",
        "normalExp": 110791,
        "eventExp": 332373
      },
      {
        "map": "ein_dun03",
        "name": "Poisonous",
        "normalExp": 171935,
        "eventExp": 515805
      },
      {
        "map": "ein_dun03",
        "name": "Toxious",
        "normalExp": 171968,
        "eventExp": 515904
      },
      {
        "map": "ein_dun03",
        "name": "White Porcellio",
        "normalExp": 171935,
        "eventExp": 515805
      },
      {
        "map": "ein_dun03",
        "name": "Abyssman",
        "normalExp": 173470,
        "eventExp": 520410
      },
      {
        "map": "ein_dun03",
        "name": "Green Mineral",
        "normalExp": 173979,
        "eventExp": 521937
      },
      {
        "map": "ein_dun03",
        "name": "Purple Mineral",
        "normalExp": 173967,
        "eventExp": 521901
      },
      {
        "map": "ein_dun03",
        "name": "Red Mineral",
        "normalExp": 173979,
        "eventExp": 521937
      },
      {
        "map": "ein_dun03",
        "name": "White Mineral",
        "normalExp": 174013,
        "eventExp": 522039
      },
      {
        "map": "ein_dun03",
        "name": "Jeweliant",
        "normalExp": 174690,
        "eventExp": 524070
      },
      {
        "map": "odin_past",
        "name": "Angelgolt",
        "normalExp": 179251,
        "eventExp": 537753
      },
      {
        "map": "odin_past",
        "name": "Angelgolt",
        "normalExp": 179216,
        "eventExp": 537648
      },
      {
        "map": "odin_past",
        "name": "Spectral Plasma",
        "normalExp": 593192,
        "eventExp": 1779576
      },
      {
        "map": "odin_past",
        "name": "Arch Plasma",
        "normalExp": 596255,
        "eventExp": 1788765
      },
      {
        "map": "odin_past",
        "name": "Holy Frus",
        "normalExp": 183728,
        "eventExp": 551184
      },
      {
        "map": "odin_past",
        "name": "Holy Skogul",
        "normalExp": 184690,
        "eventExp": 554070
      },
      {
        "map": "tha_t12",
        "name": "Horror of Thanatos",
        "normalExp": 253825,
        "eventExp": 761475
      },
      {
        "map": "tha_t12",
        "name": "Regret of Thanatos",
        "normalExp": 255441,
        "eventExp": 766323
      },
      {
        "map": "tha_t12",
        "name": "Anger of Thanatos",
        "normalExp": 256360,
        "eventExp": 769080
      },
      {
        "map": "tha_t12",
        "name": "Book of Death",
        "normalExp": 257633,
        "eventExp": 772899
      },
      {
        "map": "tha_t12",
        "name": "Resentment of Thanatos",
        "normalExp": 258927,
        "eventExp": 776781
      },
      {
        "map": "jor_back1",
        "name": "Ice Gangu",
        "normalExp": 269913,
        "eventExp": 809739
      },
      {
        "map": "jor_back1",
        "name": "Shining Seaweed",
        "normalExp": 282625,
        "eventExp": 847875
      },
      {
        "map": "jor_back1",
        "name": "Ice Straw",
        "normalExp": 293285,
        "eventExp": 879855
      },
      {
        "map": "jor_back4",
        "name": "Snow Rabbit Slug",
        "normalExp": 380041,
        "eventExp": 760082
      },
      {
        "map": "jor_back4",
        "name": "Angel Iceslug",
        "normalExp": 401573,
        "eventExp": 803146
      },
      {
        "map": "jor_back4",
        "name": "Susp. Awin Pvt. 1st Class",
        "normalExp": 402725,
        "eventExp": 805450
      },
      {
        "map": "jor_back4",
        "name": "Susp. Awin Corporal",
        "normalExp": 410942,
        "eventExp": 821884
      },
      {
        "map": "jor_back4",
        "name": "Susp. Awin Sp. Private",
        "normalExp": 421114,
        "eventExp": 842228
      },
      {
        "map": "jor_back6",
        "name": "Armored Copo",
        "normalExp": 593294,
        "eventExp": 1186588
      },
      {
        "map": "jor_back6",
        "name": "Bear Bug",
        "normalExp": 586912,
        "eventExp": 1173824
      },
      {
        "map": "jor_back6",
        "name": "Icewind",
        "normalExp": 604691,
        "eventExp": 1209382
      },
      {
        "map": "ra_pol01",
        "name": "Deadsera",
        "normalExp": 1991786,
        "eventExp": 3983572
      },
      {
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "normalExp": 2047686,
        "eventExp": 4095372
      },
      {
        "map": "ra_pol01",
        "name": "Deadween",
        "normalExp": 2108388,
        "eventExp": 4216776
      },
      {
        "map": "ra_pol01",
        "name": "Burning Night",
        "normalExp": 2130856,
        "eventExp": 4261712
      },
      {
        "map": "mjo_wst01",
        "name": "Punch Bug",
        "normalExp": 1998460,
        "eventExp": 3996920
      },
      {
        "map": "mjo_wst01",
        "name": "Dispol",
        "normalExp": 2078566,
        "eventExp": 4157132
      },
      {
        "map": "mjo_wst01",
        "name": "Aferde",
        "normalExp": 2055414,
        "eventExp": 4110828
      },
      {
        "map": "mjo_wst01",
        "name": "Timbers",
        "normalExp": 2087988,
        "eventExp": 4175976
      }
    ],
    "amountMaps": [],
    "spawnCounts": [
      {
        "map": "nif_dun01",
        "name": "Gan Ceann",
        "amount": 90
      },
      {
        "map": "nif_dun01",
        "name": "Brutal Murderer",
        "amount": 90
      },
      {
        "map": "nif_dun01",
        "name": "Ghost Cube",
        "amount": 90
      },
      {
        "map": "nif_dun01",
        "name": "Lude Gal",
        "amount": 90
      },
      {
        "map": "amicitia2",
        "name": "Lavaeter",
        "amount": 110
      },
      {
        "map": "amicitia2",
        "name": "Fulgor",
        "amount": 110
      },
      {
        "map": "amicitia2",
        "name": "Napeo",
        "amount": 110
      },
      {
        "map": "amicitia2",
        "name": "Galensis",
        "amount": 110
      },
      {
        "map": "bl_death",
        "name": "Ancient Mummy of Death",
        "amount": 60
      },
      {
        "map": "bl_death",
        "name": "Lude of Death",
        "amount": 70
      },
      {
        "map": "bl_death",
        "name": "Ragged Zombie of Death",
        "amount": 60
      },
      {
        "map": "bl_death",
        "name": "Wraith of Death",
        "amount": 70
      },
      {
        "map": "bl_death",
        "name": "Flame Skull of Fire",
        "amount": 70
      },
      {
        "map": "bl_death",
        "name": "Banshee of Death",
        "amount": 90
      },
      {
        "map": "bl_death",
        "name": "Knight of Abyss in Death",
        "amount": 30
      },
      {
        "map": "bl_temple",
        "name": "Temple Rudo",
        "amount": 70
      },
      {
        "map": "bl_temple",
        "name": "Temple Arc Angeling",
        "amount": 80
      },
      {
        "map": "bl_temple",
        "name": "Temple False Angel",
        "amount": 80
      },
      {
        "map": "bl_temple",
        "name": "Temple Plasma",
        "amount": 50
      },
      {
        "map": "bl_temple",
        "name": "Temple Solace",
        "amount": 80
      },
      {
        "map": "bl_temple",
        "name": "Temple Anopheles",
        "amount": 20
      },
      {
        "map": "bl_temple",
        "name": "Temple Gryphon",
        "amount": 40
      },
      {
        "map": "bl_lava",
        "name": "Explosion of Fire",
        "amount": 80
      },
      {
        "map": "bl_lava",
        "name": "Deleter of Fire(Sky)",
        "amount": 80
      },
      {
        "map": "bl_lava",
        "name": "Jakk of Fire",
        "amount": 60
      },
      {
        "map": "bl_lava",
        "name": "Lava Golem of Fire",
        "amount": 70
      },
      {
        "map": "bl_lava",
        "name": "Majoruros of Fire",
        "amount": 60
      },
      {
        "map": "bl_lava",
        "name": "Hydrolancer of Fire",
        "amount": 30
      },
      {
        "map": "bl_lava",
        "name": "Acidus of Fire",
        "amount": 70
      }
    ],
    "label": "EXP Event"
  },
  {
    "id": "2026-10-21_triple_exp_double_monster",
    "name": "Triple EXP & Double Monster · Oct 2026",
    "start": "2026-10-21",
    "end": "2026-11-18",
    "sourceUrl": "https://ro.gnjoy.in.th/triple-exp-double-monster-21102026/",
    "sourceImageUrl": "https://img.gnjoy.in.th/2026/10/744a41d7c1.jpg",
    "image": "assets/spotlight/2026-10-21_triple_exp.jpg",
    "notes": "EXP ตามตารางภาพประกาศ: มอน Lv17–189 ได้ 3x และ Lv202–265 ได้ 2x; ภาพสลับชื่อ Flame Ghost/Ice Ghost จึงใช้ตาม EXP; จำนวนเกิดช่วงกิจกรรมใช้ค่ารายมอนใน 5 แมพจากตาราง HTML ไม่ใช่ x2 ทั้งแมพ",
    "rules": [
      {
        "sourceMap": "pay_dun00",
        "sourceName": "Zombie",
        "map": "pay_dun00",
        "name": "Zombie",
        "level": 17,
        "normalExp": 189,
        "normalJobExp": 112,
        "eventExp": 567,
        "eventJobExp": 336
      },
      {
        "sourceMap": "pay_dun00",
        "sourceName": "Skeleton",
        "map": "pay_dun00",
        "name": "Skeleton",
        "level": 27,
        "normalExp": 235,
        "normalJobExp": 156,
        "eventExp": 705,
        "eventJobExp": 468
      },
      {
        "sourceMap": "anthell01",
        "sourceName": "Ant Egg",
        "map": "anthell01",
        "name": "Ant Egg",
        "level": 28,
        "normalExp": 219,
        "normalJobExp": 171,
        "eventExp": 657,
        "eventJobExp": 513
      },
      {
        "sourceMap": "anthell01",
        "sourceName": "Deniro",
        "map": "anthell01",
        "name": "Deniro",
        "level": 31,
        "normalExp": 253,
        "normalJobExp": 192,
        "eventExp": 759,
        "eventJobExp": 576
      },
      {
        "sourceMap": "anthell01",
        "sourceName": "Piere",
        "map": "anthell01",
        "name": "Piere",
        "level": 32,
        "normalExp": 259,
        "normalJobExp": 198,
        "eventExp": 777,
        "eventJobExp": 594
      },
      {
        "sourceMap": "beach_dun3",
        "sourceName": "Hydra",
        "map": "beach_dun3",
        "name": "Hydra",
        "level": 34,
        "normalExp": 259,
        "normalJobExp": 210,
        "eventExp": 777,
        "eventJobExp": 630
      },
      {
        "sourceMap": "beach_dun3",
        "sourceName": "Thara Frog",
        "map": "beach_dun3",
        "name": "Thara Frog",
        "level": 40,
        "normalExp": 300,
        "normalJobExp": 251,
        "eventExp": 900,
        "eventJobExp": 753
      },
      {
        "sourceMap": "beach_dun3",
        "sourceName": "Megalodon",
        "map": "beach_dun3",
        "name": "Megalodon",
        "level": 46,
        "normalExp": 397,
        "normalJobExp": 292,
        "eventExp": 1191,
        "eventJobExp": 876
      },
      {
        "sourceMap": "moc_fild17",
        "sourceName": "Frilldora",
        "map": "moc_fild17",
        "name": "Frilldora",
        "level": 57,
        "normalExp": 488,
        "normalJobExp": 435,
        "eventExp": 1464,
        "eventJobExp": 1305
      },
      {
        "sourceMap": "moc_fild17",
        "sourceName": "Sandman",
        "map": "moc_fild17",
        "name": "Sandman",
        "level": 61,
        "normalExp": 592,
        "normalJobExp": 508,
        "eventExp": 1776,
        "eventJobExp": 1524
      },
      {
        "sourceMap": "moc_fild17",
        "sourceName": "Hode",
        "map": "moc_fild17",
        "name": "Hode",
        "level": 63,
        "normalExp": 617,
        "normalJobExp": 532,
        "eventExp": 1851,
        "eventJobExp": 1596
      },
      {
        "sourceMap": "um_fild03",
        "sourceName": "Wootan Fighter",
        "map": "um_fild03",
        "name": "Wootan Fighter",
        "level": 67,
        "normalExp": 638,
        "normalJobExp": 582,
        "eventExp": 1914,
        "eventJobExp": 1746
      },
      {
        "sourceMap": "um_fild03",
        "sourceName": "Wootan Shooter",
        "map": "um_fild03",
        "name": "Wootan Shooter",
        "level": 67,
        "normalExp": 669,
        "normalJobExp": 582,
        "eventExp": 2007,
        "eventJobExp": 1746
      },
      {
        "sourceMap": "um_fild03",
        "sourceName": "Parasite",
        "map": "um_fild03",
        "name": "Parasite",
        "level": 76,
        "normalExp": 809,
        "normalJobExp": 749,
        "eventExp": 2427,
        "eventJobExp": 2247
      },
      {
        "sourceMap": "gef_fild08",
        "sourceName": "Sky Petite",
        "map": "gef_fild08",
        "name": "Petite",
        "level": 79,
        "normalExp": 854,
        "normalJobExp": 794,
        "eventExp": 2562,
        "eventJobExp": 2382
      },
      {
        "sourceMap": "gef_fild06",
        "sourceName": "Earth Petite",
        "map": "gef_fild06",
        "name": "Petite",
        "level": 86,
        "normalExp": 1086,
        "normalJobExp": 970,
        "eventExp": 3258,
        "eventJobExp": 2910
      },
      {
        "sourceMap": "ama_dun03",
        "sourceName": "Firelock Soldier",
        "map": "ama_dun03",
        "name": "Firelock Soldier",
        "level": 88,
        "normalExp": 1175,
        "normalJobExp": 951,
        "eventExp": 3525,
        "eventJobExp": 2853
      },
      {
        "sourceMap": "ama_dun03",
        "sourceName": "Shinobi",
        "map": "ama_dun03",
        "name": "Shinobi",
        "level": 95,
        "normalExp": 1292,
        "normalJobExp": 1221,
        "eventExp": 3876,
        "eventJobExp": 3663
      },
      {
        "sourceMap": "ama_dun03",
        "sourceName": "Tengu",
        "map": "ama_dun03",
        "name": "Tengu",
        "level": 98,
        "normalExp": 1416,
        "normalJobExp": 1278,
        "eventExp": 4248,
        "eventJobExp": 3834
      },
      {
        "sourceMap": "juperos_01",
        "sourceName": "Venatu",
        "map": "juperos_01",
        "name": "Venatu",
        "level": 113,
        "normalExp": 2202,
        "normalJobExp": 2106,
        "eventExp": 6606,
        "eventJobExp": 6318,
        "sourceRowCount": 3
      },
      {
        "sourceMap": "juperos_01",
        "sourceName": "Venatu",
        "map": "juperos_01",
        "name": "Venatu",
        "level": 113,
        "normalExp": 2312,
        "normalJobExp": 2106,
        "eventExp": 6936,
        "eventJobExp": 6318
      },
      {
        "sourceMap": "jupe_core",
        "sourceName": "Dimik",
        "map": "jupe_core",
        "name": "Dimik",
        "level": 116,
        "normalExp": 2560,
        "normalJobExp": 2452,
        "eventExp": 7680,
        "eventJobExp": 7356,
        "sourceRowCount": 3
      },
      {
        "sourceMap": "jupe_core",
        "sourceName": "Dimik",
        "map": "jupe_core",
        "name": "Dimik",
        "level": 116,
        "normalExp": 2688,
        "normalJobExp": 2452,
        "eventExp": 8064,
        "eventJobExp": 7356
      },
      {
        "sourceMap": "jupe_core",
        "sourceName": "Archdam",
        "map": "jupe_core",
        "name": "Archdam",
        "level": 119,
        "normalExp": 2629,
        "normalJobExp": 2521,
        "eventExp": 7887,
        "eventJobExp": 7563
      },
      {
        "sourceMap": "ice_d03_i",
        "sourceName": "Angry Gazeti",
        "map": "ice_d03_i",
        "name": "Angry Gazeti",
        "level": 126,
        "normalExp": 6755,
        "normalJobExp": 6454,
        "eventExp": 20265,
        "eventJobExp": 19362
      },
      {
        "sourceMap": "ice_d03_i",
        "sourceName": "Angry Snowier",
        "map": "ice_d03_i",
        "name": "Angry Snowier",
        "level": 129,
        "normalExp": 7106,
        "normalJobExp": 6711,
        "eventExp": 21318,
        "eventJobExp": 20133
      },
      {
        "sourceMap": "ice_d03_i",
        "sourceName": "Angry Ice Titan",
        "map": "ice_d03_i",
        "name": "Angry Ice Titan",
        "level": 133,
        "normalExp": 7519,
        "normalJobExp": 7132,
        "eventExp": 22557,
        "eventJobExp": 21396
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Eremes Guile",
        "map": "lhz_dun03",
        "name": "Eremes Guile",
        "level": 140,
        "normalExp": 16714,
        "normalJobExp": 17717,
        "eventExp": 50142,
        "eventJobExp": 53151
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Margaretha Sorin",
        "map": "lhz_dun03",
        "name": "Margaretha Sorin",
        "level": 140,
        "normalExp": 15432,
        "normalJobExp": 15457,
        "eventExp": 46296,
        "eventJobExp": 46371
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Cecil Damon",
        "map": "lhz_dun03",
        "name": "Cecil Damon",
        "level": 141,
        "normalExp": 16567,
        "normalJobExp": 18199,
        "eventExp": 49701,
        "eventJobExp": 54597
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Kathryne Keyron",
        "map": "lhz_dun03",
        "name": "Kathryne Keyron",
        "level": 141,
        "normalExp": 13484,
        "normalJobExp": 17756,
        "eventExp": 40452,
        "eventJobExp": 53268
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Howard Alt-Eisen",
        "map": "lhz_dun03",
        "name": "Howard Alt-Eisen",
        "level": 142,
        "normalExp": 17055,
        "normalJobExp": 17978,
        "eventExp": 51165,
        "eventJobExp": 53934
      },
      {
        "sourceMap": "lhz_dun03",
        "sourceName": "Seyren Windsor",
        "map": "lhz_dun03",
        "name": "Seyren Windsor",
        "level": 142,
        "normalExp": 17751,
        "normalJobExp": 19661,
        "eventExp": 53253,
        "eventJobExp": 58983
      },
      {
        "sourceMap": "ein_d02_i",
        "sourceName": "Blue Teddy Bear",
        "map": "ein_d02_i",
        "name": "Blue Teddy Bear",
        "level": 157,
        "normalExp": 18300,
        "normalJobExp": 21235,
        "eventExp": 54900,
        "eventJobExp": 63705
      },
      {
        "sourceMap": "ein_d02_i",
        "sourceName": "Red Teddy Bear",
        "map": "ein_d02_i",
        "name": "Red Teddy Bear",
        "level": 160,
        "normalExp": 19972,
        "normalJobExp": 22503,
        "eventExp": 59916,
        "eventJobExp": 67509
      },
      {
        "sourceMap": "ein_d02_i",
        "sourceName": "White Teddy Bear",
        "map": "ein_d02_i",
        "name": "White Teddy Bear",
        "level": 160,
        "normalExp": 20334,
        "normalJobExp": 23595,
        "eventExp": 61002,
        "eventJobExp": 70785
      },
      {
        "sourceMap": "ein_d02_i",
        "sourceName": "Yellow Teddy Bear",
        "map": "ein_d02_i",
        "name": "Yellow Teddy Bear",
        "level": 160,
        "normalExp": 19384,
        "normalJobExp": 23165,
        "eventExp": 58152,
        "eventJobExp": 69495
      },
      {
        "sourceMap": "ein_d02_i",
        "sourceName": "Green Teddy Bear",
        "map": "ein_d02_i",
        "name": "Green Teddy Bear",
        "level": 161,
        "normalExp": 21646,
        "normalJobExp": 25117,
        "eventExp": 64938,
        "eventJobExp": 75351
      },
      {
        "sourceMap": "sp_rudus3",
        "sourceName": "Dolor",
        "map": "sp_rudus3",
        "name": "Mutant Dolor",
        "level": 173,
        "normalExp": 67500,
        "normalJobExp": 47250,
        "eventExp": 202500,
        "eventJobExp": 141750
      },
      {
        "sourceMap": "sp_rudus3",
        "sourceName": "Twin Caput",
        "map": "sp_rudus3",
        "name": "Twin Caput",
        "level": 175,
        "normalExp": 68227,
        "normalJobExp": 47759,
        "eventExp": 204681,
        "eventJobExp": 143277
      },
      {
        "sourceMap": "sp_rudus3",
        "sourceName": "Venenum",
        "map": "sp_rudus3",
        "name": "Venenum",
        "level": 176,
        "normalExp": 68697,
        "normalJobExp": 48088,
        "eventExp": 206091,
        "eventJobExp": 144264
      },
      {
        "sourceMap": "sp_rudus3",
        "sourceName": "Plaga",
        "map": "sp_rudus3",
        "name": "Plaga",
        "level": 178,
        "normalExp": 69141,
        "normalJobExp": 48399,
        "eventExp": 207423,
        "eventJobExp": 145197
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Warped Sting",
        "map": "gl_cas01_",
        "name": "Contaminated Sting",
        "level": 180,
        "normalExp": 164136,
        "normalJobExp": 114895,
        "eventExp": 492408,
        "eventJobExp": 344685
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Contaminated Raydric Archer",
        "map": "gl_cas01_",
        "name": "Contaminated Raydric Archer",
        "level": 184,
        "normalExp": 168266,
        "normalJobExp": 117786,
        "eventExp": 504798,
        "eventJobExp": 353358
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Contaminated Raydric",
        "map": "gl_cas01_",
        "name": "Contaminated Raydric",
        "level": 185,
        "normalExp": 169477,
        "normalJobExp": 118634,
        "eventExp": 508431,
        "eventJobExp": 355902
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Frozen Gargoyle",
        "map": "gl_cas01_",
        "name": "Frozen Gargoyle",
        "level": 186,
        "normalExp": 169796,
        "normalJobExp": 118857,
        "eventExp": 509388,
        "eventJobExp": 356571
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Prison Breaker",
        "map": "gl_cas01_",
        "name": "Prison Breaker",
        "level": 186,
        "normalExp": 169663,
        "normalJobExp": 118764,
        "eventExp": 508989,
        "eventJobExp": 356292
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Corrupted Wanderer",
        "map": "gl_cas01_",
        "name": "Corrupted Wanderer",
        "level": 187,
        "normalExp": 170542,
        "normalJobExp": 119379,
        "eventExp": 511626,
        "eventJobExp": 358137
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Flame Ghost",
        "map": "gl_cas01_",
        "name": "Ice Ghost",
        "level": 189,
        "normalExp": 172737,
        "normalJobExp": 120916,
        "eventExp": 518211,
        "eventJobExp": 362748,
        "note": "ภาพ GGT พิมพ์ชื่อ Flame Ghost/Ice Ghost สลับกับ EXP; ใช้ตาม EXP ที่ตรงกับ GGT Unicorn 2025 และ Divine Pride thRO/iRO"
      },
      {
        "sourceMap": "gl_cas01_",
        "sourceName": "Ice Ghost",
        "map": "gl_cas01_",
        "name": "Flame Ghost",
        "level": 189,
        "normalExp": 172163,
        "normalJobExp": 120514,
        "eventExp": 516489,
        "eventJobExp": 361542,
        "note": "ภาพ GGT พิมพ์ชื่อ Flame Ghost/Ice Ghost สลับกับ EXP; ใช้ตาม EXP ที่ตรงกับ GGT Unicorn 2025 และ Divine Pride thRO/iRO"
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Purple Ferus",
        "map": "abyss_04",
        "name": "Purple Ferus",
        "level": 202,
        "normalExp": 243162,
        "normalJobExp": 170213,
        "eventExp": 486324,
        "eventJobExp": 340426
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Treasure Mimic",
        "map": "abyss_04",
        "name": "Treasure Mimic",
        "level": 204,
        "normalExp": 245472,
        "normalJobExp": 171830,
        "eventExp": 490944,
        "eventJobExp": 343660
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Black Acidus",
        "map": "abyss_04",
        "name": "Black Acidus",
        "level": 205,
        "normalExp": 246822,
        "normalJobExp": 172775,
        "eventExp": 493644,
        "eventJobExp": 345550
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Silver Acidus",
        "map": "abyss_04",
        "name": "Silver Acidus",
        "level": 205,
        "normalExp": 246822,
        "normalJobExp": 172775,
        "eventExp": 493644,
        "eventJobExp": 345550
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Bone Ferus",
        "map": "abyss_04",
        "name": "Bone Ferus",
        "level": 206,
        "normalExp": 248173,
        "normalJobExp": 173721,
        "eventExp": 496346,
        "eventJobExp": 347442
      },
      {
        "sourceMap": "abyss_04",
        "sourceName": "Bone Acidus",
        "map": "abyss_04",
        "name": "Bone Acidus",
        "level": 207,
        "normalExp": 249407,
        "normalJobExp": 174585,
        "eventExp": 498814,
        "eventJobExp": 349170
      },
      {
        "sourceMap": "jor_back3",
        "sourceName": "Calmaring",
        "map": "jor_back3",
        "name": "Calmaring",
        "level": 209,
        "normalExp": 275888,
        "normalJobExp": 197122,
        "eventExp": 551776,
        "eventJobExp": 394244
      },
      {
        "sourceMap": "jor_back2",
        "sourceName": "Unfrost Flower",
        "map": "jor_back2",
        "name": "Unfrost Flower",
        "level": 212,
        "normalExp": 295309,
        "normalJobExp": 200657,
        "eventExp": 590618,
        "eventJobExp": 401314
      },
      {
        "sourceMap": "jor_back3",
        "sourceName": "Limacina",
        "map": "jor_back3",
        "name": "Limacina",
        "level": 213,
        "normalExp": 302265,
        "normalJobExp": 208385,
        "eventExp": 604530,
        "eventJobExp": 416770
      },
      {
        "sourceMap": "jor_dun01",
        "sourceName": "Primitive Rgan",
        "map": "jor_dun01",
        "name": "Primitive Rgan",
        "level": 210,
        "normalExp": 318751,
        "normalJobExp": 223126,
        "eventExp": 637502,
        "eventJobExp": 446252
      },
      {
        "sourceMap": "jor_dun01",
        "sourceName": "Lowest Rgan",
        "map": "jor_dun01",
        "name": "Lowest Rgan",
        "level": 212,
        "normalExp": 333500,
        "normalJobExp": 232056,
        "eventExp": 667000,
        "eventJobExp": 464112
      },
      {
        "sourceMap": "jor_dun02",
        "sourceName": "Junior Rgan",
        "map": "jor_dun02",
        "name": "Junior Rgan",
        "level": 214,
        "normalExp": 346392,
        "normalJobExp": 241262,
        "eventExp": 692784,
        "eventJobExp": 482524
      },
      {
        "sourceMap": "jor_dun02",
        "sourceName": "Intermediate Rgan",
        "map": "jor_dun02",
        "name": "Intermediate Rgan",
        "level": 215,
        "normalExp": 353963,
        "normalJobExp": 246535,
        "eventExp": 707926,
        "eventJobExp": 493070
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Amitera",
        "map": "amicitia1",
        "name": "Amitera",
        "level": 227,
        "normalExp": 297411,
        "normalJobExp": 208188,
        "eventExp": 594822,
        "eventJobExp": 416376
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Litus",
        "map": "amicitia1",
        "name": "Litus",
        "level": 228,
        "normalExp": 294168,
        "normalJobExp": 205918,
        "eventExp": 588336,
        "eventJobExp": 411836
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Fillia",
        "map": "amicitia1",
        "name": "Fillia",
        "level": 229,
        "normalExp": 293478,
        "normalJobExp": 205435,
        "eventExp": 586956,
        "eventJobExp": 410870
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Vanilaqus",
        "map": "amicitia1",
        "name": "Vanilaqus",
        "level": 230,
        "normalExp": 296635,
        "normalJobExp": 207645,
        "eventExp": 593270,
        "eventJobExp": 415290
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Lavaeter",
        "map": "amicitia2",
        "name": "Lavaeter",
        "level": 243,
        "normalExp": 317899,
        "normalJobExp": 222529,
        "eventExp": 635798,
        "eventJobExp": 445058
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Fulgor",
        "map": "amicitia2",
        "name": "Fulgor",
        "level": 244,
        "normalExp": 314774,
        "normalJobExp": 220342,
        "eventExp": 629548,
        "eventJobExp": 440684
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Galensis",
        "map": "amicitia2",
        "name": "Galensis",
        "level": 244,
        "normalExp": 316687,
        "normalJobExp": 221681,
        "eventExp": 633374,
        "eventJobExp": 443362
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Napeo",
        "map": "amicitia2",
        "name": "Napeo",
        "level": 244,
        "normalExp": 315666,
        "normalJobExp": 220966,
        "eventExp": 631332,
        "eventJobExp": 441932
      },
      {
        "sourceMap": "clock_01",
        "sourceName": "Sieglouse",
        "map": "clock_01",
        "name": "Sieglouse",
        "level": 253,
        "normalExp": 742800,
        "normalJobExp": 518662,
        "eventExp": 1485600,
        "eventJobExp": 1037324
      },
      {
        "sourceMap": "clock_01",
        "sourceName": "Erzsebet",
        "map": "clock_01",
        "name": "Erzsebet",
        "level": 254,
        "normalExp": 748788,
        "normalJobExp": 523891,
        "eventExp": 1497576,
        "eventJobExp": 1047782
      },
      {
        "sourceMap": "clock_01",
        "sourceName": "Extra Joker",
        "map": "clock_01",
        "name": "Extra Joker",
        "level": 255,
        "normalExp": 755552,
        "normalJobExp": 527566,
        "eventExp": 1511104,
        "eventJobExp": 1055132
      },
      {
        "sourceMap": "clock_01",
        "sourceName": "General Orc",
        "map": "clock_01",
        "name": "General Orc",
        "level": 255,
        "normalExp": 767150,
        "normalJobExp": 533799,
        "eventExp": 1534300,
        "eventJobExp": 1067598
      },
      {
        "sourceMap": "clock_01",
        "sourceName": "Jennifer",
        "map": "clock_01",
        "name": "Jennifer",
        "level": 255,
        "normalExp": 755552,
        "normalJobExp": 527566,
        "eventExp": 1511104,
        "eventJobExp": 1055132
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadsera",
        "map": "ra_pol01",
        "name": "Deadsera",
        "level": 262,
        "normalExp": 1991786,
        "normalJobExp": 1673100,
        "eventExp": 3983572,
        "eventJobExp": 3346200,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; Event EXP ยืนยันในเกม 22 ต.ค. 2026 (Deadsera)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Hardrock Titan",
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "level": 263,
        "normalExp": 2047686,
        "normalJobExp": 1711456,
        "eventExp": 4095372,
        "eventJobExp": 3422912,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; Event EXP ยืนยันในเกม 22 ต.ค. 2026 (Deadsera)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadween",
        "map": "ra_pol01",
        "name": "Deadween",
        "level": 264,
        "normalExp": 2108388,
        "normalJobExp": 1771046,
        "eventExp": 4216776,
        "eventJobExp": 3542092,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; Event EXP ยืนยันในเกม 22 ต.ค. 2026 (Deadsera)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Burning Night",
        "map": "ra_pol01",
        "name": "Burning Night",
        "level": 265,
        "normalExp": 2130856,
        "normalJobExp": 1780970,
        "eventExp": 4261712,
        "eventJobExp": 3561940,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; Event EXP ยืนยันในเกม 22 ต.ค. 2026 (Deadsera)"
      }
    ],
    "amountMaps": [],
    "spawnCounts": [
      {
        "map": "tha_t09",
        "name": "Void Mimic",
        "amount": 10
      },
      {
        "map": "tha_t09",
        "name": "Book of Death",
        "amount": 10
      },
      {
        "map": "tha_t09",
        "name": "Eldest",
        "amount": 10
      },
      {
        "map": "tha_t09",
        "name": "Crow Duke",
        "amount": 26
      },
      {
        "map": "tha_t09",
        "name": "Crow Baron",
        "amount": 40
      },
      {
        "map": "nif_dun02",
        "name": "Disguiser",
        "amount": 120
      },
      {
        "map": "nif_dun02",
        "name": "Grote",
        "amount": 120
      },
      {
        "map": "nif_dun02",
        "name": "Pierrotzoist",
        "amount": 120
      },
      {
        "map": "nif_dun02",
        "name": "Blue Moon Loli Ruri",
        "amount": 120
      },
      {
        "map": "bl_grass",
        "name": "Cornus of Prairie",
        "amount": 80
      },
      {
        "map": "bl_grass",
        "name": "Pinguicula of Prairie",
        "amount": 90
      },
      {
        "map": "bl_grass",
        "name": "Hunter Fly of Prairie",
        "amount": 50
      },
      {
        "map": "bl_grass",
        "name": "Rocker of Prairie",
        "amount": 80
      },
      {
        "map": "bl_grass",
        "name": "Savage of Prairie",
        "amount": 80
      },
      {
        "map": "bl_grass",
        "name": "Flora of Prairie",
        "amount": 50
      },
      {
        "map": "bl_grass",
        "name": "Hill Wind of Prairie",
        "amount": 90
      },
      {
        "map": "bl_ice",
        "name": "Ice Titan of Iceberg",
        "amount": 70
      },
      {
        "map": "bl_ice",
        "name": "Siroma of Iceberg",
        "amount": 70
      },
      {
        "map": "bl_ice",
        "name": "Snowier of Iceberg",
        "amount": 70
      },
      {
        "map": "bl_ice",
        "name": "Centipede of Iceberg",
        "amount": 70
      },
      {
        "map": "bl_ice",
        "name": "Aqua Elemental of Iceberg",
        "amount": 90
      },
      {
        "map": "bl_ice",
        "name": "Angelgolt of Iceberg",
        "amount": 50
      },
      {
        "map": "bl_ice",
        "name": "Rhyncho of Prairie",
        "amount": 30
      },
      {
        "map": "bl_soul",
        "name": "Soul Nightmare",
        "amount": 70
      },
      {
        "map": "bl_soul",
        "name": "Soul Whisper",
        "amount": 70
      },
      {
        "map": "bl_soul",
        "name": "Soul Marionette",
        "amount": 70
      },
      {
        "map": "bl_soul",
        "name": "Soul Noxious",
        "amount": 20
      },
      {
        "map": "bl_soul",
        "name": "Soul The Paper",
        "amount": 50
      },
      {
        "map": "bl_soul",
        "name": "Soul Gajomart",
        "amount": 70
      },
      {
        "map": "bl_soul",
        "name": "Soul Odium of Thanatos",
        "amount": 70
      }
    ],
    "label": "EXP Event"
  },
  {
    "id": "2026-11-25_triple_exp_double_monster",
    "name": "Triple EXP & Double Monster · Nov 2026",
    "start": "2026-11-25",
    "end": "2026-12-16",
    "sourceUrl": "https://ro.gnjoy.in.th/triple-exp-double-monster-event-25-november-2026/",
    "sourceImageUrl": "https://img.gnjoy.in.th/2026/11/03-45-50,%2024-11-26,%204530%204550%202%20Tuepm26.png",
    "image": "assets/spotlight/2026-11-25_triple_exp.png",
    "notes": "EXP ตามตารางภาพประกาศ: มอน Lv23–211 ได้ 3x และ Lv243–265 ได้ 2x; จำนวนเกิด x2 ทุกมอนปกติใน jor_ab01, jor_ab02, clock_01, jor_back3 ตามหัวข้อประกาศ (ไม่มีตัวเลขรายมอน); Shining Seaweed ใน jor_tail ใช้ Event ตามภาพ ยังไม่ยืนยันในเกม",
    "rules": [
      {
        "sourceMap": "moc_fild01",
        "sourceName": "Muka",
        "map": "moc_fild01",
        "name": "Muka",
        "level": 23,
        "normalExp": 205,
        "normalJobExp": 148,
        "eventExp": 615,
        "eventJobExp": 444
      },
      {
        "sourceMap": "moc_fild01",
        "sourceName": "Peco Peco",
        "map": "moc_fild01",
        "name": "Peco Peco",
        "level": 25,
        "normalExp": 204,
        "normalJobExp": 156,
        "eventExp": 612,
        "eventJobExp": 468
      },
      {
        "sourceMap": "gef_fild10",
        "sourceName": "Orc Warrior",
        "map": "gef_fild10",
        "name": "Orc Warrior",
        "level": 44,
        "normalExp": 361,
        "normalJobExp": 293,
        "eventExp": 1083,
        "eventJobExp": 879
      },
      {
        "sourceMap": "orcsdun01",
        "sourceName": "Orc Zombie",
        "map": "orcsdun01",
        "name": "Orc Zombie",
        "level": 51,
        "normalExp": 468,
        "normalJobExp": 352,
        "eventExp": 1404,
        "eventJobExp": 1056
      },
      {
        "sourceMap": "orcsdun02",
        "sourceName": "Orc Skeleton",
        "map": "orcsdun02",
        "name": "Orc Skeleton",
        "level": 53,
        "normalExp": 490,
        "normalJobExp": 371,
        "eventExp": 1470,
        "eventJobExp": 1113
      },
      {
        "sourceMap": "orcsdun02",
        "sourceName": "Zenorc",
        "map": "orcsdun02",
        "name": "Zenorc",
        "level": 54,
        "normalExp": 456,
        "normalJobExp": 403,
        "eventExp": 1368,
        "eventJobExp": 1209
      },
      {
        "sourceMap": "bra_fild01",
        "sourceName": "Curupira",
        "map": "bra_fild01",
        "name": "Curupira",
        "level": 68,
        "normalExp": 683,
        "normalJobExp": 595,
        "eventExp": 2049,
        "eventJobExp": 1785
      },
      {
        "sourceMap": "bra_fild01",
        "sourceName": "Toucan",
        "map": "bra_fild01",
        "name": "Toucan",
        "level": 70,
        "normalExp": 677,
        "normalJobExp": 621,
        "eventExp": 2031,
        "eventJobExp": 1863
      },
      {
        "sourceMap": "bra_fild01",
        "sourceName": "Jaguar",
        "map": "bra_fild01",
        "name": "Jaguar",
        "level": 71,
        "normalExp": 774,
        "normalJobExp": 678,
        "eventExp": 2322,
        "eventJobExp": 2034
      },
      {
        "sourceMap": "yuno_fild03",
        "sourceName": "Goat",
        "map": "yuno_fild03",
        "name": "Goat",
        "level": 80,
        "normalExp": 869,
        "normalJobExp": 809,
        "eventExp": 2607,
        "eventJobExp": 2427
      },
      {
        "sourceMap": "yuno_fild03",
        "sourceName": "Sleeper",
        "map": "yuno_fild03",
        "name": "Sleeper",
        "level": 81,
        "normalExp": 1001,
        "normalJobExp": 889,
        "eventExp": 3003,
        "eventJobExp": 2667
      },
      {
        "sourceMap": "yuno_fild03",
        "sourceName": "Harpy",
        "map": "yuno_fild03",
        "name": "Harpy",
        "level": 83,
        "normalExp": 986,
        "normalJobExp": 921,
        "eventExp": 2958,
        "eventJobExp": 2763
      },
      {
        "sourceMap": "ve_fild07",
        "sourceName": "Stapo",
        "map": "ve_fild07",
        "name": "Stapo",
        "level": 95,
        "normalExp": 1356,
        "normalJobExp": 1221,
        "eventExp": 4068,
        "eventJobExp": 3663
      },
      {
        "sourceMap": "ve_fild07",
        "sourceName": "Drosera",
        "map": "ve_fild07",
        "name": "Drosera",
        "level": 101,
        "normalExp": 1622,
        "normalJobExp": 1467,
        "eventExp": 4866,
        "eventJobExp": 4401
      },
      {
        "sourceMap": "ve_fild07",
        "sourceName": "Muscipular",
        "map": "ve_fild07",
        "name": "Muscipular",
        "level": 105,
        "normalExp": 1706,
        "normalJobExp": 1547,
        "eventExp": 5118,
        "eventJobExp": 4641
      },
      {
        "sourceMap": "spl_fild01",
        "sourceName": "Dark Pinguicula",
        "map": "spl_fild01",
        "name": "Dark Pinguicula",
        "level": 113,
        "normalExp": 2202,
        "normalJobExp": 2106,
        "eventExp": 6606,
        "eventJobExp": 6318
      },
      {
        "sourceMap": "spl_fild01",
        "sourceName": "Naga",
        "map": "spl_fild01",
        "name": "Naga",
        "level": 117,
        "normalExp": 2712,
        "normalJobExp": 2475,
        "eventExp": 8136,
        "eventJobExp": 7425
      },
      {
        "sourceMap": "spl_fild01",
        "sourceName": "Cornus",
        "map": "spl_fild01",
        "name": "Cornus",
        "level": 120,
        "normalExp": 2652,
        "normalJobExp": 2544,
        "eventExp": 7956,
        "eventJobExp": 7632
      },
      {
        "sourceMap": "abbey01",
        "sourceName": "Ragged Zombie",
        "map": "abbey01",
        "name": "Ragged Zombie",
        "level": 123,
        "normalExp": 3404,
        "normalJobExp": 2818,
        "eventExp": 10212,
        "eventJobExp": 8454
      },
      {
        "sourceMap": "abbey01",
        "sourceName": "Zombie Slaughter",
        "map": "abbey01",
        "name": "Zombie Slaughter",
        "level": 124,
        "normalExp": 3430,
        "normalJobExp": 2841,
        "eventExp": 10290,
        "eventJobExp": 8523
      },
      {
        "sourceMap": "abbey01",
        "sourceName": "Banshee",
        "map": "abbey01",
        "name": "Banshee",
        "level": 130,
        "normalExp": 3739,
        "normalJobExp": 3598,
        "eventExp": 11217,
        "eventJobExp": 10794
      },
      {
        "sourceMap": "bif_fild01",
        "sourceName": "Miming",
        "map": "bif_fild01",
        "name": "Miming",
        "level": 140,
        "normalExp": 4615,
        "normalJobExp": 4158,
        "eventExp": 13845,
        "eventJobExp": 12474
      },
      {
        "sourceMap": "bif_fild02",
        "sourceName": "Little Fatum",
        "map": "bif_fild02",
        "name": "Little Fatum",
        "level": 142,
        "normalExp": 4875,
        "normalJobExp": 4290,
        "eventExp": 14625,
        "eventJobExp": 12870
      },
      {
        "sourceMap": "ba_lib",
        "sourceName": "Bookworm",
        "map": "ba_lib",
        "name": "Bookworm",
        "level": 141,
        "normalExp": 22751,
        "normalJobExp": 15926,
        "eventExp": 68253,
        "eventJobExp": 47778
      },
      {
        "sourceMap": "ba_lib",
        "sourceName": "Roaming Spellbook",
        "map": "ba_lib",
        "name": "Roaming Spellbook",
        "level": 144,
        "normalExp": 23350,
        "normalJobExp": 16345,
        "eventExp": 70050,
        "eventJobExp": 49035
      },
      {
        "sourceMap": "ba_lost",
        "sourceName": "Red Pitaya",
        "map": "ba_lost",
        "name": "Red Pitaya",
        "level": 162,
        "normalExp": 54002,
        "normalJobExp": 37801,
        "eventExp": 162006,
        "eventJobExp": 113403
      },
      {
        "sourceMap": "ba_lost",
        "sourceName": "Yellow Pitaya",
        "map": "ba_lost",
        "name": "Yellow Pitaya",
        "level": 164,
        "normalExp": 54884,
        "normalJobExp": 38419,
        "eventExp": 164652,
        "eventJobExp": 115257
      },
      {
        "sourceMap": "ba_lost",
        "sourceName": "Blue Pitaya",
        "map": "ba_lost",
        "name": "Blue Pitaya",
        "level": 165,
        "normalExp": 47351,
        "normalJobExp": 33146,
        "eventExp": 142053,
        "eventJobExp": 99438
      },
      {
        "sourceMap": "ba_lost",
        "sourceName": "Purple Pitaya",
        "map": "ba_lost",
        "name": "Purple Pitaya",
        "level": 165,
        "normalExp": 47536,
        "normalJobExp": 332,
        "eventExp": 142608,
        "eventJobExp": 996,
        "note": "Job EXP ในภาพ 332 (Event 996) เหมือน GGT ส.ค. 2025; Divine Pride thRO/iRO เป็น 33,276"
      },
      {
        "sourceMap": "ba_lost",
        "sourceName": "Green Pitaya",
        "map": "ba_lost",
        "name": "Green Pitaya",
        "level": 166,
        "normalExp": 44559,
        "normalJobExp": 31191,
        "eventExp": 133677,
        "eventJobExp": 93573
      },
      {
        "sourceMap": "oz_dun01",
        "sourceName": "Rakehand",
        "map": "oz_dun01",
        "name": "Rakehand",
        "level": 177,
        "normalExp": 108187,
        "normalJobExp": 75731,
        "eventExp": 324561,
        "eventJobExp": 227193
      },
      {
        "sourceMap": "oz_dun01",
        "sourceName": "Ash Toad",
        "map": "oz_dun01",
        "name": "Ash Toad",
        "level": 179,
        "normalExp": 109122,
        "normalJobExp": 76385,
        "eventExp": 327366,
        "eventJobExp": 229155
      },
      {
        "sourceMap": "oz_dun01",
        "sourceName": "Spark",
        "map": "oz_dun01",
        "name": "Spark",
        "level": 181,
        "normalExp": 154226,
        "normalJobExp": 107958,
        "eventExp": 462678,
        "eventJobExp": 323874
      },
      {
        "sourceMap": "ba_pw03",
        "sourceName": "Spell Addicted Plaga",
        "map": "ba_pw03",
        "name": "Spell Addicted Plaga",
        "level": 192,
        "normalExp": 196446,
        "normalJobExp": 137513,
        "eventExp": 589338,
        "eventJobExp": 412539
      },
      {
        "sourceMap": "ba_pw03",
        "sourceName": "Powerful Spell",
        "map": "ba_pw03",
        "name": "Powerful Spell",
        "level": 193,
        "normalExp": 197418,
        "normalJobExp": 138193,
        "eventExp": 592254,
        "eventJobExp": 414579
      },
      {
        "sourceMap": "ba_pw03",
        "sourceName": "Sharp Spell",
        "map": "ba_pw03",
        "name": "Sharp Spell",
        "level": 193,
        "normalExp": 197350,
        "normalJobExp": 138145,
        "eventExp": 592050,
        "eventJobExp": 414435
      },
      {
        "sourceMap": "ba_pw03",
        "sourceName": "Spell Addicted Sanare",
        "map": "ba_pw03",
        "name": "Spell Addicted Sanare",
        "level": 194,
        "normalExp": 198605,
        "normalJobExp": 139023,
        "eventExp": 595815,
        "eventJobExp": 417069
      },
      {
        "sourceMap": "jor_tail",
        "sourceName": "Ice Gangu",
        "map": "jor_tail",
        "name": "Ice Gangu",
        "level": 208,
        "normalExp": 269913,
        "normalJobExp": 195432,
        "eventExp": 809739,
        "eventJobExp": 586296
      },
      {
        "sourceMap": "jor_tail",
        "sourceName": "Shining Seaweed",
        "map": "jor_tail",
        "name": "Shining Seaweed",
        "level": 211,
        "normalExp": 293285,
        "normalJobExp": 198205,
        "eventExp": 879855,
        "eventJobExp": 594615,
        "keepBase": true,
        "note": "แถวในภาพ (Lv211, 293,285/198,205) ตรงกับ Ice Straw; GGT ก.ย. 2026 และ Divine Pride thRO/iRO ให้ Shining Seaweed Lv210 เป็น 282,625 — ใช้ Event EXP ตามภาพ คงฐาน No event ยังไม่ยืนยันในเกม"
      },
      {
        "sourceMap": "jor_root3",
        "sourceName": "Bear Bug",
        "map": "jor_root3",
        "name": "Bear Bug",
        "level": 243,
        "normalExp": 586912,
        "normalJobExp": 409813,
        "eventExp": 1173824,
        "eventJobExp": 819626
      },
      {
        "sourceMap": "jor_root3",
        "sourceName": "Melibe Slug",
        "map": "jor_root3",
        "name": "Melibe Slug",
        "level": 244,
        "normalExp": 619701,
        "normalJobExp": 433791,
        "eventExp": 1239402,
        "eventJobExp": 867582
      },
      {
        "sourceMap": "jor_root3",
        "sourceName": "Jormungandr Sanctuary Cleaner",
        "map": "jor_root3",
        "name": "Jormungandr Sanctuary Cleaner",
        "level": 244,
        "normalExp": 625452,
        "normalJobExp": 435203,
        "eventExp": 1250904,
        "eventJobExp": 870406
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Hill Wind",
        "map": "bl_grass",
        "name": "Plain Hill Wind",
        "level": 252,
        "normalExp": 1327922,
        "normalJobExp": 927225,
        "eventExp": 2655844,
        "eventJobExp": 1854450
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Pinguicula",
        "map": "bl_grass",
        "name": "Plain Pinguicula",
        "level": 252,
        "normalExp": 1308495,
        "normalJobExp": 911366,
        "eventExp": 2616990,
        "eventJobExp": 1822732
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Savage",
        "map": "bl_grass",
        "name": "Plain Savage",
        "level": 252,
        "normalExp": 1336711,
        "normalJobExp": 930111,
        "eventExp": 2673422,
        "eventJobExp": 1860222
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Rocker",
        "map": "bl_grass",
        "name": "Plain Rocker",
        "level": 253,
        "normalExp": 1347253,
        "normalJobExp": 943077,
        "eventExp": 2694506,
        "eventJobExp": 1886154
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Cornus",
        "map": "bl_grass",
        "name": "Plain Cornus",
        "level": 254,
        "normalExp": 1380517,
        "normalJobExp": 966362,
        "eventExp": 2761034,
        "eventJobExp": 1932724
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Flora",
        "map": "bl_grass",
        "name": "Plain Flora",
        "level": 254,
        "normalExp": 1352885,
        "normalJobExp": 942285,
        "eventExp": 2705770,
        "eventJobExp": 1884570
      },
      {
        "sourceMap": "bl_grass",
        "sourceName": "Plain Hunter Fly",
        "map": "bl_grass",
        "name": "Plain Hunter Fly",
        "level": 255,
        "normalExp": 1373213,
        "normalJobExp": 960771,
        "eventExp": 2746426,
        "eventJobExp": 1921542
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadsera",
        "map": "ra_pol01",
        "name": "Deadsera",
        "level": 262,
        "normalExp": 1991786,
        "normalJobExp": 1673100,
        "eventExp": 3983572,
        "eventJobExp": 3346200,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; ใช้ Event EXP ตามภาพและคงฐาน No event (รอบ ต.ค. ยืนยัน Deadsera ในเกม 22 ต.ค. 2026)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Hardrock Titan",
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "level": 263,
        "normalExp": 2047686,
        "normalJobExp": 1711456,
        "eventExp": 4095372,
        "eventJobExp": 3422912,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; ใช้ Event EXP ตามภาพและคงฐาน No event (รอบ ต.ค. ยืนยัน Deadsera ในเกม 22 ต.ค. 2026)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadween",
        "map": "ra_pol01",
        "name": "Deadween",
        "level": 264,
        "normalExp": 2108388,
        "normalJobExp": 1771046,
        "eventExp": 4216776,
        "eventJobExp": 3542092,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; ใช้ Event EXP ตามภาพและคงฐาน No event (รอบ ต.ค. ยืนยัน Deadsera ในเกม 22 ต.ค. 2026)"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Burning Night",
        "map": "ra_pol01",
        "name": "Burning Night",
        "level": 265,
        "normalExp": 2130856,
        "normalJobExp": 1780970,
        "eventExp": 4261712,
        "eventJobExp": 3561940,
        "note": "Normal EXP ในภาพเป็น 2 เท่าของฐาน GGT มิ.ย./ก.ค. และ Divine Pride; ใช้ Event EXP ตามภาพและคงฐาน No event (รอบ ต.ค. ยืนยัน Deadsera ในเกม 22 ต.ค. 2026)"
      }
    ],
    "amountMaps": [
      "jor_ab01",
      "jor_ab02",
      "clock_01",
      "jor_back3"
    ],
    "label": "EXP Event"
  },
  {
    "id": "2026-12-17_triple_exp_double_monster",
    "name": "Triple EXP & Double Monster · Dec 2026",
    "start": "2026-12-17",
    "end": "2027-01-13",
    "sourceUrl": "https://ro.gnjoy.in.th/triple-exp-double-monster-event-17-december-2026/",
    "sourceImageUrl": "https://img.gnjoy.in.th/2026/12/ebe2c133af.jpg",
    "sourceImageUrls": [
      "https://img.gnjoy.in.th/2026/12/ebe2c133af.jpg",
      "https://img.gnjoy.in.th/2026/12/4b90cd2ec8.jpg"
    ],
    "doubleMonsterImageUrl": "https://img.gnjoy.in.th/2026/12/89f95e50df.png",
    "image": "assets/spotlight/2026-12-17_triple_exp.html",
    "notes": "เฉพาะมอนในตาราง Lv25–215 ได้ EXP ×3 และ Lv227–265 ได้ ×2 จาก Normal ในภาพ · เพิ่มจำนวนมอน ×2 ที่ gw_fild01, mag_dun03 และ nif_dun01 · ใช้ค่า Event ตามภาพ รวม Glacier Rhyncho ที่ยังรอตรวจในเกม",
    "rules": [
      {
        "sourceMap": "pay_fild07",
        "sourceName": "Caramel",
        "map": "pay_fild07",
        "name": "Caramel",
        "level": 25,
        "normalExp": 214,
        "normalJobExp": 156,
        "eventExp": 642,
        "eventJobExp": 468
      },
      {
        "sourceMap": "pay_fild07",
        "sourceName": "Bigfoot",
        "map": "pay_fild07",
        "name": "Bigfoot",
        "level": 29,
        "normalExp": 235,
        "normalJobExp": 176,
        "eventExp": 705,
        "eventJobExp": 528
      },
      {
        "sourceMap": "xmas_dun02",
        "sourceName": "Cookie",
        "map": "xmas_dun02",
        "name": "Cookie",
        "level": 35,
        "normalExp": 265,
        "normalJobExp": 216,
        "eventExp": 795,
        "eventJobExp": 648
      },
      {
        "sourceMap": "xmas_dun02",
        "sourceName": "Myst Case",
        "map": "xmas_dun02",
        "name": "Myst Case",
        "level": 39,
        "normalExp": 293,
        "normalJobExp": 244,
        "eventExp": 879,
        "eventJobExp": 732
      },
      {
        "sourceMap": "xmas_dun02",
        "sourceName": "Cruiser",
        "map": "xmas_dun02",
        "name": "Cruiser",
        "level": 41,
        "normalExp": 320,
        "normalJobExp": 269,
        "eventExp": 960,
        "eventJobExp": 807
      },
      {
        "sourceMap": "iz_dun03",
        "sourceName": "Phen",
        "map": "iz_dun03",
        "name": "Phen",
        "level": 52,
        "normalExp": 436,
        "normalJobExp": 383,
        "eventExp": 1308,
        "eventJobExp": 1149
      },
      {
        "sourceMap": "iz_dun03",
        "sourceName": "Marc",
        "map": "iz_dun03",
        "name": "Marc",
        "level": 56,
        "normalExp": 477,
        "normalJobExp": 424,
        "eventExp": 1431,
        "eventJobExp": 1272
      },
      {
        "sourceMap": "iz_dun03",
        "sourceName": "Swordfish",
        "map": "iz_dun03",
        "name": "Swordfish",
        "level": 57,
        "normalExp": 488,
        "normalJobExp": 435,
        "eventExp": 1464,
        "eventJobExp": 1305
      },
      {
        "sourceMap": "mjolnir_03",
        "sourceName": "Driller",
        "map": "mjolnir_03",
        "name": "Driller",
        "level": 65,
        "normalExp": 642,
        "normalJobExp": 556,
        "eventExp": 1926,
        "eventJobExp": 1668
      },
      {
        "sourceMap": "mjolnir_03",
        "sourceName": "Mantis",
        "map": "mjolnir_03",
        "name": "Mantis",
        "level": 65,
        "normalExp": 642,
        "normalJobExp": 556,
        "eventExp": 1926,
        "eventJobExp": 1668
      },
      {
        "sourceMap": "mjolnir_03",
        "sourceName": "Side Winder",
        "map": "mjolnir_03",
        "name": "Side Winder",
        "level": 70,
        "normalExp": 677,
        "normalJobExp": 621,
        "eventExp": 2031,
        "eventJobExp": 1863
      },
      {
        "sourceMap": "dew_dun01",
        "sourceName": "Comodo",
        "map": "dew_dun01",
        "name": "Comodo",
        "level": 81,
        "normalExp": 954,
        "normalJobExp": 889,
        "eventExp": 2862,
        "eventJobExp": 2667
      },
      {
        "sourceMap": "tur_dun02",
        "sourceName": "Permeter",
        "map": "tur_dun02",
        "name": "Permeter",
        "level": 90,
        "normalExp": 1103,
        "normalJobExp": 1038,
        "eventExp": 3309,
        "eventJobExp": 3114
      },
      {
        "sourceMap": "tur_dun02",
        "sourceName": "Solider",
        "map": "tur_dun02",
        "name": "Solider",
        "level": 92,
        "normalExp": 1299,
        "normalJobExp": 1167,
        "eventExp": 3897,
        "eventJobExp": 3501
      },
      {
        "sourceMap": "tur_dun02",
        "sourceName": "Freezer",
        "map": "tur_dun02",
        "name": "Freezer",
        "level": 94,
        "normalExp": 1274,
        "normalJobExp": 1203,
        "eventExp": 3822,
        "eventJobExp": 3609
      },
      {
        "sourceMap": "mag_dun02",
        "sourceName": "Gig",
        "map": "mag_dun02",
        "name": "Gig",
        "level": 100,
        "normalExp": 1387,
        "normalJobExp": 1316,
        "eventExp": 4161,
        "eventJobExp": 3948
      },
      {
        "sourceMap": "mag_dun02",
        "sourceName": "Blazer",
        "map": "mag_dun02",
        "name": "Blazer",
        "level": 101,
        "normalExp": 1545,
        "normalJobExp": 1467,
        "eventExp": 4635,
        "eventJobExp": 4401
      },
      {
        "sourceMap": "mag_dun02",
        "sourceName": "Diabolic",
        "map": "mag_dun02",
        "name": "Diabolic",
        "level": 104,
        "normalExp": 1605,
        "normalJobExp": 1527,
        "eventExp": 4815,
        "eventJobExp": 4581
      },
      {
        "sourceMap": "mag_dun02",
        "sourceName": "Deleter",
        "map": "mag_dun02",
        "name": "Deleter",
        "level": 105,
        "normalExp": 1625,
        "normalJobExp": 1547,
        "eventExp": 4875,
        "eventJobExp": 4641,
        "note": "ภาพมีสองแถวค่าเท่ากัน ใช้กับ Deleter ทั้งสองตัวใน mag_dun02"
      },
      {
        "sourceMap": "mag_dun02",
        "sourceName": "Nightmare Terror",
        "map": "mag_dun02",
        "name": "Nightmare Terror",
        "level": 107,
        "normalExp": 1845,
        "normalJobExp": 1759,
        "eventExp": 5535,
        "eventJobExp": 5277
      },
      {
        "sourceMap": "ra_san03",
        "sourceName": "Gremlin",
        "map": "ra_san03",
        "name": "Gremlin",
        "level": 118,
        "normalExp": 2606,
        "normalJobExp": 2498,
        "eventExp": 7818,
        "eventJobExp": 7494
      },
      {
        "sourceMap": "ra_san03",
        "sourceName": "Beholder",
        "map": "ra_san03",
        "name": "Beholder",
        "level": 120,
        "normalExp": 2652,
        "normalJobExp": 2544,
        "eventExp": 7956,
        "eventJobExp": 7632
      },
      {
        "sourceMap": "ra_san03",
        "sourceName": "Hodremlin",
        "map": "ra_san03",
        "name": "Hodremlin",
        "level": 122,
        "normalExp": 3071,
        "normalJobExp": 2948,
        "eventExp": 9213,
        "eventJobExp": 8844
      },
      {
        "sourceMap": "ra_san03",
        "sourceName": "Seeker",
        "map": "ra_san03",
        "name": "Seeker",
        "level": 124,
        "normalExp": 3119,
        "normalJobExp": 2996,
        "eventExp": 9357,
        "eventJobExp": 8988
      },
      {
        "sourceMap": "lasa_dun02",
        "sourceName": "Charge Basilisk",
        "map": "lasa_dun02",
        "name": "Charge Basilisk",
        "level": 140,
        "normalExp": 10679,
        "normalJobExp": 13514,
        "eventExp": 32037,
        "eventJobExp": 40542
      },
      {
        "sourceMap": "lasa_dun02",
        "sourceName": "Jungle Mandragora",
        "map": "lasa_dun02",
        "name": "Jungle Mandragora",
        "level": 144,
        "normalExp": 11100,
        "normalJobExp": 14200,
        "eventExp": 33300,
        "eventJobExp": 42600
      },
      {
        "sourceMap": "lasa_dun03",
        "sourceName": "Charge Basilisk",
        "map": "lasa_dun03",
        "name": "Charge Basilisk",
        "level": 148,
        "normalExp": 12815,
        "normalJobExp": 16217,
        "eventExp": 38445,
        "eventJobExp": 48651
      },
      {
        "sourceMap": "lasa_dun03",
        "sourceName": "Fruit Pom Spider",
        "map": "lasa_dun03",
        "name": "Fruit Pom Spider",
        "level": 150,
        "normalExp": 8809,
        "normalJobExp": 8954,
        "eventExp": 26427,
        "eventJobExp": 26862
      },
      {
        "sourceMap": "tur_d04_i",
        "sourceName": "Ominous Permeter",
        "map": "tur_d04_i",
        "name": "Ominous Permeter",
        "level": 157,
        "normalExp": 50806,
        "normalJobExp": 41661,
        "eventExp": 152418,
        "eventJobExp": 124983
      },
      {
        "sourceMap": "tur_d04_i",
        "sourceName": "Ominous Freezer",
        "map": "tur_d04_i",
        "name": "Ominous Freezer",
        "level": 159,
        "normalExp": 54892,
        "normalJobExp": 43913,
        "eventExp": 164676,
        "eventJobExp": 131739
      },
      {
        "sourceMap": "tur_d04_i",
        "sourceName": "Ominous Assaulter",
        "map": "tur_d04_i",
        "name": "Ominous Assaulter",
        "level": 160,
        "normalExp": 54213,
        "normalJobExp": 48375,
        "eventExp": 162639,
        "eventJobExp": 145125
      },
      {
        "sourceMap": "tur_d04_i",
        "sourceName": "Ominous Solider",
        "map": "tur_d04_i",
        "name": "Ominous Solider",
        "level": 161,
        "normalExp": 59190,
        "normalJobExp": 49128,
        "eventExp": 177570,
        "eventJobExp": 147384
      },
      {
        "sourceMap": "tur_d04_i",
        "sourceName": "Ominous Heater",
        "map": "tur_d04_i",
        "name": "Ominous Heater",
        "level": 162,
        "normalExp": 52699,
        "normalJobExp": 44794,
        "eventExp": 158097,
        "eventJobExp": 134382
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Andre Larva",
        "map": "ant_d02_i",
        "name": "Diligent Andre Larva",
        "level": 164,
        "normalExp": 64798,
        "normalJobExp": 46871,
        "eventExp": 194394,
        "eventJobExp": 140613
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Mushy Ant Egg",
        "map": "ant_d02_i",
        "name": "Mushy Ant Egg",
        "level": 164,
        "normalExp": 34992,
        "normalJobExp": 23555,
        "eventExp": 104976,
        "eventJobExp": 70665
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Intrepid Familiar",
        "map": "ant_d02_i",
        "name": "Intrepid Familiar",
        "level": 166,
        "normalExp": 79844,
        "normalJobExp": 60180,
        "eventExp": 239532,
        "eventJobExp": 180540
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Andre",
        "map": "ant_d02_i",
        "name": "Diligent Andre",
        "level": 167,
        "normalExp": 96141,
        "normalJobExp": 67298,
        "eventExp": 288423,
        "eventJobExp": 201894,
        "keepBase": true,
        "note": "GGT ต่างรอบให้ Normal ต่างกัน ใช้ Event ตามภาพและคงฐาน 80,476"
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Deniro",
        "map": "ant_d02_i",
        "name": "Diligent Deniro",
        "level": 167,
        "normalExp": 81114,
        "normalJobExp": 61044,
        "eventExp": 243342,
        "eventJobExp": 183132
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Piere",
        "map": "ant_d02_i",
        "name": "Diligent Piere",
        "level": 167,
        "normalExp": 82688,
        "normalJobExp": 60487,
        "eventExp": 248064,
        "eventJobExp": 181461
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Intrepid Giearth",
        "map": "ant_d02_i",
        "name": "Intrepid Giearth",
        "level": 168,
        "normalExp": 81566,
        "normalJobExp": 61655,
        "eventExp": 244698,
        "eventJobExp": 184965
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Soldier Andre",
        "map": "ant_d02_i",
        "name": "Diligent Soldier Andre",
        "level": 169,
        "normalExp": 83348,
        "normalJobExp": 62487,
        "eventExp": 250044,
        "eventJobExp": 187461
      },
      {
        "sourceMap": "ant_d02_i",
        "sourceName": "Diligent Vitata",
        "map": "ant_d02_i",
        "name": "Diligent Vitata",
        "level": 169,
        "normalExp": 83348,
        "normalJobExp": 62487,
        "eventExp": 250044,
        "eventJobExp": 187461
      },
      {
        "sourceMap": "gw_fild02",
        "sourceName": "Ashring",
        "map": "gw_fild02",
        "name": "Ashring",
        "level": 185,
        "normalExp": 168894,
        "normalJobExp": 118226,
        "eventExp": 506682,
        "eventJobExp": 354678
      },
      {
        "sourceMap": "gw_fild02",
        "sourceName": "Tumblering",
        "map": "gw_fild02",
        "name": "Tumblering",
        "level": 185,
        "normalExp": 157449,
        "normalJobExp": 110214,
        "eventExp": 472347,
        "eventJobExp": 330642
      },
      {
        "sourceMap": "gw_fild02",
        "sourceName": "Phantom Wolf",
        "map": "gw_fild02",
        "name": "Phantom Wolf",
        "level": 186,
        "normalExp": 170250,
        "normalJobExp": 119175,
        "eventExp": 510750,
        "eventJobExp": 357525
      },
      {
        "sourceMap": "gw_fild02",
        "sourceName": "Grey Wolf",
        "map": "gw_fild02",
        "name": "Grey Wolf",
        "level": 187,
        "normalExp": 171399,
        "normalJobExp": 119979,
        "eventExp": 514197,
        "eventJobExp": 359937
      },
      {
        "sourceMap": "gw_fild02",
        "sourceName": "Firewind Kite",
        "map": "gw_fild02",
        "name": "Firewind Kite",
        "level": 188,
        "normalExp": 171968,
        "normalJobExp": 120378,
        "eventExp": 515904,
        "eventJobExp": 361134
      },
      {
        "sourceMap": "iz_d05_i",
        "sourceName": "Abysmal Phen",
        "map": "iz_d05_i",
        "name": "Abysmal Phen",
        "level": 199,
        "normalExp": 193144,
        "normalJobExp": 135201,
        "eventExp": 579432,
        "eventJobExp": 405603
      },
      {
        "sourceMap": "iz_d05_i",
        "sourceName": "Abysmal Sedora",
        "map": "iz_d05_i",
        "name": "Abysmal Sedora",
        "level": 199,
        "normalExp": 191676,
        "normalJobExp": 134173,
        "eventExp": 575028,
        "eventJobExp": 402519
      },
      {
        "sourceMap": "iz_d05_i",
        "sourceName": "Abysmal Swordfish",
        "map": "iz_d05_i",
        "name": "Abysmal Swordfish",
        "level": 199,
        "normalExp": 199827,
        "normalJobExp": 139879,
        "eventExp": 599481,
        "eventJobExp": 419637
      },
      {
        "sourceMap": "iz_d05_i",
        "sourceName": "Abysmal Strouf",
        "map": "iz_d05_i",
        "name": "Abysmal Strouf",
        "level": 201,
        "normalExp": 197828,
        "normalJobExp": 138480,
        "eventExp": 593484,
        "eventJobExp": 415440
      },
      {
        "sourceMap": "iz_d05_i",
        "sourceName": "Abysmal King Dramoh",
        "map": "iz_d05_i",
        "name": "Abysmal King Dramoh",
        "level": 205,
        "normalExp": 207713,
        "normalJobExp": 145399,
        "eventExp": 623139,
        "eventJobExp": 436197
      },
      {
        "sourceMap": "nif_dun01",
        "sourceName": "Ghost Cube",
        "map": "nif_dun01",
        "name": "Ghost Cube",
        "level": 213,
        "normalExp": 261542,
        "normalJobExp": 183079,
        "eventExp": 784626,
        "eventJobExp": 549237
      },
      {
        "sourceMap": "nif_dun01",
        "sourceName": "Lude Gal",
        "map": "nif_dun01",
        "name": "Lude Gal",
        "level": 213,
        "normalExp": 259877,
        "normalJobExp": 181914,
        "eventExp": 779631,
        "eventJobExp": 545742
      },
      {
        "sourceMap": "nif_dun01",
        "sourceName": "Brutal Murderer",
        "map": "nif_dun01",
        "name": "Brutal Murderer",
        "level": 214,
        "normalExp": 269952,
        "normalJobExp": 188966,
        "eventExp": 809856,
        "eventJobExp": 566898
      },
      {
        "sourceMap": "nif_dun01",
        "sourceName": "Gan Ceann",
        "map": "nif_dun01",
        "name": "Gan Ceann",
        "level": 215,
        "normalExp": 267854,
        "normalJobExp": 188128,
        "eventExp": 803562,
        "eventJobExp": 564384
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Amitera",
        "map": "amicitia1",
        "name": "Amitera",
        "level": 227,
        "normalExp": 297411,
        "normalJobExp": 208188,
        "eventExp": 594822,
        "eventJobExp": 416376
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Litus",
        "map": "amicitia1",
        "name": "Litus",
        "level": 228,
        "normalExp": 294168,
        "normalJobExp": 205918,
        "eventExp": 588336,
        "eventJobExp": 411836
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Fillia",
        "map": "amicitia1",
        "name": "Fillia",
        "level": 229,
        "normalExp": 293478,
        "normalJobExp": 205435,
        "eventExp": 586956,
        "eventJobExp": 410870
      },
      {
        "sourceMap": "amicitia1",
        "sourceName": "Vanilaqus",
        "map": "amicitia1",
        "name": "Vanilaqus",
        "level": 230,
        "normalExp": 296635,
        "normalJobExp": 207645,
        "eventExp": 593270,
        "eventJobExp": 415290
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Lavaeter",
        "map": "amicitia2",
        "name": "Lavaeter",
        "level": 243,
        "normalExp": 317899,
        "normalJobExp": 222529,
        "eventExp": 635798,
        "eventJobExp": 445058
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Fulgor",
        "map": "amicitia2",
        "name": "Fulgor",
        "level": 244,
        "normalExp": 314774,
        "normalJobExp": 220342,
        "eventExp": 629548,
        "eventJobExp": 440684
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Galensis",
        "map": "amicitia2",
        "name": "Galensis",
        "level": 244,
        "normalExp": 316687,
        "normalJobExp": 221681,
        "eventExp": 633374,
        "eventJobExp": 443362
      },
      {
        "sourceMap": "amicitia2",
        "sourceName": "Napeo",
        "map": "amicitia2",
        "name": "Napeo",
        "level": 244,
        "normalExp": 315666,
        "normalJobExp": 220966,
        "eventExp": 631332,
        "eventJobExp": 441932
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glcier Centipede",
        "map": "bl_ice",
        "name": "Centipede of Iceberg",
        "level": 252,
        "normalExp": 1316733,
        "normalJobExp": 921254,
        "eventExp": 2633466,
        "eventJobExp": 1842508
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Ice Titan",
        "map": "bl_ice",
        "name": "Glacier Ice Titan",
        "level": 252,
        "normalExp": 1326340,
        "normalJobExp": 922895,
        "eventExp": 2652680,
        "eventJobExp": 1845790
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Siroma",
        "map": "bl_ice",
        "name": "Glacier Siroma",
        "level": 252,
        "normalExp": 1317588,
        "normalJobExp": 920009,
        "eventExp": 2635176,
        "eventJobExp": 1840018
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Aqua Elemental",
        "map": "bl_ice",
        "name": "Glacier Aqua Elemental",
        "level": 253,
        "normalExp": 1338947,
        "normalJobExp": 936796,
        "eventExp": 2677894,
        "eventJobExp": 1873592
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Angelgolt",
        "map": "bl_ice",
        "name": "Angelgolt of Iceberg",
        "level": 254,
        "normalExp": 1380517,
        "normalJobExp": 966362,
        "eventExp": 2761034,
        "eventJobExp": 1932724
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Snowier",
        "map": "bl_ice",
        "name": "Glacier Snowier",
        "level": 254,
        "normalExp": 1359180,
        "normalJobExp": 951426,
        "eventExp": 2718360,
        "eventJobExp": 1902852
      },
      {
        "sourceMap": "bl_ice",
        "sourceName": "Glacier Rhyncho",
        "map": "bl_ice",
        "name": "Glacier Rhyncho",
        "level": 255,
        "normalExp": 1338947,
        "normalJobExp": 936796,
        "eventExp": 2677894,
        "eventJobExp": 1873592,
        "keepBase": true,
        "note": "Normal และ Event ในภาพซ้ำกับ Glacier Aqua Elemental ใช้ Event ตามภาพ รอตรวจในเกม"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadsera",
        "map": "ra_pol01",
        "name": "Deadsera",
        "level": 262,
        "normalExp": 1991786,
        "normalJobExp": 1673100,
        "eventExp": 3983572,
        "eventJobExp": 3346200,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Hardrock Titan",
        "map": "ra_pol01",
        "name": "Hardrock Titan",
        "level": 263,
        "normalExp": 2047686,
        "normalJobExp": 1711456,
        "eventExp": 4095372,
        "eventJobExp": 3422912,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Deadween",
        "map": "ra_pol01",
        "name": "Deadween",
        "level": 264,
        "normalExp": 2108388,
        "normalJobExp": 1771046,
        "eventExp": 4216776,
        "eventJobExp": 3542092,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "ra_pol01",
        "sourceName": "Burning Night",
        "map": "ra_pol01",
        "name": "Burning Night",
        "level": 265,
        "normalExp": 2130856,
        "normalJobExp": 1780970,
        "eventExp": 4261712,
        "eventJobExp": 3561940,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "mjo_wst01",
        "sourceName": "Punch Bug",
        "map": "mjo_wst01",
        "name": "Punch Bug",
        "level": 262,
        "normalExp": 1998460,
        "normalJobExp": 1670312,
        "eventExp": 3996920,
        "eventJobExp": 3340624,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "mjo_wst01",
        "sourceName": "Dispol",
        "map": "mjo_wst01",
        "name": "Dispol",
        "level": 263,
        "normalExp": 2078566,
        "normalJobExp": 1745126,
        "eventExp": 4157132,
        "eventJobExp": 3490252,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "mjo_wst01",
        "sourceName": "Aferde",
        "map": "mjo_wst01",
        "name": "Aferde",
        "level": 264,
        "normalExp": 2055414,
        "normalJobExp": 1726548,
        "eventExp": 4110828,
        "eventJobExp": 3453096,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      },
      {
        "sourceMap": "mjo_wst01",
        "sourceName": "Timbers",
        "map": "mjo_wst01",
        "name": "Timbers",
        "level": 265,
        "normalExp": 2087988,
        "normalJobExp": 1753910,
        "eventExp": 4175976,
        "eventJobExp": 3507820,
        "keepBase": true,
        "note": "Normal ในภาพเป็นสองเท่าของฐานเดิม ใช้ Event ตามภาพและคงฐาน No event จนกว่าจะยืนยันในเกม"
      }
    ],
    "amountMaps": [
      "gw_fild01",
      "mag_dun03",
      "nif_dun01"
    ],
    "label": "EXP Event"
  }
];

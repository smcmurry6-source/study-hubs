// every material is a ramp from deep shadow to highlight; shadows lean violet, lights lean warm
module.exports = {
 ENAMEL:1,ENAMEL2:2,TEAL:3,CREAM:4,WOOD:5,WOODD:6,BRASS:7,STEEL:8,INK:9,WHITE:10,PINK:11,MOUTH:12,GLASS:13,LEATHER:14,SLIME:15,BELLY:16,SPOT:17,MOSS:18,LEAF:19,STONE:20,CORAL:21,EYEW:22,TOOTHY:23,GUM:24,GUMD:25,TUFT:26,CAPR:27,CAPT:28,ROPE:29,AMBERG:30,PATH:31,SNOW:32,WALLW:33,WALLB:34,WALLG:35,WALLR:36,FLOORW:37,TILE:38,TILEB:39,PINE:40,BARK:41,ASPH:42,BRICK:43,BLUEG:44,CLOTH1:45,SKIN1:46,HAIR:47,PAPER:48,CATF:49,RUG:50,FLOW:51,LILAC:52,WATER:53,SKIN2:54,SKIN3:55,CLOTH2:56,BONE:57,
 RAMPS:{
 1:['#443a6e','#6d5f97','#9b8bb6','#c5b6cd','#e5dadd','#f8f0e8','#fffcf4','#ffffff'],2:['#3c2f58','#5c4a74','#84708f','#a894a5','#c9b7b6','#e2d3c6','#f2e7d6','#fff8ea'],
 3:['#0d2a3a','#12424d','#176160','#218474','#36a789','#5fc7a0','#96e2bd','#d2f7dc'],4:['#5b3a4e','#8a5c62','#b98a7a','#dcb797','#f1d8b2','#fbebcc','#fff7e2','#ffffff'],
 5:['#2a1528','#48243a','#6d3a45','#93564f','#b8775b','#d79d6d','#edc48b','#fbe4b2'],6:['#1d0f22','#331a30','#4d2839','#6b3b44','#88524f','#a56e5d','#c39073','#dfb48f'],
 7:['#3d1c30','#6d3338','#a0553a','#cd8240','#eaae4d','#fbd36b','#ffec9c','#fffbdb'],8:['#1d2340','#343f63','#526488','#7a90ad','#a5bbcd','#cbdde5','#eaf6f6','#ffffff'],
 9:['#120a1e','#1a1029','#231735','#302143','#443056','#5e4670','#80668f','#a88fb3'],10:['#b9aec9','#d3c9dc','#e8e1ec','#f6f2f6','#ffffff','#ffffff','#ffffff','#ffffff'],
 11:['#7b3350','#a94e63','#d06f77','#ec918b','#f9ada0','#ffc7b5','#ffdccb','#fff0e2'],12:['#2b0d23','#451530','#66203d','#8c304a','#b34657','#d36467','#ea8a80','#fab4a2'],
 13:['#1b2b52','#2a4a7c','#3f73a8','#61a0cb','#8fc9e4','#bfe6f3','#e4f8fb','#ffffff'],14:['#2b1426','#4c2433','#75393b','#9d5641','#c17a4c','#dea162','#f2c988','#ffe9bd'],
 15:['#0d2b36','#12474a','#1c6a55','#35905a','#5fb45e','#93d469','#c7ec85','#f2fcb8'],16:['#1b3f42','#2a6454','#4a8b61','#77b06c','#a7d07b','#d0e793','#ecf6b8','#fdffe2'],
 17:['#0a2230','#0f3a42','#16574c','#267551','#439456','#6db25d','#9dcd70','#cfe694'],18:['#102a2c','#1b4738','#2f6640','#4e8645','#77a44c','#a5c259','#d0dc77','#f1f2a8'],
 19:['#0f3035','#175043','#257549','#449a4c','#76bd54','#acdb69','#d9f08f','#f7ffcc'],20:['#33263f','#544158','#7a616a','#a08578','#c2a98a','#ddcaa3','#f1e6c4','#fffbe8'],
 21:['#401333','#74203f','#a83547','#d5534f','#f07a62','#ffa381','#ffc9a6','#ffecd2'],22:['#6b5578','#9a8296','#c7b1b0','#e8d8c6','#fbf0d9','#fffaea','#ffffff','#ffffff'],
 23:['#6c4f5e','#987474','#c49f8a','#e4c7a3','#f7e4bd','#fff4d6','#fffceb','#ffffff'],24:['#2e1032','#521c42','#7c2d53','#a84664','#cd6777','#e88e8f','#f9b6a9','#ffdcc8'],
 25:['#220b2a','#3a1438','#571f47','#762f55','#964565','#b46077','#cf818c','#e6a7a5'],26:['#421638','#6f244b','#9f3a5c','#cb5a6c','#e9827e','#fbac96','#ffd0b2','#fff0d6'],
 27:['#3e1031','#701b3b','#a62c42','#d64a48','#f27557','#ffa06d','#ffca92','#fff0c8'],28:['#122548','#1b4069','#266387','#3c8ba1','#61b3b5','#92d5c7','#c5efda','#f0fff0'],
 29:['#2f1a2e','#51303c','#7a4e4a','#a37458','#c89d6b','#e4c485','#f6e2ab','#fffad8'],30:['#8a3b2e','#c2632f','#ee9238','#ffbb4d','#ffd977','#ffeeaa','#fffbd9','#ffffff'],
 31:['#38243f','#5b4058','#836471','#aa8a88','#cbafa0','#e4d0b8','#f5e9d2','#fffbee'],32:['#3c4784','#5d6fad','#8398cf','#abc0e6','#cfdef5','#e8f1fc','#f8fcff','#ffffff'],
 33:['#4a2338','#7a3f45','#a96350','#d08b60','#eab37a','#f8d49b','#ffebc2','#fff9e4'],34:['#1f2450','#303c74','#455997','#617cb6','#86a3d0','#afc8e5','#d6e7f4','#f4fcff'],
 35:['#163640','#23554f','#377a63','#569f79','#82c093','#b0dab0','#d8efcf','#f6ffee'],36:['#431a3b','#702b4b','#a04559','#c96867','#e59079','#f7b893','#ffdcb7','#fff5de'],
 37:['#311a30','#54303f','#7d4b4a','#a46a54','#c78f64','#e2b57c','#f4d79d','#fff3cc'],38:['#45446e','#6a6c92','#9296b2','#b6bccd','#d5dbe2','#ebf0f0','#fafdf8','#ffffff'],
 39:['#28305c','#3f4d7e','#5d709f','#8296bb','#a9bbd3','#cedbe7','#ebf3f7','#ffffff'],40:['#0d2440','#143c52','#1f585c','#317763','#4f966a','#79b476','#a9d08d','#dbeab4'],
 41:['#1f1230','#38203e','#573349','#784c54','#98695f','#b68b70','#d2b089','#ebd6ad'],42:['#1c1d40','#2b2f5b','#3f4776','#58638f','#7682a7','#97a4be','#bcc7d5','#e3eaee'],
 43:['#33142f','#58233f','#81384a','#a75353','#c6735e','#df9870','#f1c08c','#ffe6b8'],44:['#142a58','#1f4a88','#2f74b8','#4fa3dc','#7fcaf0','#b3e6fa','#e0f8ff','#ffffff'],
 45:['#401333','#74203f','#a83547','#d5534f','#f07a62','#ffa381','#ffc9a6','#ffecd2'],46:['#5a2a3e','#8b4a4c','#b9705c','#de9b74','#f4c093','#ffdcb3','#fff0d3','#fffaec'],
 47:['#1a0f22','#2e1a30','#472a3d','#643f49','#845954','#a47862','#c49e7a','#e2c89e'],48:['#5d4a66','#8b7682','#b8a59b','#dacbb4','#f0e6cd','#fbf5e2','#fffdf3','#ffffff'],
 49:['#45202f','#7a3b35','#af5e3a','#da8745','#f5b05c','#ffd282','#ffebb4','#fffbe4'],50:['#3a1638','#64234a','#93365a','#bf5167','#df7676','#f3a18c','#ffcba9','#ffeed0'],
 51:['#5b2350','#8d3a6b','#bd5a83','#e18198','#f7abad','#ffcfc4','#ffeadd','#ffffff'],52:['#2d2358','#48397c','#68559f','#8c78bd','#b19fd5','#d2c5e8','#ece5f6','#ffffff'],
 53:['#2a1240','#43205c','#613575','#83508c','#a873a3','#cd9dbb','#eccbd4','#ffeef0'],54:['#3c1c34','#623540','#8d5548','#b47a57','#d49f6f','#ecc491','#fbe3bb','#fff8e2'],
 55:['#25122a','#40212f','#613638','#845142','#a77052','#c6946c','#e1bb92','#f5e0c0'],56:['#161f4a','#243a72','#38599a','#567fbd','#80a6d8','#adcbec','#d8eaf8','#f8ffff'],58:['#260a2e','#4a1238','#7c1d3f','#b03343','#dd5a48','#f58c58','#ffc07c','#ffeebb'],59:['#3d1838','#6e2b48','#a5484f','#d2705a','#efa06c','#fdc98c','#ffe6b4','#fffbe2'],60:['#1c0726','#380c30','#5e1538','#8a2440','#b83e46','#dc684e','#f39a62','#ffcf90'],61:['#141a48','#22356f','#335a98','#4b86ba','#72b2d3','#a3d7e5','#d2f0f0','#f8ffff'],62:['#26346a','#3d5a92','#5c86b5','#83afd0','#acd1e4','#d0e9f0','#ecfaf8','#ffffff'],63:['#101440','#1a2a60','#284882','#3a6ca2','#5895c0','#85bcd8','#b6dde8','#e6f8f4'],57:['#4b3a5a','#77627c','#a5909a','#ccb9b3','#e9dbca','#f9f0df','#fffbf0','#ffffff'],
 // Enamel Heights. 99 Mutans, 100 its spots, 101 Lacto, 102 its spots, 103 Gremlin, 104 its spots, 105 White Spot, 106 its cracks, 107 The Cavity where it's soft, 108 the dentin in it; 109-111 healed snow, crystal and rock, 78 and 79 the same places while they're sore
 99:['#3a2a14','#6b4a1a','#a37420','#d6a32c','#f5cd45','#ffe676','#fff6b0','#fffdea'],100:['#3a1a1c','#6e2e20','#a84e24','#dc7a2e','#f8a548','#ffcb78','#ffe8b0','#fff8e2'],
 101:['#2a2352','#443a80','#6a5fb0','#9389d4','#bcb3ec','#dcd6f8','#f2effd','#ffffff'],102:['#1e1846','#33296e','#514396','#7566bc','#9d8fda','#c4baef','#e6e0fa','#ffffff'],
 103:['#0c2438','#134458','#1b6c78','#2c9790','#54bfa2','#8bdfb4','#c6f5cd','#f2fff0'],104:['#081a30','#0d3148','#144f62','#1e737a','#38978c','#68b9a0','#a4dcbc','#dcf6e0'],
 105:['#5a5c80','#8486a6','#abadc6','#cccde0','#e4e4f0','#f3f3f9','#fcfcff','#ffffff'],106:['#34365c','#50537e','#7276a0','#969bbe','#b9bed8','#d6daea','#eceff7','#ffffff'],
 107:['#2a2036','#48384e','#6c5764','#927a7c','#b59e94','#d2c0ae','#eaddca','#fbf5e6'],108:['#3a1a24','#6a3028','#9c5030','#c9783e','#e8a254','#f9c87c','#ffe6b0','#fff8e0'],
 109:['#46509c','#6a7cc4','#94aae2','#bfd0f5','#e2e6fc','#f8effb','#fff8f6','#ffffff'],110:['#1c3a80','#2a63b4','#3f95d8','#62c2ee','#94e2f8','#c4f4fc','#ecfdff','#ffffff'],111:['#28245c','#3d3f8a','#5865b4','#7b90d4','#a4b9ea','#cbdaf6','#ebf2fc','#ffffff'],
 78:['#2c3358','#434c74','#606a90','#808aac','#a2abc4','#c0c7d8','#dce0ea','#f4f5f9'],79:['#18223e','#26365a','#395078','#527094','#7290ae','#98b0c6','#c2d0de','#ecf0f5'],
 // 64 and up: a region's own, up to 12 each. A sprite can't be baked in one (its number is stored in 6 bits): it's baked in a shared one and swapped as it's drawn
 // Gumwood. 64-66 Trep, 67 Fuso, 68-70 the one with the crown, 71 the red Trep, 72 Tanny, 73 Old Calculus, 74 him angry; 75-77 healed gum, bank and grass
 64:['#1c1240','#33226b','#54399a','#7a5cc4','#a384e0','#c8aef2','#e6d6fb','#fff8ff'],65:['#4a2a5c','#7c4a80','#b073a0','#d99dbb','#f3c5d0','#fde3e2','#fff4f0','#ffffff'],66:['#2c0e3e','#541a5e','#832a78','#b44490','#dc6aa6','#f598bd','#ffc8d6','#ffeef0'],
 67:['#3a1628','#6b2a31','#a24a32','#d2752f','#f0a03c','#fdc961','#ffe79c','#fffbdc'],68:['#2a0620','#560c34','#8c1640','#c02a45','#e4514c','#f98a64','#ffc091','#fff0cc'],69:['#4a1a34','#7e3446','#b75d55','#e08f6c','#f7bd88','#ffe0ae','#fff3d4','#fffdf2'],70:['#1e0420','#40082e','#6c0f3a','#9a1d40','#c73c46','#e86a55','#fca076','#ffd6a8'],
 71:['#2c0a30','#5a1446','#94215a','#cc3b68','#ee6878','#ff9c92','#ffcdb8','#fff2e4'],72:['#2a1238','#4c2050','#783866','#a85a78','#d0838a','#eeb0a2','#fdd8c2','#fff6ea'],73:['#2e2038','#54404a','#85684f','#b5965c','#d8be78','#eedd9f','#faf2cb','#fffdee'],74:['#2e0f2c','#5e2234','#96443a','#c86f43','#eb9f58','#fbcb80','#ffeab5','#fffbe6'],
 75:['#4a1a3a','#7e3450','#b85a6c','#e08688','#f6afa6','#ffd0c2','#ffe8dc','#fff8f2'],76:['#32143a','#562448','#823c58','#ac5a68','#d0807e','#ecaa9c','#fcd2c0','#fff0e4'],77:['#143a38','#1f5c48','#35875a','#5cb26c','#90d482','#c2ec9f','#e6f9c6','#fbffe8'],
 // The Canals. 112 the Old Lodger, 113 its spots; 114 the quay and 115 the water while they're sore; 116-118 healed stone, water and brick. The other four germs wear ramps there already are
 112:['#1a1c30','#2e3040','#4a4a48','#6b6a4e','#8f8d5c','#b5b276','#d9d7a0','#f6f4d2'],113:['#121428','#201f34','#363340','#524c48','#746a54','#998c68','#c2b48c','#ece0bc'],
 114:['#1d1c36','#2f2e4e','#474667','#64637f','#858497','#a8a7b2','#cccbd0','#f0eff0'],115:['#10141e','#1b2428','#2b3a30','#435538','#637346','#8a955c','#b8be84','#e8eabc'],
 116:['#2a2858','#454684','#666cae','#8e98cf','#b7c3e6','#d9e1f4','#f1f3fb','#ffffff'],117:['#0a2450','#0f3f70','#17638f','#2690ac','#4cbcc2','#8adfd4','#c6f5e6','#f6fffa'],118:['#3a1a48','#6a2c5c','#9c476a','#cb6c76','#ee9a86','#ffc4a2','#ffe4c8','#fff8ea'],
 // Bridgeworks. 121 Bruxa, 122 its spots; 119 the porcelain while it's sore (its tarnish is 91, its water 115), 120 and healed. The other four germs wear ramps there already are
 121:['#1c1638','#382659','#5f3d7a','#8d5a93','#b981a6','#dcadb8','#f5dacb','#fff8ea'],122:['#160f2e','#2b1b48','#4a2c63','#70427c','#996291','#c28ba8','#e6bcc2','#fce8dc'],119:['#1f1a26','#382f3a','#584b4d','#7b6b62','#a08e78','#c3b393','#e1d6b8','#f7f1de'],120:['#5a3f66','#8f6a86','#c59aa0','#ebc5b4','#fbe2c8','#fff3de','#fffcf2','#ffffff'],
 // the practice's outdoors (world/yard.js). 80 and 81 the lawn in spring, 82 and 83 in summer, 84 and 85 in fall; 86 blossom and 87 the deeper of it; 88 orange, 89 red, 90 yellow and 91 brown leaves; 92 summer leaves and 93 their light; 94 the sea by day, 95 ice; 96 a wet street; 97 a window by day and 98 at dusk
 80:['#163a3c','#235c49','#3b8550','#63ab55','#93cb62','#bfe27c','#e2f3a4','#fafbd4'],81:['#15383f','#20574c','#357d54','#58a259','#86c365','#b2dc7c','#dbf0a2','#f8fad2'],
 82:['#11333b','#1a5046','#2b744b','#489550','#72b356','#a1cd67','#d0e58c','#f4f7c4'],83:['#10313c','#184c48','#286e4d','#428f52','#6aad58','#98c868','#c8e08a','#f1f5c0'],
 84:['#1f2f3c','#36503f','#5c7542','#8a9a47','#b5b752','#d8d06e','#f0e79c','#fffad4'],85:['#2a2f3a','#4a4e40','#767043','#a39447','#c9b354','#e5cf74','#f7e6a2','#fffad8'],
 86:['#5a2a58','#8a4474','#bb678f','#e08fa9','#f7b7c1','#ffd6d6','#ffece6','#ffffff'],87:['#4c1c50','#7c3068','#b04a80','#d86c94','#f293ab','#ffbcc4','#ffdcd8','#fff6ee'],
 88:['#45183a','#772d3c','#ad4b39','#db7038','#f59a48','#ffc168','#ffe296','#fff7cc'],89:['#3a1236','#681e3e','#9c2f40','#cb4a42','#ea7150','#fb9f6e','#ffcb99','#ffefcc'],90:['#4a2a3a','#7e4e3c','#b27c3c','#dea944','#f7cf5c','#ffe883','#fff6b4','#fffde0'],91:['#2e1a30','#50303a','#7a4c40','#a26c4a','#c59159','#deb574','#f2d69c','#fff2cc'],
 92:['#0f2f38','#174b44','#246c49','#3b8c4c','#62aa50','#94c75c','#c7e07e','#f0f4b8'],93:['#134040','#1e6048','#32844c','#54a44e','#82c258','#b2da6c','#dcee96','#f8f9cc'],
 // The Red Line. 123 the wall of the pipe and 125 the carpet while they're sore, 124 and 126 healed; 127 the Storm's iron
 123:['#1c0a22','#34122f','#52203c','#733247','#954a54','#b56a68','#d39486','#efc8ae'],124:['#360c36','#641a4a','#962c56','#c84562','#ec6e72','#ff9d8e','#ffcbb4','#fff0dd'],125:['#1d1426','#33223a','#4d3549','#6b4c58','#8c6a6a','#ad8d84','#cdb3a4','#ebdccb'],
 126:['#38092a','#6a1030','#a21e36','#d63a3c','#f76a46','#ffa05a','#ffd07e','#fff2c0'],127:['#0a0d24','#141c3e','#22305c','#365083','#5b7fb4','#8cb4dc','#c4e2f8','#ffffff'],
 97:['#2f6ea6','#4a8fc2','#6bb0d8','#90cbe6','#b4e0ef','#d2eff5','#ecfafa','#ffffff'],98:['#5a4a86','#8a5f92','#c07c90','#ea9f86','#ffc48a','#ffdca2','#fff0c4','#fffae6'],
 94:['#123058','#1c4a7c','#2a699c','#4089b6','#64a9c9','#93c8d9','#c6e4e9','#f4fcfa'],95:['#4a5c94','#6c84b6','#92abd2','#b8cee6','#d6e6f3','#ebf5fb','#fafdff','#ffffff'],96:['#181a3a','#262b56','#38406e','#50597f','#6f7a98','#949fb4','#c0cad6','#eef3f4']
}
};

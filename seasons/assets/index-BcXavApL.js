var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=[{id:`kitaterao-window-3d`,axes:{season:`summer`,weather:`clear`,time:`noon`},label:`北寺尾の窓辺、立体の街`,desc:`本物の3Dで組んだ坂の街を、窓から見下ろす。電柱が遠近に伸び、雲が流れる立体の眺め。`,status:`ready`,render:`town3d`,palette:{early:{skyTop:`#86b6e6`,skyMid:`#c0dcf0`,horizon:`#eef0e0`,sunGlow:`#fff6e2`,dropTint:`#3c5c32`},late:{skyTop:`#6e9cd2`,skyMid:`#b4d0e8`,horizon:`#f6dcae`,sunGlow:`#ffe8c2`,dropTint:`#36542e`}},driftPeriod:300,phenomena:{},sounds:[{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.4,loop:!0,dayFade:`out`},{id:`suzumushi`,label:`鈴虫`,src:`audio/kitaterao-window-3d-night/suzumushi.mp3`,gain:.26,loop:!0,swell:!0,dayFade:`in`},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.07,loop:!0}]},{id:`kitaterao-window-3d-sunset`,axes:{season:`summer`,weather:`clear`,time:`dusk`},label:`北寺尾の窓辺、立体の街（夕焼け）`,desc:`坂の街が夕陽に染まる立体の眺め。窓や商店が灯りはじめ、高く飛べば雲海が茜金に燃える。`,status:`ready`,render:`town3d`,palette:{early:{skyTop:`#8e86b8`,skyMid:`#bb95a4`,horizon:`#f2a368`,sunGlow:`#ffcf8a`,dropTint:`#3a4a30`},late:{skyTop:`#3a4072`,skyMid:`#7e6690`,horizon:`#e8895a`,sunGlow:`#ffba6a`,dropTint:`#32402a`}},driftPeriod:300,phenomena:{},sounds:[{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.4,loop:!0,dayFade:`out`},{id:`suzumushi`,label:`鈴虫`,src:`audio/kitaterao-window-3d-night/suzumushi.mp3`,gain:.26,loop:!0,swell:!0,dayFade:`in`},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.07,loop:!0}]},{id:`kitaterao-window-3d-rain`,axes:{season:`summer`,weather:`rain`,time:`dusk`},label:`北寺尾の窓辺、立体の街（夏の雨）`,desc:`坂の街に夏の雨が降る夕暮れ。雨筋がけむり、濡れた路面が灯りを照り返す。歩いて降りれば雨の路地、ヒグラシが遠くで鳴く。`,status:`ready`,render:`town3d`,town3dWeather:`rain`,palette:{early:{skyTop:`#8c8b9a`,skyMid:`#9c9298`,horizon:`#c2a492`,sunGlow:`#d6c2aa`,dropTint:`#36422c`},late:{skyTop:`#4a4c66`,skyMid:`#76707e`,horizon:`#c08866`,sunGlow:`#e2b488`,dropTint:`#2e3a26`}},driftPeriod:300,phenomena:{},sounds:[{id:`rain`,label:`雨`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.5,loop:!0},{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.28,loop:!0}]},{id:`kitaterao-window-3d-rain-night`,axes:{season:`summer`,weather:`rain`,time:`night`},label:`北寺尾の窓辺、立体の街（雨の夜）`,desc:`坂の街に夜の雨が降る。灯る窓が雨に滲み、濡れた路面が灯りを照り返す。遠くで雷が光り、歩いて降りれば静かな雨の路地。`,status:`ready`,render:`town3d`,town3dWeather:`rain`,palette:{early:{skyTop:`#141a2e`,skyMid:`#23293f`,horizon:`#352d3e`,sunGlow:`#ffd79a`,dropTint:`#131c17`},late:{skyTop:`#0e1322`,skyMid:`#1b2238`,horizon:`#2a2336`,sunGlow:`#ffcf90`,dropTint:`#101610`}},driftPeriod:320,phenomena:{},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.6,loop:!0},{id:`thunder`,label:`遠雷`,src:`audio/summer-rain-dusk/thunder.mp3`,gain:.4,loop:!1,interval:[26,60],cue:`thunder`},{id:`wind`,label:`夜風`,src:`audio/winter-snow-night/wind.mp3`,gain:.08,loop:!0}]},{id:`kitaterao-window-3d-night`,axes:{season:`summer`,weather:`clear`,time:`night`},label:`北寺尾の窓辺、立体の街（夜）`,desc:`本物の3Dの坂の街を窓から見下ろす夜景。灯る窓・ネオン・車のライトが闇に瞬く。`,status:`ready`,render:`town3d`,palette:{early:{skyTop:`#0d1228`,skyMid:`#1c2444`,horizon:`#33283f`,sunGlow:`#ffd79a`,dropTint:`#141d18`},late:{skyTop:`#090d20`,skyMid:`#161d3a`,horizon:`#2a2236`,sunGlow:`#ffcf90`,dropTint:`#101610`}},driftPeriod:320,phenomena:{},sounds:[{id:`mushi`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.34,loop:!0,swell:!0,pan:-.26},{id:`suzumushi`,label:`鈴虫`,src:`audio/kitaterao-window-3d-night/suzumushi.mp3`,gain:.26,loop:!0,swell:!0,pan:.3},{id:`wind`,label:`夜風`,src:`audio/winter-snow-night/wind.mp3`,gain:.08,loop:!0}]},{id:`kitaterao-window-3d-spring`,axes:{season:`spring`,weather:`clear`,time:`dusk`},label:`北寺尾の窓辺、花の立体の街`,desc:`本物の3Dで組んだ坂の街に、桜の花びらが舞う春の夕暮れ。若草と茜の街を窓から見下ろす眺め。`,status:`ready`,render:`town3d`,town3dWeather:`petals`,palette:{early:{skyTop:`#b6cfe0`,skyMid:`#d8e0e2`,horizon:`#f3dcc8`,sunGlow:`#ffe8d2`,dropTint:`#7a8a5a`},late:{skyTop:`#d9b8c4`,skyMid:`#ecd0cc`,horizon:`#f6d2b0`,sunGlow:`#ffe0c4`,dropTint:`#6e7e50`}},driftPeriod:300,phenomena:{},sounds:[{id:`uguisu`,label:`うぐいす`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,loop:!1,interval:[7,19],gain:.34},{id:`frogs`,label:`遠くの蛙`,src:`audio/spring-dusk-corner-room/frogs.mp3`,gain:.13,loop:!0},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.1,loop:!0}]},{id:`kitaterao-window-3d-autumn`,axes:{season:`autumn`,weather:`clear`,time:`dusk`},label:`北寺尾の窓辺、紅葉の立体の街`,desc:`本物の3Dで組んだ坂の街に、紅葉と舞い落ちる落ち葉。澄んだ秋の夕暮れを窓から見下ろす眺め。`,status:`ready`,render:`town3d`,town3dWeather:`leaves`,palette:{early:{skyTop:`#7d9cc0`,skyMid:`#b8c8d4`,horizon:`#f0d6b0`,sunGlow:`#ffe2b4`,dropTint:`#9a6a3a`},late:{skyTop:`#5a5e84`,skyMid:`#9a8ca4`,horizon:`#f2b878`,sunGlow:`#ffcf96`,dropTint:`#8a5a30`}},driftPeriod:300,phenomena:{},sounds:[{id:`mushi`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.42,loop:!0},{id:`suzumushi`,label:`鈴虫`,src:`audio/kitaterao-window-3d-night/suzumushi.mp3`,gain:.24,loop:!0},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.08,loop:!0}]},{id:`kitaterao-window-3d-snow`,axes:{season:`winter`,weather:`snow`,time:`dusk`},label:`北寺尾の窓辺、雪の立体の街`,desc:`本物の3Dで組んだ坂の街に、粉雪が舞う冬の夕暮れ。白んだ街を窓から見下ろす立体の眺め。`,status:`ready`,render:`town3d`,town3dWeather:`snow`,palette:{early:{skyTop:`#7a8ca4`,skyMid:`#9eabbd`,horizon:`#c4cace`,sunGlow:`#ecdfc6`,dropTint:`#525c68`},late:{skyTop:`#7c8aa0`,skyMid:`#aab2c0`,horizon:`#e2cdb4`,sunGlow:`#f0dcc0`,dropTint:`#4e5664`}},driftPeriod:320,phenomena:{},sounds:[{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.16,loop:!0}]},{id:`kitaterao-window-3d-snow-night`,axes:{season:`winter`,weather:`snow`,time:`night`},label:`北寺尾の窓辺、立体の街（雪の夜）`,desc:`坂の街に夜の雪が降る。雪あかりに夜空が淡く滲み、灯る窓が舞う雪ごしに揺れる。歩いて降りれば、雪を踏む音だけの静かな路地。`,status:`ready`,render:`town3d`,town3dWeather:`snow`,palette:{early:{skyTop:`#1a1e30`,skyMid:`#272a40`,horizon:`#37313f`,sunGlow:`#ffe0b0`,dropTint:`#1a2220`},late:{skyTop:`#141828`,skyMid:`#202439`,horizon:`#2c2638`,sunGlow:`#ffd8a2`,dropTint:`#141a18`}},driftPeriod:330,phenomena:{},sounds:[{id:`wind`,label:`夜風`,src:`audio/winter-snow-night/wind.mp3`,gain:.13,loop:!0}]},{id:`shishigaya-window-3d`,axes:{season:`summer`,weather:`clear`,time:`morning`},label:`獅子ヶ谷の窓辺、谷戸の立体`,desc:`本物の3Dで組んだ谷戸の棚田と茅葺の屋敷、里山。朝の谷を窓から見下ろす立体の眺め。`,status:`ready`,render:`town3d`,town3dKind:`yato`,mist:{k:1.3},palette:{early:{skyTop:`#86aed4`,skyMid:`#b6cedc`,horizon:`#dce4d0`,sunGlow:`#fff2d2`,dropTint:`#536c34`},late:{skyTop:`#9cbdd6`,skyMid:`#c4d6dc`,horizon:`#e6dcc2`,sunGlow:`#ffeec6`,dropTint:`#4c6230`}},driftPeriod:320,phenomena:{},sounds:[{id:`uguisu`,label:`鶯`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,gain:.5,loop:!1,interval:[6,16]},{id:`stream`,label:`せせらぎ`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.3,loop:!0},{id:`frogs`,label:`田の蛙`,src:`audio/spring-dusk-corner-room/frogs.mp3`,gain:.16,loop:!0}]},{id:`shishigaya-window-3d-spring`,axes:{season:`spring`,weather:`clear`,time:`morning`},label:`獅子ヶ谷の窓辺、春の谷戸`,desc:`田植えの水を張った棚田が朝空を映す水鏡。畦の菜の花、桜と新緑の里山。春朝の谷を窓から見下ろす。`,status:`ready`,render:`town3d`,town3dKind:`yato`,palette:{early:{skyTop:`#86aed8`,skyMid:`#bcd6e6`,horizon:`#f0e6cc`,sunGlow:`#fff2da`,dropTint:`#5e7c40`},late:{skyTop:`#9cc0de`,skyMid:`#cee0ec`,horizon:`#f4ecd6`,sunGlow:`#fff6e6`,dropTint:`#56723a`}},driftPeriod:320,phenomena:{},sounds:[{id:`uguisu`,label:`鶯`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,gain:.5,loop:!1,interval:[6,16]},{id:`stream`,label:`せせらぎ`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.3,loop:!0},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.07,loop:!0}]},{id:`shishigaya-window-3d-autumn`,axes:{season:`autumn`,weather:`clear`,time:`dusk`},label:`獅子ヶ谷の窓辺、秋の谷戸`,desc:`刈り取った黄金の刈田と稲架掛け、紅葉の里山。秋夕の谷を窓から見下ろす立体の眺め。`,status:`ready`,render:`town3d`,town3dKind:`yato`,palette:{early:{skyTop:`#8a9cc0`,skyMid:`#cbb9b4`,horizon:`#f0cc92`,sunGlow:`#ffd9a0`,dropTint:`#6a4e2c`},late:{skyTop:`#74809e`,skyMid:`#c0a69c`,horizon:`#eab472`,sunGlow:`#ffc888`,dropTint:`#5c4426`}},driftPeriod:320,phenomena:{},sounds:[{id:`crickets`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.4,loop:!0},{id:`stream`,label:`せせらぎ`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.26,loop:!0}]},{id:`shishigaya-window-3d-snow`,axes:{season:`winter`,weather:`snow`,time:`dusk`},label:`獅子ヶ谷の窓辺、雪の谷戸`,desc:`雪をかぶった段々の棚田と茅葺の屋敷、粉雪の舞う里山。冬夕の谷を窓から見下ろす立体の眺め。`,status:`ready`,render:`town3d`,town3dKind:`yato`,town3dWeather:`snow`,palette:{early:{skyTop:`#8ba1bb`,skyMid:`#b6c2cf`,horizon:`#dcdcd8`,sunGlow:`#f0e6d6`,dropTint:`#54606e`},late:{skyTop:`#76849c`,skyMid:`#a6b0be`,horizon:`#e0cdb6`,sunGlow:`#eed8bc`,dropTint:`#48505e`}},driftPeriod:320,phenomena:{},sounds:[{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.17,loop:!0},{id:`stream`,label:`せせらぎ`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.12,loop:!0}]},{id:`autumn-dusk-corner-room`,axes:{season:`autumn`,weather:`cloudy`,time:`dusk`},label:`秋の夕暮れ、鴨川デルタの角部屋`,desc:`夕日に染まる鴨川デルタと飛び石。川向こうに京の家並み。指や傾きで見回す。`,status:`ready`,render:`town3d`,town3dKind:`corner`,town3dWeather:`leaves`,lowRise:!0,foliage:`leaves`,intensityLabel:`街あかり`,palette:{early:{skyTop:`#2a2740`,skyMid:`#6b5168`,horizon:`#c87a52`,sunGlow:`#f2b878`,dropTint:`#4a3f4a`},late:{skyTop:`#1a1828`,skyMid:`#43354a`,horizon:`#8f4f3e`,sunGlow:`#d99258`,dropTint:`#332b36`}},driftPeriod:280,phenomena:{},sounds:[{id:`crickets`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.4,loop:!0,hp:420},{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.14,loop:!0,hp:320},{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.26,loop:!0,hp:160},{id:`kawa`,label:`川の音`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.1,loop:!0,pan:.15,hp:260}]},{id:`autumn-rain-night-corner-room`,axes:{season:`autumn`,weather:`rain`,time:`night`},label:`秋の雨の夜、鴨川デルタの角部屋`,desc:`窓を流れる雨と、川向こうににじむ京の町あかり。時おり遠雷。`,status:`ready`,render:`town3d`,town3dKind:`corner`,town3dWeather:`rain`,lowRise:!0,glass:`rain`,foliage:`leaves`,intensityLabel:`街あかり`,palette:{early:{skyTop:`#0c0e22`,skyMid:`#1a1830`,horizon:`#3a2c3a`,sunGlow:`#ffd089`,dropTint:`#100e18`},late:{skyTop:`#080a1a`,skyMid:`#15131f`,horizon:`#2e2330`,sunGlow:`#ffd9a0`,dropTint:`#0c0a12`}},driftPeriod:300,phenomena:{rain:{intensity:.7}},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.8,loop:!0,hp:230},{id:`thunder`,label:`遠雷`,src:`audio/summer-rain-dusk/thunder.mp3`,gain:.4,loop:!1,interval:[30,70],cue:`thunder`},{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.16,loop:!0,hp:160}]},{id:`summer-morning-corner-room`,axes:{season:`summer`,weather:`cloudy`,time:`morning`},label:`夏の朝、鴨川デルタの角部屋`,desc:`朝の鴨川。浅瀬で遊ぶ子どもと、飛び石を渡る人。指や傾きで見回す。`,status:`ready`,render:`town3d`,town3dKind:`corner`,lowRise:!0,intensityLabel:`街あかり`,palette:{early:{skyTop:`#8aa0ba`,skyMid:`#aeb9c2`,horizon:`#e6c79a`,sunGlow:`#ffeccc`,dropTint:`#62616a`},late:{skyTop:`#a8bcd0`,skyMid:`#d6cfc6`,horizon:`#f0dcb8`,sunGlow:`#fff6e6`,dropTint:`#7a7880`}},driftPeriod:280,phenomena:{},sounds:[{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.3,loop:!0,hp:320},{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.24,loop:!0,hp:160},{id:`kawa`,label:`川の音`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.12,loop:!0,pan:.15,hp:260}]},{id:`spring-dusk-corner-room`,axes:{season:`spring`,weather:`clear`,time:`dusk`},label:`春の夕暮れ、鴨川デルタの角部屋`,desc:`桜色の夕空と、川風に舞う花びら。デルタの向こうに東山。`,status:`ready`,render:`town3d`,town3dKind:`corner`,town3dWeather:`petals`,lowRise:!0,foliage:`petals`,intensityLabel:`街あかり`,palette:{early:{skyTop:`#3a3550`,skyMid:`#7d6478`,horizon:`#e8a8a0`,sunGlow:`#ffd8d0`,dropTint:`#4a4048`},late:{skyTop:`#2a2640`,skyMid:`#5a4a5c`,horizon:`#c87878`,sunGlow:`#f0b8b0`,dropTint:`#383038`}},driftPeriod:280,phenomena:{},sounds:[{id:`uguisu`,label:`うぐいす`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,loop:!1,interval:[9,22],gain:.3,hp:300},{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.26,loop:!0,hp:160},{id:`kawa`,label:`川の音`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.1,loop:!0,pan:.15,hp:260}]},{id:`spring-morning-corner-room`,axes:{season:`spring`,weather:`clear`,time:`morning`},label:`春の朝、鴨川デルタの角部屋`,desc:`澄んだ朝の鴨川と、窓の外を舞う花びら。`,status:`ready`,render:`town3d`,town3dKind:`corner`,town3dWeather:`petals`,lowRise:!0,foliage:`petals`,intensityLabel:`街あかり`,palette:{early:{skyTop:`#6e88ba`,skyMid:`#a4bcd4`,horizon:`#eebcae`,sunGlow:`#ffe6d2`,dropTint:`#6e7c8a`},late:{skyTop:`#8fb0d8`,skyMid:`#cadce8`,horizon:`#ecdcd2`,sunGlow:`#fff5ec`,dropTint:`#a8b2bc`}},driftPeriod:280,phenomena:{},sounds:[{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.24,loop:!0,hp:160},{id:`kawa`,label:`川の音`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.12,loop:!0,pan:.15,hp:260},{id:`uguisu`,label:`ウグイス`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,loop:!1,interval:[6,17],gain:.4,hp:300}]},{id:`winter-snow-dusk-corner-room`,axes:{season:`winter`,weather:`snow`,time:`dusk`},label:`冬の雪の夕暮れ、鴨川デルタの角部屋`,desc:`舞う雪と、白く染まる河川敷。比叡の山並みに冷たい夕あかり。`,status:`ready`,render:`town3d`,town3dKind:`corner`,town3dWeather:`snow`,lowRise:!0,glass:`snow`,intensityLabel:`街あかり`,palette:{early:{skyTop:`#3a4358`,skyMid:`#6b7488`,horizon:`#b0a8a8`,sunGlow:`#ffe8d0`,dropTint:`#3e424e`},late:{skyTop:`#2a3346`,skyMid:`#525a6e`,horizon:`#8f8a92`,sunGlow:`#ffe0c8`,dropTint:`#2e323c`}},driftPeriod:300,phenomena:{snow:{intensity:.6}},sounds:[{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.22,loop:!0,hp:160},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.12,loop:!0,hp:450}]},{id:`summer-night-corner-room`,axes:{season:`summer`,weather:`clear`,time:`night`},label:`夏の夜、鴨川デルタの角部屋`,desc:`川風の夜。川べりに涼む人の影と、駅に着く電車の灯り。夜が更けると、五山の送り火が順に灯る。`,status:`ready`,render:`town3d`,town3dKind:`corner`,lowRise:!0,intensityLabel:`街あかり`,palette:{early:{skyTop:`#0d1228`,skyMid:`#1c2444`,horizon:`#33283f`,sunGlow:`#ffd79a`,dropTint:`#141d18`},late:{skyTop:`#090d20`,skyMid:`#161c38`,horizon:`#2a2236`,sunGlow:`#ffdca6`,dropTint:`#0f1612`}},driftPeriod:300,phenomena:{},sounds:[{id:`mushi`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.26,loop:!0,swell:!0,pan:-.22,hp:420},{id:`suzumushi`,label:`鈴虫`,src:`audio/kitaterao-window-3d-night/suzumushi.mp3`,gain:.2,loop:!0,swell:!0,pan:.28,hp:420},{id:`kawa`,label:`川の音`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.14,loop:!0,pan:.15,hp:260},{id:`leaves`,label:`木々のざわめき`,src:`audio/kamo/leaves.mp3`,gain:.12,loop:!0,hp:160}]},{id:`summer-rain-dusk`,axes:{season:`summer`,weather:`rain`,time:`dusk`},label:`夏の雨、夕暮れ`,desc:`窓ガラスを流れる雨と、にじむ夕焼け。雨音・ヒグラシ・遠雷`,status:`ready`,render:`rainGlass`,intensityLabel:`雨脚`,bgPrompt:`watercolor and soft realism blend, nostalgic Japanese countryside at dusk, glowing crimson and amber sunset sky, low silhouette of distant blurred rooftops and trees along the bottom, soft hazy rainy atmosphere, melancholic calm, muted dusty colors, painterly bokeh, no people, no text`,bg:`bg/summer-rain-dusk-b.jpg`,palette:{early:{skyTop:`#34323f`,skyMid:`#5b4a59`,horizon:`#9c6f63`,sunGlow:`#c89a82`,dropTint:`#d8c6b8`},late:{skyTop:`#26242f`,skyMid:`#443843`,horizon:`#6f4f49`,sunGlow:`#946b5b`,dropTint:`#b9a89c`}},driftPeriod:300,phenomena:{rain:{intensity:.65}},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.85,loop:!0},{id:`higurashi`,label:`ヒグラシ`,src:`audio/summer-rain-dusk/higurashi.mp3`,gain:.45,loop:!0},{id:`thunder`,label:`遠雷`,src:`audio/summer-rain-dusk/thunder.mp3`,gain:.5,loop:!1,interval:[22,55],cue:`thunder`}]},{id:`summer-rain-morning`,axes:{season:`summer`,weather:`rain`,time:`morning`},label:`梅雨の朝、あじさい`,desc:`窓ガラスを流れる雨と、あじさいの咲く小径。雨音・蛙の声・遠くのうぐいす`,status:`ready`,render:`rainGlass`,intensityLabel:`雨脚`,bgPrompt:`watercolor and soft realism blend, nostalgic Japanese residential lane on a rainy early-summer morning during the plum-rain season, lush blue purple and pink hydrangea flowers in full bloom lining a wet stone path, low tiled-roof houses softly blurred behind, overcast soft grey-green rainy light, fresh wet green foliage, gentle misty atmosphere, calm and serene, muted cool tones, painterly bokeh, vertical composition, no people, no text`,bg:`bg/summer-rain-morning.jpg`,palette:{early:{skyTop:`#5e6a72`,skyMid:`#7c8a80`,horizon:`#9aa28e`,sunGlow:`#c6ccba`,dropTint:`#b4beb6`},late:{skyTop:`#6a767c`,skyMid:`#8a978b`,horizon:`#a8ae9a`,sunGlow:`#d6dac8`,dropTint:`#c2cabf`}},driftPeriod:300,phenomena:{rain:{intensity:.5}},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.8,loop:!0},{id:`frogs`,label:`蛙`,src:`audio/spring-dusk-corner-room/frogs.mp3`,gain:.3,loop:!0},{id:`uguisu`,label:`うぐいす`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,loop:!1,interval:[18,40],gain:.34}]},{id:`summer-rain-night`,axes:{season:`summer`,weather:`rain`,time:`night`},label:`夏の雨の夜、にじむ街あかり`,desc:`窓を流れる雨の向こう、藍に沈む街に灯りがにじむ。雨音と渡る風、時々の遠雷`,status:`ready`,render:`rainGlass`,intensityLabel:`雨脚`,bgPrompt:`dreamy painterly rainy night over a quiet Japanese town, deep indigo and navy sky, distant blurred rooftops, many small warm glowing window lights and street lamps scattered through the misty distance, soft rain haze, watercolor and gentle realism, calm melancholic healing mood, muted tones, atmospheric bokeh, no people, no text`,bg:`bg/summer-rain-night.jpg`,palette:{early:{skyTop:`#171c30`,skyMid:`#222a42`,horizon:`#3c3848`,sunGlow:`#c89a6a`,dropTint:`#262b3c`},late:{skyTop:`#10131f`,skyMid:`#191e2e`,horizon:`#302a38`,sunGlow:`#ad8158`,dropTint:`#1c2030`}},driftPeriod:320,phenomena:{rain:{intensity:.6}},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.85,loop:!0},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.08,loop:!0},{id:`thunder`,label:`遠雷`,src:`audio/summer-rain-dusk/thunder.mp3`,gain:.45,loop:!1,interval:[28,66],cue:`thunder`}]},{id:`autumn-rain-dusk`,axes:{season:`autumn`,weather:`rain`,time:`dusk`},label:`秋の雨、夕暮れ`,desc:`窓ガラスを流れる雨と、紅葉ににじむ夕焼け。雨音・虫の音・遠雷`,status:`ready`,render:`rainGlass`,intensityLabel:`雨脚`,bgPrompt:`watercolor and soft realism blend, nostalgic Japanese countryside town in autumn at dusk, glowing amber and crimson sunset sky, distant blurred rooftops and red-orange autumn trees along the bottom, soft hazy rainy atmosphere, melancholic calm, muted dusty autumn colors, painterly bokeh, no people, no text`,bg:`bg/autumn-rain-dusk.jpg`,palette:{early:{skyTop:`#36323a`,skyMid:`#5c4a48`,horizon:`#a47452`,sunGlow:`#cc9866`,dropTint:`#d4c4b0`},late:{skyTop:`#262430`,skyMid:`#443836`,horizon:`#7a5440`,sunGlow:`#9a7050`,dropTint:`#b8a890`}},driftPeriod:300,phenomena:{rain:{intensity:.6}},sounds:[{id:`rain`,label:`雨音`,src:`audio/summer-rain-dusk/rain.mp3`,gain:.85,loop:!0},{id:`crickets`,label:`虫の音`,src:`audio/autumn-dusk-corner-room/crickets.mp3`,gain:.4,loop:!0},{id:`thunder`,label:`遠雷`,src:`audio/summer-rain-dusk/thunder.mp3`,gain:.5,loop:!1,interval:[22,55],cue:`thunder`}]},{id:`summer-morning-mountains`,axes:{season:`summer`,weather:`clear`,time:`morning`},label:`夏の朝、山あいの窓`,desc:`朝霧にかすむ、重なる山並み。渡る風`,status:`ready`,render:`windowMountains`,view:`mountains`,intensityLabel:`朝霧`,palette:{early:{skyTop:`#5b86c8`,skyMid:`#a9c4dd`,horizon:`#e9d8c0`,sunGlow:`#fff0d0`,dropTint:`#2f4a32`},late:{skyTop:`#6f97d2`,skyMid:`#b8cfe2`,horizon:`#f0e4d2`,sunGlow:`#fff6e2`,dropTint:`#37553a`}},driftPeriod:320,phenomena:{mist:{amount:.5}},sounds:[{id:`uguisu`,label:`うぐいす`,src:`audio/shishigaya-morning-yato/uguisu.mp3`,loop:!1,interval:[7,19],gain:.34},{id:`stream`,label:`せせらぎ`,src:`audio/shishigaya-morning-yato/stream.mp3`,gain:.26,loop:!0},{id:`wind`,label:`風`,src:`audio/winter-snow-night/wind.mp3`,gain:.16,loop:!0}]},{id:`summer-dusk-seaside`,axes:{season:`summer`,weather:`clear`,time:`dusk`},label:`夏の夕暮れ、海辺の窓`,desc:`水平線に落ちる夕陽と、きらめく波。波の音`,status:`ready`,render:`windowSea`,view:`sea`,intensityLabel:`波のきらめき`,palette:{early:{skyTop:`#2b2c54`,skyMid:`#7a5f86`,horizon:`#e0905f`,sunGlow:`#ffb070`,dropTint:`#1f3a4a`},late:{skyTop:`#1d1e40`,skyMid:`#5e4a6c`,horizon:`#b86a4e`,sunGlow:`#ff9a5a`,dropTint:`#172d3b`}},driftPeriod:300,phenomena:{waves:{intensity:.6}},sounds:[{id:`waves`,label:`波`,src:`audio/summer-dusk-seaside/waves.mp3`,gain:.7,loop:!0},{id:`gulls`,label:`カモメ`,src:`audio/summer-dusk-seaside/gulls.mp3`,gain:.3,loop:!0}]}],r=n.find(e=>e.id===`autumn-dusk-corner-room`)||n.find(e=>e.status===`ready`)||n[0];function i(e=new Date){let t=e.getMonth()+1,n=e.getHours();return{season:t<=2||t===12?`winter`:t<=5?`spring`:t<=8?`summer`:`autumn`,time:n>=5&&n<10?`morning`:n>=10&&n<16?`noon`:n>=16&&n<19?`dusk`:`night`}}function a(e=new Date){let{season:t,time:a}=i(e),o=n.filter(e=>e.status===`ready`&&e.public!==!1),s=e=>{let n=0;return e.axes.season===t&&(n+=2),e.axes.time===a&&(n+=2),e.render===`rainGlass`?n+=3:e.render===`town3d`&&(n+=2),n},c=o.filter(e=>e.axes.season===t&&e.axes.time===a);if(c.length)return c.sort((e,t)=>s(t)-s(e)||(e.id<t.id?-1:1)),c[Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)%c.length];let l=r,u=-1;for(let e of o){let n=s(e)+(e.axes.season===t?10:0);n>u&&(u=n,l=e)}return l}var o={base:-4,scale:4,density:.013,amount:.82,flow:.9,tint:.55},s={predawn:1.2,dawn:1.25,morning:1.2,noon:.7,dusk:1.15,night:.95},c={clear:1,cloudy:1.1,rain:1.2,snow:.5},l={town:{},yato:{base:-3}},u={night:1,predawn:1};function d(e){let t=e&&e.axes||{},n=e&&e.town3dKind||`town`,r={...o,...l[n]||{}};r.density*=(s[t.time]??1)*(c[t.weather]??1),u[t.time]&&(r.tint=.2);let i=e&&e.mist||{};typeof i.k==`number`&&(r.density*=i.k);for(let e of[`base`,`scale`,`density`,`amount`,`flow`,`tint`])typeof i[e]==`number`&&(r[e]=i[e]);return r}var f=`seasons.state.v1`;function p(){try{let e=navigator.hardwareConcurrency||4,t=navigator.deviceMemory;return e<=2||typeof t==`number`&&t<=2?`light`:`standard`}catch{return`standard`}}var m={sceneId:null,sceneAt:0,settings:{rain:.65,brightness:1,quality:p(),tilt:!1,timeStay:!1,muted:!1,volume:.8},version:2,journal:{visits:{},seen:{},seconds:0,events:{},entries:[],firstAt:null},worldState:{discovered:{},flags:{}}};function h(e){let t=e.journal;if(t&&t.visits&&!t.seen){let e=t.firstAt||Date.now();t.seen={};for(let n of Object.keys(t.visits))t.seen[n]=e}if(t&&t.events&&!t.entries){let e={rainbow:`虹がでた。`,star:`流れ星がながれた。`,fireworks:`遠くで花火があがった。`,aurora:`空に光のカーテンが揺れた。`};t.entries=Object.keys(t.events).filter(n=>t.events[n]>0&&e[n]).map(n=>({at:t.firstAt||Date.now(),text:e[n]}))}return e}function g(){try{let e=localStorage.getItem(f);if(!e)return structuredClone(m);let t=h(JSON.parse(e));return{...structuredClone(m),...t,version:m.version,settings:{...m.settings,...t.settings||{}},journal:{...m.journal,...t.journal||{},visits:{...t.journal&&t.journal.visits},seen:{...t.journal&&t.journal.seen},events:{...t.journal&&t.journal.events},entries:[...t.journal&&t.journal.entries||[]]},worldState:{...m.worldState,...t.worldState||{},discovered:{...t.worldState&&t.worldState.discovered},flags:{...t.worldState&&t.worldState.flags}}}}catch{return structuredClone(m)}}var _=g();function v(){try{localStorage.setItem(f,JSON.stringify(_))}catch{}}function y(){return _}function b(e){_.sceneId=e,_.sceneAt=Date.now(),v()}function x(e){Object.assign(_.settings,e),v()}function S(e){if(!e)return;let t=_.journal;t.visits[e]=(t.visits[e]||0)+1,t.seen[e]||(t.seen[e]=Date.now()),t.firstAt||=Date.now(),v()}function C(e){_.journal.seconds=(_.journal.seconds||0)+e,v()}function w(e){if(!e)return!1;let t=!(_.journal.events[e]>0);return _.journal.events[e]=(_.journal.events[e]||0)+1,v(),t}function T(e){if(!e)return;let t=_.journal.entries;t.push({at:Date.now(),text:e}),t.length>40&&t.splice(0,t.length-40),v()}function E(e){if(!e)return;let t=_.worldState;t.discovered[e]||(t.discovered[e]=Date.now(),v())}function ee(){return _.worldState}var D=`
  vec3 applyGrade(vec3 c, vec2 p) {
    c = clamp(c, 0.0, 1.0);
    // 1) コントラストのS字（中間に締まりと抜け＝平板さ/モヤを解消し立体的に）
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.32);
    // 2) 黒を締め、白を僅かに伸ばす（フィルム調の階調。眠さを抜く）
    c = (c - 0.014) * 1.055;
    // 3) 自然な彩度回復（記憶のくすみを脱し“絵具の発色”。ハイライトは飽和させない）
    float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float sat = 1.20 - 0.55 * smoothstep(0.68, 1.0, luma);
    c = mix(vec3(luma), c, sat);
    // 4) スプリットトーン（影=暖かな枯茶／ハイライト=飴色。ごく控えめ＝品のあるノスタルジー）
    float sh = smoothstep(0.42, 0.0, luma);
    float hi = smoothstep(0.55, 1.0, luma);
    c += vec3(0.022, 0.012, -0.004) * sh;
    c += vec3(0.024, 0.016, 0.000) * hi;
    // 5) やわらかなブルーム（最明部のにじみ＝光の存在感・空気）
    float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c += smoothstep(0.82, 1.0, l2) * 0.03;
    // 5b) ハイライトのソフトな肩（空などの明部に階調を残す＝白飛びの安っぽさを防ぐ）
    c = c / (1.0 + max(c - 0.80, 0.0) * 0.55);
    // 6) ごく僅かな周辺減光（視線を中心へ。霞ませない程度に）
    c *= 1.0 - smoothstep(0.58, 1.18, length(p - 0.5)) * 0.16;
    // 7) 暗部の微細ディザ（夜空など滑らかなグラデの縞=バンディングを抑える。全情景共通・自己完結ハッシュ）。
    float lz = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float dth = fract(sin(dot(floor(p * uResolution), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c += dth * (0.002 + 0.008 * smoothstep(0.5, 0.0, lz)); // 暗いほど強め（縞が出やすい所だけ）
    return clamp(c, 0.0, 1.0);
  }
`,O=t({buildFragment:()=>N,vertexSource:()=>k}),k=`
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,A=`
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uIntensity;       // 雨脚 0..1
  uniform float uBright;     // 明るさ 0.7..1.3
  uniform vec3 uSkyTop;      // 天頂
  uniform vec3 uSkyMid;      // 中空
  uniform vec3 uHorizon;     // 地平
  uniform vec3 uSunGlow;     // 光芒
  uniform vec3 uDropTint;    // 水滴のハイライト
  uniform float uFlash;      // 遠雷フラッシュ 0..1
  uniform sampler2D uBg;     // 窓の外の風景（Flux生成画像。任意）
  uniform float uHasBg;      // 背景画像があるか 0/1
  uniform float uBgAspect;   // 背景画像の縦横比（横/縦）。画面を覆うように切り抜くのに使う
  uniform sampler2D uBgBlur; // 背景画像を読み込みの時に1回ぼかした写し（結露したガラス越しの景色・便11。renderer.js が作る）

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < OCTAVES; i++) {
      s += a * vnoise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return s;
  }

  // 光の向き（左上）。水滴の鏡面ハイライトに使う。
  const vec2 LIGHT = vec2(-0.45, 0.62);

  // 夕焼けの下地（地平→中空→天頂のグラデ＋暖かい地平帯＋にじむ光芒）。高周波の雲を含まない
  // ので、これ自体が「すりガラスのぼけた背景」としてそのまま使える＝多重サンプル不要で軽い。
  vec3 skyBase(vec2 uv) {
    float y = clamp(uv.y, 0.0, 1.0);
    vec3 lower = mix(uHorizon, uSkyMid, smoothstep(0.0, 0.55, y));
    vec3 col = mix(lower, uSkyTop, smoothstep(0.40, 1.0, y));
    // 地平に残る暖かい帯
    float band = exp(-abs(y - 0.16) * 6.0);
    col = mix(col, uSunGlow, band * 0.16 * (1.0 - 0.4 * uIntensity));
    // 太陽の光芒（地平やや上、画面中央寄り）。雨で弱める。
    float glow = exp(-distance(uv, vec2(0.5, 0.18)) * 3.4);
    col += uSunGlow * glow * (0.9 - 0.35 * uIntensity);
    // ── 雨ににじむ夕暮れの下町（窓の外。すりガラス越しでぼんやりと） ──
    // 地平の家並みのシルエット（ゆるい起伏＝場所の気配）
    float roofY = 0.205 + sin(uv.x * 8.0 + 1.0) * 0.014 + sin(uv.x * 21.0) * 0.008;
    float roof = smoothstep(roofY + 0.006, roofY - 0.006, y);
    col = mix(col, mix(uHorizon, vec3(0.16, 0.12, 0.16), 0.62), roof * 0.78);
    // にじむ街あかり（暖色のボケ。雨で大きく柔らかく、ゆっくり瞬く）。水滴越しに屈折してきらめく。
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      vec2 lp = vec2(hash21(vec2(fi, 1.3)), 0.085 + 0.12 * hash21(vec2(fi, 2.7)));
      float d = distance(uv, lp);
      float tw = 0.75 + 0.25 * sin(uTime * 0.4 + fi * 2.1);
      vec3 lc = mix(uSunGlow, vec3(1.0, 0.78, 0.5), hash21(vec2(fi, 3.1)));
      lc = mix(lc, vec3(0.7, 0.85, 1.0), step(0.82, hash21(vec2(fi, 4.5))) * 0.7); // たまに白い灯り
      col += lc * exp(-d * 26.0) * 0.42 * tw;
    }
    return col;
  }

  // 窓の外（背景）。Flux生成画像があればそれを土台に、なければ手続きの夕焼けを描く。
  // どちらも同じ“屈折オフセット付き座標”で呼ばれるため、雨粒が背景を歪める核心の表現は共通で効く。
  // ＝シェーダーの現象（屈折・曇り・きらめき）は土台のまま、奥の「絵」だけ画像で格上げする二層構成。
  vec3 bgRead(sampler2D tex, vec2 uv) {
    // 画像は上端＝空（FLIP_Y無効で読み込み）。画面の上を空に合わせ、下端3%は窓の桟に隠れる帯として切る
    // （構図上もともと隠れる位置＝匿名生成の透かし対策も兼ねる）。
    // 画像の縦横比を保ったまま画面を覆う（はみ出す方を切り抜く）。以前は画面の 0〜1 をそのまま画像の 0〜1 に当てていて、
    // iPhone の縦画面（402×874）では横長の画（991×594）が縦に約3.6倍伸び、提灯が縦長の楕円になった（D6）。縦画面用の画は後の便（P8）。
    float sAsp = uResolution.x / uResolution.y;
    float bAsp = max(uBgAspect, 0.01);
    vec2 cover = vec2(min(1.0, sAsp / bAsp), min(1.0, bAsp / sAsp)); // 画像のうち画面に映す割合（横・縦）
    vec2 cuv = 0.5 + (clamp(uv, 0.0, 1.0) - 0.5) * cover;
    vec2 tuv = vec2(cuv.x, clamp((1.0 - cuv.y) * 0.97, 0.0, 1.0));
    vec3 t = texture2D(tex, tuv).rgb;
    // 時間帯の移ろい（夕→暮れ）を画像にもそっと乗せる。画像の質感は壊さず色みだけ寄せる。
    float y = clamp(uv.y, 0.0, 1.0);
    vec3 mood = 0.5 + mix(uHorizon, uSkyMid, smoothstep(0.0, 0.7, y));
    t = mix(t, t * mood, 0.18);
    // にじむ街あかり（暖色のボケ）を地平にごく薄く重ね、雨夕の温度感を深める（水滴越しに屈折してきらめく）
    float glow = exp(-distance(uv, vec2(0.5, 0.2)) * 3.0);
    t += uSunGlow * glow * 0.08 * (1.0 - 0.4 * uIntensity);
    return t;
  }
  vec3 outside(vec2 uv) {
    if (uHasBg < 0.5) return skyBase(uv); // 画像なしの情景は従来どおり（非破壊）
    return bgRead(uBg, uv);
  }
  // 結露したガラス越しの景色（ぼけた写しを読む。手続きの夕焼けは元からぼけているのでそのまま）
  vec3 outsideBlur(vec2 uv) {
    if (uHasBg < 0.5) return skyBase(uv);
    return bgRead(uBgBlur, uv);
  }

  // 一面の細かい水滴（生成と乾きをゆっくり繰り返す）。
  // 戻り: xy=中心からの相対方向, z=マスク, w=正規化距離(0:中心 .. 1:ふち)
  vec4 staticDroplets(vec2 uv, float t) {
    vec2 cells = vec2(19.0, 19.0);                 // さらに数を絞り、一粒ずつ確かなレンズに（散乱したボケ＝汚れ感を排す）
    vec2 g = uv * cells;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float n = hash21(id);
    float n2 = hash21(id + 13.7);
    float exists = step(0.56, hash21(id + 4.1));   // 約4割だけに付く（まばら＝本物の付き方・ノイズに見せない）
    vec2 c = (vec2(n, n2) - 0.5) * 0.55;
    vec2 dir = f - c;
    float dist = length(dir);
    float r = (0.17 + 0.10 * n) * exists;          // 大きさを揃える（バラバラの大小＝ゴミ感を排す）
    float drop = smoothstep(r, r * 0.32, dist) * exists;
    float life = sin(t * 0.25 + n * 30.0) * 0.5 + 0.5;
    drop *= smoothstep(0.12, 0.6, life);
    return vec4(dir, drop, clamp(dist / max(r, 0.001), 0.0, 1.0));
  }

  // 縦に走る大滴とトレイル（ガラスを伝い落ちる雨の筋）。複数列・蛇行・頭＋尾＋残り滴。
  // 戻り: xy=頭の中心からの相対, z=マスク, w=頭の強さ
  vec4 runningStreaks(vec2 uv, float t) {
    vec2 cells = vec2(11.0, 1.0);
    float colId = floor(uv.x * cells.x);
    float cr = hash21(vec2(colId, 5.0));
    float active = step(0.30, cr);                 // 多めの列が流れる
    float hero = step(0.84, hash21(vec2(colId, 21.0))); // 一部の列だけ「一気に走る大滴」＝見本の主役（SPEC）
    float lx = fract(uv.x * cells.x) - 0.5;
    lx += sin(uv.y * 6.5 + cr * 6.2831) * 0.11;    // 蛇行
    lx += sin(uv.y * 17.0 + cr * 12.0) * 0.025;    // 細かな揺らぎ
    float speed = mix(0.07, 0.18, hash21(vec2(colId, 9.0))) * mix(1.0, 1.85, hero); // 主役は速く一気に走る
    float headY = fract(cr * 10.0 + t * speed);    // 0(上)→1(下)
    float yy = 1.0 - uv.y;                          // 上を0に
    float dy = yy - headY;
    vec2 hd = vec2(lx * 1.3, dy);
    float head = smoothstep(mix(0.11, 0.165, hero), 0.0, length(hd)); // ふくらんだ頭（主役は大きい大滴）
    // 頭より上に伸びる濡れた筋（はっきり。主役は太い走り跡）
    float line = smoothstep(mix(0.030, 0.046, hero), 0.0, abs(lx)) * step(dy, 0.0) * smoothstep(-0.62, 0.0, dy);
    // 筋上に残る小さな滴（伝ったあとの名残）
    float beads = smoothstep(0.028, 0.0, abs(lx)) * step(dy, 0.0)
                * smoothstep(0.4, 1.0, sin(yy * 48.0 + cr * 20.0) * 0.5 + 0.5);
    float mask = max(head, max(line * 0.7, beads * 0.45)) * active;
    return vec4(hd, clamp(mask, 0.0, 1.0), head * active);
  }

  #if RAIN_LENS == 0
  // 前の雨（均一に散った光る玉と縦の光の線＝V32）。RAIN_LENS を 0 にすると戻る
  void main() {
    vec2 frag = gl_FragCoord.xy / uResolution.xy;
    float asp = uResolution.x / uResolution.y;
    vec2 ruv = vec2((frag.x - 0.5) * asp, frag.y); // 滴を丸くするアスペクト補正
    float t = uTime;
    float rain = clamp(uIntensity, 0.0, 1.0);

    vec4 sd = staticDroplets(ruv, t);
    vec4 rs = runningStreaks(frag, t);

    float sMask = sd.z * mix(0.35, 1.0, rain);
    float rMask = rs.z * mix(0.30, 1.0, rain);
    float mask = clamp(max(sMask, rMask), 0.0, 1.0);

    // 屈折オフセット（中心方向へ）。雨脚で強さが変わる。
    vec2 refr = (sd.xy * sMask + rs.xy * rMask * 1.3) * 0.064 * mix(0.6, 1.25, rain); // 屈折を少し強め＝粒の中に景色が縮んで映る

    // 曇りガラスの下地（結露でくもる。水のある所だけ晴れて景色が見える＝雨らしさの核）
    vec3 sky = outside(frag);
    float sl = dot(sky, vec3(0.299, 0.587, 0.114));
    // 背景画像があるときは“濡れガラスのくもり”をやや強め、写真が素通しに見えないようにする（手続き背景は従来のまま）
    vec3 frosted = mix(sky, vec3(sl), 0.28 + 0.10 * uHasBg) * (0.86 - 0.03 * uHasBg);

    // 水滴越しのシャープな景色。RGBで屈折量を僅かにずらして色収差（プレミアム感）を出す。
    // 雲のにじみは fbm 1回だけ（ここで一括計算してコストを抑える）。
    float clouds = fbm((frag + refr) * vec2(2.6, 2.2) + vec2(t * 0.011, t * 0.005));
    float shade = smoothstep(0.45, 0.85, clouds) * 0.5;
    vec3 baseC = vec3(
      outside(frag + refr * 1.06).r,
      outside(frag + refr).g,
      outside(frag + refr * 0.94).b
    );
    vec3 sharp = mix(baseC, baseC * 0.84, shade) * 1.06;

    vec3 col = mix(frosted, sharp, mask);

    // 鏡面ハイライト（濡れた立体感）: ふち寄りで、光の向きに面した側が光る
    vec2 sn = normalize(sd.xy + 1e-5);
    float sSpec = smoothstep(0.5, 0.96, dot(sn, normalize(LIGHT)))
                * smoothstep(0.35, 1.0, sd.w) * sMask;
    vec2 rn = normalize(rs.xy + 1e-5);
    float rSpec = smoothstep(0.4, 0.96, dot(rn, normalize(LIGHT))) * rs.w;
    // 鏡面ハイライトは控えめに（白く光る“オーブ”化を防ぎ、屈折で景色を映す“濡れたレンズ”に見せる）
    col += vec3(1.0) * (sSpec + rSpec) * (0.13 - 0.04 * uHasBg);
    // 光に面した縁の鋭いきらめき（水玉の立体感）。点ではなく縁の一点に絞って弱く。
    float sGlint = smoothstep(0.88, 0.99, dot(sn, normalize(LIGHT))) * smoothstep(0.6, 0.95, sd.w) * sMask;
    col += vec3(1.0) * sGlint * 0.24;

    // レンズの縁の陰り（球の輪郭を締める）
    float rimDark = smoothstep(0.68, 1.0, sd.w) * sMask;
    col *= 1.0 - rimDark * 0.18;

    // 全体の色味ハイライト
    col += uDropTint * mask * 0.05;

    // 遠雷フラッシュ: 空がほのかに白み、濡れたガラスの滴がきらりと反応する
    col += uFlash * vec3(0.85, 0.9, 1.0) * (0.10 + 0.18 * (1.0 - mask));
    col += uFlash * (sSpec + rSpec) * 0.5;

    // やわらかな周辺減光
    float vig = 1.0 - 0.28 * smoothstep(0.35, 1.15, distance(frag, vec2(0.5, 0.55)));
    col *= vig;

    col = applyGrade(col, frag); // 全情景共通の「記憶の風景」グレード＋水彩
    col *= uBright;
    // 微量グレインでバンディングを防ぐ
    col += (hash21(frag * uResolution.xy + t) - 0.5) * 0.007;

    gl_FragColor = vec4(col, 1.0);
  }
  #else
  // ── 便11（便10 #2）: レンズの水滴 ──
  // 粒は小さな凸レンズ＝粒の中に、外の景色が上下左右逆さに縮んで映る。粒は大・中・霧のような小の3段で大きさがばらつき、
  // 時々大きな粒が窓を伝い落ちる。粒の外は結露したガラス越しにぼけて白む。光る玉と縦の光の線は描かない。
  // RAIN_TRAIL 1 の時は、伝い落ちる粒が通った所の曇りと細かい粒を拭い、澄んだ筋が残る（U12）

  // 1層の水滴。xy=粒の中心からのずれ（縦横をそろえた座標）・z=粒の形・w=半径
  vec4 lensDrops(vec2 ruv, float N, float seed, float t, float density, float rMin, float rMax) {
    vec2 g = ruv * N;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash21(id + seed);
    float exists = step(1.0 - density, hash21(id + seed + 4.1));
    vec2 c = (vec2(hash21(id + seed + 1.7), hash21(id + seed + 9.3)) - 0.5) * 0.45;
    float life = smoothstep(0.05, 0.45, sin(t * 0.09 + h * 40.0) * 0.5 + 0.5);
    float r = mix(rMin, rMax, h * h) * mix(0.55, 1.0, life) * exists;
    vec2 d = f - c;
    d.y *= d.y < 0.0 ? 0.86 : 1.06; // 下がわずかに膨らむ（重さ）
    float m = (1.0 - smoothstep(r * 0.86, r, length(d))) * exists * step(0.001, r);
    return vec4(d / N, m, r / N);
  }
  // 粒の中の景色（逆さに縮む）。off=中心からのずれ、r=半径（どちらも縦横をそろえた座標）
  vec3 lensView(vec2 ruv, vec2 off, float r, float asp) {
    vec2 cR = ruv - off;
    vec2 cF = vec2(cR.x / asp + 0.5, cR.y);
    vec2 n = off / max(r, 1e-4);
    float nd = clamp(length(n), 0.0, 1.0);
    vec2 v = n * (0.16 + 0.10 * nd * nd); // 縁ほど広く写す（魚眼）
    vec2 s = cF - vec2(v.x / asp, v.y) + vec2(0.0, 0.04); // 逆さ＝中心の反対側を読む。少し上の空を映す
    s = 1.0 - abs(1.0 - abs(s)); // 画の外は折り返して読む（端の色が縦縞に伸びない）
    vec3 c = vec3(outside(s - vec2(0.004, 0.0) * nd).r, outside(s).g, outside(s + vec2(0.004, 0.0) * nd).b);
    c *= 1.06;
    c *= 1.0 - smoothstep(0.62, 1.0, nd) * 0.5;                      // 縁の陰り（球の輪郭）
    c += uSunGlow * smoothstep(0.55, 1.0, nd) * smoothstep(0.1, -0.7, n.y) * 0.22; // 下の縁に集まる光
    float spec = 1.0 - smoothstep(0.0, 0.22, distance(n, vec2(-0.38, 0.42)));
    c += vec3(1.0) * spec * 0.22;                                     // 左上の小さな映り込み
    return c;
  }
  // 窓を伝い落ちる大粒。trail=通った跡（曇りが拭われた筋）
  vec4 lensSlider(vec2 ruv, float t, out float trail) {
    float W = 0.13;
    float cx = floor(ruv.x / W);
    float cr = hash21(vec2(cx, 5.0));
    float active = step(0.5, cr);
    float lx = (fract(ruv.x / W) - 0.5) * W * 0.6;
    lx += sin(ruv.y * 9.0 + cr * 6.28) * 0.010 + sin(ruv.y * 23.0 + cr * 11.0) * 0.004;
    float speed = mix(0.035, 0.08, hash21(vec2(cx, 9.0)));
    float ph = t * speed + cr * 10.0;
    float fr = fract(ph);
    float headY = 1.2 - (fr + 0.12 * sin(fr * 18.0) * 0.3) * 1.45; // 少し止まっては走る
    float r = 0.020 + 0.012 * hash21(vec2(cx, floor(ph)));
    vec2 d = vec2(lx, ruv.y - headY);
    d.y *= d.y > 0.0 ? 0.62 : 1.05; // 上へ尾を引く涙の形
    float m = (1.0 - smoothstep(r * 0.86, r, length(d))) * active;
    trail = active * (1.0 - smoothstep(r * 0.55, r * 1.0, abs(lx))) * step(headY, ruv.y) * (1.0 - smoothstep(headY, headY + 0.6, ruv.y));
    return vec4(d, m, r);
  }
  void main() {
    vec2 frag = gl_FragCoord.xy / uResolution.xy;
    float asp = uResolution.x / uResolution.y;
    vec2 ruv = vec2((frag.x - 0.5) * asp, frag.y);
    float t = uTime;
    float rain = clamp(uIntensity, 0.0, 1.0);

    // 結露したガラス越しの景色（ぼけて白む。ぼかしは読み込みの時に1回作った写しを読む）
    vec3 sharpBg = outside(frag);
    vec3 frost = outsideBlur(frag);
    float fl = dot(frost, vec3(0.299, 0.587, 0.114));
    frost = mix(frost, vec3(fl), 0.22) * 0.9 + uSkyMid * 0.05;

    float trail = 0.0;
    vec4 sl = lensSlider(ruv, t, trail);
    #if RAIN_TRAIL == 1
    trail *= mix(0.6, 1.0, rain);
    #else
    trail = 0.0;
    #endif
    // 拭われた跡は曇りが取れて景色がはっきり見える
    vec3 col = mix(frost, sharpBg * 0.97, trail * 0.85);

    // 粒（大・中・霧のような小）。跡の上の粒は拭われて無い
    float wipe = 1.0 - trail;
    vec4 L1 = lensDrops(ruv, 6.0, 0.0, t, 0.30 + 0.25 * rain, 0.10, 0.30);
    vec4 L2 = lensDrops(ruv, 15.0, 31.0, t, 0.40 + 0.30 * rain, 0.10, 0.32);
    vec4 L3 = lensDrops(ruv, 42.0, 71.0, t, 0.72, 0.14, 0.34);
    L1.z *= wipe; L2.z *= wipe; L3.z *= wipe;
    #if RAIN_TRAIL == 1
    // 跡に残る小さな粒（伝ったあとの名残）
    vec4 Lb = lensDrops(ruv, 70.0, 113.0, t, 0.75, 0.15, 0.30);
    Lb.z *= trail;
    if (Lb.z > 0.001) col = mix(col, lensView(ruv, Lb.xy, Lb.w, asp), Lb.z);
    #endif
    if (L3.z > 0.001) col = mix(col, lensView(ruv, L3.xy, L3.w, asp), L3.z * 0.9);
    if (L2.z > 0.001) col = mix(col, lensView(ruv, L2.xy, L2.w, asp), L2.z);
    if (L1.z > 0.001) col = mix(col, lensView(ruv, L1.xy, L1.w, asp), L1.z);
    if (sl.z > 0.001) col = mix(col, lensView(ruv, sl.xy, sl.w, asp), sl.z);

    col += uFlash * vec3(0.85, 0.9, 1.0) * 0.18;
    float vig = 1.0 - 0.28 * smoothstep(0.35, 1.15, distance(frag, vec2(0.5, 0.55)));
    col *= vig;
    col = applyGrade(col, frag);
    col *= uBright;
    col += (hash21(frag * uResolution.xy + t) - 0.5) * 0.007;
    gl_FragColor = vec4(col, 1.0);
  }
  #endif
`,j={soft:`#define OCTAVES 5
`,standard:`#define OCTAVES 4
`,light:`#define OCTAVES 3
`},M=`#define RAIN_LENS 1
#define RAIN_TRAIL 1
`;function N(e){let t=j[e]||j.standard,n=A.replace(`#if RAIN_LENS == 0`,D+`
  #if RAIN_LENS == 0`);return t+M+n}var P=`
  // 光の向き（左上）。水滴の鏡面ハイライトに使う。
  const vec2 G_LIGHT = vec2(-0.45, 0.62);

  // 一面に散る細かい水滴（生成と乾きをゆっくり繰り返す）。
  // 戻り: xy=中心からの相対方向, z=マスク, w=正規化距離(0:中心 .. 1:ふち)
  vec4 g_staticDrops(vec2 uv, float t) {
    vec2 cells = vec2(30.0, 30.0);
    vec2 g = uv * cells;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float n = h21(id);
    float n2 = h21(id + 13.7);
    vec2 c = (vec2(n, n2) - 0.5) * 0.55;
    vec2 dir = f - c;
    float dist = length(dir);
    float r = 0.10 + 0.15 * n;
    float drop = smoothstep(r, r * 0.35, dist);
    float life = sin(t * 0.22 + n * 30.0) * 0.5 + 0.5;
    drop *= smoothstep(0.10, 0.6, life);
    return vec4(dir, drop, clamp(dist / r, 0.0, 1.0));
  }

  // 縦に走る大滴とトレイル（蛇行する筋＋頭＋小さな滴）。
  // 戻り: xy=頭の中心からの相対, z=マスク, w=頭の強さ
  vec4 g_streaks(vec2 uv, float t) {
    vec2 cells = vec2(9.0, 1.0);
    float colId = floor(uv.x * cells.x);
    float cr = h21(vec2(colId, 5.0));
    float active = step(0.42, cr);
    float lx = fract(uv.x * cells.x) - 0.5;
    lx += sin(uv.y * 6.0 + cr * 6.2831) * 0.10;
    float speed = mix(0.06, 0.16, h21(vec2(colId, 9.0)));
    float headY = fract(cr * 10.0 + t * speed);
    float yy = 1.0 - uv.y;
    float dy = yy - headY;
    vec2 hd = vec2(lx * 1.3, dy);
    float head = smoothstep(0.13, 0.0, length(hd));
    float line = smoothstep(0.04, 0.0, abs(lx)) * step(dy, 0.0) * smoothstep(-0.5, 0.0, dy);
    float beads = smoothstep(0.035, 0.0, abs(lx)) * step(dy, 0.0)
                * (sin(yy * 42.0 + cr * 20.0) * 0.5 + 0.5);
    float mask = max(head, max(line * 0.6, beads * 0.3)) * active;
    return vec4(hd, clamp(mask, 0.0, 1.0), head * active);
  }

  // ガラスを流れる雨（濡れたレンズ・鏡面・ふちの陰り）
  vec3 rainOverlay(vec3 col, vec2 p, float t) {
    float asp = uResolution.x / uResolution.y;
    vec2 ruv = vec2(p.x * asp, p.y);              // 滴を丸くするアスペクト補正
    vec4 sd = g_staticDrops(ruv, t);
    vec4 rs = g_streaks(p, t);
    float sMask = sd.z;
    float rMask = rs.z;

    // 濡れたガラスのレンズ感: 滴の中はわずかに明るく持ち上がり、ふちは暗く締まる
    vec3 wet = col * (1.0 + (1.0 - sd.w) * 0.10);  // 中心ほど明るい
    wet *= 1.0 - smoothstep(0.7, 1.0, sd.w) * 0.20; // ふちの陰り
    col = mix(col, wet, sMask);

    // 鏡面ハイライト（濡れた立体感）: ふち寄りで、光に面した側がきらめく
    vec2 sn = normalize(sd.xy + 1e-5);
    float sSpec = smoothstep(0.5, 0.96, dot(sn, normalize(G_LIGHT)))
                * smoothstep(0.35, 1.0, sd.w) * sMask;
    vec2 rn = normalize(rs.xy + 1e-5);
    float rSpec = smoothstep(0.4, 0.96, dot(rn, normalize(G_LIGHT))) * rs.w;
    col += vec3(0.95, 0.97, 1.0) * (sSpec + rSpec) * 0.16;

    // 流れた筋はうっすら濡れて明るい
    col = mix(col, col * 1.08 + vec3(0.02), rMask * 0.45);
    return col;
  }

  // 舞う雪（手前ほど大きく速い3層。やわらかい縁・奥はぼけて淡い）
  vec3 snowOverlay(vec3 col, vec2 p, float t) {
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float depth = fi * 0.5;                      // 0:奥 .. 1:手前
      float sc = mix(8.0, 20.0, depth);
      float sp = mix(0.05, 0.13, depth);
      vec2 gp = vec2(p.x * sc * 0.6, p.y * sc);
      gp.y += t * sp * sc;
      gp.x += sin(t * 0.3 + fi * 2.0 + p.y * 5.0) * 0.7; // 横揺れ
      vec2 id = floor(gp);
      vec2 f = fract(gp) - 0.5;
      float n = h21(id + fi * 17.0);
      float r = 0.08 + 0.12 * n;
      // 奥の層はぼかして淡く、手前ははっきり
      float soft = mix(0.35, 0.12, depth);
      float flake = smoothstep(r, r * soft, length(f)) * step(0.5, n);
      float bright = mix(0.45, 0.95, depth);
      col = mix(col, vec3(0.93, 0.96, 1.0), flake * bright);
    }
    return col;
  }

  vec3 applyGlass(vec3 col, vec2 p, float t, float mode) {
    if (mode > 1.5) return snowOverlay(col, p, t);
    if (mode > 0.5) return rainOverlay(col, p, t);
    return col;
  }
`,F=`
  // 遠くを舞う鳥の群れ。q=見回し込みの視界座標(x≈ax+yaw寄与, y≈vp.y), t=uTime, mo=動き(0で静止)。
  vec3 flyingBirds(vec3 col, vec2 q, float t, float mo) {
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float spd = 0.017 * (1.0 + 0.22 * fi);
      float prog = fract(t * spd * mo + fi * 0.37);            // 0→1 で空を横切る
      float bx = prog * 3.2 - 1.6;
      // 隊列（先頭の少し後ろ上に続く）＋緩い弧＋わずかな上下動
      float by = 0.75 - fi * 0.035 - sin(prog * 3.14159) * 0.05 + sin(t * 0.6 * mo + fi * 1.3) * 0.006;
      vec2 d = q - vec2(bx, by);
      float ad = abs(d.x);
      // はばたき: 翼の角度が上下し、たまに滑空（はばたきが弱まる）＝自然なリズム
      float glide = 0.5 + 0.5 * sin(t * 0.25 * mo + fi * 2.0);
      float flap = sin(t * (8.0 + fi * 1.5) * mo + fi * 2.0) * mix(0.22, 0.8, glide);
      float span = 0.026;
      float wingY = ad * flap - (ad * ad / span) * 0.55;       // 翼の角度＋翼先のたわみ（弧）
      float wing = smoothstep(0.0055, 0.0, abs(d.y - wingY)) * smoothstep(span, span * 0.8, ad);
      float body = smoothstep(0.0075, 0.0, length(d * vec2(1.0, 1.8))); // 小さな胴
      float bird = clamp(max(wing, body), 0.0, 1.0);
      float vis = smoothstep(0.0, 0.06, prog) * smoothstep(1.0, 0.92, prog); // 端でフェード
      col = mix(col, col * 0.5, bird * 0.55 * vis);
    }
    return col;
  }
  // 便15 V61: 窓の縦の桟（q の x が gapX）にかからない鳥。桟の手前で消え、過ぎてから現れる（gapHalf＝桟の半分の幅＋翼の幅・q の x の単位）
  vec3 flyingBirdsAvoid(vec3 col, vec2 q, float t, float mo, float gapX, float gapHalf) {
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float spd = 0.017 * (1.0 + 0.22 * fi);
      float prog = fract(t * spd * mo + fi * 0.37);
      float bx = prog * 3.2 - 1.6;
      float by = 0.75 - fi * 0.035 - sin(prog * 3.14159) * 0.05 + sin(t * 0.6 * mo + fi * 1.3) * 0.006;
      vec2 d = q - vec2(bx, by);
      float ad = abs(d.x);
      float glide = 0.5 + 0.5 * sin(t * 0.25 * mo + fi * 2.0);
      float flap = sin(t * (8.0 + fi * 1.5) * mo + fi * 2.0) * mix(0.22, 0.8, glide);
      float span = 0.026;
      float wingY = ad * flap - (ad * ad / span) * 0.55;
      float wing = smoothstep(0.0055, 0.0, abs(d.y - wingY)) * smoothstep(span, span * 0.8, ad);
      float body = smoothstep(0.0075, 0.0, length(d * vec2(1.0, 1.8)));
      float bird = clamp(max(wing, body), 0.0, 1.0);
      float vis = smoothstep(0.0, 0.06, prog) * smoothstep(1.0, 0.92, prog);
      vis *= smoothstep(gapHalf, gapHalf + 0.03, abs(bx - gapX)); // 桟の手前で消える
      col = mix(col, col * 0.5, bird * 0.55 * vis);
    }
    return col;
  }
`,I=`
  // p=0..1 の画面座標, preFrame=枠前の景色（乗り出し用）, lean=uLeanOut(0..1), asp=uResolution.x/uResolution.y。
  vec3 windowSash(vec3 col, vec2 p, vec3 preFrame, float lean, float asp) {
    float bw = 0.052;  // 外周サッシの幅（短辺基準）
    float bar = 0.011; // 中央の縦横の桟の幅（短辺基準）
    // 横長(asp>1)のときだけ左右の枠を詰めて、上下と同じ太さの均一な額装にする。
    // 縦向き(asp<=1)では kx=ky=1＝従来の額装のまま（縦の見え方は一切変えない）。
    float kx = max(asp, 1.0);
    float ky = 1.0;
    float edgeX = min(p.x, 1.0 - p.x) * kx;   // 左右端からの距離（一様単位）
    float edgeY = min(p.y, 1.0 - p.y) * ky;   // 上下端からの距離
    float edge = min(edgeX, edgeY);            // 最寄りの外端までの距離
    float barD = min(abs(p.x - 0.5) * kx, abs(p.y - 0.52) * ky); // 最寄りの桟までの距離
    // 見込みの陰（窓の内側がほのかに翳る＝室内側の奥行き）。
    float inner = smoothstep(bw, bw + 0.075, edge);
    col *= mix(0.78, 1.0, inner);
    // ガラスの落ち込み陰: 桟/枠のすぐ内側でガラスが暗くなる＝サッシが手前に出て見える立体。
    float dEdge = edge - bw;
    float dBar = barD - bar;
    float recess = (1.0 - smoothstep(0.0, 0.02, dEdge)) + (1.0 - smoothstep(0.0, 0.02, dBar));
    col *= 1.0 - clamp(recess, 0.0, 1.0) * 0.16;
    // 外周のサッシ＋中央の縦桟・横桟（窓を四分＝「窓辺」の象徴）
    float frame = step(edge, bw);
    float vbar = step(abs(p.x - 0.5) * kx, bar);
    float hbar = step(abs(p.y - 0.52) * ky, bar);
    float sash = max(frame, max(vbar, hbar));
    // 木の濃い下地＋不規則な縦木目（二〜三周波＋わずかな赤みのムラ）＝アルミでなく塗装木枠の質感。
    float grain = 0.90 + 0.05 * sin(p.y * 240.0) + 0.045 * sin(p.y * 61.0 + p.x * 9.0) + 0.022 * sin(p.y * 17.0 + 1.3);
    vec3 sashCol = vec3(0.136, 0.108, 0.086) * grain;
    sashCol += vec3(0.012, 0.004, -0.004) * sin(p.y * 31.0 + p.x * 4.0); // 木目の赤みの濃淡
    col = mix(col, sashCol, sash);
    // 立体の陰影: 光は左上。各桟/枠の左・上側を明るく、右・下側を暗く＝かまぼこ断面の手応え。
    float bevel = clamp(((0.5 - p.x) + (p.y - 0.52)) * 1.6, -0.5, 0.5);
    col += sash * bevel * vec3(0.17, 0.15, 0.125);
    // 枠/桟の内端が外の光を拾う暖色のリムライト（厚みのエッジが光り、木枠が手前に立つ＝実写の窓の手応え）。
    float rim = max(1.0 - smoothstep(0.0, 0.007, abs(dEdge)), 1.0 - smoothstep(0.0, 0.006, abs(dBar)));
    col += vec3(0.15, 0.128, 0.10) * rim * 0.7;
    // 厚い窓台（下枠を一段厚く・上端に光＝部屋から覗く手応え）。下端からの距離(一様単位)で測る。
    float bottomU = p.y * ky;
    float sill = smoothstep(bw + 0.032, bw, bottomU);
    col = mix(col, vec3(0.14, 0.112, 0.088), sill);
    col += vec3(0.16) * smoothstep(bw + 0.036, bw + 0.026, bottomU) * step(bw, bottomU);
    return mix(col, preFrame, min(1.0, lean * 1.15)); // 乗り出すと枠が消えて景色だけ（leanが1に漸近しても0.87で完全に消し残像を防ぐ）
  }
`,L=t({buildFragment:()=>re,vertexSource:()=>te}),te=`
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`,R=`
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uIntensity;  // 朝霧の濃さ 0..1
  uniform float uBright;
  uniform vec2 uPan;
  uniform vec2 uParallax;    // 身を乗り出す/覗き込む並進視差（近景ほど大きく）
  uniform float uWindowOpen;
  uniform float uLeanOut;
  uniform float uGlass;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunGlow;
  uniform vec3 uDropTint;     // 近い山の緑

  float h11(float n) { return fract(sin(n) * 43758.5453123); }
  float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  // 雑音の格子点の値。289 で割った余りの並べ替えで、途中の値がすべて誤差のない整数（2^24 未満）＝隣り合う区画で同じ格子点が必ず同じ値になる。
  // 以前の小数のハッシュは、同じ格子点でも計算の順（定数のまとめ方）が区画ごとに違うと別の値になり、区画の境で稜線が縦に途切れ・空に四角い継ぎ目が出た（V36・V38）。
  float permL(float x) { return mod((x * 34.0 + 1.0) * x, 289.0); }
  float hL(vec2 i) { i = mod(i, 289.0); return permL(permL(i.x) + i.y) / 289.0; }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    float a = hL(i); float b = hL(i + vec2(1.0, 0.0));
    float c = hL(i + vec2(0.0, 1.0)); float d = hL(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < OCTAVES; i++) { s += a * vnoise(p); p *= 2.0; a *= 0.5; }
    return s;
  }

  // 稜線の高さ
  float ridgeLine(float x, float seed, float baseY, float rough, float amp) {
    return baseY + (fbm(vec2(x * rough + seed, 1.7)) - 0.5) * amp;
  }

  // 1つの山レイヤー。斜面の陰陽・稜線のリムライト・森のテクスチャ・谷の朝霧で立体感を出す。
  // lit=朝陽のリム強さ, tex=森テクスチャの強さ（近い山ほど大）。
  vec3 ridge(vec3 col, vec2 p, float x, float seed, float baseY, float rough, float amp,
             vec3 mcol, float mist, float lit, float tex) {
    float r = ridgeLine(x, seed, baseY, rough, amp);
    float inside = step(p.y, r);
    if (inside < 0.5) {
      // 山の外: 稜線の上にたなびく霧だけ
      float band = smoothstep(r + 0.10, r, p.y) * smoothstep(r - 0.06, r, p.y);
      return mix(col, vec3(0.95, 0.96, 0.96), band * mist);
    }
    // 斜面シェーディングは近い層(tex>0)のみ。遠い霞んだ層は2つ目のfbmを省いて軽量化。
    float belowTop = smoothstep(r, r - 0.20, p.y);             // 0=稜線 1=谷
    float shade = 0.5;
    if (tex > 0.01) {
      float rR = ridgeLine(x + 0.03, seed, baseY, rough, amp);
      shade = clamp(0.55 - (rR - r) * 6.0, 0.25, 1.0);        // 朝陽(左)に面する斜面ほど明るい
    }
    vec3 mc = mcol * mix(1.12, 0.70, belowTop) * mix(0.82, 1.12, shade);
    // 森のテクスチャ（近い山ほど）＋流れる雲の影が斜面を渡る。明暗＋緑の濃淡の二周波で、
    // なめらかなグラデの斜面に針葉樹の塊の手触りを与える（のっぺりした緑の面を脱す）。

  #if WIN_DETAIL == 0
    if (tex > 0.01) {
      float f1 = fbm(vec2(x * 26.0 + seed, p.y * 18.0)) - 0.5;
  #else
    float reliefH = 0.5;
    if (tex > 0.45) {
      // 山肌の起伏: 稜線から谷へ下る尾根と沢（横に細かく・縦に長い雑音の高さ）に、左上の朝日で陰を付ける
      float dX = 0.010;
      mat2 reliefRot = mat2(0.8, 0.6, -0.6, 0.8); // 雑音を斜めに回して読む（升目を陰に出さない）
      float hC = fbm(reliefRot * vec2(x * 7.0 + seed, p.y * 9.0 + seed)); reliefH = hC;
      float hR = fbm(reliefRot * vec2((x + dX) * 7.0 + seed, p.y * 9.0 + seed));
      vec3 nn = normalize(vec3((hC - hR), 0.35 * dX, dX * 2.2)); // 朝日は左＝横の傾きだけで陰を付ける
      float relief = clamp(dot(nn, normalize(vec3(-0.6, 0.5, 0.65))), 0.0, 1.0);
      mc *= mix(1.0, mix(0.80, 1.14, relief), tex * smoothstep(0.3, 0.6, tex));
      // 木立の点描（樹冠の丸い粒。上が明るく下が陰る）
      vec2 tc = vec2(x * 70.0 + floor(p.y * 58.0) * 0.5, p.y * 58.0); // 段ごとに半分ずらす（四角い並びにしない）
      vec2 ti = floor(tc);
      vec2 tf = fract(tc) - 0.5 - (vec2(h21(ti + seed), h21(ti + seed + 3.3)) - 0.5) * 0.7;
      float crown = smoothstep(0.42, 0.10, length(tf)) * step(0.25, h21(ti + seed + 7.7));
      mc *= mix(1.0, mix(0.93, 1.0 + 0.10 * smoothstep(-0.1, 0.4, tf.y), crown), tex * 0.8 * smoothstep(0.4, 0.8, tex));
    }
    if (tex > 0.01) {
      float f1 = (tex > 0.45 ? reliefH : fbm(vec2(x * 26.0 + seed, p.y * 18.0))) - 0.5; // 近い層は起伏の雑音を使い回す
  #endif


  #if WIN_DETAIL == 0
      float f2 = fbm(vec2(x * 58.0 + seed, p.y * 42.0)) - 0.5;
  #else
      float f2 = tex > 0.45 ? 0.0 : fbm(vec2(x * 58.0 + seed, p.y * 42.0)) - 0.5; // 近い層の細かな粒は木立の点描が受け持つ
  #endif
 // 細かな木立の粒
      mc *= 1.0 + (f1 * 0.20 + f2 * 0.11) * tex;
      mc = mix(mc, mc * vec3(0.85, 1.0, 0.80), max(0.0, -f1) * 0.45 * tex); // 谷筋の木陰は緑が深く沈む
      float cloudSh = smoothstep(0.42, 0.74, fbm(vec2(x * 0.55 + uTime * 0.02, 4.0))); // 大きな雲影
      mc *= 1.0 - cloudSh * 0.15 * tex;                                                 // 朝の斜面をゆっくり渡る
    }
    // 朝陽の当たる稜線のリムライト（朝の山あいの主役＝少し強めて稜線を金色に光らせる）
    mc += uSunGlow * smoothstep(r - 0.02, r, p.y) * lit * 0.5;
    col = mix(col, mc, inside);
    // 谷にたまる朝霧（近い層のみ。遠い層はfbmを省く）
    if (tex > 0.01) {
      float valley = smoothstep(r - 0.04, r - 0.16, p.y) * smoothstep(r - 0.34, r - 0.16, p.y);
      float drift = 0.6 + 0.4 * fbm(vec2(x * 3.0 + uTime * 0.02, p.y * 4.0));
      col = mix(col, vec3(0.93, 0.95, 0.97), valley * mist * drift * 0.8);
    }
    return col;
  }

  void main() {
    vec2 frag = gl_FragCoord.xy / uResolution.xy;
    float asp = uResolution.x / uResolution.y;
    float t = uTime;
    vec2 p = frag;
    // 一人称の視界（ヨー/ピッチ＋広角の湾曲）
    float yaw = uPan.x;
    float pitch = uPan.y;
    float ax = (p.x - 0.5) * asp;
    float curve = -0.10 * ax * ax;
    vec2 vp = vec2(p.x, p.y - pitch + curve);

    // 朝の空

  #if WIN_DETAIL == 0
    vec3 col = mix(uHorizon, uSkyMid, smoothstep(0.3, 0.66, vp.y));
    col = mix(col, uSkyTop, smoothstep(0.62, 1.0, vp.y));
  #else
    vec3 col = mix(uHorizon, uSkyMid, smoothstep(0.3, 0.55, vp.y));
    col = mix(col, uSkyTop, smoothstep(0.50, 0.86, vp.y));
    col = mix(col, uSkyTop * vec3(0.78, 0.86, 1.0), smoothstep(0.80, 1.05, vp.y)); // 天頂ほど深い青
  #endif

    // 高層の朝雲（見回すと流れる＝空も動く）。明るい霞んだ空には白い雲は溶けて見えないので、
    // 朝陽側は暖色に輝き／影側はごく淡い青灰で「浮く雲の立体」を出し、平らな上空に朝の情感を足す。
    float mcl = fbm(vec2((ax + yaw * 0.55) * 1.05 + uTime * 0.005, vp.y * 2.0));
    float cloudM = smoothstep(0.43, 0.64, mcl) * smoothstep(0.40, 0.74, vp.y);
    float warmSide = smoothstep(0.5, -0.45, ax);                                // 左(朝陽側)ほど暖色
    vec3 cloudC = mix(mix(uSkyMid, vec3(0.74, 0.79, 0.86), 0.5), vec3(1.0, 0.95, 0.86), warmSide); // 影側=淡青灰, 陽側=暖クリーム
    cloudC = mix(cloudC, uSunGlow, warmSide * 0.4);

  #if WIN_DETAIL == 0
    col = mix(col, cloudC, cloudM * 0.5);
  #else
    col = mix(col, cloudC, cloudM * 0.5);
    // 高い空の薄い雲（前からある雲の雑音を使い回し、上の空ほどはっきり白く見せる）
    col = mix(col, mix(vec3(0.97, 0.97, 0.96), uSkyMid, 0.2), smoothstep(0.50, 0.70, mcl) * smoothstep(0.62, 0.86, vp.y) * 0.5);
  #endif

    // 朝陽側の地平がほんのり燃える（霞に溶ける朝の温度差＝平らな空に奥行きと朝の情感）
    float glowH = smoothstep(0.58, 0.34, vp.y) * smoothstep(0.14, 0.40, vp.y);
    col = mix(col, mix(uHorizon, uSunGlow, 0.55), glowH * smoothstep(0.7, -0.6, ax) * 0.42);
    // 朝陽（世界に固定。首を振ると視界の中を移動する）。円盤＋薄明光線
    vec2 sunC = vec2(-0.25 - yaw * 0.6, 0.72);
    float sunDist = distance(vec2(ax, vp.y), sunC);
    float sun = exp(-sunDist * 3.0);

  #if WIN_DETAIL == 0
    col += uSunGlow * sun * 0.5;
  #else
    col += uSunGlow * sun * 0.28;
  #endif

    col = mix(col, vec3(1.0, 0.97, 0.9), smoothstep(0.05, 0.04, sunDist) * 0.7);
    vec2 sd = vec2(ax, vp.y) - sunC;
    float rays = (0.5 + 0.5 * sin(atan(sd.y, sd.x) * 16.0 + uTime * 0.08)) * exp(-length(sd) * 1.3);
    rays *= smoothstep(0.05, 0.085, length(sd)); // 便15 V63: 円盤の上には光の筋を重ねない（円盤が放射の筋で「割れた皿」に見えた）
    col += uSunGlow * rays * 0.05;

    float mistAmt = mix(0.25, 0.7, uIntensity);

    // 奥→手前（遠いほど空色に霞む）。回転はほぼ一律。lit=リム強, tex=森テクスチャ
    col = ridge(col, vp, ax + yaw * 0.22, 1.0, 0.60, 1.2, 0.16, mix(uSkyMid, uHorizon, 0.5), mistAmt, 0.10, 0.0);
    col = ridge(col, vp, ax + yaw * 0.40, 9.0, 0.52, 1.8, 0.20, mix(uDropTint, uSkyMid, 0.64), mistAmt * 0.85, 0.18, 0.25);

    // 雲海（谷を埋める朝霧の海。上面が起伏してゆっくり流れ、朝陽で縁が染まる。近い山が突き出る）
    float seaY = 0.47;
    float seaTop = (fbm(vec2((ax + yaw * 0.6) * 1.5 + uTime * 0.012, 3.0)) - 0.5) * 0.07; // うねる上面
    float seaBand = smoothstep(seaY + 0.11 + seaTop, seaY + 0.01 + seaTop, vp.y) * smoothstep(seaY - 0.15, seaY + 0.01 + seaTop, vp.y);
    float seaTex = fbm(vec2((ax + yaw * 0.6) * 2.2 + uTime * 0.015, vp.y * 6.0));
    vec3 seaCol = mix(vec3(0.90, 0.92, 0.95), mix(vec3(0.96, 0.94, 0.9), uSunGlow, 0.5),
                      smoothstep(0.02, -0.02, vp.y - (seaY + 0.01 + seaTop)) * 0.6); // 上面の縁が朝陽に染まる
    col = mix(col, seaCol, seaBand * (0.45 + 0.55 * smoothstep(0.32, 0.7, seaTex)) * mistAmt);

    col = ridge(col, vp, ax + yaw * 0.75, 21.0, 0.44, 2.6, 0.24, mix(uDropTint, uSkyMid, 0.28), mistAmt * 0.6, 0.26, 0.5);
    col = ridge(col, vp, ax + yaw * 1.10 + uParallax.x * 0.8, 37.0, 0.34, 3.4, 0.28, mix(uDropTint, vec3(0.10, 0.15, 0.10), 0.35), mistAmt * 0.35, 0.32, 0.8);
    col = ridge(col, vp, ax + yaw * 1.55 + uParallax.x * 1.4, 53.0, 0.20, 4.6, 0.30, vec3(0.08, 0.12, 0.08), 0.0, 0.38, 1.0);

    // 渡り鳥（はばたきながら弧を描いて山あいの空を渡る）
    col = flyingBirds(col, vec2(ax + yaw * 0.5, vp.y), t, 1.0);

    // ガラス現象（雪・雨）
    col = applyGlass(col, p, t, uGlass);

    vec3 preFrame = col; // 乗り出し用（枠前の景色）
    col = windowSash(col, p, preFrame, uLeanOut, asp); // 窓辺の額装（全情景で統一）

    col = applyGrade(col, frag); // 全情景共通の「記憶の風景」グレード＋水彩
    col *= uBright;
    col -= max(col - vec3(0.92), 0.0) * 0.5;
    col += (h21(frag * uResolution.xy + t) - 0.5) * 0.007;
    gl_FragColor = vec4(col, 1.0);
  }
`,ne={soft:`#define OCTAVES 5
`,standard:`#define OCTAVES 4
`,light:`#define OCTAVES 3
`},z=`#define WIN_DETAIL 1
`;function re(e){let t=ne[e]||ne.standard,n=R.replace(`void main()`,P+`
`+D+`
`+F+`
`+I+`
  void main()`);return t+z+n}var B=`
  float grHash(float n) { return fract(sin(n) * 43758.5453123); }
  // q=視界座標(ax, vp.y), sunScreen=太陽の画面位置, lightAmt=色×強さ, t=uTime。
  // 太陽から放射状の筋＋ゆっくりした揺らぎ＋距離フォールオフで“射し込む光”の立体感を出す。
  vec3 godRays(vec3 col, vec2 q, vec2 sunScreen, vec3 lightAmt, float t, float skyMask) {
    vec2 d = q - sunScreen;
    float dist = length(d);
    float ang = atan(d.y, d.x);
    // 角度方向に縞（筋）。複数周期を重ね、ゆっくり揺らぐ＝大気のゆらめき
    float shafts = 0.55 + 0.45 * sin(ang * 20.0 + sin(ang * 6.0 + t * 0.04) * 1.6);
    shafts *= 0.7 + 0.3 * sin(ang * 41.0 - t * 0.03);
    // 等間隔の人工的な櫛を避ける: 角度をハッシュで区切り「強い数本＋淡い筋」の不規則な光芒に。
    // 区切りをごくゆっくり流して、大気がゆらめくように強弱が移ろう。
    float aa = ang * 3.2 + sin(t * 0.02) * 0.5;
    float amp = mix(grHash(floor(aa)), grHash(floor(aa) + 1.0), smoothstep(0.0, 1.0, fract(aa)));
    shafts *= 0.4 + 0.7 * amp;
    shafts = shafts * shafts;
    // 太陽の近くほど強く、遠いと消える
    float falloff = exp(-dist * 1.7) * smoothstep(2.2, 0.12, dist);
    return col + lightAmt * shafts * falloff * skyMask;
  }
`,V=t({buildFragment:()=>ae,vertexSource:()=>H}),H=`
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`,ie=`
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uIntensity;  // 波のきらめきの強さ 0..1
  uniform float uBright;
  uniform vec2 uPan;
  uniform vec2 uParallax;    // 身を乗り出す/覗き込む並進視差（近景ほど大きく）
  uniform float uWindowOpen;
  uniform float uLeanOut;
  uniform float uGlass;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunGlow;
  uniform vec3 uDropTint;     // 海の深み

  float h11(float n) { return fract(sin(n) * 43758.5453123); }
  float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  // 雑音の格子点の値。289 で割った余りの並べ替えで、途中の値がすべて誤差のない整数（2^24 未満）＝隣り合う区画で同じ格子点が必ず同じ値になる。
  // 以前の小数のハッシュは、同じ格子点でも計算の順（定数のまとめ方）が区画ごとに違うと別の値になり、区画の境で稜線が縦に途切れ・空に四角い継ぎ目が出た（V36・V38）。
  float permL(float x) { return mod((x * 34.0 + 1.0) * x, 289.0); }
  float hL(vec2 i) { i = mod(i, 289.0); return permL(permL(i.x) + i.y) / 289.0; }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    float a = hL(i); float b = hL(i + vec2(1.0, 0.0));
    float c = hL(i + vec2(0.0, 1.0)); float d = hL(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < OCTAVES; i++) { s += a * vnoise(p); p *= 2.0; a *= 0.5; }
    return s;
  }

  void main() {
    vec2 frag = gl_FragCoord.xy / uResolution.xy;
    float asp = uResolution.x / uResolution.y;
    float t = uTime;
    vec2 p = frag;
    // 一人称の視界（ヨー/ピッチ＋ゆるい湾曲）
    float yaw = uPan.x;
    float pitch = uPan.y;
    float ax = (p.x - 0.5) * asp;
    float curve = -0.08 * ax * ax;
    vec2 vp = vec2(p.x, p.y - pitch + curve);

    float horizon = 0.60; // 窓の横桟（0.52）より上＝夕日の円盤が桟の裏に隠れない（以前は 0.52 で桟と重なっていた・V33）
    float sunAz = -0.24 * min(asp, 1.0);  // 世界に固定した夕陽の方位（便15 V58: 縦の桟〈画面の真ん中〉から外し、窓の左の枠の内に置く。以前の -0.05 は PC で円盤が桟の左に隠れた）
    float sunScreenX = sunAz - yaw * 0.55; // 見回すと夕陽も視界の中を移動する

    // ── 空（夕暮れ・水平線に沈む夕陽・層雲・地平の霞） ──
    vec3 sky = mix(uHorizon, uSkyMid, smoothstep(horizon, 0.82, vp.y));
    sky = mix(sky, uSkyTop, smoothstep(0.80, 1.0, vp.y));
    vec2 sunP = vec2(ax - sunScreenX, vp.y - (horizon + 0.02));
    float sunDist = length(sunP * vec2(1.0, 1.3));
    float sun = exp(-sunDist * 3.0);                        // 大きなグロー
    float sunDisc = smoothstep(0.058, 0.046, sunDist);     // 太陽円盤（水平線に半分沈む）
    sky += uSunGlow * sun * 0.58;
    sky = mix(sky, mix(uSunGlow, vec3(1.0, 0.96, 0.86), 0.45), sunDisc * 0.82); // 太陽の白飛びを抑え水平線を残す
    // 横に伸びる層雲（夕陽で底が染まる。見回すと流れる＝空も動く）
    float cl = fbm(vec2((ax + yaw * 0.45) * 1.2 + t * 0.006, vp.y * 3.0));
    float cloud = smoothstep(0.5, 0.75, cl) * smoothstep(horizon + 0.02, 0.96, vp.y);
    sky = mix(sky, mix(uHorizon, uSunGlow, 0.5), cloud * 0.35);
    // 地平の霞（海と空の境を柔らかく＝郷愁）
    float hazeB = exp(-abs(vp.y - horizon) * 24.0);
    sky = mix(sky, mix(uHorizon, uSunGlow, 0.3), hazeB * 0.4);
    // 高層の巻雲（薄く流れる筋。上空に奥行きを与える＝空の立体感）
    float cir = fbm(vec2((ax + yaw * 0.12) * 2.2 + t * 0.004, vp.y * 7.0 - 1.0));
    float cirrus = smoothstep(0.55, 0.78, cir) * smoothstep(0.66, 1.0, vp.y);
    sky = mix(sky, mix(uSkyMid, uSunGlow, 0.28 + 0.3 * sun), cirrus * 0.16);

    // ── 海面（寄せるうねり・フレネル・夕陽の道・波頭の泡）。穏やかで層を成す本物の海。 ──

  #if WIN_DETAIL == 0
    float depth = clamp((horizon - vp.y) / horizon, 0.0, 1.0); // 0=水平線, 1=手前
    // 遠近: 手前ほど波が大きく、水平線ほど詰まる（高周波になりすぎないよう抑える）
    float persp = 1.0 / (depth * 0.85 + 0.13);
    vec2 swuv = vec2((ax + yaw) * persp * 0.6, depth * persp);
    // うねり（数周期の重なり。岸へゆっくり寄せる）
    float swell = sin(swuv.y * 1.9 - t * 0.5) * 0.5
                + sin(swuv.y * 4.1 + swuv.x * 0.4 - t * 0.8) * 0.27
                + sin(swuv.y * 8.5 - t * 1.0) * 0.12;
    float ripple = (fbm(swuv * vec2(1.0, 1.7) + vec2(t * 0.04, -t * 0.24)) - 0.5);
    float fres = smoothstep(0.0, 0.45, depth);                 // 手前=深い藍, 水平線=反射
    vec3 reflC = mix(uHorizon, uSunGlow, sun * 0.5);
    vec3 water = mix(reflC, uDropTint, fres);
    water *= 0.87 + 0.16 * (swell * 0.6 + ripple);             // うねりの陰影（控えめ）
    // 夕陽の道（太陽の真下に伸びる、揺らめく光の柱）。明滅は穏やかに。
    float pathW = exp(-abs(ax - sunScreenX) * (2.4 + depth * 4.0));
    float glint = smoothstep(0.0, 0.55, ripple + swell * 0.25 + 0.5);
    float scint = 0.62 + 0.38 * sin(swuv.x * 13.0 + swuv.y * 8.0 - t * 4.0);
    water += uSunGlow * pathW * glint * scint * mix(0.5, 1.0, uIntensity);
    // 低い夕陽がさざ波の無数の面に当たり横へ広がるきらめき（一筋の道でなく面で煌めく＝評価 美術-M4）。
    float glitBand = smoothstep(0.0, 0.30, depth) * (1.0 - smoothstep(0.30, 0.66, depth)); // 水平線寄りの帯
    // 四角いセル(step+floor)＝ブロック状のきらめきを脱す。各セルに丸い輝点を散らし、点ごとに明滅。
    vec2 gcell = vec2(swuv.x * 78.0, swuv.y * 44.0 - t * 1.7);
    vec2 gid = floor(gcell);
    vec2 goff = (vec2(h21(gid), h21(gid + 3.1)) - 0.5) * 0.7;          // セル内の輝点位置をばらす
    float gd = length(fract(gcell) - 0.5 - goff);
    float gh = h21(gid + 1.7);
    float gtw = 0.45 + 0.55 * sin(t * 5.5 + gh * 40.0);               // 点ごとの明滅
    float glitPts = smoothstep(0.32, 0.0, gd) * step(0.72, gh) * max(gtw, 0.0); // 約3割のセルに丸い輝点
    float glitSun = 0.34 + 0.66 * exp(-abs(ax - sunScreenX) * 1.1);                         // 太陽側ほど密に・広く
    water += uSunGlow * glitPts * glitBand * glitSun * (0.55 + 0.45 * scint) * 0.7 * mix(0.5, 1.0, uIntensity);
    // 波頭の泡（手前の大きなうねりの頂に白く・横に寄せる筋）
    float crestLine = sin(swuv.y * 4.5 - t * 0.6) * 0.5 + 0.5;
    float foam = smoothstep(0.74, 0.96, crestLine + ripple * 0.4) * smoothstep(0.30, 0.85, depth);
    water = mix(water, vec3(0.84, 0.88, 0.91), foam * 0.18);
    // うねりの「面の傾き」で陰影と反射を変える＝平らな海でなく3Dに起伏して寄せる
    float swellSlope = cos(swuv.y * 1.9 - t * 0.5) * 0.5
                     + cos(swuv.y * 4.1 + swuv.x * 0.4 - t * 0.8) * 0.27;
    water *= 1.0 + swellSlope * 0.10;                       // 受光する面は明るく、谷は翳る
    // 水平線側へ立ち上がる面ほど空と夕陽を映す（フレネル×傾き）
    float skyFace = smoothstep(-0.1, 0.6, swellSlope) * (0.35 + 0.65 * fres);
    water = mix(water, mix(uHorizon, uSunGlow, sun * 0.5 + 0.15), skyFace * 0.12);

  #else
    // 窓の高さ（海面から約6m）から見下ろす海面。画面の1点ごとに視線と海面の交点を出し、そこで波の傾きを足し合わせる
    float dyH = max(horizon - vp.y, 0.0008);
    float Fz = 1.15;
    vec3 vdir = normalize(vec3(ax, -dyH, Fz));
    float Hc = 14.0;
    vec2 wp = vec2((ax + yaw * 0.9) * Hc / dyH, Fz * Hc / dyH); // 海面の上の位置（m）
    float far = wp.y;
    float fade = 1.0 / (1.0 + far * 0.012);                     // 遠くの細かい波は均して、ちらつかせない
    vec2 g = vec2(0.0);
    float hgt = 0.0;
    // うねりと風の波（向き・波長・速さの違う6本の和＝規則的に見えない）
    vec4 W0 = vec4(normalize(vec2(0.25, -1.0)), 0.21, 0.50);
    vec4 W1 = vec4(normalize(vec2(-0.55, -1.0)), 0.37, 0.30);
    vec4 W2 = vec4(normalize(vec2(0.9, -1.0)), 0.63, 0.16);
    vec4 W3 = vec4(normalize(vec2(-1.0, -0.35)), 1.05, 0.08);
    vec4 W4 = vec4(normalize(vec2(0.3, -0.7)), 1.7, 0.045);
    vec4 W5 = vec4(normalize(vec2(-0.8, -0.9)), 2.6, 0.025);
    float ph;
    ph = dot(W0.xy, wp) * W0.z + t * 0.9; hgt += sin(ph) * W0.w; g += W0.xy * W0.z * cos(ph) * W0.w;
    ph = dot(W1.xy, wp) * W1.z + t * 1.2; hgt += sin(ph) * W1.w; g += W1.xy * W1.z * cos(ph) * W1.w;
    ph = dot(W2.xy, wp) * W2.z + t * 1.6; hgt += sin(ph) * W2.w; g += W2.xy * W2.z * cos(ph) * W2.w;
    ph = dot(W3.xy, wp) * W3.z + t * 2.1; hgt += sin(ph) * W3.w; g += W3.xy * W3.z * cos(ph) * W3.w;
    ph = dot(W4.xy, wp) * W4.z + t * 2.7; g += W4.xy * W4.z * cos(ph) * W4.w * (1.0 - smoothstep(30.0, 140.0, far));
    g += (vec2(vnoise(wp * 2.7 + vec2(t * 0.7, -t * 0.9)), vnoise(wp * 2.7 + vec2(3.1 - t * 0.8, 7.7 + t * 0.5))) - 0.5) * 0.22 * (1.0 - smoothstep(18.0, 60.0, far)); // 手前のさざ波
    g *= fade * 0.9;
    vec3 nrm = normalize(vec3(-g.x, 1.0, -g.y));
    vec3 rdir = reflect(vdir, nrm);
    rdir.y = abs(rdir.y);
    // 映る空（同じ空の色の並び。仰角を画面の高さに読み替える）
    float ry = horizon + rdir.y / max(rdir.z, 0.2) * 0.9;
    vec3 rsky = mix(uHorizon, uSkyMid, smoothstep(horizon, 0.82, ry));
    rsky = mix(rsky, uSkyTop, smoothstep(0.80, 1.0, ry));
    vec3 sdir = normalize(vec3(sunScreenX, 0.03, Fz));
    float sd2 = max(dot(rdir, sdir), 0.0);
    rsky += uSunGlow * pow(sd2, 12.0) * 0.45;
    float fr = 0.03 + 0.97 * pow(1.0 - max(dot(nrm, -vdir), 0.0), 5.0);
    // 水の地の色（深い藍。陽の側を向く波の腹はわずかに透けて明るい）
    vec3 body = uDropTint * (0.75 + 0.25 * smoothstep(-0.3, 0.6, hgt));
    body += mix(uDropTint, uSunGlow, 0.35) * smoothstep(0.1, 0.6, hgt) * 0.10 * (1.0 - smoothstep(30.0, 90.0, far));
    vec3 water = mix(body, rsky, clamp(fr, 0.0, 1.0));
    // 夕日の照り返し（波の面ごとの鏡の光＝光の道とまたたきは、ここから自然に出る）
    float spec = pow(sd2, 1400.0) * 7.0 + pow(sd2, 260.0) * 0.45;
    spec *= mix(0.55, 1.0, smoothstep(20.0, 80.0, far)); // 手前は照り返しを絞る（白い塊にしない）
    water += uSunGlow * spec * mix(0.6, 1.0, uIntensity);
    // 手前の砕けかけた波頭の泡
    float foam = smoothstep(0.62, 0.95, hgt + vnoise(wp * 1.6 + t * 0.2) * 0.3) * (1.0 - smoothstep(14.0, 40.0, far));
    water = mix(water, vec3(0.86, 0.88, 0.90) * mix(vec3(1.0), uSunGlow, 0.2), foam * 0.35);
    // 水平線は空の霞に溶かす
    water = mix(water, mix(uHorizon, uSunGlow, 0.3), (1.0 - smoothstep(0.0, 0.035, dyH)) * 0.6);
  #endif
    vec3 col = (vp.y > horizon) ? sky : water;
    // 薄明光線（god rays）: 夕陽から放射する光の筋＝空の立体的な大気。直線的な人工感を避け控えめに。
    col = godRays(col, vec2(ax, vp.y), vec2(sunScreenX, horizon + 0.02), uSunGlow * 0.085, t, smoothstep(horizon, horizon + 0.08, vp.y));

    // 遠い島影（世界に固定。空気遠近で淡く霞む。低くなだらかに。）
    float islX = 0.42 - yaw * 0.45;
    float islY = horizon + 0.012 + (fbm(vec2((ax + yaw) * 1.6 + 5.0, 0.0)) - 0.5) * 0.022;
    float isl = step(vp.y, islY) * step(horizon - 0.004, vp.y) *
                smoothstep(0.26, 0.10, abs(ax - islX));
    vec3 islCol = mix(mix(uDropTint, uHorizon, 0.5), uSkyMid, 0.35); // 空気遠近で空に寄せる
    col = mix(col, islCol, clamp(isl, 0.0, 1.0) * 0.5);

    // 灯台（遠くの岬に立つ。光がゆっくり明滅する）
    float lhX = 0.62 - yaw * 0.7;
    float lhTop = horizon + 0.055;

  #if WIN_DETAIL == 0
    float lhTower = step(abs(ax - lhX), 0.006) * step(vp.y, lhTop) * step(horizon + 0.002, vp.y);
    col = mix(col, vec3(0.04, 0.05, 0.07), lhTower);
  #else
    // 岬の岩（灯台の立つ低い陸。夕日の逆光で輪郭が光る）
    float capeTop = horizon + 0.004 + max(0.0, 0.02 - abs(ax - lhX - 0.03) * 0.12) + (vnoise(vec2(ax * 60.0, 2.0)) - 0.5) * 0.004;
    float cape = step(vp.y, capeTop) * step(horizon - 0.002, vp.y) * smoothstep(0.20, 0.12, abs(ax - lhX - 0.03));
    col = mix(col, mix(vec3(0.12, 0.10, 0.11), uHorizon * 0.5, 0.4), cape);
    // 白い灯台（上へ細る塔・陽の側は明るく裏は陰る・黒い灯室）
    float lhH = 0.07, lhY0 = capeTop - 0.004;
    float ty = clamp((vp.y - lhY0) / lhH, 0.0, 1.0);
    float tw = mix(0.0085, 0.0055, ty);
    float tx = (ax - lhX) / tw;
    float tower = step(abs(tx), 1.0) * step(lhY0, vp.y) * step(vp.y, lhY0 + lhH * 0.86);
    vec3 wall = mix(vec3(0.86, 0.82, 0.80), vec3(0.42, 0.38, 0.44), smoothstep(-0.6, 0.9, tx)); // 夕日は左＝左が明るい
    wall = mix(wall, wall * mix(vec3(1.0), uSunGlow, 0.5), 0.5);
    wall *= 1.0 - step(0.45, ty) * step(ty, 0.55) * 0.55; // 帯
    col = mix(col, wall, tower);
    float lantern = step(abs(ax - lhX), 0.0062) * step(lhY0 + lhH * 0.86, vp.y) * step(vp.y, lhY0 + lhH);
    col = mix(col, vec3(0.08, 0.07, 0.08), lantern);
    lhTop = lhY0 + lhH * 0.93;
  #endif

    float lhLight = exp(-length(vec2(ax - lhX, vp.y - lhTop) * vec2(1.0, 1.2)) * 55.0);
    float beam = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * 0.7), 4.0); // ゆっくり強く灯る
    col += vec3(1.0, 0.95, 0.8) * lhLight * beam * 0.85;

    // 漁火（遠くの漁船の灯り。水平線近くにぽつぽつ揺れる）
    for (int fi2 = 0; fi2 < 3; fi2++) {
      float ff = float(fi2);
      float fx2 = (h11(ff * 7.0 + 1.0) - 0.5) * 1.5 - yaw * 0.8;
      float fy2 = horizon - 0.012 - h11(ff * 3.0 + 2.0) * 0.014;
      float fd = length(vec2(ax - fx2, vp.y - fy2) * vec2(1.0, 2.6));
      float bob = 0.55 + 0.45 * sin(t * 0.5 + ff * 2.0);
      col += mix(vec3(1.0, 0.78, 0.5), vec3(0.8, 0.9, 1.0), h11(ff * 5.0)) * exp(-fd * 130.0) * bob * 0.6;
    }

    // 手前の防波堤（左手のテトラ/岩のシルエット）。海辺にいる手応え
    float bwTop = 0.115 + (fbm(vec2((ax + yaw * 1.1) * 5.0, 1.0)) - 0.5) * 0.035;
    float breakwater = step(vp.y, bwTop) * smoothstep(-0.15, -0.5, ax - 0.0);

  #if WIN_DETAIL == 0
    col = mix(col, vec3(0.03, 0.035, 0.045), clamp(breakwater, 0.0, 1.0));
  #else
    // 手前の岩（夕日を受ける面は暖かく、裏は青く陰る。輪郭に光）
    if (breakwater > 0.001) {
    float rk = fbm(vec2((ax + yaw * 1.1) * 14.0, vp.y * 14.0));
    float rkL = fbm(vec2((ax + yaw * 1.1) * 14.0 + 0.08, vp.y * 14.0 + 0.08));
    float rlit = clamp((rk - rkL) * 6.0 + 0.45, 0.0, 1.0);
    vec3 rock = mix(vec3(0.10, 0.10, 0.13), vec3(0.42, 0.30, 0.24), rlit);
    rock = mix(rock, rock * uSunGlow * 1.3, 0.35 * rlit);
    rock += uSunGlow * smoothstep(bwTop - 0.012, bwTop, vp.y) * 0.35;
    col = mix(col, rock, clamp(breakwater, 0.0, 1.0));
    }
  #endif


    // 海鳥（はばたきながら弧を描いて海の空を渡る）
    // 便15 V61: かもめは縦の桟（画面の真ん中）の手前で消え、過ぎてから現れる（桟にかかって半分に切れて見えた）
    col = flyingBirdsAvoid(col, vec2(ax + yaw * 0.5, vp.y), t, 1.0, yaw * 0.5, 0.011 * asp / max(asp, 1.0) + 0.03);

    // ガラス現象
    col = applyGlass(col, p, t, uGlass);

    vec3 preFrame = col; // 乗り出し用（枠前の景色）
    col = windowSash(col, p, preFrame, uLeanOut, asp); // 窓辺の額装（全情景で統一）

    col = applyGrade(col, frag); // 全情景共通の「記憶の風景」グレード＋水彩
    col *= uBright;
    col -= max(col - vec3(0.92), 0.0) * 0.5;
    col += (h21(frag * uResolution.xy + t) - 0.5) * 0.007;
    gl_FragColor = vec4(col, 1.0);
  }
`,U={soft:`#define OCTAVES 5
`,standard:`#define OCTAVES 4
`,light:`#define OCTAVES 3
`},W=`#define WIN_DETAIL 1
`;function ae(e){let t=U[e]||U.standard,n=ie.replace(`void main()`,P+`
`+D+`
`+F+`
`+B+`
`+I+`
  void main()`);return t+W+n}var oe={rainGlass:O,windowMountains:L,windowSea:V};function se(e){return oe[e]||oe.rainGlass}var G=[`soft`,`standard`,`light`],ce={"3d":{soft:{cap:2,px:83e5,min:1,shadow:4096,bloom:!0},standard:{cap:1.6,px:24e5,min:.96,shadow:2048,bloom:!0},light:{cap:1.2,px:14e5,min:.8,shadow:1024,bloom:!1}},"2d":{soft:{cap:2.25,px:83e5,min:.5},standard:{cap:1.75,px:3e6,min:.5},light:{cap:1.4,px:16e5,min:.5}}},le=.75,K=1.3;function ue(e){return G.includes(e)?e:`standard`}function de(e,t,{dpr:n=1,cssW:r=1,cssH:i=1}={}){t=ue(t);let a=ce[e][t],o=n<=K,s=Math.max(1,r*i),c=o&&t===`soft`?a.cap:Math.min(n,a.cap);c=Math.min(c,Math.sqrt(a.px/s));let l=Math.min(e===`3d`&&o&&t!==`light`?n:a.min,c);e===`3d`&&o&&t!==`light`&&(c=Math.max(c,l));let u=Math.max(l,Math.min(c,c*le));return{q:t,cap:+c.toFixed(3),floor:+l.toFixed(3),fly:+u.toFixed(3),shadow:a.shadow||null,bloom:a.bloom!==!1}}function fe(e){let t=e.replace(`#`,``);return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]}function q(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function pe(e,t,n,r,i,a){let o=2*i+1,s=a?n:r,c=a?r:n;for(let r=0;r<c;r++)for(let c=0;c<3;c++){let l=e=>{let t=Math.min(s-1,Math.max(0,e));return(a?r*n+t:t*n+r)*3+c},u=0;for(let t=-i;t<=i;t++)u+=e[l(t)];for(let n=0;n<s;n++)t[l(n)]=u/o,u+=e[l(n+i+1)]-e[l(n-i)]}}function me(e,t=2,n=3){try{let r=Math.max(1,Math.round((e.naturalWidth||e.width)/2)),i=Math.max(1,Math.round((e.naturalHeight||e.height)/2)),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});if(!o)return null;o.drawImage(e,0,0,r,i);let s=o.getImageData(0,0,r,i),c=s.data,l=new Float32Array(r*i*3),u=new Float32Array(r*i*3);for(let e=0,t=0;e<c.length;e+=4,t+=3)l[t]=c[e],l[t+1]=c[e+1],l[t+2]=c[e+2];for(let e=0;e<n;e++)pe(l,u,r,i,t,!0),[l,u]=[u,l],pe(l,u,r,i,t,!1),[l,u]=[u,l];for(let e=0,t=0;e<c.length;e+=4,t+=3)c[e]=l[t],c[e+1]=l[t+1],c[e+2]=l[t+2],c[e+3]=255;return o.putImageData(s,0,0),a}catch{return null}}var he=`/seasons/`,J=33.4,ge=`
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`,Y=`
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform sampler2D uTex;
  uniform vec2 uResolution;
  void main() {
    vec2 inv = 1.0 / uResolution;
    vec2 uv = gl_FragCoord.xy * inv;
    vec3 rgbM  = texture2D(uTex, uv).rgb;
    vec3 rgbNW = texture2D(uTex, uv + vec2(-1.0, -1.0) * inv).rgb;
    vec3 rgbNE = texture2D(uTex, uv + vec2( 1.0, -1.0) * inv).rgb;
    vec3 rgbSW = texture2D(uTex, uv + vec2(-1.0,  1.0) * inv).rgb;
    vec3 rgbSE = texture2D(uTex, uv + vec2( 1.0,  1.0) * inv).rgb;
    vec3 luma = vec3(0.299, 0.587, 0.114);
    float lM = dot(rgbM, luma);
    float lNW = dot(rgbNW, luma), lNE = dot(rgbNE, luma);
    float lSW = dot(rgbSW, luma), lSE = dot(rgbSE, luma);
    float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    // 平坦な領域は AA せず、ごく軽い先鋭化だけ（解像感を底上げ）
    vec3 blur4 = (rgbNW + rgbNE + rgbSW + rgbSE) * 0.25;
    if (lMax - lMin < 0.018) {
      gl_FragColor = vec4(clamp(rgbM + (rgbM - blur4) * 0.18, 0.0, 1.0), 1.0);
      return;
    }
    vec2 dir;
    dir.x = -((lNW + lNE) - (lSW + lSE));
    dir.y =  ((lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * 0.125, 1.0 / 128.0);
    float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * rcpMin, -8.0, 8.0) * inv;
    vec3 rA = 0.5 * (texture2D(uTex, uv + dir * (1.0 / 3.0 - 0.5)).rgb
                   + texture2D(uTex, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 rB = rA * 0.5 + 0.25 * (texture2D(uTex, uv + dir * -0.5).rgb
                               + texture2D(uTex, uv + dir *  0.5).rgb);
    float lB = dot(rB, luma);
    vec3 aa = (lB < lMin || lB > lMax) ? rA : rB;
    // アンシャープマスク（FXAA とソフトな手続き描画で失われた解像感を取り戻す＝くっきり）
    aa += (aa - blur4) * 0.42;
    gl_FragColor = vec4(clamp(aa, 0.0, 1.0), 1.0);
  }
`;function _e(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`シェーダーのコンパイルに失敗:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)}function ve(e){let t=e.getContext(`webgl`,{antialias:!1,alpha:!1})||e.getContext(`experimental-webgl`);if(!t)return null;let n=null;function r(){n=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW)}r();let i=null,a={},o=-1,s=-1,c=null,l=null,u=0,d=0,f=!0;function p(){let e=_e(t,t.VERTEX_SHADER,ge),n=_e(t,t.FRAGMENT_SHADER,Y);if(!e||!n)return!1;let r=t.createProgram();return t.attachShader(r,e),t.attachShader(r,n),t.linkProgram(r),t.getProgramParameter(r,t.LINK_STATUS)?(i=r,o=t.getAttribLocation(r,`aPosition`),a={uTex:t.getUniformLocation(r,`uTex`),uResolution:t.getUniformLocation(r,`uResolution`)},!0):(console.error(`FXAAプログラムのリンクに失敗:`,t.getProgramInfoLog(r)),!1)}p();function m(e,n){i&&(c||=t.createFramebuffer(),(!l||u!==e||d!==n)&&(l||=t.createTexture(),t.bindTexture(t.TEXTURE_2D,l),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,e,n,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.bindFramebuffer(t.FRAMEBUFFER,c),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,l,0),t.bindFramebuffer(t.FRAMEBUFFER,null),u=e,d=n))}let h=null,g=0,_=null,v=0,y=null;function b(e){let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),n}function x(e,t){let n=new Image,r=null;n.onload=()=>{r=b(n),t(r,n)},n.onerror=()=>t(null),n.src=e}function S(e){let n=e&&e.pano?e.pano:null;n!==y&&(y=n,h&&t.deleteTexture(h),_&&t.deleteTexture(_),h=null,_=null,g=0,v=0,n&&(x(he+e.pano,e=>{if(n!==y){e&&t.deleteTexture(e);return}h=e,g=+!!e}),e.panoDepth&&x(he+e.panoDepth,e=>{if(n!==y){e&&t.deleteTexture(e);return}_=e,v=+!!e})))}let C=null,w=0,T=null,E=null,ee=1,D=null;function O(e){let n=e&&e.bg?e.bg:null;n!==T&&(T=n,C&&t.deleteTexture(C),D&&t.deleteTexture(D),C=null,D=null,E=null,w=0,n&&x(he+e.bg,(r,i)=>{if(n!==T){r&&t.deleteTexture(r);return}if(C=r,E=r?n:null,i&&i.naturalHeight&&(ee=i.naturalWidth/i.naturalHeight),r&&i&&(e.render||`rainGlass`)===`rainGlass`){let e=me(i);e&&(D=b(e))}w=+!!r}))}let k=null,A={},j=`standard`,M=`rainGlass`,N=0,P=0,F=1,I=0,L=null,te={rain:.65,brightness:1,quality:`standard`},R=0,ne=performance.now(),z=1,re=0,B=0,V=16.7,H=0,ie=0,U=0,W=60,ae=e=>e*e*(3-2*e),oe=(e,t,n)=>e+Math.sign(t-e)*Math.min(n,Math.abs(t-e)),G={open:1.15,lean:1.5},ce=0,le=0,K=0,pe=0,ve=0,ye=0,be=0,xe=2.6,Se=typeof performance<`u`?performance.now():0,Ce=()=>{Se=typeof performance<`u`?performance.now():Date.now()},we={x:0,y:0},X={x:0,y:0},Te={x:2.6,y:.46},Ee={x:0,y:0},De=0,Oe=!1;function ke(e,r){let a=se(r),o=_e(t,t.VERTEX_SHADER,a.vertexSource),c=_e(t,t.FRAGMENT_SHADER,a.buildFragment(e));if(!o||!c)return!1;let l=t.createProgram();if(t.attachShader(l,o),t.attachShader(l,c),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))return console.error(`プログラムのリンクに失敗:`,t.getProgramInfoLog(l)),!1;k&&t.deleteProgram(k),k=l,t.useProgram(k);let u=t.getAttribLocation(k,`aPosition`);return s=u,t.bindBuffer(t.ARRAY_BUFFER,n),t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),A={uResolution:t.getUniformLocation(k,`uResolution`),uTime:t.getUniformLocation(k,`uTime`),uPan:t.getUniformLocation(k,`uPan`),uParallax:t.getUniformLocation(k,`uParallax`),uReduceMotion:t.getUniformLocation(k,`uReduceMotion`),uWindowOpen:t.getUniformLocation(k,`uWindowOpen`),uLeanOut:t.getUniformLocation(k,`uLeanOut`),uSeason:t.getUniformLocation(k,`uSeason`),uLowRise:t.getUniformLocation(k,`uLowRise`),uGlass:t.getUniformLocation(k,`uGlass`),uFoliage:t.getUniformLocation(k,`uFoliage`),uFlash:t.getUniformLocation(k,`uFlash`),uPano:t.getUniformLocation(k,`uPano`),uHasPano:t.getUniformLocation(k,`uHasPano`),uBg:t.getUniformLocation(k,`uBg`),uHasBg:t.getUniformLocation(k,`uHasBg`),uBgAspect:t.getUniformLocation(k,`uBgAspect`),uBgBlur:t.getUniformLocation(k,`uBgBlur`),uDepth:t.getUniformLocation(k,`uDepth`),uHasDepth:t.getUniformLocation(k,`uHasDepth`),uIntensity:t.getUniformLocation(k,`uIntensity`),uBright:t.getUniformLocation(k,`uBright`),uSkyTop:t.getUniformLocation(k,`uSkyTop`),uSkyMid:t.getUniformLocation(k,`uSkyMid`),uHorizon:t.getUniformLocation(k,`uHorizon`),uSunGlow:t.getUniformLocation(k,`uSunGlow`),uDropTint:t.getUniformLocation(k,`uDropTint`)},j=ue(e),M=r,W=60,f=e!==`light`&&!!i,!0}function Ae(){let n=de(`2d`,j,{dpr:window.devicePixelRatio||1,cssW:e.clientWidth||1,cssH:e.clientHeight||1}).cap*z,r=Math.max(1,Math.floor(e.clientWidth*n)),i=Math.max(1,Math.floor(e.clientHeight*n));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i),t.viewport(0,0,e.width,e.height)}let je=0,Me=!1,Ne=.45,Z=.45;function Pe(e){if(Me)return Ne;let t=L&&L.driftPeriod||360,n=(e-je)/t,r=.45+.55*(n<=0?0:n>=1?1:n*n*(3-2*n));return Z=r,r}function Fe(e){e=!!e,e&&!Me&&(Ne=Z),Me=e}/[?&]dev=1/.test(location.search)&&(window.__driftTo=e=>{Ne=Math.max(0,Math.min(1,e)),Me=!0});function Ie(e){let t=L.palette,n=Pe(e),r=e=>q(fe(t.early[e]),fe(t.late[e]),n);return{skyTop:r(`skyTop`),skyMid:r(`skyMid`),horizon:r(`horizon`),sunGlow:r(`sunGlow`),dropTint:r(`dropTint`)}}function Le(r){R=requestAnimationFrame(Le);let u=r-Se>4e3;if(r-U<(u?50:30))return;if(re>0||B>0){let e=performance.now()+re+B;for(B=0;performance.now()<e;);}if(De>.001&&(Se=r),U=r,e.clientWidth<1||e.clientHeight<1)return;if(H>0&&!u){let e=r-H;e>0&&e<120?(ie=0,V=V*.9+e*.1):e>=120&&e<1e3&&++ie>=2&&(V=V*.9+Math.min(e,300)*.1)}H=r,u||(W>0?W--:V>42&&z>.5?(z=Math.max(.5,z-(V>70?.15:.1)),W=60):V<J*1.1&&z<1&&(z=Math.min(1,z+.06),W=120)),Ae();let d=(r-ne)/1e3,p=X.x-we.x,y=X.y-we.y;we.x+=p*.12,we.y+=y*.12;let b=e=>Math.max(-.14,Math.min(.14,e));t.useProgram(k),t.bindBuffer(t.ARRAY_BUFFER,n),t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0),f&&(m(e.width,e.height),t.bindFramebuffer(t.FRAMEBUFFER,c),t.viewport(0,0,e.width,e.height)),t.uniform2f(A.uResolution,e.width,e.height),t.uniform1f(A.uTime,d);let x=+!Oe,S=(Math.sin(d*.09)*.012+Math.sin(d*.043+1.3)*.006)*x,T=Math.sin(d*.06+.7)*.006*x;t.uniform2f(A.uPan,we.x+S,we.y+T),A.uParallax&&t.uniform2f(A.uParallax,b(p*.09+Ee.x),b(y*.06+Ee.y)),A.uReduceMotion&&t.uniform1f(A.uReduceMotion,+!!Oe);let E=Math.min(.05,Math.max(0,d-be));if(be=d,K=oe(K,le,E/G.open),ye=oe(ye,ve,E/G.lean),ce=ae(K),pe=ae(ye),A.uWindowOpen&&t.uniform1f(A.uWindowOpen,ce),A.uLeanOut&&t.uniform1f(A.uLeanOut,pe),Te.x=xe+pe*Math.max(0,3.14-xe),A.uSeason&&t.uniform1f(A.uSeason,F),A.uLowRise&&t.uniform1f(A.uLowRise,I),t.uniform1f(A.uGlass,N),A.uFoliage&&t.uniform1f(A.uFoliage,P),A.uFlash&&t.uniform1f(A.uFlash,De),De>.001?De*=.92:De=0,t.uniform1f(A.uIntensity,te.rain),A.uPano&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h),t.uniform1i(A.uPano,0),t.uniform1f(A.uHasPano,g),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,_),t.uniform1i(A.uDepth,1),t.uniform1f(A.uHasDepth,v)),A.uBg&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,C),t.uniform1i(A.uBg,2),t.uniform1f(A.uHasBg,w),A.uBgAspect&&t.uniform1f(A.uBgAspect,ee)),A.uBgBlur&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,D||C),t.uniform1i(A.uBgBlur,3)),t.uniform1f(A.uBright,te.brightness),L){let e=Ie(d);t.uniform3fv(A.uSkyTop,e.skyTop),t.uniform3fv(A.uSkyMid,e.skyMid),t.uniform3fv(A.uHorizon,e.horizon),t.uniform3fv(A.uSunGlow,e.sunGlow),t.uniform3fv(A.uDropTint,e.dropTint)}t.drawArrays(t.TRIANGLES,0,3),f&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,n),t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,l),t.uniform1i(a.uTex,0),t.uniform2f(a.uResolution,e.width,e.height),t.drawArrays(t.TRIANGLES,0,3))}let Re=new Set;function ze(){Re.size||(R||=requestAnimationFrame(Le))}function Be(){R&&=(cancelAnimationFrame(R),0)}document.addEventListener(`visibilitychange`,()=>{document.hidden?Be():ze()}),window.addEventListener(`resize`,Ae),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Be()},!1),e.addEventListener(`webglcontextrestored`,()=>{r(),h=null,_=null,g=0,v=0,y=null,C=null,D=null,w=0,T=null,c=null,l=null,u=0,d=0,p(),ke(j,M)&&(L&&(S(L),O(L)),Ae(),ze())},!1);let Ve=(e,t)=>Math.max(-t,Math.min(t,e)),He=e=>e&&e.glass===`snow`?2:e&&e.glass===`rain`?1:0,Q=e=>e&&e.foliage===`petals`?2:e&&e.foliage===`leaves`?1:0,Ue=e=>{let t=e&&e.id||``;return t.indexOf(`spring`)===0?0:t.indexOf(`autumn`)===0?2:t.indexOf(`winter`)===0?3:1};return{ok:!0,pause(e=`engine`){Re.add(e),Be()},resume(e=`engine`){Re.delete(e),ze()},isRunning(){return!!R},scale(){return+z.toFixed(3)},adapt(){return{scale:+z.toFixed(3),ema:+V.toFixed(1),cooldown:W}},simStall(e){B=e||0,Ce()},simLoad(e){re=e||0,Ce()},poke(){Ce()},bgInfo(){return{key:T,texKey:E,ready:w,aspect:+ee.toFixed(3)}},freeFBO(){try{l&&t.deleteTexture(l),c&&t.deleteFramebuffer(c)}catch{}c=null,l=null,u=0,d=0},addPan(e,t){Ce(),X.x=Ve(X.x+e,Te.x),X.y=Ve(X.y+t,Te.y)},getPan(){return{x:X.x,y:X.y}},setPanTarget(e,t){Ce(),X.x=Ve(e,Te.x),X.y=Ve(t,Te.y)},applyTilt(e,t){Ce(),e=Math.max(-1,Math.min(1,e)),t=Math.max(-1,Math.min(1,t)),M===`windowPano`?(Ee.x=e*.05,Ee.y=t*.035):(X.x=Ve(e*Te.x,Te.x),X.y=Ve(t*Te.y,Te.y))},clearTilt(){Ee.x=0,Ee.y=0,X.x=0,X.y=0},triggerFlash(e){De=Math.max(De,e??.8)},setReduceMotion(e){Oe=!!e},setWindowOpen(e){Ce(),le=+!!e,e||(ve=0)},isWindowOpen(){return le>.5},setLeanOut(e){Ce(),ve=+!!e,e&&(le=1)},isLeanOut(){return ve>.5},setScene(e){Ce(),L=e,je=(performance.now()-ne)/1e3,Me&&(Ne=.45),N=He(e),P=Q(e),F=Ue(e),I=e&&e.lowRise?1:0,xe=e&&e.panX||2.6,S(e),O(e),X.x=0,X.y=0;let t=e.render||`rainGlass`;t!==M&&ke(j,t)},setSettings(e){e.quality!==j&&ke(e.quality,M),te=e,Fe(e.timeStay),Ae()},start(e,t){return L=e,te=t,je=(performance.now()-ne)/1e3,Fe(t&&t.timeStay),N=He(e),P=Q(e),F=Ue(e),I=e&&e.lowRise?1:0,xe=e&&e.panX||2.6,S(e),O(e),ke(t.quality,e.render||`rainGlass`)?(Ae(),ze(),!0):!1}}}var ye=!1;function be(){if(ye)return;ye=!0;let e=document.createElement(`style`);e.textContent=`
.evt2d{position:fixed;inset:0;pointer-events:none;z-index:6;overflow:hidden}
.evt2d__star{position:absolute;width:132px;height:2px;border-radius:2px;
  background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.9) 72%,#fff 100%);
  box-shadow:0 0 7px 1px rgba(255,255,255,.6);opacity:0;transform-origin:right center;
  will-change:transform,opacity}
@keyframes evt2dStar{0%{opacity:0;transform:translate(0,0) scaleX(.18)}
  12%{opacity:.95}68%{opacity:.85}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scaleX(1)}}
@media (prefers-reduced-motion: reduce){.evt2d{display:none}}
`,document.head.appendChild(e)}function xe({onStar:e,isLive:t,reduceMotion:n}={}){be();let r=document.createElement(`div`);r.className=`evt2d`,r.setAttribute(`aria-hidden`,`true`),document.body.appendChild(r);let i=!1,a=null,o=()=>t?t():!0;function s(){if(o()){let t=document.createElement(`div`);t.className=`evt2d__star`;let n=28+Math.random()*48,i=5+Math.random()*26,a=130+Math.random()*130,o=.3+Math.random()*.3;t.style.left=n+`%`,t.style.top=i+`%`,t.style.transform=`rotate(${(o*57.3+180).toFixed(1)}deg)`,t.style.setProperty(`--dx`,`${(-(Math.cos(o)*a)).toFixed(1)}px`),t.style.setProperty(`--dy`,`${(Math.sin(o)*a).toFixed(1)}px`);let s=.9+Math.random()*.55;t.style.animation=`evt2dStar ${s.toFixed(2)}s ease-in forwards`,t.addEventListener(`animationend`,()=>t.remove()),r.appendChild(t),e&&e()}c()}function c(){clearTimeout(a),i&&(a=setTimeout(s,(28+Math.random()*44)*1e3))}function l(e){if(clearTimeout(a),a=null,n||!e||e.render===`town3d`){i=!1;return}let t=e.axes||{},r=t.time===`night`||t.time===`dusk`,o=!t.weather||t.weather===`clear`;i=r&&o,c()}function u(){clearTimeout(a),r.remove()}function d(){let e=i;i=!0;let t=a;s(),clearTimeout(a),a=t,i=e}return{setScene:l,destroy:u,testStar:d}}var Se={"thumbs/autumn-dusk-corner-room.jpg":`e98d16787c`,"thumbs/autumn-rain-dusk.jpg":`9064aa6496`,"thumbs/autumn-rain-night-corner-room.jpg":`3fa754a32c`,"thumbs/kitaterao-window-3d-autumn.jpg":`f3acb7742b`,"thumbs/kitaterao-window-3d-night.jpg":`ac665fa7e7`,"thumbs/kitaterao-window-3d-rain-night.jpg":`fcd8dd6f85`,"thumbs/kitaterao-window-3d-rain.jpg":`0c8d47e0b6`,"thumbs/kitaterao-window-3d-snow-night.jpg":`aa8804d0e0`,"thumbs/kitaterao-window-3d-snow.jpg":`644efe0325`,"thumbs/kitaterao-window-3d-spring.jpg":`6dc40dccfa`,"thumbs/kitaterao-window-3d-sunset.jpg":`8177cad1f3`,"thumbs/kitaterao-window-3d.jpg":`1824d3f725`,"thumbs/shishigaya-window-3d-autumn.jpg":`cb531f6b18`,"thumbs/shishigaya-window-3d-snow.jpg":`a9e9654d91`,"thumbs/shishigaya-window-3d-spring.jpg":`80a98f2195`,"thumbs/shishigaya-window-3d.jpg":`d256561aff`,"thumbs/spring-dusk-corner-room.jpg":`745e9bc4ed`,"thumbs/spring-morning-corner-room.jpg":`02f1e70b26`,"thumbs/summer-dusk-seaside.jpg":`6a1efcb62d`,"thumbs/summer-morning-corner-room.jpg":`09063c50f7`,"thumbs/summer-morning-mountains.jpg":`0bf167a1dc`,"thumbs/summer-night-corner-room.jpg":`2f7db7f505`,"thumbs/summer-rain-dusk.jpg":`6092c38690`,"thumbs/summer-rain-morning.jpg":`dbb6cb896e`,"thumbs/summer-rain-night.jpg":`9c923a7294`,"thumbs/winter-snow-dusk-corner-room.jpg":`2000be3c68`,"audio/autumn-dusk-corner-room/crickets.mp3":`37eb5c42b6`,"audio/kamo/asobi.mp3":`44ebf74580`,"audio/kamo/leaves.mp3":`ee5b4e430f`,"audio/kitaterao-window-3d-night/suzumushi.mp3":`6483862742`,"audio/shishigaya-morning-yato/stream.mp3":`7f8ca780c4`,"audio/shishigaya-morning-yato/uguisu.mp3":`ce52aa22c5`,"audio/spring-dusk-corner-room/frogs.mp3":`ba0e6c104a`,"audio/summer-dusk-seaside/gulls.mp3":`2c8e66f2ad`,"audio/summer-dusk-seaside/waves.mp3":`0a530752ec`,"audio/summer-rain-dusk/higurashi.mp3":`469a3b7dc3`,"audio/summer-rain-dusk/rain.mp3":`3ae7e04a02`,"audio/summer-rain-dusk/thunder.mp3":`cbaae505c1`,"audio/winter-snow-night/wind.mp3":`061672b5dc`,"bg/autumn-rain-dusk.jpg":`caf4ae5aa8`,"bg/summer-rain-dusk-b.jpg":`b164113eb5`,"bg/summer-rain-morning.jpg":`b36813288e`,"bg/summer-rain-night.jpg":`95bc13d9c0`};function Ce(e){let t=Se[e];return t?`${e}?v=${t}`:e}var we={"audio/kamo/leaves.mp3":750,"audio/summer-rain-dusk/higurashi.mp3":1100,"audio/winter-snow-night/wind.mp3":500,"audio/spring-dusk-corner-room/frogs.mp3":300},X=1600;function Te(e,t){return Math.max(t>0?t:0,we[e]||0)}function Ee(e){let t=e&&e.onCue||null,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=0,u=[],d=[],f=0,p=[],m=null,h=!1,g=.8,_=!1,v=!1,y=0,b=0;function x(e,t){let n=setTimeout(()=>{let t=p.indexOf(n);t>=0&&p.splice(t,1),b++,e()},t);return p.push(n),n}let S=e=>`/seasons/`+Ce(e),C=()=>n.currentTime,w=()=>h?1e-4:Math.max(1e-4,g),T=/iP(hone|od|ad)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,E=null,ee=null;function D(){let e=8e3,t=4e3,n=new ArrayBuffer(4044),r=new DataView(n),i=(e,t)=>{for(let n=0;n<t.length;n++)r.setUint8(e+n,t.charCodeAt(n))};i(0,`RIFF`),r.setUint32(4,4036,!0),i(8,`WAVE`),i(12,`fmt `),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,e,!0),r.setUint32(28,e,!0),r.setUint16(32,1,!0),r.setUint16(34,8,!0),i(36,`data`),r.setUint32(40,t,!0);for(let e=0;e<t;e++)r.setUint8(44+e,128);return URL.createObjectURL(new Blob([n],{type:`audio/wav`}))}function O(){if(T)try{if(!E){ee=D(),E=document.createElement(`audio`),E.src=ee,E.loop=!0,E.setAttribute(`playsinline`,``),E.setAttribute(`webkit-playsinline`,``),E.muted=!1,E.volume=1;let e=()=>{if(_){let e=E.play();e&&e.catch&&e.catch(()=>{})}};E.addEventListener(`pause`,e),E.addEventListener(`ended`,e)}let e=E.play();e&&e.catch&&e.catch(()=>{})}catch{}}let k=!1;function A(){if(k)return;k=!0;let e=()=>{if(!_&&v){Ae().catch(()=>{});return}n&&n.state!==`running`&&n.resume().catch(()=>{}),_&&O()};document.addEventListener(`visibilitychange`,()=>{document.hidden?n&&n.state===`running`&&n.suspend().catch(()=>{}):e()}),window.addEventListener(`pagehide`,()=>{n&&n.state===`running`&&n.suspend().catch(()=>{})}),window.addEventListener(`focus`,e),document.addEventListener(`touchend`,e,{passive:!0}),document.addEventListener(`pointerdown`,e,{passive:!0})}function j(){if(n)return;let e=window.AudioContext||window.webkitAudioContext;e&&(n=new e,r=n.createGain(),r.gain.value=1,i=n.createGain(),i.gain.value=1e-4,a=n.createGain(),n.createBiquadFilter?(c=n.createBiquadFilter(),c.type=`highshelf`,c.frequency.value=2600,c.gain.value=0,o=n.createBiquadFilter(),o.type=`lowpass`,o.frequency.value=l>.5?2e4:X,o.Q.value=.5,s=n.createGain(),s.gain.value=l>.5?1:.4,r.connect(c).connect(o).connect(s).connect(i)):r.connect(i),a.connect(i),i.connect(n.destination),n.onstatechange=()=>{_&&!document.hidden&&n&&n.state!==`running`&&n.resume().catch(()=>{})},A())}let M=[],N=new Map;async function P(e){if(N.has(e))return N.get(e);try{let t=await fetch(S(e));if(!t.ok)return null;let r=await t.arrayBuffer(),i=await n.decodeAudioData(r);return i&&N.set(e,i),i}catch{return null}}let F=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function I(e,t){return e===`out`?1-.95*F((t-.18)/.44):e===`in`?.06+.94*F((t-.3)/.62):1}function L(e,t=.5){if(!e||e.stopped||!n)return;let r=Math.max(1e-4,(e.baseGain||.4)*(1-U*.985)*I(e.dayFade,W));try{e.layerGain.gain.setTargetAtTime(r,C(),t)}catch{}}function te(e,t,i,a,o,s,c){let l=e.duration,p=Math.min(.8,l*.25),m=n.createGain();m.gain.setValueAtTime(1e-4,C());let h=(1-U*.985)*I(s,W);m.gain.linearRampToValueAtTime(Math.max(1e-4,t*h),C()+1.4);let g=m;if(c>0&&n.createBiquadFilter){let e=n.createBiquadFilter();e.type=`highpass`,e.frequency.value=c,e.Q.value=.6;let t=n.createBiquadFilter();t.type=`highpass`,t.frequency.value=c,t.Q.value=.6,m.connect(e).connect(t),g=t}let _=g;if(o&&n.createOscillator){let e=n.createGain();e.gain.value=.6,g.connect(e),_=e;try{let t=n.createOscillator();t.frequency.value=.035;let r=n.createGain();r.gain.value=.24,t.connect(r).connect(e.gain),t.start();let i=n.createOscillator();i.frequency.value=.052;let a=n.createGain();a.gain.value=.16,i.connect(a).connect(e.gain),i.start(),d.push(t,i)}catch{}}let v=null;n.createStereoPanner?(v=n.createStereoPanner(),v.pan.value=Math.max(-1,Math.min(1,i+f)),_.connect(v).connect(r)):_.connect(r);let b={layerGain:m,stopped:!1,panner:v,basePan:i,baseGain:t,dayFade:s||null,hp:g===m?0:c};u.push(b);let S=C()+.05;function w(){if(b.stopped||a!==y||!n)return;let t=n.createBufferSource();t.buffer=e;let r=n.createGain(),i=Math.max(S,C()+.06);r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(1,i+p),r.gain.setValueAtTime(1,i+l-p),r.gain.linearRampToValueAtTime(1e-4,i+l),t.connect(r).connect(m);try{t.start(i),t.stop(i+l+.1)}catch{}S=i+l-p,x(w,Math.max(60,(S-C()-1.6)*1e3))}w()}function R(e,t){let i=n.createBufferSource();i.buffer=e,i.playbackRate.value=t.cue?.9+Math.random()*.25:.93+Math.random()*.14;let a=n.createGain(),o=t.gain==null?.5:t.gain;a.gain.value=o*(t.cue?.55+Math.random()*.55:.7+Math.random()*.5);let s=i.connect(a),c=Te(t.src,t.hp||0);if(c>0&&n.createBiquadFilter){let e=n.createBiquadFilter();e.type=`highpass`,e.frequency.value=c,e.Q.value=.6,s=s.connect(e)}if(n.createBiquadFilter){let e=n.createBiquadFilter();e.type=`lowpass`,e.frequency.value=t.cue?600+Math.random()*2200:5800+Math.random()*6500,s=s.connect(e)}if(n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=(Math.random()-.5)*1.2,s.connect(e).connect(r)}else s.connect(r);try{i.start()}catch{}}function ne(e,r,i){let[a,o]=e.interval,s=()=>{i===y&&x(()=>{if(i===y){if(_&&n&&U<.82){t&&e.cue&&t(e);let a=t&&e.cue?220:0;setTimeout(()=>{i===y&&_&&n&&U<.82&&R(r,e)},a)}s()}},(a+Math.random()*(o-a))*1e3)};s()}function z(){if(n){let e=C();u.forEach(t=>{t.stopped=!0;try{t.layerGain.gain.cancelScheduledValues(e),t.layerGain.gain.setValueAtTime(t.layerGain.gain.value,e),t.layerGain.gain.linearRampToValueAtTime(1e-4,e+.3),setTimeout(()=>{try{t.layerGain.disconnect()}catch{}},600)}catch{}})}u=[],d.forEach(e=>{try{e.stop()}catch{}}),d=[],p.forEach(e=>clearTimeout(e)),p=[]}async function re(e,t){if(m=e,!_||!n||t&&(i.gain.cancelScheduledValues(C()),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),C()),i.gain.linearRampToValueAtTime(1e-4,C()+.25),await new Promise(e=>setTimeout(e,260)),!n))return;y++;let r=y;if(z(),W=0,c)try{c.gain.cancelScheduledValues(C()),c.gain.setValueAtTime(0,C())}catch{}let a=(e.sounds||[]).filter(e=>e.loop!==!1),o=0;for(let t of e.sounds||[]){let e=await P(t.src);if(r!==y)return;if(e)if(t.loop!==!1){let n=t.pan==null?a.length>1?(o/Math.max(1,a.length-1)-.5)*.5:0:t.pan;o++;let i=t.gain==null?1:t.gain;te(e,/suzumushi/.test(t.src||``)?i*.72:i,n,r,!!t.swell,t.dayFade,Te(t.src,t.hp||0))}else t.interval?ne(t,e,r):R(e,t)}let s=new Set([...e.sounds||[],...M].map(e=>e.src));for(let e of[...N.keys()])s.has(e)||N.delete(e);M=e.sounds||[],i.gain.cancelScheduledValues(C()),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),C()),i.gain.linearRampToValueAtTime(w(),C()+(t?.8:2.5))}let B=null,V=null,H=0,ie=0,U=0,W=0;function ae(){if(!n||B||!n.createBiquadFilter)return;let e=Math.floor(6*n.sampleRate),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0),a=0,o=0,s=0;for(let t=0;t<e;t++){let e=Math.random()*2-1;a=.99*a+e*.05,o=.96*o+e*.08,s=.9*s+e*.09,i[t]=(a*.3+o*.9+s*1.25+e*.16)*.4}let c=n.createBufferSource();c.buffer=t,c.loop=!0;let l=n.createBiquadFilter();l.type=`highpass`,l.frequency.value=560,l.Q.value=.5;let u=n.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1700,u.Q.value=.5;let d=n.createGain();d.gain.setValueAtTime(0,C()),c.connect(l).connect(u).connect(d).connect(r),B={src:c,g:d,bp:u,hp:l};try{let e=n.createOscillator();e.frequency.value=.06;let t=n.createGain();t.gain.value=120,e.connect(t).connect(u.frequency),e.start();let r=n.createOscillator();r.frequency.value=.083;let i=n.createGain();i.gain.value=5e-4,r.connect(i).connect(d.gain),r.start()}catch{}try{c.start()}catch{}}function oe(){if(!n||V||!n.createOscillator)return;let e=n.createOscillator();e.type=`triangle`,e.frequency.value=100;let t=n.createOscillator();t.type=`sine`,t.frequency.value=150;let r=n.createBiquadFilter();r.type=`lowpass`,r.frequency.value=480,r.Q.value=.4;let i=n.createGain();i.gain.value=.55;let o=n.createGain();o.gain.value=1e-4,e.connect(r),t.connect(r),r.connect(i).connect(o).connect(a);try{let e=n.createOscillator();e.type=`sine`,e.frequency.value=25;let t=n.createGain();t.gain.value=.45,e.connect(t).connect(i.gain),e.start()}catch{}try{e.start(),t.start()}catch{}V={pg:o}}let se={tobi:0,eiden:0},G=null,ce={sea:0,river:0,crowd:0};function le(){if(!n||G||!n.createBiquadFilter)return;let e=Math.floor(6*n.sampleRate),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0),a=0,o=0;for(let t=0;t<e;t++){let e=Math.random()*2-1;a=.97*a+e*.07,o=.9*o+e*.1,i[t]=(a*.85+o*.7+e*.2)*.4}let s=n.createBufferSource();s.buffer=t,s.loop=!0;let c=n.createBiquadFilter();c.type=`highpass`,c.frequency.value=200,c.Q.value=.5;let l=n.createBiquadFilter();l.type=`lowpass`,l.frequency.value=640,l.Q.value=.4;let u=n.createGain();u.gain.value=0,s.connect(c).connect(l).connect(u).connect(r);let d=n.createBufferSource();d.buffer=t,d.loop=!0;let f=n.createBiquadFilter();f.type=`highpass`,f.frequency.value=900,f.Q.value=.5;let p=n.createBiquadFilter();p.type=`bandpass`,p.frequency.value=2300,p.Q.value=.7;let m=n.createGain();m.gain.value=0,d.connect(f).connect(p).connect(m).connect(r);let h=n.createBufferSource();h.buffer=t,h.loop=!0;let g=n.createBiquadFilter();g.type=`highpass`,g.frequency.value=360,g.Q.value=.5;let _=n.createBiquadFilter();_.type=`bandpass`,_.frequency.value=650,_.Q.value=.8;let v=n.createBiquadFilter();v.type=`bandpass`,v.frequency.value=1150,v.Q.value=.9;let y=n.createGain();y.gain.value=.55;let b=n.createBiquadFilter();b.type=`lowpass`,b.frequency.value=1900;let x=n.createGain();x.gain.value=.85;let S=n.createGain();S.gain.value=0,h.connect(g),g.connect(_).connect(b),g.connect(v).connect(y).connect(b),b.connect(x).connect(S).connect(r),G={wg:u,rg:m,cg:S,wAmp:null,rAmp:null,cAmp:null};try{let e=n.createOscillator();e.frequency.value=.11;let t=n.createGain();t.gain.value=0,e.connect(t).connect(u.gain),e.start();let r=n.createOscillator();r.frequency.value=.063;let i=n.createGain();i.gain.value=0,r.connect(i).connect(u.gain),r.start();let a=n.createOscillator();a.frequency.value=.21;let o=n.createGain();o.gain.value=0,a.connect(o).connect(m.gain),a.start();let s=n.createOscillator();s.frequency.value=.27;let c=n.createGain();c.gain.value=0,s.connect(c).connect(S.gain),s.start();let l=n.createOscillator();l.frequency.value=.16;let d=n.createGain();d.gain.value=0,l.connect(d).connect(S.gain),l.start();let f=n.createOscillator();f.frequency.value=.13;let p=n.createGain();p.gain.value=170,f.connect(p).connect(_.frequency),f.start();let h=n.createOscillator();h.type=`triangle`,h.frequency.value=4.3;let g=n.createGain();g.gain.value=.09,h.connect(g).connect(x.gain),h.start();let v=n.createOscillator();v.type=`sine`,v.frequency.value=6.7;let y=n.createGain();y.gain.value=.06,v.connect(y).connect(x.gain),v.start(),G.wAmp=t,G.wAmp2=i,G.rAmp=o,G.cAmp=c,G.cAmp2=d}catch{}try{s.start(),d.start(),h.start()}catch{}}let K=null,ue={amt:0};function de(){if(!n||K||!n.createBufferSource)return;let e=n.createGain();e.gain.value=0;let t=n.createStereoPanner?n.createStereoPanner():null;t?e.connect(t).connect(r):e.connect(r);let i=n.createBiquadFilter();i.type=`lowpass`,i.frequency.value=650,i.Q.value=.5,i.connect(e);let a=Math.floor(6*n.sampleRate),o=n.createBuffer(1,a,n.sampleRate),s=o.getChannelData(0),c=0;for(let e=0;e<a;e++){let t=Math.random()*2-1;c=.9*c+t*.1,s[e]=(c*.8+t*.2)*.4}let l=n.createBufferSource();l.buffer=o,l.loop=!0;let u=n.createBiquadFilter();u.type=`highpass`,u.frequency.value=380;let d=n.createBiquadFilter();d.type=`bandpass`,d.frequency.value=700,d.Q.value=.7;let f=n.createGain();f.gain.value=.42,l.connect(u).connect(d).connect(f).connect(e);try{l.start()}catch{}K={fg:e,bright:i,pan:t,nextNote:n.currentTime+.12,step:0,sched:null};let p=(t,r,i=1)=>{let a=n.createOscillator();a.type=`sine`;let s=n.createGain(),c=r?300:176;if(a.frequency.setValueAtTime(c*1.8,t),a.frequency.exponentialRampToValueAtTime(c,t+.07),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime((r?.42:.6)*i,t+.005),s.gain.exponentialRampToValueAtTime(1e-4,t+(r?.12:.24)),a.connect(s).connect(e),a.start(t),a.stop(t+.3),!r){let r=n.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(c*1.2,t),r.frequency.exponentialRampToValueAtTime(c*.64,t+.1);let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.28*i,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+.27),r.connect(a).connect(e),r.start(t),r.stop(t+.32)}let l=n.createGain();l.gain.setValueAtTime(.09*i,t),l.gain.exponentialRampToValueAtTime(1e-4,t+.03);let u=n.createBiquadFilter();u.type=`bandpass`,u.frequency.value=r?1400:900,u.Q.value=.8;let d=n.createBufferSource();d.buffer=o,d.loop=!0,d.connect(u).connect(l).connect(e);try{d.start(t),d.stop(t+.05)}catch{}},m=(e,t=.08)=>{let r=n.createGain();r.gain.setValueAtTime(.001,e),r.gain.exponentialRampToValueAtTime(t,e+.003),r.gain.exponentialRampToValueAtTime(1e-4,e+.12);let a=n.createBiquadFilter();a.type=`highpass`,a.frequency.value=2600,a.connect(r).connect(i);for(let t of[2740,3510,4270,5300]){let r=n.createOscillator();r.type=`square`,r.frequency.value=t*(.995+Math.random()*.01),r.connect(a);try{r.start(e),r.stop(e+.15)}catch{}}},h=[2,0,1,0,1,0,1,0,2,0,1,0,1,1,0,1],g=[0,0,.08,0,0,0,.08,0,0,0,.08,0,0,0,.08,0],_=()=>{if(!K)return;let e=n.currentTime+.25;for(;K.nextNote<e;){if(ue.amt>.005){let e=K.step%16,t=K.nextNote+(Math.random()-.5)*.012,n=h[e],r=.82+Math.random()*.3;n===2?p(t,!1,r):n===1&&p(t,!0,r*.9);let i=g[e];i&&ue.amt>.35&&m(t,i)}K.nextNote+=.15,K.step++}K.sched=setTimeout(_,90)};_()}function fe(e,t){if(!K)return;let n=C(),r=Math.max(0,Math.min(1,e||0));K.fg.gain.setTargetAtTime(r<=.01?0:r*.2,n,.8),K.bright.frequency.setTargetAtTime(560+r*r*3600,n,.8),K.pan&&Number.isFinite(t)&&K.pan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,t)),n,.25),ue.amt=r}let q=null,pe={amt:0};function me(){if(!n||q||!n.createBufferSource)return;let e=n.createGain();e.gain.value=0;let t=n.createStereoPanner?n.createStereoPanner():null;t?e.connect(t).connect(r):e.connect(r);let i=n.createBiquadFilter();i.type=`lowpass`,i.frequency.value=700,i.Q.value=.5,i.connect(e);let a=Math.floor(6*n.sampleRate),o=n.createBuffer(1,a,n.sampleRate),s=o.getChannelData(0),c=0;for(let e=0;e<a;e++){let t=Math.random()*2-1;c=.9*c+t*.1,s[e]=(c*.8+t*.2)*.4}q={sg:e,bright:i,pan:t,timer:null};let l=t=>{let r=n.createBufferSource();r.buffer=o,r.loop=!0;let i=n.createBiquadFilter();i.type=`highpass`,i.frequency.value=480;let a=n.createBiquadFilter();a.type=`bandpass`,a.frequency.value=1100,a.Q.value=.6;let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.2,t+2.6),s.gain.linearRampToValueAtTime(1e-4,t+5.6),r.connect(i).connect(a).connect(s).connect(e);try{r.start(t),r.stop(t+6)}catch{}for(let r=0;r<20;r++){let i=t+.7+r*.2,a=Math.sin(r/20*Math.PI),s=n.createGain();s.gain.setValueAtTime(.001,i),s.gain.exponentialRampToValueAtTime(.1*a+.002,i+.004),s.gain.exponentialRampToValueAtTime(1e-4,i+.06);let c=n.createBiquadFilter();c.type=`bandpass`,c.frequency.value=500,c.Q.value=.9;let l=n.createBufferSource();l.buffer=o,l.loop=!0,l.connect(c).connect(s).connect(e);try{l.start(i),l.stop(i+.09)}catch{}}},u=0,d=()=>{q&&(pe.amt>.06&&u%3==0&&l(n.currentTime+.1),u++,q.timer=setTimeout(d,52e3+Math.random()*36e3))};d()}function he(e,t){if(!q)return;let n=C(),r=Math.max(0,Math.min(1,e||0));q.sg.gain.setTargetAtTime(r<=.01?0:r*.5,n,.7),q.bright.frequency.setTargetAtTime(640+r*r*3200,n,.7),q.pan&&Number.isFinite(t)&&q.pan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,t)),n,.25),pe.amt=r}let J=null,ge={amt:0,loading:!1};async function Y(){if(J||ge.loading||ge.failed||!n||!n.createBiquadFilter)return;ge.loading=!0;let e=await P(`audio/kamo/asobi.mp3`);if(!e||!n||J){ge.loading=!1,e||(ge.failed=!0);return}let t=n.createBufferSource();t.buffer=e,t.loop=!0;let i=n.createBiquadFilter();i.type=`highpass`,i.frequency.value=240,i.Q.value=.6;let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=900,a.Q.value=.4;let o=n.createGain();o.gain.value=0;let s=n.createStereoPanner?n.createStereoPanner():null;t.connect(i).connect(a).connect(o),s?o.connect(s).connect(r):o.connect(r);try{t.start(0,Math.random()*e.duration)}catch{}J={g:o,lp:a,pan:s},ge.loading=!1,_e(ge.amt,ge.pan)}function _e(e,t){let n=Math.max(0,Math.min(1,e||0));if(ge.amt=n,ge.pan=t,n>.01&&!J&&Y(),!J)return;let r=C();J.g.gain.setTargetAtTime(n<=.01?0:n*.42,r,1.2),J.lp.frequency.setTargetAtTime(700+n*n*6e3,r,1.2),J.pan&&Number.isFinite(t)&&J.pan.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,t)),r,.3)}function ve(e,t,n,r,i,a,o,s,c){if(_e(s||0,c),fe(r,a),he(i,o),!G)return;let l=C(),u=Math.max(0,Math.min(1,e||0)),d=Math.max(0,Math.min(1,t||0)),f=Math.max(0,Math.min(1,n||0));G.wg.gain.setTargetAtTime(u<=.01?0:u*.05,l,1.3),G.wAmp&&G.wAmp.gain.setTargetAtTime(u<=.01?0:u*.03,l,1.3),G.wAmp2&&G.wAmp2.gain.setTargetAtTime(u<=.01?0:u*.018,l,1.3),G.rg.gain.setTargetAtTime(d<=.01?0:d*.04,l,1.1),G.rAmp&&G.rAmp.gain.setTargetAtTime(d<=.01?0:d*.012,l,1.1),G.cg.gain.setTargetAtTime(f<=.01?0:f*.028,l,1.2),G.cAmp&&G.cAmp.gain.setTargetAtTime(f<=.01?0:f*.012,l,1.2),G.cAmp2&&G.cAmp2.gain.setTargetAtTime(f<=.01?0:f*.008,l,1.2),ce.sea=u,ce.river=d,ce.crowd=f}function ye(e,t){let i=Math.floor(.5*n.sampleRate),a=n.createBuffer(1,i,n.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=Math.random()*2-1;let s=n.createBufferSource();s.buffer=a;let c=n.createBiquadFilter?n.createBiquadFilter():null;c&&(c.type=`lowpass`,c.frequency.value=380);let l=n.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(t*.5,e+.012),l.gain.exponentialRampToValueAtTime(1e-4,e+.6);let u=n.createOscillator();u.type=`sine`,u.frequency.setValueAtTime(150,e),u.frequency.exponentialRampToValueAtTime(105,e+.5);let d=n.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(t*.5,e+.02),d.gain.exponentialRampToValueAtTime(1e-4,e+.55);let f=n.createStereoPanner?n.createStereoPanner():null,p=f||r;f&&(f.pan.value=(Math.random()-.5)*.8,f.connect(r)),c?(s.connect(c),c.connect(l)):s.connect(l),l.connect(p),u.connect(d),d.connect(p);try{s.start(e),s.stop(e+.66),u.start(e),u.stop(e+.6)}catch{}}function be(e){let t=n.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(2300,e),t.frequency.exponentialRampToValueAtTime(1250,e+.7);let i=n.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.03,e+.06),i.gain.exponentialRampToValueAtTime(1e-4,e+.8);let a=n.createStereoPanner?n.createStereoPanner():null;a?(a.pan.value=Math.random()-.5,t.connect(i).connect(a).connect(r)):t.connect(i).connect(r);try{t.start(e),t.stop(e+.85)}catch{}}function xe(e){if(!n||!n.createOscillator)return;let t=n.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(540,e),t.frequency.exponentialRampToValueAtTime(1480,e+.3);let i=n.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.017,e+.06),i.gain.exponentialRampToValueAtTime(1e-4,e+.33);let a=n.createStereoPanner?n.createStereoPanner():null;a?(a.pan.value=(Math.random()-.5)*.7,t.connect(i).connect(a).connect(r)):t.connect(i).connect(r);try{t.start(e),t.stop(e+.36)}catch{}}let Se=null,we=e=>{let t=n.createStereoPanner?n.createStereoPanner():null;return t?(t.pan.value=Number.isFinite(e)?Math.max(-.9,Math.min(.9,e)):0,t.connect(r),t):r};function Ee(e,t,r){if(!n.createOscillator)return;let i=we(r),a=.02*Math.max(.15,Math.min(1,t)),o=n.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(2250,e),o.frequency.linearRampToValueAtTime(2620,e+.32),o.frequency.linearRampToValueAtTime(2180,e+.78);let s=n.createOscillator();s.frequency.value=6.5;let c=n.createGain();c.gain.value=26,s.connect(c).connect(o.frequency);let l=n.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(a,e+.06),l.gain.setValueAtTime(a,e+.62),l.gain.exponentialRampToValueAtTime(1e-4,e+.82),o.connect(l).connect(i);try{o.start(e),o.stop(e+.86),s.start(e),s.stop(e+.86)}catch{}for(let t=0;t<4;t++){let r=e+.98+t*.15,o=n.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(2320-t*95,r),o.frequency.exponentialRampToValueAtTime(1980-t*110,r+.13);let s=n.createGain(),c=a*(.8-t*.12);s.gain.setValueAtTime(1e-4,r),s.gain.linearRampToValueAtTime(c,r+.025),s.gain.exponentialRampToValueAtTime(1e-4,r+.14),o.connect(s).connect(i);try{o.start(r),o.stop(r+.16)}catch{}}}function De(e,t,r,i){if(!n.createBufferSource)return;if(!Se){let e=Math.floor(4*n.sampleRate);Se=n.createBuffer(1,e,n.sampleRate);let t=Se.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}let a=we(r),o=Math.max(.06,Math.min(1,t)),s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.value=1800+o*o*5e3,s.connect(a);let c=s;for(let t=0;t<7;t++)for(let r of[0,.15]){let a=e+1+t*(i?1.3-t*.09:.85+t*.11)+r,s=Math.sin((t+.5)/7*Math.PI),l=n.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.045*o*s+2e-4,a+.003),l.gain.exponentialRampToValueAtTime(1e-4,a+.045);let u=n.createBiquadFilter();u.type=`bandpass`,u.frequency.value=r?1250:1550,u.Q.value=2.2;let d=n.createBufferSource();d.buffer=Se,d.connect(u).connect(l).connect(c);try{d.start(a,Math.random()*3),d.stop(a+.06)}catch{}if(n.createOscillator){let e=n.createOscillator();e.type=`sine`,e.frequency.setValueAtTime(r?300:340,a),e.frequency.exponentialRampToValueAtTime(r?210:240,a+.05);let t=n.createGain();t.gain.setValueAtTime(1e-4,a),t.gain.exponentialRampToValueAtTime(.02*o*s+2e-4,a+.004),t.gain.exponentialRampToValueAtTime(1e-4,a+.06),e.connect(t).connect(c);try{e.start(a),e.stop(a+.08)}catch{}}}}function Oe(e,t){if(!_||!n||h)return;let r=C()+.02;if(e===`tobi`){Ee(r,t&&t.amt||.3,t&&t.pan),se.tobi++;return}if(e===`eiden`){De(r,t&&t.amt||.3,t&&t.pan,!!(t&&t.dep)),se.eiden++;return}if(e===`fireworks`){let e=2+(Math.random()*3|0);for(let t=0;t<e;t++){let e=r+.35+t*(.22+Math.random()*.5);xe(e-.32),ye(e,.5+Math.random()*.34)}}else e===`star`&&be(r)}function ke(){if(!(h||!n||!n.createOscillator))try{let e=n.destination,t=n.createGain();t.gain.value=Math.max(1e-4,g),t.connect(e);let r=C()+.15;for(let[e,i,a]of[[1,.02,2.6],[2.01,.007,1.7]]){let o=n.createOscillator();o.type=`sine`,o.frequency.value=880*e;let s=n.createGain();s.gain.setValueAtTime(1e-4,r),s.gain.linearRampToValueAtTime(i,r+.02),s.gain.exponentialRampToValueAtTime(1e-4,r+a),o.connect(s).connect(t),o.start(r),o.stop(r+a+.1)}n.destination,u.length,+t.gain.value.toFixed(3)}catch{}}async function Ae(){if(v=!0,j(),n){if(O(),n.state===`suspended`)try{await n.resume()}catch{return}_||(_=!0,ke(),ae(),le(),de(),me(),m&&await re(m,!1))}}return{start:Ae,resetPlaces(){if(U=0,ie=0,H=0,n){for(let e of u)L(e,.1);if(B)try{B.g.gain.setTargetAtTime(0,C(),.2)}catch{}if(ve(0,0,0,0,0),V)try{V.pg.gain.setTargetAtTime(0,C(),.1)}catch{}}},playEvent:Oe,setAmbience:ve,setFestival:fe,setStation:he,setVoices:_e,async setScene(e){m=e,await re(e,!0)},setMuted(e){h=e,r&&(i.gain.cancelScheduledValues(C()),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),C()),i.gain.linearRampToValueAtTime(w(),C()+.2))},setVolume(e){g=e,r&&!h&&(i.gain.cancelScheduledValues(C()),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),C()),i.gain.linearRampToValueAtTime(Math.max(1e-4,e),C()+.1))},setWindowOpen(e){if(l=+!!e,!o||!n)return;let t=e?2e4:X;try{o.frequency.cancelScheduledValues(C()),o.frequency.setValueAtTime(o.frequency.value,C()),o.frequency.exponentialRampToValueAtTime(t,C()+.9)}catch{o.frequency.value=t}if(s){let t=e?1:.4;try{s.gain.cancelScheduledValues(C()),s.gain.setValueAtTime(s.gain.value,C()),s.gain.linearRampToValueAtTime(t,C()+.9)}catch{s.gain.value=t}}},setFlyWind(e){if(!B||!n||(e=Math.max(0,Math.min(1,e||0)),Math.abs(e-ie)<.03))return;ie=e;let t=C(),r=e*e;try{B.g.gain.setTargetAtTime(e<.06?0:.003+r*.05,t,.4),B.bp.frequency.setTargetAtTime(1500+e*1700,t,.4),B.hp&&B.hp.frequency.setTargetAtTime(520+e*900,t,.4)}catch{}},setPurr(e){if(!n)return;let t=Math.max(0,Math.min(1,e||0));if(!(Math.abs(t-H)<.03&&t>.001)&&(H=t,t>.001&&!V&&oe(),V))try{V.pg.gain.setTargetAtTime(t<.02?0:t*.045,C(),.18)}catch{}},meow(e,t){if(!(!n||!n.createOscillator))try{let r=C(),i=360*(e||1),o=n.createOscillator();o.type=`sawtooth`,t===`short`?(o.frequency.setValueAtTime(i*1.05,r),o.frequency.linearRampToValueAtTime(i*1.3,r+.05),o.frequency.linearRampToValueAtTime(i*1,r+.16)):(o.frequency.setValueAtTime(i*.9,r),o.frequency.linearRampToValueAtTime(i*1.5,r+.09),o.frequency.linearRampToValueAtTime(i*.85,r+.42));let s=n.createBiquadFilter();s.type=`bandpass`,s.Q.value=4,s.frequency.setValueAtTime(900,r),s.frequency.linearRampToValueAtTime(1500,r+.1),s.frequency.linearRampToValueAtTime(720,r+.42);let c=n.createBiquadFilter();c.type=`bandpass`,c.Q.value=3,c.frequency.setValueAtTime(1750,r),c.frequency.linearRampToValueAtTime(2800,r+.1),c.frequency.linearRampToValueAtTime(2050,r+.42);let l=n.createGain();l.gain.setValueAtTime(1e-4,r);let u=t===`short`?.22:.55;l.gain.linearRampToValueAtTime(.055,r+.05),l.gain.setTargetAtTime(1e-4,r+u*.5,u*.28),o.connect(s),s.connect(c),c.connect(l),l.connect(a);try{let e=17+Math.random()*9,t=n.createOscillator();t.frequency.value=e;let a=n.createGain();a.gain.value=i*(.038+Math.random()*.02),t.connect(a).connect(o.frequency),t.start(r),t.stop(r+u+.1);let s=n.createOscillator();s.frequency.value=e*.43;let c=n.createGain();c.gain.value=i*.016,s.connect(c).connect(o.frequency),s.start(r),s.stop(r+u+.1)}catch{}o.start(r),o.stop(r+u+.1)}catch{}},footstep(e){if(!n)return;let t=C(),i=e===`grass`?{f:420,fr:130,gain:.04,dec:.1}:e===`wood`?{f:660,fr:220,gain:.05,dec:.16}:e===`snow`?{f:540,fr:170,gain:.036,dec:.085}:{f:700,fr:240,gain:.055,dec:.12},a=Math.floor((e===`wood`?.11:.09)*n.sampleRate),o=n.createBuffer(1,a,n.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**2;let c=n.createBufferSource();c.buffer=o;let l=n.createBiquadFilter?n.createBiquadFilter():null,u=n.createGain();u.gain.setValueAtTime(i.gain,t),u.gain.exponentialRampToValueAtTime(1e-4,t+i.dec),l?(l.type=`lowpass`,l.frequency.value=i.f+Math.random()*i.fr,c.connect(l).connect(u).connect(r)):c.connect(u).connect(r);try{c.start(t),c.stop(t+i.dec+.02)}catch{}},land(e){if(!n||h)return;let t=C(),i=n.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(155,t),i.frequency.exponentialRampToValueAtTime(72,t+.18);let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.07,t+.012),a.gain.exponentialRampToValueAtTime(1e-4,t+.22),i.connect(a).connect(r);let o=Math.floor(.16*n.sampleRate),s=n.createBuffer(1,o,n.sampleRate),c=s.getChannelData(0);for(let e=0;e<o;e++)c[e]=(Math.random()*2-1)*(1-e/o)**2;let l=n.createBufferSource();l.buffer=s;let u=n.createBiquadFilter?n.createBiquadFilter():null,d=n.createGain();d.gain.setValueAtTime(e===`grass`||e===`snow`?.05:.062,t),d.gain.exponentialRampToValueAtTime(1e-4,t+.17),u?(u.type=`lowpass`,u.frequency.value=e===`grass`?430:e===`snow`?360:640,l.connect(u).connect(d).connect(r)):l.connect(d).connect(r);try{i.start(t),i.stop(t+.24),l.start(t),l.stop(t+.18)}catch{}},setAltitudeDuck(e){if(n&&(e=Math.max(0,Math.min(1,e||0)),!(Math.abs(e-U)<.03))){U=e;for(let e of u)L(e)}},setDayPhase(e){if(n){if(e=Math.max(0,Math.min(1,e||0)),c)try{c.gain.setTargetAtTime(-e*5,C(),1.2)}catch{}if(!(Math.abs(e-W)<.02)){W=e;for(let e of u)L(e,1.2)}}},birdFlush(){if(!n)return;let e=C();for(let t=0;t<3;t++){let i=e+t*.085+Math.random()*.02,a=Math.floor(.05*n.sampleRate),o=n.createBuffer(1,a,n.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**1.5;let c=n.createBufferSource();c.buffer=o;let l=n.createBiquadFilter?n.createBiquadFilter():null,u=n.createGain();u.gain.setValueAtTime(.04,i),u.gain.exponentialRampToValueAtTime(1e-4,i+.07),l?(l.type=`bandpass`,l.frequency.value=900+Math.random()*500,l.Q.value=.6,c.connect(l).connect(u).connect(r)):c.connect(u).connect(r);try{c.start(i),c.stop(i+.08)}catch{}}},seaBird(){if(!n||h)return;let e=C()+.02,t=1+(Math.random()*2|0);for(let i=0;i<t;i++){let t=e+i*(.22+Math.random()*.18),a=850+Math.random()*520,o=n.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(a,t),o.frequency.linearRampToValueAtTime(a*.62,t+.18+Math.random()*.1);let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.045,t+.04),s.gain.exponentialRampToValueAtTime(1e-4,t+.32);let c=o;if(n.createBiquadFilter){let e=n.createBiquadFilter();e.type=`bandpass`,e.frequency.value=1500,e.Q.value=1.1,c=o.connect(e)}if(n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=(Math.random()-.5)*1.3,c.connect(s).connect(e).connect(r)}else c.connect(s).connect(r);try{let e=n.createOscillator();e.type=`sine`,e.frequency.value=9+Math.random()*7;let r=n.createGain();r.gain.value=a*(.025+Math.random()*.02),e.connect(r).connect(o.frequency),e.start(t),e.stop(t+.4)}catch{}try{let e=Math.floor(.07*n.sampleRate),i=n.createBuffer(1,e,n.sampleRate),a=i.getChannelData(0);for(let t=0;t<e;t++)a[t]=(Math.random()*2-1)*(1-t/e);let o=n.createBufferSource();o.buffer=i;let s=n.createBiquadFilter();s.type=`bandpass`,s.frequency.value=1400,s.Q.value=.8;let c=n.createGain();c.gain.value=.018,o.connect(s).connect(c).connect(r),o.start(t+.2),o.stop(t+.28)}catch{}try{o.start(t),o.stop(t+.38)}catch{}}},flockWing(){if(!n||h)return;let e=C();for(let t=0;t<2;t++){let i=e+t*.14+Math.random()*.03,a=Math.floor(.07*n.sampleRate),o=n.createBuffer(1,a,n.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**1.4;let c=n.createBufferSource();c.buffer=o;let l=n.createBiquadFilter?n.createBiquadFilter():null,u=n.createGain();if(u.gain.setValueAtTime(.02,i),u.gain.exponentialRampToValueAtTime(1e-4,i+.11),l?(l.type=`bandpass`,l.frequency.value=480+Math.random()*240,l.Q.value=.7,c.connect(l).connect(u)):c.connect(u),n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=(Math.random()-.5)*.8,u.connect(e).connect(r)}else u.connect(r);try{c.start(i),c.stop(i+.13)}catch{}}},chime(){if(!n||h||!n.createOscillator)return;let e=C()+.02,t=[659.3,880,987.8,1318.5],i=t[Math.random()*t.length|0];for(let[t,a,o]of[[1,.034,2.8],[2.01,.013,1.9],[3,.007,1.2]]){let s=n.createOscillator();s.type=`sine`,s.frequency.value=i*t;let c=n.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(a,e+.012),c.gain.exponentialRampToValueAtTime(1e-4,e+o);let l=s.connect(c);if(n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=(Math.random()-.5)*.5,l.connect(e).connect(r)}else l.connect(r);try{s.start(e),s.stop(e+o+.1)}catch{}}},eveningChime(){if(!n||h||!n.createOscillator)return;let e=C()+.05,t=[587.3,493.9,440,587.3,392],i=n.createBiquadFilter?n.createBiquadFilter():null;i&&(i.type=`lowpass`,i.frequency.value=2e3,i.Q.value=.5);let a=i||r;i&&i.connect(r),t.forEach((t,r)=>{let i=e+r*.62;for(let[e,r,o]of[[1,.03,2.4],[2,.011,1.6],[3.01,.005,1]]){let s=n.createOscillator();s.type=`sine`,s.frequency.value=t*e;let c=n.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(r,i+.02),c.gain.exponentialRampToValueAtTime(1e-4,i+o),s.connect(c).connect(a);try{s.start(i),s.stop(i+o+.1)}catch{}}})},setLookPan(e){if(f=Math.max(-.45,Math.min(.45,-(e||0)*.16)),!n)return;let t=C();for(let e of u){if(!e.panner||e.stopped)continue;let n=Math.max(-1,Math.min(1,e.basePan+f));try{e.panner.pan.setTargetAtTime(n,t,.12)}catch{e.panner.pan.value=n}}},isStarted(){return _}}}var De=`環境音・背景画像・地図のデータは、ライセンスが明確なフリー素材とオープンデータ（CC0／パブリックドメイン優先）のみを使っています。作者と出典をここに記します。`,Oe=[{file:`summer-rain-dusk/rain.mp3`,title:`Rain against the window`,by:`Cori Samuel`,license:`パブリックドメイン`,url:`https://commons.wikimedia.org/wiki/File:Rain_against_the_window.ogg`,note:`雨音`},{file:`summer-rain-dusk/higurashi.mp3`,title:`Tanna japonensis v01（ヒグラシ）`,by:`Σ64`,license:`CC BY 4.0`,url:`https://commons.wikimedia.org/wiki/File:Tanna_japonensis_v01.ogg`,note:`ヒグラシ`},{file:`summer-rain-dusk/thunder.mp3`,title:`Thunder`,by:`Bidgee`,license:`CC BY 3.0`,url:`https://commons.wikimedia.org/wiki/File:Thunder.ogg`,note:`遠雷`},{file:`summer-dusk-seaside/waves.mp3`,title:`Waves`,by:`Dsw4`,license:`パブリックドメイン`,url:`https://commons.wikimedia.org/wiki/File:Waves.ogg`,note:`波`},{file:`summer-dusk-seaside/gulls.mp3`,title:`Black-headed Gulls（ユリカモメ）`,by:`Lawrence Shove / The British Library Board`,license:`CC BY-SA 4.0`,url:`https://commons.wikimedia.org/wiki/File:Black-headed_Gulls_(Larus_ridibundus)_(W1CDR0001402_BD19).ogg`,note:`カモメ`},{file:`spring-dusk-corner-room/frogs.mp3`,title:`Froesche rieselfelder（カエルの合唱）`,by:`Guido Gerding (XN)`,license:`CC BY-SA 3.0`,url:`https://commons.wikimedia.org/wiki/File:Froesche_rieselfelder.ogg`,note:`かえる`},{file:`autumn-dusk-corner-room/crickets.mp3`,title:`Grillo (Cricket)`,by:`Luisalvaz`,license:`CC BY-SA 4.0`,url:`https://commons.wikimedia.org/wiki/File:Grillo_(Cricket).ogg`,note:`虫の音`},{file:`kitaterao-window-3d-night/suzumushi.mp3`,title:`Suzumushi 06z3286（スズムシ）`,by:`Cory (ISAKA Yoji)`,license:`CC BY-SA 3.0`,url:`https://commons.wikimedia.org/wiki/File:Suzumushi_06z3286.ogg`,note:`鈴虫`},{file:`shishigaya-morning-yato/uguisu.mp3`,title:`Japanese bush warbler (uguisu) in a city ambiance（ウグイス）`,by:`warukunai`,license:`CC0`,url:`https://freesound.org/people/warukunai/sounds/524526/`,note:`ウグイス`},{file:`shishigaya-morning-yato/stream.mp3`,title:`Flowing-water-100019`,by:`Fg2`,license:`パブリックドメイン`,url:`https://commons.wikimedia.org/wiki/File:Flowing-water-100019.ogg`,note:`せせらぎ`},{file:`kamo/leaves.mp3`,title:`Soft Wind in the Trees - Leaves rustle（木々のざわめき）`,by:`Borgory`,license:`CC0`,url:`https://freesound.org/people/Borgory/sounds/751473/`,note:`木々のざわめき`},{file:`kamo/asobi.mp3`,title:`AMB_S_Park_Children_02（公園で遊ぶ子どもの声）`,by:`conleec`,license:`CC0`,url:`https://freesound.org/people/conleec/sounds/193698/`,note:`鴨川デルタの子どもの声`},{file:`winter-snow-night/wind.mp3`,title:`Wind in Swedish pine forest at 25 mps`,by:`W.carter`,license:`CC BY-SA 4.0`,url:`https://commons.wikimedia.org/wiki/File:Wind_in_Swedish_pine_forest_at_25_mps.ogg`,note:`風`}],ke=[{title:`窓の外の風景（生成画像）`,by:`Pollinations.AI / Flux（無料・オープンソース）`,license:`AI生成物`,url:`https://pollinations.ai/`,note:`雨の窓の外の景色`}],Ae=[{title:`地理院タイル（標高タイル）を加工して作成`,by:`国土地理院`,license:`国土地理院コンテンツ利用規約`,url:`https://maps.gsi.go.jp/development/ichiran.html`,note:`地形と山`},{title:`3D都市モデル（Project PLATEAU）京都市（2025年度）建築物モデル LOD2 を加工して作成`,by:`国土交通省`,license:`CC BY 4.0 互換`,url:`https://www.mlit.go.jp/plateau/`,note:`建物の形と高さ`},{title:`川・水面・道・橋・木・飛び石・電車の線路・五山の送り火の位置・外の町（金閣寺・京都駅・祇園まで）の道と水と緑と名所の位置`,by:`© OpenStreetMap contributors`,license:`ODbL 1.0`,url:`https://www.openstreetmap.org/copyright`,note:`川と道`},{title:`地面・道・壁・屋根・木の皮の写真の質感（7 種）`,by:`Poly Haven`,license:`CC0`,url:`https://polyhaven.com/license`,note:`質感`}],je=[{title:`部屋の中の畳・土壁・杉板・檜の板・木目の写真の質感（5 種）`,by:`Poly Haven`,license:`CC0`,url:`https://polyhaven.com/license`,note:`部屋の中の質感`}],Me=[{title:`three.js`,by:`mrdoob ほか`,license:`MIT`,url:`https://threejs.org/`,note:`立体の街の描画`}],Ne=`この作品の独自部分（描画・データ・コード）は MIT ライセンスです。同梱の第三者素材は上記それぞれのライセンスに従います。CC BY-SA 素材を含むため、それらの素材は CC BY-SA を継承します。鴨川の町の川・道・木のデータ（OpenStreetMap から作った物）は ODbL 1.0 で提供します。詳細はリポジトリの CREDITS.md / LICENSE をご覧ください。`,Z=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=n),r};function Pe(e){let{initialScene:t,settings:r,onApplyScene:i,onSettings:o,onAudioStart:s,onToggleMute:c,onVolume:l,onToggleWindow:u,onToggleLean:d,onToggleFly:f,onToggleLand:p,isFlyable:m,onSleepTimer:h,getJournal:g,onShowHint:_}=e,v=Z(`div`,`ui`);document.body.appendChild(v),document.body.classList.add(`pre-start`);let y=t,b=null,x=null,S=e=>e&&e.render!==`town3d`;function C(){x&&(x.style.display=S(y)?``:`none`)}let w=Z(`div`,`gate`);w.setAttribute(`role`,`button`),w.setAttribute(`tabindex`,`0`),w.setAttribute(`aria-label`,`眺めて、整う。画面にふれて始める`),w.appendChild(Z(`p`,`gate__title`,`眺めて、整う`)),w.appendChild(Z(`p`,`gate__lead`,`画面にふれて始める`)),y.render===`town3d`&&w.appendChild(Z(`p`,`gate__teaser`,`窓をあけて、空へ出られます`)),v.appendChild(w);let T=!1;async function E(){if(!T){T=!0,document.body.classList.remove(`pre-start`),w.classList.add(`gate--hide`),setTimeout(()=>w.remove(),800);try{await s()}catch{}Y(),D()}}w.addEventListener(`click`,E),w.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `||e.key===`Spacebar`)&&(e.preventDefault(),E())}),requestAnimationFrame(()=>w.focus());let ee=[`windowMountains`,`windowSea`,`town3d`];function D(e){if(!ee.includes(y.render))return;if(!e)try{if(localStorage.getItem(`seasons_look_hint`))return}catch{}let t=Z(`div`,`lookhint`);t.innerHTML=`指でなぞって見渡す　／　窓をあける<br><span class="lookhint__sub">しばらく眺めると、陽が傾きます</span>`,v.appendChild(t),requestAnimationFrame(()=>t.classList.add(`lookhint--show`));let n=()=>{t.classList.remove(`lookhint--show`),setTimeout(()=>t.remove(),1400)},r=setTimeout(n,4600);if(window.addEventListener(`pointerdown`,()=>{clearTimeout(r),n()},{once:!0,passive:!0}),!e)try{localStorage.setItem(`seasons_look_hint`,`1`)}catch{}}let O=Z(`div`,`hud`),k=Z(`p`,`hud__scene`,y.label);k.setAttribute(`aria-live`,`polite`),k.setAttribute(`role`,`status`),O.appendChild(k),v.appendChild(O);let A=Z(`button`,`iconbtn`,r.muted?`♪̸`:`♪`);A.setAttribute(`aria-label`,`音のオン・オフ`);let j=Z(`input`,`slider slider--vol`);j.setAttribute(`aria-label`,`音量`),j.type=`range`,j.min=`0`,j.max=`1`,j.step=`0.01`,j.value=String(r.volume),A.addEventListener(`click`,()=>{r.muted=!r.muted,A.textContent=r.muted?`♪̸`:`♪`,c(r.muted),Y()}),j.addEventListener(`input`,()=>{l(parseFloat(j.value)),Y()});let M=null,N=()=>{O.classList.add(`hud--show`),M&&clearTimeout(M),M=setTimeout(()=>O.classList.remove(`hud--show`),3400)};N();let P=Z(`div`,`topbar`),F=Z(`button`,`iconbtn`,`情景`),I=Z(`button`,`iconbtn`,`設定`),L=Z(`button`,`iconbtn`,`写真`);L.setAttribute(`aria-label`,`この眺めをとどめる（UIを消す）`),P.appendChild(F),P.appendChild(I),P.appendChild(L),v.appendChild(P),L.addEventListener(`click`,e=>{e.stopPropagation(),clearTimeout(J),document.body.classList.add(`idle`);let t=Z(`div`,`lookhint`);t.innerHTML=`そのまま、画面を保存できます<br><span class="lookhint__sub">画面に触れると操作が戻ります</span>`,v.appendChild(t),requestAnimationFrame(()=>t.classList.add(`lookhint--show`));let n=()=>{t.classList.remove(`lookhint--show`),setTimeout(()=>t.remove(),1200)},r=setTimeout(n,2800);window.addEventListener(`pointerdown`,()=>{clearTimeout(r),n()},{once:!0,passive:!0})});let te=[`windowSea`,`windowMountains`,`town3d`],R=Z(`button`,`iconbtn iconbtn--stage`,`窓をあける`),ne=Z(`button`,`iconbtn iconbtn--back`,`もどる`);P.insertBefore(R,F),P.insertBefore(ne,F);let z=Z(`button`,`modepill`,``);z.setAttribute(`aria-label`,`操作のヒントをもう一度みる`),z.addEventListener(`click`,()=>{H?_&&_():D(!0),Y()}),v.appendChild(z);let re=Z(`div`,`stagedots`);re.setAttribute(`aria-hidden`,`true`);for(let e=0;e<4;e++)re.appendChild(Z(`span`,`stagedots__d`));v.appendChild(re);let B=!1,V=!1,H=null,ie=``;function U(){return!!(m&&m())}let W=()=>`窓をあける`,ae=()=>`窓をしめる`;function oe(){return B?!V&&!H?`乗り出す`:U()&&!H?`空へ`:H===`fly`?`地上へ`:H===`walk`?`空へ`:null:W()}function se(){return H?`窓辺へ`:V?`もどる`:B?ae():null}function G(){H&&(H=null,f&&f(!1))}function ce(){let e=te.includes(y.render);!U()&&(H===`fly`||H===`walk`)&&(H=null,f&&f(!1)),e||(B&&(B=!1,u&&u(!1)),V&&(V=!1,d&&d(!1)));let t=e?oe():null,n=e?se():null;R.style.display=t?``:`none`,t&&(R.textContent=t),ne.style.display=n?``:`none`,n&&(ne.textContent=n),R.classList.toggle(`is-aloft`,!!H);let r=H===`fly`?`空を飛ぶ`:H===`walk`?`地上を歩く`:``;z.textContent=r+(r&&ie?`　`+ie:``),z.classList.toggle(`modepill--on`,!!r);let i=e&&U();if(re.classList.toggle(`stagedots--on`,i),i){let e=H?3:V?2:+!!B,t=re.children;for(let n=0;n<t.length;n++)t[n].classList.toggle(`is-on`,n<=e)}}function le(){B?!V&&!H?(V=!0,d&&d(!0)):U()&&!H?(H=`fly`,B=!0,V=!0,f&&f(!0)):H===`fly`?(H=`walk`,p&&p(!0)):H===`walk`&&(H=`fly`,p&&p(!1)):(B=!0,u&&u(!0)),ce(),Y()}function K(){H?G():V?(V=!1,d&&d(!1)):B&&(B=!1,u&&u(!1)),ce(),Y()}R.addEventListener(`click`,le),ne.addEventListener(`click`,K),ce();let ue=ye();v.appendChild(ue.el),F.addEventListener(`click`,()=>{ue.open(),Y()});let de=_e();v.appendChild(de.el);let fe=ve();v.appendChild(fe.el);let q=0,pe=()=>{},me=()=>{},he=be();v.appendChild(he.el),I.addEventListener(`click`,()=>{he.el.classList.add(`panel--open`);let e=he.el.querySelector(`.panel__head .iconbtn`);e&&requestAnimationFrame(()=>e.focus()),Y()}),window.addEventListener(`keydown`,e=>{if(e.key!==`Escape`)return;let t=!1;[ue.el,he.el,de.el,fe.el].forEach(e=>{e.classList.contains(`panel--open`)&&(e.classList.remove(`panel--open`),t=!0)}),t&&Y()});let J=0;function ge(){return ue.el.classList.contains(`panel--open`)||he.el.classList.contains(`panel--open`)}function Y(){document.body.classList.remove(`idle`),clearTimeout(J),J=setTimeout(()=>{ge()||document.body.classList.add(`idle`)},3500)}[`pointermove`,`pointerdown`,`keydown`,`touchstart`].forEach(e=>window.addEventListener(e,Y,{passive:!0})),Y();function _e(){let e=Z(`div`,`panel panel--journal`),t=Z(`div`,`panel__head`);t.appendChild(Z(`h2`,`panel__title`,`通い帳`));let r=Z(`button`,`iconbtn`,`×`);r.setAttribute(`aria-label`,`閉じる`),t.appendChild(r),e.appendChild(t);let i=Z(`div`,`journal`);e.appendChild(i),r.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),Y()});let a=e=>{let t=Math.floor((e||0)/60);if(t<60)return`${t}分`;let n=Math.floor(t/60),r=t%60;return r?`${n}時間${r}分`:`${n}時間`};function o(){i.replaceChildren();let e=g&&g()||{visits:{},seen:{},seconds:0,events:{},firstAt:null},t=e.seen&&Object.keys(e.seen).length?e.seen:e.visits||{},r=Object.keys(t).filter(e=>n.some(t=>t.id===e)),o=Z(`p`,`journal__lead`);if(!e.firstAt||!r.length?o.textContent=`まだ記録がありません。窓辺に座ると、静かに溜まっていきます。`:o.textContent=`はじめての窓辺から ${Math.max(1,Math.round((Date.now()-e.firstAt)/864e5))}日。これまでに ${a(e.seconds)}、眺めました。`,i.appendChild(o),r.length){let e=e=>n.findIndex(t=>t.id===e);r.sort((n,r)=>(t[n]||0)-(t[r]||0)||e(n)-e(r));let a=Z(`div`,`journal__grid`);for(let e of r){let t=n.find(t=>t.id===e),r=Z(`div`,`journal__cell`),i=Z(`span`,`journal__thumb`),o=t.palette.early;i.style.backgroundImage=`url("/seasons/${Ce(`thumbs/${e}.jpg`)}"), linear-gradient(165deg, ${o.skyTop}, ${o.horizon})`,r.appendChild(i),r.appendChild(Z(`span`,`journal__name`,t.label)),a.appendChild(r)}i.appendChild(a)}let s=Array.isArray(e.entries)?e.entries:[];if(s.length){let e=Z(`div`,`journal__diary`);e.appendChild(Z(`p`,`journal__diary-head`,`絵日記`));for(let t of s.slice(-12))e.appendChild(Z(`p`,`journal__entry`,t.text));i.appendChild(e)}else{let t=e.events||{},n=[[`rainbow`,`虹`],[`star`,`流れ星`],[`fireworks`,`花火`],[`aurora`,`オーロラ`]].filter(([e])=>t[e]>0).map(([,e])=>e);n.length&&i.appendChild(Z(`p`,`journal__events`,`立ち会った景色　`+n.join(`、`)))}}return{el:e,open(){o(),e.classList.add(`panel--open`),requestAnimationFrame(()=>r.focus())}}}function ve(){let e=Z(`div`,`panel panel--credits`),t=Z(`div`,`panel__head`);t.appendChild(Z(`h2`,`panel__title`,`この作品について`));let n=Z(`button`,`iconbtn`,`×`);n.setAttribute(`aria-label`,`閉じる`),t.appendChild(n),e.appendChild(t);let r=Z(`div`,`credits`);e.appendChild(r),n.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),Y()}),r.appendChild(Z(`p`,`credits__lead`,De));let i=(e,t)=>{r.appendChild(Z(`h3`,`credits__group`,e));let n=Z(`ul`,`credits__list`);for(let e of t){let t=Z(`li`,`credits__item`);t.appendChild(Z(`span`,`credits__note`,e.note));let r=Z(`span`,`credits__title`,e.title);if(t.appendChild(r),t.appendChild(Z(`span`,`credits__by`,`${e.by}　／　${e.license}`)),e.url){let n=Z(`a`,`credits__link`,`出典を見る`);n.href=e.url,n.target=`_blank`,n.rel=`noopener noreferrer`,t.appendChild(n)}n.appendChild(t)}r.appendChild(n)};return i(`環境音`,Oe),i(`窓の外の絵`,ke),i(`窓の外の町（鴨川）`,Ae),i(`部屋の中`,je),i(`描画・道具`,Me),r.appendChild(Z(`p`,`credits__outro`,Ne)),{el:e,open(){e.classList.add(`panel--open`),requestAnimationFrame(()=>n.focus())}}}function ye(){let e=Z(`div`,`panel panel--scene`),t=Z(`div`,`panel__head`);t.appendChild(Z(`h2`,`panel__title`,`情景を選ぶ`));let r=Z(`button`,`iconbtn nowbtn`,`いま`);r.setAttribute(`aria-label`,`今の季節と時刻に合う窓辺`),t.appendChild(r);let o=Z(`button`,`iconbtn nowbtn`,`通い帳`);o.setAttribute(`aria-label`,`これまでの窓辺の記録（通い帳）`),o.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),de.open(),Y()}),t.appendChild(o);let s=Z(`button`,`iconbtn`,`×`);s.setAttribute(`aria-label`,`閉じる`),t.appendChild(s),e.appendChild(t);let c=Z(`div`,`gallery-filter`),l=[[`all`,`すべて`],[`spring`,`春`],[`summer`,`夏`],[`autumn`,`秋`],[`winter`,`冬`]],u=`all`,d=[];for(let[e,t]of l){let n=Z(`button`,`chip`,t);e===`all`&&n.classList.add(`chip--on`),n.addEventListener(`click`,()=>{u=e,d.forEach(t=>t.el.classList.toggle(`chip--on`,t.key===e)),T(),Y()}),d.push({key:e,el:n}),c.appendChild(n)}e.appendChild(c);let f=Z(`div`,`gallery`);e.appendChild(f);let p=/[?&]dev=1/.test(location.search),m=n.filter(e=>e.status===`ready`&&(e.public!==!1||p)),h=[{key:`kitaterao`,label:`北寺尾の坂の街`,desc:`立体の坂の街を窓辺から。飛んで歩いて巡れる`,flagship:`kitaterao-window-3d`,test:e=>e.render===`town3d`&&e.town3dKind!==`corner`&&e.id.startsWith(`kitaterao`)},{key:`shishigaya`,label:`獅子ヶ谷の谷戸`,desc:`谷あいの棚田と茅葺き、ふるさとの窓辺`,flagship:`shishigaya-window-3d`,test:e=>e.render===`town3d`&&e.town3dKind!==`corner`&&e.id.startsWith(`shishigaya`)},{key:`corner`,label:`京都・鴨川デルタの角部屋`,desc:`出町柳の川べりから、鴨川デルタと京の町を見渡す`,flagship:`autumn-dusk-corner-room`,test:e=>e.render===`town3d`&&e.town3dKind===`corner`},{key:`rain`,label:`雨の窓`,desc:`ガラスをつたう雨だれ、にじむ街あかり`,flagship:`summer-rain-dusk`,test:e=>e.render===`rainGlass`},{key:`nature`,label:`海辺と山あい`,desc:`波の音、朝もやの谷。旅先の窓辺`,flagship:`summer-dusk-seaside`,test:e=>e.render===`windowSea`||e.render===`windowMountains`},{key:`etc`,label:`その他の窓辺`,desc:`実証・開発用`,test:()=>!0}],g=new Set,_=[];for(let e of h){let t=m.filter(t=>!g.has(t.id)&&e.test(t));t.length&&(t.forEach(e=>g.add(e.id)),t.sort((t,n)=>t.id===e.flagship?-1:+(n.id===e.flagship)),_.push({...e,scenes:t}))}let v=[];function x(e,t,n,r){let i=Z(`button`,`scene-card`),a=Z(`span`,`scene-card__swatch`),o=e.palette.early,s=`linear-gradient(165deg, ${o.skyTop}, ${o.skyMid} 55%, ${o.horizon})`;a.style.backgroundImage=`url("/seasons/${Ce(`thumbs/${e.id}.jpg`)}"), ${s}`;let c=Z(`span`,`scene-card__body`);return c.appendChild(Z(`span`,`scene-card__label`,t)),r&&c.appendChild(Z(`span`,`scene-card__count`,r)),c.appendChild(Z(`span`,`scene-card__desc`,n||``)),i.appendChild(a),i.appendChild(c),i}function S(){f.textContent=``,v=[];for(let e of _){let t=x(e.scenes.find(t=>t.id===e.flagship)||e.scenes[0],e.label,e.desc,`${e.scenes.length}つの眺め`);t.addEventListener(`click`,()=>{w(e),Y()}),f.appendChild(t),v.push({id:`place:`+e.key,card:t,season:``,sceneIds:e.scenes.map(e=>e.id)})}T(),E()}function w(e){f.textContent=``,v=[];let t=Z(`button`,`gallery__back`,`← ${e.label}をとじる`);t.setAttribute(`aria-label`,`場所の一覧へ戻る`),t.addEventListener(`click`,()=>{S(),Y()}),f.appendChild(t);for(let t of e.scenes){let e=x(t,t.label,t.desc||``);e.addEventListener(`click`,()=>ee(t)),f.appendChild(e),v.push({id:t.id,card:e,season:t.axes&&t.axes.season||``})}T(),E()}function T(){v.forEach(e=>{let t=!0;u!==`all`&&(t=e.sceneIds?e.sceneIds.some(e=>{let t=m.find(t=>t.id===e);return t&&t.axes&&t.axes.season===u}):e.season===u),e.card.style.display=t?``:`none`})}function E(){v.forEach(e=>{let t=e.sceneIds?e.sceneIds.includes(y.id):e.id===y.id;e.card.classList.toggle(`scene-card--on`,t),e.card.setAttribute(`aria-pressed`,String(t))})}S();function ee(t){t&&t.id!==y.id&&(y=t,k.textContent=t.label,N(),b&&(b.textContent=t.intensityLabel||`強さ`),i(t),E(),ce(),C()),e.classList.remove(`panel--open`),Y()}return r.addEventListener(`click`,()=>ee(a())),s.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),Y()}),{el:e,open(){S(),e.classList.add(`panel--open`),requestAnimationFrame(()=>{s.focus({preventScroll:!0});let e=v.find(e=>e.sceneIds?e.sceneIds.includes(y.id):e.id===y.id);e&&e.card.scrollIntoView&&e.card.scrollIntoView({block:`center`,behavior:`auto`})})}}}function be(){let e=Z(`div`,`panel panel--set`),t=Z(`div`,`panel__head`);t.appendChild(Z(`h2`,`panel__title`,`設定`));let n=Z(`button`,`iconbtn`,`×`);t.appendChild(n),e.appendChild(t),e.appendChild(Z(`div`,`panel__section`,`眺める`));let i=Z(`div`,`setrow`);i.appendChild(Z(`span`,`setrow__label`,`音`));let a=Z(`div`,`hud__audio`);a.appendChild(j),a.appendChild(A),i.appendChild(a),e.appendChild(i);let s=xe(y.intensityLabel||`強さ`,0,1,.01,r.rain,e=>{r.rain=e,o({rain:e})});b=s.querySelector(`.setrow__label`),x=s,e.appendChild(s),e.appendChild(xe(`明るさ`,.7,1.3,.01,r.brightness,e=>{r.brightness=e,o({brightness:e})},!0)),C();let c=Z(`div`,`setrow`);c.appendChild(Z(`span`,`setrow__label`,`描き込み`));let l=Z(`div`,`axis__chips`),u=[{id:`soft`,label:`こまやか`},{id:`standard`,label:`ふつう`},{id:`light`,label:`軽やか`}],d=[];u.forEach(e=>{let t=Z(`button`,`chip`,e.label);t.classList.toggle(`chip--on`,r.quality===e.id),t.addEventListener(`click`,()=>{if(r.quality===e.id){Y();return}r.quality=e.id,d.forEach(t=>t.chip.classList.toggle(`chip--on`,t.id===e.id)),o({quality:e.id}),Y()}),l.appendChild(t),d.push({id:e.id,chip:t})}),c.appendChild(l),e.appendChild(c);let f=Z(`div`,`setrow`);f.appendChild(Z(`span`,`setrow__label`,`操作`));let p=Z(`div`,`axis__chips`),m=Z(`button`,`chip`,`傾きで見回す`);if(m.classList.toggle(`chip--on`,r.tilt),me=e=>{r.tilt=!!e,m.classList.toggle(`chip--on`,!!e)},m.addEventListener(`click`,()=>{r.tilt=!r.tilt,m.classList.toggle(`chip--on`,r.tilt),o({tilt:r.tilt}),Y()}),p.appendChild(m),document.fullscreenEnabled){let e=Z(`button`,`chip`,`全画面`);e.addEventListener(`click`,()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{}),Y()}),document.addEventListener(`fullscreenchange`,()=>e.classList.toggle(`chip--on`,!!document.fullscreenElement)),p.appendChild(e)}let g=Z(`button`,`chip`,`時間をとどめる`);g.classList.toggle(`chip--on`,r.timeStay),g.addEventListener(`click`,()=>{r.timeStay=!r.timeStay,g.classList.toggle(`chip--on`,r.timeStay),o({timeStay:r.timeStay}),Y()}),p.appendChild(g),f.appendChild(p),e.appendChild(f);let _=Z(`div`,`setrow`);_.appendChild(Z(`span`,`setrow__label`,`おやすみ`));let v=Z(`div`,`axis__chips`),S=[{m:0,label:`なし`},{m:15,label:`15分`},{m:30,label:`30分`},{m:60,label:`60分`}],w=[];S.forEach(e=>{let t=Z(`button`,`chip`,e.label);t.classList.toggle(`chip--on`,q===e.m),t.addEventListener(`click`,()=>{q=e.m,pe(),h&&h(e.m),Y()}),v.appendChild(t),w.push({m:e.m,chip:t})}),pe=()=>w.forEach(e=>e.chip.classList.toggle(`chip--on`,e.m===q)),_.appendChild(v),e.appendChild(_),e.appendChild(Z(`div`,`panel__section`,`ふりかえり`));let T=Z(`div`,`setrow`);T.appendChild(Z(`span`,`setrow__label`,`記録`));let E=Z(`div`,`axis__chips`),ee=Z(`button`,`chip`,`通い帳をひらく`);ee.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),de.open(),Y()}),E.appendChild(ee),T.appendChild(E),e.appendChild(T);let D=Z(`div`,`setrow`);D.appendChild(Z(`span`,`setrow__label`,`出典`));let O=Z(`div`,`axis__chips`),k=Z(`button`,`chip`,`この作品について`);return k.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),fe.open(),Y()}),O.appendChild(k),D.appendChild(O),e.appendChild(D),n.addEventListener(`click`,()=>{e.classList.remove(`panel--open`),Y()}),{el:e}}function xe(e,t,n,r,i,a,o){let s=Z(`div`,`setrow`);s.appendChild(Z(`span`,`setrow__label`,e));let c=Z(`input`,o?`slider slider--centered`:`slider`);return c.setAttribute(`aria-label`,e),c.type=`range`,c.min=String(t),c.max=String(n),c.step=String(r),c.value=String(i),c.addEventListener(`input`,()=>{a(parseFloat(c.value)),Y()}),s.appendChild(c),s}return{setSceneLabel(e){k.textContent=e,N()},setLocation(e){ie=e||``,ce()},setSleep(e){q=e||0,pe()},setTilt(e){me(e)},getStage(){return{open:B,lean:V,aloft:H}},resetWindow(){B=!1,V=!1,H=null,ie=``,ce()}}}function Fe(e,t,n){let r=!1,i=0,a=0,o=0,s=0,c=0,l=0,u=()=>{l&&=(cancelAnimationFrame(l),0)};e.addEventListener(`pointerdown`,t=>{u(),r=!0,i=t.clientX,a=t.clientY,o=0,s=0;try{e.setPointerCapture(t.pointerId)}catch{}}),e.addEventListener(`pointermove`,l=>{if(!r)return;let u=e.clientWidth||1,d=e.clientHeight||1,f=(l.clientX-i)/u,p=(l.clientY-a)/d;i=l.clientX,a=l.clientY;let m=-f*2.4,h=p*1.4;t.addPan(m,h),o=o*.5+m*.5,s=s*.5+h*.5,c=performance.now(),n&&n()});let d=()=>{if(o*=.86,s*=.86,Math.abs(o)<9e-4&&Math.abs(s)<9e-4){l=0;return}t.addPan(o,s),n&&n(),l=requestAnimationFrame(d)};e.addEventListener(`pointerup`,()=>{if(!r)return;if(r=!1,performance.now()-c>90){o=0,s=0;return}let e=.105;o=Math.max(-.105,Math.min(e,o)),s=Math.max(-.105,Math.min(e,s)),(Math.abs(o)>.001||Math.abs(s)>.001)&&!l&&(l=requestAnimationFrame(d))}),e.addEventListener(`pointercancel`,()=>{r=!1,o=0,s=0,u()})}function Ie(e,t,n){let r=(Math.round(n||0)%360+360)%360;return r===90?[t,-e]:r===270?[-t,e]:r===180?[-e,-t]:[e,t]}var Le=()=>screen.orientation&&typeof screen.orientation.angle==`number`?screen.orientation.angle:typeof window.orientation==`number`?window.orientation:0;function Re({onTilt:e,onDisable:t}){let n=!1,r=null;function i(t){if(!n)return;let[i,a]=Ie(t.gamma||0,t.beta||0,Le());r===null&&(r={gx:i,gy:a}),e((i-r.gx)/25,-(a-r.gy)/25)}return window.addEventListener(`deviceorientation`,i),screen.orientation&&screen.orientation.addEventListener&&screen.orientation.addEventListener(`change`,()=>{r=null}),{async enable(){let e=window.DeviceOrientationEvent;if(e&&typeof e.requestPermission==`function`)try{if(await e.requestPermission()!==`granted`)return!1}catch{return!1}return r=null,n=!0,!0},disable(){n=!1,r=null,t&&t()},isEnabled(){return n}}}var ze=`modulepreload`,Be=function(e){return`/seasons/`+e},Ve={},He=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=Be(t,n),t in Ve)return;Ve[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:ze,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Q=null,Ue=async()=>Q||=await He(()=>import(`./town3dViewer-BTI7nEYs.js`),[]),We=`/seasons/`,Ge=document.getElementById(`scene`),Ke=document.getElementById(`fallback`),$=ve(Ge);if($?Je():(Ge.hidden=!0,Ke&&(Ke.hidden=!1)),`serviceWorker`in navigator){let e=!!navigator.serviceWorker.controller,t=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{!e||t||(t=!0,window.location.reload())}),window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`/seasons/sw.js`,{scope:We}).then(e=>{e&&(e.update().catch(()=>{}),document.addEventListener(`visibilitychange`,()=>{document.hidden||e.update().catch(()=>{})}))}).catch(()=>{})})}function qe(e){return n.find(t=>t.id===e&&t.status===`ready`)||r}function Je(){let e=y(),t=(e.sceneId&&e.sceneAt&&Date.now()-e.sceneAt<3*3600*1e3?n.find(t=>t.id===e.sceneId&&t.status===`ready`&&t.public!==!1):null)||a(),i=e.settings;document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`gesturechange`,e=>e.preventDefault());let o=0;document.addEventListener(`touchend`,e=>{let t=Date.now();t-o<350&&e.preventDefault(),o=t},{passive:!1}),document.addEventListener(`dblclick`,e=>e.preventDefault());let s=window.matchMedia?window.matchMedia(`(prefers-reduced-motion: reduce)`):null,c=()=>$.setReduceMotion(!!(s&&s.matches));c(),s&&s.addEventListener&&s.addEventListener(`change`,c);let l=Ee({onCue:e=>{e.cue===`thunder`&&($.triggerFlash(.6),f&&Q?.triggerTown3dFlash(.6))}}),u=xe({onStar:()=>{j||l.playEvent(`star`)},isLive:()=>!j&&!document.hidden,reduceMotion:!!(s&&s.matches)});/[?&]dev=1/.test(location.search)&&(window.__events2d=u,window.__audio=l);let f=!1,p=null,m=Re({onTilt:(e,t)=>{f?Q?.applyTown3dTilt?.(e,t):$.applyTilt(e,t)},onDisable:()=>{Q?.applyTown3dTilt?.(0,0),$.clearTilt()}});l.setMuted(i.muted),l.setVolume(i.volume);let h=t.render===`town3d`?r:t;if(!$.start(h,i)){Ge.hidden=!0,Ke&&(Ke.hidden=!1);return}let g=document.createElement(`div`);g.className=`scene-fade`,document.body.appendChild(g);let _=e=>new Promise(t=>setTimeout(t,e)),v=0;async function D(e,t=!0,{rebuild:n=!1}={}){let i=++v;if(t&&(g.style.background=e.palette&&e.palette.early&&e.palette.early.skyMid||`#1a1320`,g.style.transition=`opacity 0.25s ease`,g.style.opacity=`1`,await _(260),i!==v))return;b(e.id);let a=n&&I&&I.getStage?I.getStage():null;if(n||(S(e.id),l.resetPlaces(),l.setScene(e),u.setScene(e)),a||($.setWindowOpen(!1),l.setWindowOpen(!1),I&&I.resetWindow&&I.resetWindow()),e.render===`town3d`){f=!0,Ge.style.display=`none`,$.pause(),$.freeFBO&&$.freeFBO();try{if(await(await Ue()).mountTown3d(document.body,{palette:e.palette&&e.palette.early||null,season:e.axes&&e.axes.season||`summer`,time:e.axes&&e.axes.time||null,weather:e.town3dWeather||null,sky:e.axes&&e.axes.weather||null,kind:e.town3dKind||`town`,mist:d(e),quality:p=y().settings.quality,brightness:y().settings.brightness,timeStay:y().settings.timeStay,reduceMotion:!!(s&&s.matches),onEvent:(e,t)=>{let n=e===`fireworksFinale`?`fireworks`:e;j||l.playEvent(n,t),!j&&(e===`rainbowSolo`||e===`aurora`||e===`milkyway`||e===`okuribi`)&&l.chime();let r={rainbowSolo:`rainbow`,rain:`rainbow`,fireworks:`fireworks`,fireworksFinale:`fireworks`,aurora:`aurora`,star:`star`,okuribi:`okuribi`}[e];if(r&&w(r)){let e=new Date,t=`${e.getMonth()+1}月${e.getDate()}日`,n={rainbow:`虹がでた。`,fireworks:`遠くで花火があがった。`,aurora:`空に光のカーテンが揺れた。`,star:`流れ星がながれた。`,okuribi:`東の山に、大文字の送り火が灯った。`}[r];n&&T(`${t}、${n}`)}},onSpeed:e=>{j||l.setFlyWind(e)},onFoot:e=>{j||l.footstep(e)},onLand:e=>{j||l.land(e)},onBirdFlush:()=>{j||l.birdFlush()},onAltitude:e=>l.setAltitudeDuck(e),onAmbience:(e,t,n,r,i,a,o,s,c)=>{j||l.setAmbience(e,t,n,r,i,a,o,s,c)},onSeaBird:()=>{j||l.seaBird()},onPurr:e=>{j||l.setPurr(e)},onMeow:(e,t)=>{j||l.meow(e,t)},onFlockWing:()=>{j||l.flockWing()},onChime:()=>{j||l.chime()},onEveningChime:()=>{j||l.eveningChime()},onLocation:e=>{I&&I.setLocation&&I.setLocation(e)},discovered:ee().discovered,onDiscover:e=>E(e),onTrace:e=>{let t=new Date;T(`${t.getMonth()+1}月${t.getDate()}日、${e}。`)},onDayPhase:e=>{j||l.setDayPhase(e)},onContextRestore:()=>{D(e,!1)}}),i!==v)return;a&&Q&&(a.open&&Q.setTown3dWindowOpen(!0),a.lean&&Q.setTown3dLean(!0),a.aloft&&Q.setTown3dFly(!0),a.aloft===`walk`&&Q.setTown3dLand(!0))}catch(e){if(console.error(`3Dの街 表示失敗→通常情景へ:`,e),i!==v||(Q&&await Q.unmountTown3d(),i!==v))return;f=!1,Ge.style.display=``,$.resume(),$.setScene(r)}}else{if(f){if(f=!1,Q&&await Q.unmountTown3d(),i!==v)return;Ge.style.display=``,$.resume()}if(i!==v)return;$.setScene(e)}t&&i===v&&(g.style.transition=`opacity 0.6s ease`,requestAnimationFrame(()=>{g.style.opacity=`0`}))}let O=document.createElement(`div`);O.className=`sleep-overlay`;let k=document.createElement(`p`);k.className=`sleep-word`,k.textContent=`おやすみなさい`,O.appendChild(k),document.body.appendChild(O);let A=0,j=!1;function M(){if(clearTimeout(A),A=0,j){j=!1,O.classList.remove(`sleep-overlay--on`,`sleep-overlay--done`),$.resume(`sleep`),f&&Q?.setTown3dPaused?.(!1);let e=y().settings;l.setVolume(e.volume),l.setMuted(e.muted)}}function N(e){j=!0,O.classList.add(`sleep-overlay--on`);let t=y().settings.volume,n=performance.now(),r=e||26e3;function i(){if(!j)return;let e=Math.min(1,(performance.now()-n)/r);l.setVolume(t*(1-e)),e<1?requestAnimationFrame(i):(O.classList.add(`sleep-overlay--done`),$.pause(`sleep`),I&&I.setSleep&&I.setSleep(0),f&&Q?.setTown3dPaused?.(!0),l.setMuted(!0))}requestAnimationFrame(i)}function P(e){M(),e>0&&(A=setTimeout(N,e*6e4))}[`pointerdown`,`keydown`].forEach(e=>window.addEventListener(e,()=>{j&&M()},{passive:!0}));function F(){try{if(localStorage.getItem(`seasons_look_demo`))return;localStorage.setItem(`seasons_look_demo`,`1`)}catch{return}if(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||f)return;let e=!1,t=()=>{e=!0};window.addEventListener(`pointerdown`,t,{once:!0});let n=[[1.2,0],[-1.2,0],[0,0]],r=0,i=()=>{if(e||f){window.removeEventListener(`pointerdown`,t);return}$.setPanTarget(n[r][0],n[r][1]),++r<n.length?setTimeout(i,1900):window.removeEventListener(`pointerdown`,t)};setTimeout(i,1e3)}setInterval(()=>{!document.hidden&&!j&&l.isStarted()&&C(20)},2e4),setInterval(()=>{l.isStarted()&&l.setLookPan(f?0:$.getPan().x)},130);let I=Pe({initialScene:t,settings:i,onApplyScene(e){D(e)},onSleepTimer:P,getJournal:()=>y().journal,onSettings(e){x(e),$.setSettings(y().settings),f&&(e.brightness!==void 0||e.timeStay!==void 0)&&Q?.setTown3dSettings({brightness:e.brightness,timeStay:e.timeStay}),f&&e.quality!==void 0&&e.quality!==p&&D(qe(y().sceneId),!0,{rebuild:!0}),e.tilt!==void 0&&(e.tilt?m.enable().then(e=>{e||(x({tilt:!1}),I&&I.setTilt&&I.setTilt(!1))}):m.disable())},onAudioStart(){return F(),y().settings.tilt&&m.enable().then(e=>{e||(x({tilt:!1}),I&&I.setTilt&&I.setTilt(!1))}),l.start()},onToggleMute(e){x({muted:e}),l.setMuted(e)},onVolume(e){x({volume:e}),l.setVolume(e)},onToggleWindow(e){f?Q?.setTown3dWindowOpen(e):$.setWindowOpen(e),l.setWindowOpen(e)},onToggleLean(e){f?Q?.setTown3dLean(e):$.setLeanOut(e),e&&l.setWindowOpen(!0)},onToggleFly(e){f&&Q?.setTown3dFly(e),e&&l.setWindowOpen(!0)},onToggleLand(e){f&&Q?.setTown3dLand(e),l.setWindowOpen(!0)},isFlyable(){return f&&!!Q&&Q.isTown3dFlyable()},onShowHint(){f&&Q?.setTown3dHint()}});/[?&]dev=1/.test(location.search)&&(window.__renderer=$,window.__audio=l,window.__applyScene=e=>D(qe(e),!1),window.__sceneIds=n.filter(e=>e.public!==!1&&e.status===`ready`).map(e=>e.id),window.__town3dWindow=e=>Q?.setTown3dWindowOpen(e),window.__town3dLean=e=>Q?.setTown3dLean(e),window.__town3dFlyToggle=e=>Q?.setTown3dFly(e),window.__town3dLandToggle=e=>Q?.setTown3dLand(e),window.__sleepNow=e=>N(e),window.__tiltState=()=>({enabled:m.isEnabled()}),window.__tiltAxes=Ie,window.__lookDemo=()=>F(),window.__sleepState=()=>({fading:j,on:O.classList.contains(`sleep-overlay--on`)})),D(t,!1),Fe(Ge,$)}export{ue as n,de as r,He as t};
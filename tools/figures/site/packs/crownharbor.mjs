// Keepsakes from the practice. The five kit hats follow tools/pocket/bake/hats.glsl.
export function pack(T) {
  const { P, D, FO, F, L, G, T: at, ell, circ, p, O3, INK, tinyTooth } = T;
  const ivory = "#fff7de", coral = "#ed6155", gold = "#ffbe40", light = "#ffeb87", mint = "#80e2c7",
    sea = "#24777d", deep = "#304865", blue = "#69c7ee", steel = "#92acc3", plum = "#653e77", white = "#ffffff";
  const spark = (x,y,r) => at(x,y,FO("M0 -5Q1 -1 4 0Q1 1 0 5Q-1 1 -4 0Q-1 -1 0 -5Z",light,.7)
    .replace("<path",'<path transform="scale('+r+')"'));
  const shine = (x,y) => ell(x,y,7,7,light,0,.35) + circ(x,y,3,light,1) + circ(x-1,y-1,1,white);
  const piping = (d,c,w) => L(d,w+4) + L(d,w,c);
  // Fit the cloth to the same tooth and arm contours as Railroad's conductor.
  const hem = "Q149.6 121 146.6 131Q140 132 135 143Q120 156 100 157Q80 156 65 143Q60 132 53.4 131Q50.4 121 50.6 110";
  const fitted = "M50.6 110Q100 128 149.4 110"+hem+"Z", stitch = T.O2;
  const mirror = s => G("",s,' transform="translate(200 0) scale(-1 1)"');
  const both = s => s+mirror(s);
  const pin = (x,y,c) => circ(x,y,2.8,c,1.3)+circ(x-.8,y-.9,.8,white);
  function jacket(color,trim,front,braid=1){
    const sleeve = p("M56 103Q39 100 29 114C23 123 31 130 39 125Q48 117 56 119Z",color,O3)
      + L("M32 116Q35 109 44 107",1.7,white,.5)
      + [0,4,8].slice(0,braid).map(x=>at(x,-x*.4,L("M39 106Q35 114 38 124",2.1,trim))).join("");
    return both(sleeve) + p(fitted,color,O3)
      + F("M103 118Q130 117 149 110L146 131Q140 132 135 143Q119 156 100 157Z",INK,.13)
      + L("M69 140Q96 166 131 143",1.5,trim,.75) + front;
  }
  const pocket = (x,c) => at(x,128,p("M-8 0H8V9L0 13L-8 9Z",c,stitch)+L("M-7 3H7",1.2,INK,.5));
  const scrubs = (c,b) => jacket(c,b,
    p("M79 117L100 134L121 117L130 116L100 142L70 116Z",b,stitch)
    + pocket(131,c)+L("M128 121V131M133 123V131",2.4,ivory)+tinyTooth(131,136,.6,b));
  const band = c => p("M51 43Q100 55 149 43L150 54Q100 66 50 54Z",c,O3)
    + F("M127 47L149 43L150 54L125 58Z",INK,.17)+L("M56 47L78 50",2,white,.6);
  const straw = (c,b) => ell(100,44,69,14,c,4)+ell(100,43,61,10,"none",1.3)
    +p("M58 42L64 12Q71 4 100 7Q129 4 136 12L142 42Q100 52 58 42Z",c)
    +L("M65 13Q100 22 135 13M62 21Q100 29 138 21",1.6,"#a47036")
    +p("M61 28Q100 37 139 28L142 42Q100 52 58 42Z",b,stitch)
    +F("M122 7Q132 31 121 46L142 42L136 12Z",INK,.18)+L("M69 29L71 18",2,ivory);
  const glass = (x,y,c) => at(x,y,p("M-6 0H6V5Q10 7 10 11V24Q10 28 6 28H-6Q-10 28 -10 24V11Q-10 7 -6 5Z",c,stitch)
    + p("M-8 -4H8V3H-8Z",ivory,stitch)+L("M-6 10V22",2,white,.8)+L("M6 10V24",3,INK,.25));
  const outfits = {};
  function wear(k,say,top,face,back,noLoupes) {
    outfits["ch-"+k] = {say:say.split("|"),top,face,back,noLoupes};
  }
  wear("hygienist","Fresh cap, fresh start.|I brought an extra scaler.",
    p("M54 47Q39 38 49 25Q44 12 61 13Q68 1 81 6Q100 -4 119 6Q133 1 139 13Q156 12 151 25Q161 38 146 47Z","#77cbd7")
    +both(L("M54 28L60 42M67 21L72 46M79 31L81 47",2,sea,.7))
    +F("M131 10Q152 10 151 25Q161 38 146 47L125 48Q140 29 131 10Z",INK,.14)
    +L("M61 20Q68 12 78 13",3,white,.7)+band(sea)+tinyTooth(100,26,2.4,white),
    scrubs(sea,mint)+piping("M166 135L178 106",mint,4)+L("M178 106L182 95L191 92L187 88M166 135L161 145L166 151",2.4));
  const lens = p("M53 75Q54 66 70 66H86Q96 66 96 77V86Q95 97 78 97Q58 97 55 89Z","#84cfea",O3)
    +F("M57 88Q80 91 95 74V88Q90 99 70 96Z","#4278af",.65)+L("M61 81L72 70M67 85L82 70",2.8,white,.85);
  wear("climber","That peak has four cusps.|One more switchback.",
    p("M51 49Q51 8 100 7Q149 8 149 49Z",coral)+F("M105 8Q145 12 149 46L128 49Q129 18 105 8Z",INK,.18)
    +both(L("M70 31L74 22M77 32L81 23",3,deep))+band(gold)+pin(100,40,white),
    jacket("#db583f",gold,L("M100 120V155",3,ivory)+both(L("M58 128Q79 138 98 136",2,"#a93a33"))+pocket(125,coral))
    +L("M48 77H152",9,deep)+both(lens)
    +[0,4,8].map(d=>at(d,d*.6,ell(33,138,10,17,"none",4.6)+ell(33,138,10,17,"none",2.5).replace(INK,gold))).join("")
    +piping("M164 148L183 87",coral,4)+p("M164 94Q180 76 196 86L195 93L180 89Z",steel,stitch)+L("M174 121L164 148",5,deep),"",true);
  wear("gondolier","Mind the bridge!|The last boat home waits for us.",straw("#eab962",coral)
    +p("M135 37Q160 49 177 31L174 45L183 50Q155 59 135 37Z",coral,stitch),
    jacket(ivory,deep,L("M53 118Q100 137 147 118M56 130Q100 148 144 130M68 143Q100 155 132 143",4.5,deep)
    +p("M53 109Q100 127 147 109L144 116Q100 133 56 116Z",coral,stitch)
    +p("M131 118Q146 120 152 137L142 134L137 143Z",coral,stitch)+pin(135,118,gold),2)
    +piping("M157 156L185 64","#b8733d",5)
    +p("M157 143L166 146L160 183L141 179Z","#d99656",stitch)+L("M159 151L152 174",2,"#a06035"));
  wear("prosthodontist","Made to measure.|A perfect fit.",
    p("M60 48C60 29 43 16 66 7Q78 1 100 13Q121 1 134 7Q155 14 140 48Z",gold)
    +F("M122 6Q137 21 124 48H140Q156 6 122 6","#df8530")+L("M64 27Q60 12 76 12",4,ivory)
    +L("M86 17L100 24L115 17M100 24V38",2.4,"#b46d23")+band(gold)+spark(136,10,2),
    jacket(plum,gold,both(p("M62 112Q78 119 100 120V139Q76 131 62 112Z","#956692",stitch)
    +L("M66 115L96 134",2,gold))+circ(100,134,7,gold,2)+tinyTooth(100,134,.78,ivory)+pin(100,148,gold),2));
  wear("keeper","A little light for the path.|Back to the meadow you go.",
    straw("#c8ae69",sea)+p("M119 39Q132 19 157 9Q153 33 119 39Z","#80af59",stitch)+L("M124 37L149 17",1.4,sea)+pin(123,38,gold),
    jacket("#678049",ivory,both(pocket(73,"#acb66d"))+p("M76 117L100 135L124 117L100 123Z",gold,stitch)+pin(100,141,gold))
    +glass(173,131,deep)+shine(170,144)+shine(175,151)+L("M165 129Q163 110 180 129",2)+shine(147,96)+shine(185,77));
  wear("surgeon","Hands scrubbed.|The lamp is just right.",
    p("M53 47L25 40L33 56L19 73L52 57Z","#33946b")+circ(49,52,8,mint,3)
    +p("M51 48L57 17Q61 9 70 9H130Q139 9 143 17L149 48Z","#43b689")
    +F("M124 10Q138 10 143 19L149 48L124 50Q134 28 124 10Z",INK,.15)
    +L("M65 37L68 18H96",3,mint)+band(sea)+both(L("M68 16L78 46",1.3,sea,.7)),
    scrubs("#43b689",mint)+both(L("M51 92Q53 114 74 122",2,sea))
    +p("M70 118Q100 130 130 118L124 138Q100 150 76 138Z","#aeebd9",stitch)
    +L("M78 125Q100 134 122 125M81 132Q100 141 119 132",1.5,sea));
  wear("pharmacist","Check the label twice.|I sort mine by color.",
    p("M53 48L55 16Q100 4 145 16L147 48Z",white)+ell(100,16,45,6,ivory,2)+band(coral)
    +F("M125 21L145 16L147 44L123 48Z",INK,.13)
    +p("M80 7Q74 -5 86 -9L112 -15Q127 -18 126 -4Q124 2 114 4L89 11Q83 12 80 7Z",ivory,O3)
    +p("M80 7Q74 -5 86 -9L97 -12L102 7L89 11Q83 12 80 7Z",coral,stitch)+L("M85 0L94 -3",2,white),
    jacket(white,coral,pocket(69,ivory)+L("M100 121V155",1.8,deep)+pin(94,134,gold)+pin(94,145,gold)
    +p("M82 117L100 130L118 117L100 120Z",coral,stitch)+tinyTooth(130,131,1,coral))
    +glass(172,118,gold)+p("M162 132H182V142H162Z",white,stitch)+L("M172 134V140M169 137H175",2,coral));
  wear("guardian","I’ll take the first hit.|All the way to the fair.",
    p("M103 13Q99 -21 70 -18Q34 -15 26 16L42 9L39 25Q64 9 92 26Z",coral)+L("M46 1Q59 -10 78 -6",4,"#ffa57a")
    +p("M48 52Q51 9 100 9Q149 9 152 52L145 73L139 52H61L55 73Z",steel)
    +F("M110 11Q151 15 151 49H128Q128 23 110 11Z",deep,.45)+L("M59 39Q62 25 81 18",3,ivory)
    +p("M91 51L96 9H104L109 51Z",gold,O3)+band(deep)+[61,80,100,120,139].map(x=>pin(x,54-(x-100)**2/350,gold)).join(""),
    jacket(steel,deep,both(L("M56 120L97 145M69 141L97 154",2,deep))+pin(100,128,gold),2)
    +p("M138 117L163 107L188 117Q187 148 163 161Q139 148 138 117Z",gold,O3)
    +p("M144 121L163 114L182 121Q180 144 163 154Q146 144 144 121Z",sea,stitch)
    +F("M163 114L182 121Q180 144 163 154Z",INK,.2)+tinyTooth(163,132,1.7,white));
  wear("lamp","Dr. Linwood left the batteries in.|Ready for another night?",band("#805334")
    +both(L("M56 50L78 53",1.4,ivory)+p("M61 44L69 45L68 57L60 56Z",gold,stitch))
    +circ(100,47,21,deep,3)+circ(100,47,17,gold,2.2)+circ(100,47,12,light,2)+circ(96,43,5,white)
    +L("M100 20V9M78 26L69 17M122 26L131 17",3.5,gold),"");
  wear("pack","Just one more chapter.|I think I packed the whole library.","",
    both(piping("M52 98Q58 128 79 142","#b5723d",7)+p("M55 120L65 115L70 124L60 130Z",gold,stitch)
    +L("M60 121L63 125",1.8,INK)+L("M51 102Q54 114 57 116",1.5,ivory)),
    both(p("M31 107L20 56L44 52L53 110Z",sea,O3)+p("M39 102L34 43L55 41L62 98Z",coral,O3)
    + L("M23 65L42 62M25 71L42 68M36 54L54 52",2,ivory)
    +p("M23 96Q19 81 30 81H63V143H31Q23 143 23 132Z","#b77338",O3)
    +p("M21 86Q30 80 49 82L52 99Q26 102 21 96Z","#e8a655",stitch)+pin(31,94,gold)));
  wear("coat","First day on the floor.|Room for one more pen.","",
    jacket(white,steel,p("M74 115L100 121L126 115L100 140Z",sea,stitch)
    +both(p("M71 114L62 121L76 124L72 130L100 140L80 117Z","#e5eff6",stitch))
    +L("M100 140V156",1.6)+pin(94,146,ivory)+pocket(127,white)+L("M124 122V130M130 122V130",2.4,coral)));
  wear("gown","We made it, Doctor.|Save me a seat in the front row.",
    p("M53 49Q51 14 100 14Q149 14 147 49Q100 37 53 49Z",deep)+F("M100 43L146 48L145 25L100 29Z",INK,.46)
    +p("M25 22L100 -6L175 22L100 43Z","#374471")+L("M34 22L100 39L165 22",1.4,steel)
    +L("M100 19L162 26V63",3,gold)+circ(100,19,4,gold,2)+p("M162 55L156 78H168Z",gold,stitch),
    jacket("#313757",gold,both(L("M70 133L73 145M78 137L81 150M86 142L88 153",2,INK))
    +p("M56 109Q100 127 144 109L143 120L100 149L57 120Z","#9657ac",stitch)
    +L("M60 118L100 144L140 118",3,gold)+p("M77 116L100 132L123 116Q100 122 77 116Z",ivory,stitch),3));
  // Yard lots. Solids share the house projection, with small details on the near faces.
  const yard={}, [cx,cy]=P(1.8,1.8,0), thin={sw:1.35,si:.9};
  const row=(xs,fn)=>xs.map(fn).join("");
  const bar=(d,c,w)=>L(d,w+2)+L(d,w,c);
  const local=(x,y,z,s)=>at(...P(x,y,z),s);
  const wood=["#eab974","#ba7849","#945638"], iron=["#8a9ba9","#617689","#3d4a5c"],
    red=["#f47856","#d94739","#a22f33"], grass=["#95b85c","#69974a","#476f42"], brass=["#ffdc72","#e4ae47","#b77c32"];
  const solid=(x,y,z,w,d,h,c)=>T.box(x,y,z,w,d,h,{top:c[0],left:c[1],right:c[2]},thin);
  const disk=(x,y,z,r,h,c)=>T.cyl(x,y,z,r,z+h,r,c[1],c[2],c[0],thin);
  const line=(a,b,w,c)=>L(D([a,b],true),w,c);
  const shineAt=(x,y,z)=>local(x,y,z,T.glowAt(0,0,8)+circ(0,0,1.8,light));
  const twinkle=()=>at(cx,cy,spark(-14,-30,.9)+spark(9,-44,1.1)+spark(18,-28,.6));
  const steam=()=>at(cx,cy,row([0,1,2],i=>ell(8-i*4,-36-i*6,3+i,3+i,ivory,0,.83)));
  function place(id,n,does,say,draw,bits=twinkle,move,lights) {
    yard["ch-"+id]={spot:[3.4,3.4],note:n,egg:{n,does,say},anim:"tp-sparks 2.2s ease-out",move,lights,
      draw:o=>ell(cx,cy+1,25,10,INK,0,.11)+draw(o),bits};
  }
  const lamp=(x,y,z,o)=>local(x,y,z,
    FO("M-3 -3H3L2 3H-2Z",o.night?light:"#ffd263",1.1)+FO("M-4 -3L0 -6L4 -3Z",deep,1)
    +L("M0 -3V3M-3 3H3",.85)+L("M-1 -2V1",.8,white));
  place("lantern","Lantern-lit tooth house","fireflies rise from the lanterns","One light for each root.",o=>
    disk(1.8,1.8,0,1.59,.25,grass)
    +local(1.7,1.6,.2,FO("M-13 -1Q-13 -13 -18 -23C-24 -43 -10 -50 0 -43C10 -50 24 -43 18 -23Q13 -12 13 -1Q9 4 4 -3Q0 -15 -4 -3Q-9 4 -13 -1Z",ivory,1.8)
      +F("M5 -45Q21 -44 18 -23Q12 -10 13 -1Q8 4 4 -3Q13 -30 5 -45","#d7cbb7")
      +L("M-14 -30Q-16 -43 -7 -40",2.5,white)+L("M-7 -40L0 -37L7 -40",.9,"#a29c95")
      +ell(-3,-29,6,6,sea,1.3)+circ(-3,-29,4.5,light,.8)+L("M-3 -34V-24M-8 -29H2",1)
      +FO("M-8 -1V-13A6 6 0 0 1 4 -13V-1Z",sea,1.4)+L("M-2 -18V-1",.8)+circ(1,-9,1,gold)
      +FO("M-11 -17L-7 -21H5L8 -17Z",coral,1.2))
    +solid(1.36,2.36,.2,1.25,.52,.22,wood)+solid(1.36,2.88,.12,1.25,.5,.16,wood)
    +row([[.52,2.28],[2.96,1.72]],([x,y])=>disk(x,y,.16,.11,1.54,iron)+lamp(x,y,1.96,o)),
    ()=>row([0,1,2,3],i=>local(1,2,2,shine(i*7-6,-(i%2)*8))),null,
    ()=>shineAt(.52,2.28,1.96)+shineAt(2.96,1.72,1.96));
  function shard(x,y,h,a){
    const pts=[[x-.47,y,.1],[x,y+.42,.1],[x+.47,y,.1]], top=pts.map(([u,v])=>[u+a,v,h]), tip=[x+a*1.3,y,h+.94];
    return FO(D([pts[0],top[0],tip,top[2],pts[2],pts[1]]),blue,1.4)
      +F(D([pts[1],top[1],top[2],pts[2]]),"#3566ae")+F(D([top[0],tip,top[1]]),white)
      +L(D(top,true)+D([tip,top[1],pts[1]],true),.95)+line([x-.17,y+.12,.6],[x+a-.17,y+.12,h-.2],1,white);
  }
  place("aurora","Blue crystals under an aurora","the northern lights dance","Even the sky has a night shift.",o=>
    at(cx,cy,G("ch-sky",FO("M-24 -27Q-11 -55 2 -45T24 -51L22 -40Q14 -27 0 -35T-24 -27Z",mint,1.05)
    +L("M-17 -36Q-7 -46 4 -39T22 -47",2.4,"#6598e4")+L("M-9 -41l-2 5M-4 -44l-2 7M2 -44l-2 7M7 -41l-1 6M12 -40v5M18 -43v6",1.3,white,.55)))
    +disk(1.8,1.8,0,1.55,.25,["#d6eff7",steel,"#4c6384"])
    +shard(1.35,1.22,2.66,-.35)+shard(2.32,1.3,1.82,.53)+shard(1.4,2.3,1.47,-.4)+shard(2.1,2.15,2.33,.2)
    +row([[-16,3],[13,8],[-6,9]],([x,y])=>T.crystal(cx+x,cy+y,.73,[ivory,blue])),twinkle,{".ch-sky":"tp-swing 2s"});
  place("gondola","Gondola at its mooring","the gondola rocks in its berth","The tide’s coming in.",o=>
    disk(1.8,1.8,0,1.8,.18,["#65bed8","#3d8cbd","#305994"])
    +row([0,1,2,3],i=>solid(.23+i*.65,.3,.31,.62,.72,.18,wood))
    +disk(1.9,.63,.2,.2,2.94,red)+row([1,1.7,2.4],z=>disk(1.9,.63,z,.21,.25,[white,ivory,steel]))
    +T.cone(1.9,.63,3.14,.34,3.68,gold,"#c48c36",thin)
    +at(cx,cy,G("ch-boat",FO("M-23 -26Q-11 -12 6 -9Q19 -5 22 -10Q12 9 -12 -3Q-20 -9 -23 -26Z",deep,1.5)
      +FO("M-20 -20Q-9 -18 10 -13L20 -7Q4 -2 -17 -14Z","#885032",1.1)
      +FO("M-10 -13L-11 -20Q-8 -25 -3 -22L1 -14L8 -10L1 -6Z",coral,1.1)
      +L("M-18 -14Q2 3 18 -5",1.6,gold)+bar("M-22 -23V-35H-17M-22 -31H-18M-22 -28H-18",steel,1.1)
      +bar("M15 -20L-5 6",wood[0],1.6)+FO("M-3 0L0 2L-8 9L-10 7Z",wood[1],.9)))
    +L(D([[1.9,.63,1.75],[3.2,1.24,.75]],true),1.1)+at(cx,cy,L("M-18 -1l6 3m17 6l8 -3m-29 7l4 1",1.1,white)),
    ()=>local(2,2,.4,row([0,1,2],i=>circ(i*6,-i*3,2,blue,.7))),{".ch-boat":"tp-swing 2s"});
  const panes=(xs,y,z,c)=>row(xs,x=>FO(D(T.onY(y,T.rectUV(x,x+.46,z,z+.7))),c,1)+line([x,y,z+.45],[x+.46,y,z+.45],.65));
  place("cable","A cable car on its tower","the car swings","Next stop, Bridgeworks.",o=>
    solid(.15,1,0,1.2,1.6,.3,iron)+row([1.2,2.2],y=>bar(D([[.5,y,.2],[.6,1.7,4]],true),steel,2))
    +L(D([[.5,1.2,.3],[.55,2.05,1.5],[.58,1.42,2.7],[.6,1.82,3.5]],true),1)
    +solid(.12,1.18,3.73,.9,1.1,.26,iron)+bar(D([[0,2.63,3.6],[.6,1.7,4.12],[2.8,.32,5.12]],true),deep,1.1)
    +G("ch-car",bar(D([[1.94,.86,4.8],[2.25,1.05,3.3],[2.25,2.05,3.3]],true),iron[1],2)+local(1.94,.86,4.8,circ(0,0,3,steel,1.2))
      +solid(1.24,.9,1.35,2.08,1.26,1.72,red)+solid(1.13,.8,3.03,2.3,1.48,.19,iron)
      +panes([1.35,2,2.65],2.16,2,o.night?light:"#b5e2f0")
      +FO(D(T.onX(3.32,T.rectUV(1.07,1.97,2,2.7))),o.night?light:blue,1)
      +line([1.24,2.16,1.75],[3.32,2.16,1.75],1.4,ivory)),twinkle,{".ch-car":"tp-swing 2s"});
  const moss=()=>disk(1.8,1.8,0,1.68,.23,grass)+row([[-17,5],[12,7],[-6,10],[15,0],[-12,-5]],([x,y])=>T.tuft(cx+x,cy+y,grass[2],1.1));
  place("caps","Glowing mushroom patch","a puff of spores","Don’t wake the little ones.",o=>moss()
    +row([[1.2,1.2,2.6,1.05,plum],[2.5,1.38,1.7,.75,coral],[1.3,2.65,1.44,.7,sea],[2.65,2.45,1,.51,plum]],([x,y,z,r,c])=>
      T.cyl(x,y,.2,.28,z,.16,ivory,"#d8c59d",ivory,thin)
      +disk(x,y,z-.28,r,.28,[c,light,gold])+T.dome(x,y,z,r,r,c,INK,{sw:1.3})
      +local(x,y,z,row([[-6,-3],[2,-7],[4,1],[-4,2]],([u,v])=>ell(u*r,v*r,1.9*r,1.3*r,light))))
    +T.firefly(cx+17,cy-30,1)+T.firefly(cx-18,cy-18,.3),twinkle,null,
    ()=>shineAt(1.2,1.2,2.5)+shineAt(2.5,1.38,1.6)+shineAt(1.3,2.65,1.3));
  place("bats","Bone arch with sleeping bats","one bat takes flight","They’re on the day shift.",o=>moss()
    +row([[-14,-5],[14,6]],([x,y])=>at(cx+x,cy+y,ell(0,-3,8,5,steel,1.4)+ell(6,-1,4,3,"#c6c7bc",1)))
    +at(cx,cy,bar("M-14 -8Q-21 -48 -2 -40Q19 -32 14 2","#ccbda2",8)
      +L("M-16 -10Q-21 -48 -3 -42Q16 -34 13 -2",4.8,ivory)
      +row([[-14,-8],[14,1]],([x,y])=>at(x,y,FO("M-1 -4C-8 -12 -12 0 -3 0C6 8 12 -4 3 -4Z",ivory,1.3)))
      +row([-7,3],x=>at(x,-35+x*.45,FO("M0 -2Q-8 5 -4 12L-4 17L0 14L4 17L4 12Q8 5 0 -2Z",deep,1.2)
        +L("M-4 5L3 10",1,steel)+L("M-3 11q1 2 2 0M1 11q1 2 2 0",1,ivory)))),
    ()=>at(cx,cy-33,FO("M0 0Q-6 -8 -14 -4L-9 -1L-8 3Q0 0 0 6Q3 0 8 3L9 -1L14 -4Q6 -8 0 0Z",deep,1)));
  place("train","Night train at the platform","steam drifts from the roof","All aboard for the Red Line.",o=>
    row([.22,.93,1.64,2.35,3.06],x=>solid(x,.23,0,.25,1.95,.1,wood))
    +row([.47,1.83],y=>solid(0,y,.1,3.6,.16,.16,iron))
    +row([.65,2.92],x=>local(x,1.89,.6,ell(0,0,3.5,4.7,deep,1.3)+ell(0,0,1.5,2,steel,1)))
    +solid(.06,.35,.75,3.48,1.67,1.96,red)+panes([.24,.96,1.68,2.4],2.02,1.65,light)
    +line([.06,2.02,1.35],[3.54,2.02,1.35],1.8,gold)+solid(0,.24,2.71,3.6,1.9,.24,iron)
    +row([.65,2.6],x=>disk(x,1.2,2.95,.24,.26,iron))
    +FO(D(T.onX(3.54,T.rectUV(.75,1.57,.85,2.5))),deep,1)+lamp(3.54,1.16,1.98,o)
    +row([0,1,2,3,4],i=>solid(i*.71,2.4,0,.7,1.1,.65,wood))
    +line([0,2.41,.69],[3.55,2.41,.69],1.6,gold)+disk(.33,3,.65,.1,2.43,iron)+lamp(.33,3,3.44,o),steam,null,
    ()=>shineAt(.33,3,3.44)+shineAt(3.54,1.16,1.98));
  place("carousel","The Night Fair carousel","the horses bob under the lights","Just one more turn.",o=>
    disk(1.8,1.8,0,1.75,.33,red)+disk(1.8,1.8,.33,1.65,.17,brass)+disk(1.8,1.8,.5,.27,3.12,red)
    +row([[-14,0],[13,1],[0,7]],([x,y],i)=>at(cx+x,cy+y,bar("M0 -36V-6",gold,1.2)
      +G("ch-pony",FO("M-5 -18L-9 -20L-7 -16L-5 -15L-6 -10L-3 -11L0 -14L4 -10L5 -12L3 -16L5 -20L8 -21L5 -25L2 -26L0 -19Z",[ivory,sea,ivory][i],1.1)
      +circ(4,-23,.8,INK)+L("M-4 -18L-2 -16L0 -18",2,coral))))
    +disk(1.8,1.8,3.42,1.68,.33,brass)+T.cone(1.8,1.8,3.75,1.85,5.1,coral,"#ac3643",thin)
    +row([1,3,5,7],i=>{const a=Math.PI*i/10;
      return at(cx,cy,FO("M0 -53L"+(23*Math.cos(a))+" "+(-39+13*Math.sin(a))+"L"+(23*Math.cos(a+.3))+" "+(-39+13*Math.sin(a+.3))+"Z",ivory,.7));})
    +local(1.8,1.8,5.1,circ(0,0,3,gold,1.1))+row([-18,-10,0,10,18],x=>at(cx+x,cy-24-x*x*.019,circ(0,0,2,light,1))),
    twinkle,{".ch-pony":"tp-swing 2s"});
  place("glass","The terrarium","the germs trade places","Three tiny tenants, no rent.",o=>
    disk(1.8,1.8,0,1.55,.36,wood)+disk(1.8,1.8,.36,1.45,.32,grass)
    +at(cx,cy,FO("M-12 -39Q-10 -34 -17 -30Q-24 -22 -18 -6Q0 9 18 -6Q24 -22 17 -30Q10 -34 12 -39Z","none",1.6)
      +F("M-12 -39Q-10 -34 -17 -30Q-24 -22 -18 -6Q0 9 18 -6Q24 -22 17 -30Q10 -34 12 -39Z","#aee8ec",.62)
      +L("M-16 -15Q-19 -23 -14 -28M-12 -30L-10 -32",2.2,white)
      +row([[-8,-14,coral],[5,-24,plum],[8,-9,gold]],([x,y,c],i)=>at(x,y,G(i===1?"tp-bob":"ch-germ",
        L("M-5 -5L5 5M-5 5L5 -5M0 -7V7",1.6)+circ(0,0,5,c,1)+circ(-2,0,.9,INK)+circ(2,0,.9,INK)+L("M-1 2q1 1 2 0",.7)))))
    +disk(1.8,1.8,3.7,1.02,.31,wood)+disk(1.8,1.8,4.01,.92,.13,brass)+disk(1.8,1.8,4.14,.25,.31,brass),
    twinkle,{".ch-germ":"tp-swing 2s"});
  place("mason","Mason, asleep on a crate","a sleepy sigh","He’s keeping the floss warm.",o=>
    solid(.38,.6,0,2.84,2.4,1.7,wood)
    +row([.16,.88,1.58],z=>L(D([[.38,3,z],[3.22,3,z],[3.22,.6,z]],true),1.15))
    +row([[[.48,3,.12],[3.13,3,1.58]],[[3.13,3,.12],[.48,3,1.58]],[[3.22,3,.12],[3.22,.6,1.58]]],q=>bar(D(q,true),wood[0],1.8))
    +at(cx,cy-19,ell(-4,-6,16,10,"#eea356",1.6)+F("M-18 -4Q-12 1 4 -4L5 2Q-16 6 -18 -4Z","#bd683e")
      +L("M-13 -14L-11 -9M-6 -16L-5 -11M0 -15L0 -10",2.3,"#ad5428")
      +FO("M1 -6L1 -18L8 -13H14L20 -18L20 -6Q23 4 11 4T1 -6Z","#ed994f",1.4)
      +F("M3 -15L4 -10L7 -12ZM18 -15L17 -10L14 -12Z","#ffa59e")
      +ell(11,0,5,3,ivory)+L("M4 -5q2 3 5 0M13 -5q2 3 5 0M9 -2h4",1.25)
      +L("M5 -1L-1 -2M16 -1L23 -2M10 -12V-9M13 -12V-9",.9)
      +bar("M-17 -9Q-27 6 -11 8","#ed994f",4.4)+circ(-10,8,2.6,ivory,1)
      +ell(0,3,4,2.5,ivory,1)+ell(15,6,4,2.5,ivory,1)),
    ()=>at(cx,cy,ell(19,-25,4,4,blue,1)+ell(23,-33,3,3,ivory,1)));
  place("books","Leaning stack of textbooks","the stack teeters","I marked our page.",o=>
    row([red,iron,brass,[mint,sea,deep],red],(c,i)=>{
      const x=.05+i*.16,y=.4+(i%2)*.25,z=i*.68,w=2.74,d=2.27;
      return solid(x,y,z,w,d,.09,c)+solid(x+.1,y+.09,z+.09,w-.2,d-.18,.5,[white,ivory,"#e3d6b6"])
        +line([x+w-.1,y+.3,z+.32],[x+w-.1,y+2,z+.32],.7,"#bb9864")
        +solid(x,y+d-.15,z,w,.15,.66,c)+row([.32,2.4],j=>line([x+j,y+d,z],[x+j,y+d,z+.66],1.4,light))
        +solid(x,y,z+.59,w,d,.09,c)+FO(D([[x+.75,y+.75,z+.69],[x+2,y+.75,z+.69],[x+2,y+1.5,z+.69],[x+.75,y+1.5,z+.69]]),ivory,.7)
        +(i===3?local(x+w,y+1.2,z+.3,FO("M0 0L5 -3V10L2 9L0 13Z",coral,.85)):"");
    }),twinkle,{"":"tp-wiggle 2s"});
  place("desk","Test-day desk","the pencils glint","Two sharp pencils. Deep breath.",o=>
    row([.5,3],x=>row([.75,2.8],y=>solid(x,y,0,.22,.22,1.93,iron)))
    +solid(.34,.56,1.47,3,2.56,.52,wood)+solid(.12,.36,2,3.36,2.96,.22,wood)
    +FO(D([[.45,.95,2.23],[2.25,.95,2.23],[2.25,2.94,2.23],[.45,2.94,2.23]]),ivory,.9)
    +row([1.4,1.8,2.2,2.6],y=>line([.78,y,2.24],[1.9,y,2.24],.75,steel))
    +row([2.66,3.08],x=>bar(D([[x,1.15,2.3],[x,2.9,2.3]],true),gold,1.6)
      +line([x,2.7,2.3],[x,2.95,2.3],2.2,coral)+FO(D([[x-.12,1.15,2.31],[x,.69,2.31],[x+.12,1.15,2.31]]),ivory,.82)));
  const homes = {"ch-practice":{
    note:"The old practice with every window lit", ups:["flag"], upn:{flag:"A flag on the roof"},
    door:[5.5,8.6],brush:[7.7,9.15],statue:[3,9.6],spots:{door:[6.45,10.3]},h:7.7,
    eaves:[[2.4,8.9,4.6],[8.6,8.9,4.6]],foot:[2.6,3,8.4,8.6],
    base:[[2.6,8.6],[8.4,8.6],[8.4,3]],block:[2.4,2.7,8.8,9],
    draw(o){
      let body = T.box(2.6,3,0,5.8,5.6,4.7,{top:ivory,left:"#ffdb93",right:"#d98359"}), lights="";
      body += FO(D([[2.6,8.6,4.7],[5.5,8.6,7.2],[8.4,8.6,4.7]]),"#ffdb93",1.3);
      // Clapboard siding, corner boards, and the flower boxes below the upstairs windows.
      for(let i=1;i<=14;i++) {
        const z=i*.32;
        body+=L(D([[2.6,8.6,z],[8.4,8.6,z],[8.4,3,z]],true),.65,"#985037",.55);
      }
      for(const [x,y] of [[2.65,8.6],[8.4,8.6],[8.4,3.04]]) body+=bar(D([[x,y,0],[x,y,4.7]],true),ivory,2.2);
      for(const z of [.35,2.5,4.6]) body+=L(D([[2.6,8.6,z],[8.4,8.6,z],[8.4,3,z]],true),2,ivory);
      for(const side of [false,true]) for(const x of (side?[3.6,5.3,7]:[3.1,5,6.9])) for(const z of [.8,2.9]){
        if(!side && x===5 && z<1) continue;
        const w=T.win(side?"x":"y",side?8.4:8.6,x,x+1,z,z+1.35,{night:true,arch:true});
        body+=w.s; lights+=w.lights;
        if(z>2){
          body+=side?solid(8.4,x-.1,z-.28,.32,1.2,.28,wood):solid(x-.1,8.6,z-.28,1.2,.32,.28,wood);
          for(let i=0;i<4;i++) body+=local(side?8.65:x+i*.29,side?x+i*.29:8.86,z,ell(0,0,2.1,1.25,grass[1],.5)+circ(.3,-1,1.16,i%2?coral:ivory,.4));
        }
      }
      body+=T.doorArch("y",8.6,4.8,6.2,2.4,{color:sea});
      body+=FO(D([[4.45,8.6,2.6],[6.55,8.6,2.6],[6.55,9.4,2.4],[4.45,9.4,2.4]]),coral,1.4);
      for(let i=0;i<5;i++) body+=FO(D([[4.45+.42*i,9.4,2.4],[4.87+.42*i,9.4,2.4],[4.87+.42*i,9.4,2.14],[4.45+.42*i,9.4,2.14]]),i%2?ivory:coral,.6);
      body+=solid(4.75,8.64,0,1.65,.54,.18,wood);
      body+=FO(D([[5.5,2.7,7.3],[8.8,2.7,4.5],[8.8,9,4.5],[5.5,9,7.3]]),sea);
      for(let i=3.5;i<9;i+=.85) body+=L(D([[5.5,i,7.3],[8.8,i,4.5]],true),1,mint,.65);
      for(let i=1;i<=3;i++) {
        const x=5.5+i*.825,z=7.3-i*.7;
        body+=line([x,2.7,z],[x,9,z],.65,deep);
      }
      body+=bar(D([[5.5,2.7,7.3],[5.5,9,7.3]],true),deep,1.8)
        + bar(D([[8.8,2.7,4.5],[8.8,9,4.5]],true),deep,2.4)
        + solid(6.6,4.7,6,.78,.82,1.53,red)+solid(6.5,4.6,7.53,.98,1,.21,iron);
      for(let i=0;i<4;i++) body+=line([6.6,5.52,6.35+i*.32],[7.38,5.52,6.35+i*.32],.7,ivory);
      body+=bar(D([[2.2,9,4.5],[5.5,9,7.3],[8.8,9,4.5]],true),deep,3.2);
      const [x,y]=P(5.5,8.9,5.5);
      body+=circ(x,y,9,sea,1.6)+tinyTooth(x,y,1.32,ivory);
      // The side entrance still has Linwood’s striped barber pole and a bench for the ferry.
      body+=solid(8.42,4.15,.52,.64,1.8,.21,wood)+solid(8.43,4.15,.73,.14,1.8,.5,wood);
      for(const y of [4.26,5.65]) body+=solid(8.82,y,0,.14,.14,.53,iron);
      body+=bar(D([[8.9,7.4,.15],[8.9,7.4,2.5]],true),ivory,4);
      for(let i=0;i<5;i++) body+=local(8.9,7.4,.46+i*.44,L("M-2 1L2 -1",2,i%2?coral:sea));
      body+=lamp(8.9,7.4,2.67,o);
      if(o.night) lights+=shineAt(8.9,7.4,2.67);
      if(o.up.flag) body+=T.flagOn(5.5,4,7.2,2);
      return {body,lights};
    }
  }};
  const scenes = {"ch-dusk":T.hillScene({
    noSnow:true,farLift:5,path:"boards",treeKind:"pine",lamp:"lantern",grade:["#f79b75",.08],
    ground:o=>o.night?["#498782","#396770","#30516a",mint]:["#8ac89d","#699e88","#55887f",sea],
    flat:(o,ok)=>T.scatter(827,39,ok,(x,y,i)=> T.tuft(x,y,o.night?"#326050":"#5e9751",.78)
      +(i%4?"":ell(x+3,y,2,1.4,"#c6bd9f",.75))).join(""),
    props(o,ok){
      return T.scatter(181,12,(a,b,x,y)=>ok(a,b,x,y)&&a>62&&a<333&&b<258,(a,b,i,r,x,y)=>{
        const grassland=o.night?["#356552","#24483d"]:["#508f56","#347147"];
        let s=ell(a,b,10,2,INK,0,.12);
        if(i%4===0) s+=T.pine(a,b,22+12*r(),grassland,false)+T.pine(a+8,b+3,16,grassland,false);
        else if(i%4===1) s+=at(a,b,FO("M-9 0L-7 -6L-2 -8L3 -6L7 0Z","#aea69a",1.2)+F("M-2 -8L3 -6L7 0H0Z","#867e77")+ell(7,1,4,2.5,"#d8caba",1)+T.tuft(-8,2,grassland[1]));
        else for(let j=-1;j<=1;j++) s+=at(a+j*4,b+Math.abs(j)*3,L("M0 0L-1 -10M0 -2L3 -6M0 -4L-4 -7",1.5,grassland[1])
          +circ(-1,-10,2.3,j?ivory:coral,.8)+circ(-1,-10,1,gold));
        return {x,y,s};
      });
    },
    fg(o){
      // Buoys and weathered mooring posts along the bluff.
      return at(257,259,row([-2,-1,0,1],i=>at(i*23,-i*6,
        L("M0 -9Q13 -3 23 -15",2.6)+L("M0 -9Q13 -3 23 -15",1.1,"#d3ab77")))
        +row([-2,-1,0,1,2],i=>at(i*23,-i*6,ell(1,1,7,2,INK,0,.14)
          +FO("M-3 0V-16H3V0Q0 2 -3 0Z",wood[1],1.2)+ell(0,-16,3,1.6,wood[0],1)
          +L("M-3 -11H3M-3 -9H3",1.4,ivory)))
        +ell(42,-17,7,8,coral,1.4)+ell(42,-17,3.8,4.2,"#75927a",1)
        +L("M42 -24V-21M42 -13V-10M36 -17H38M46 -17H48",2.3,ivory));
    },
    sky:o=>T.bands(o.night?["#202448","#424475","#81588a","#fa9a79"]:["#675b97","#ca7992","#ffa579","#ffdb93"],0,106)
      +(o.night?T.starField(7,26,83)+T.moon(313,32):T.sun(310,38))
      +F("M30 100H370V300H30Z",o.night?deep:"#537f99"),
    far(o){
      let s=FO("M25 86Q78 58 120 80T220 77T380 83V100H25Z",o.night?"#363a60":"#855976",1.5);
      for(let x=37;x<375;x+=19){
        const h=11+x%9;
        s+=at(x,100,FO("M0 0v-"+h+"l9 -7 10 7V0Z",o.night?deep:["#be6959","#517485","#cc9862"][x%3],1)
          +FO("M-2 -"+h+"l11 -8 12 8h-3l-9 -5 -8 5Z",deep,.9)+L("M5 -9v5M13 -9v5",3,light)
          +L("M5 -8v3M13 -8v3",1,ivory)
          +L("M4 4h12m-9 5h4m-7 5h9",1.8,light,.72));
      }
      return s+row([[141,44],[155,39],[252,61]],([x,y])=>at(x,y,L("M-5 0Q-2 -3 0 1Q2 -3 5 0",1.15,INK,.78)))
        +at(85,109,FO("M-10 0L-5 -52H5L10 0Z",ivory,1.6)+F("M-7 -36H7L8 -24H-8ZM-9 -14H9L10 -4H-10Z",coral)
        +FO("M-8 -52V-65H8V-52Z",gold,1.6)+FO("M-12 -65L0 -75L12 -65Z",coral,1.5)
        +F("M2 -52L5 -52L10 0H4Z",INK,.18)+L("M-11 -52H11M-11 -55H11M-10 -55V-52M10 -55V-52M-3 -20H1",1.25)
        +F("M7 -62L101 -77V-41L7 -56Z",light,.32)+shine(0,-58)+FO("M-29 2Q-4 -13 23 2Z",deep,1.4))
        +at(324,110,G("tp-bob",FO("M-20 -5H19L11 2H-15Z",coral,1.5)+FO("M-16 -9L2 -41V-9ZM6 -32L17 -9H6Z",ivory,1.3)))
        +L("M55 121h23m-15 7h26m206 -2h33m-20 6h18",1.6,ivory,.7);
    }
  })};
  return {k:"crownharbor",homes,scenes,yard,outfits};
}

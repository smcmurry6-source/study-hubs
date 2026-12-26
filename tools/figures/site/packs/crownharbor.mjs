// Keepsakes from the practice. The five kit hats follow tools/pocket/bake/hats.glsl.
export function pack(T) {
  const { P, D, FO, F, L, G, T: at, ell, circ, p, O3, INK, tinyTooth } = T;
  const ivory = "#fff7de", coral = "#ed6155", gold = "#ffbe40", light = "#ffeb87", mint = "#80e2c7",
    sea = "#24777d", deep = "#304865", blue = "#69c7ee", steel = "#92acc3", plum = "#653e77", white = "#ffffff";
  const spark = (x,y,r) => at(x,y,FO("M0 -5Q1 -1 4 0Q1 1 0 5Q-1 1 -4 0Q-1 -1 0 -5Z",light,.7)
    .replace("<path",'<path transform="scale('+r+')"'));
  const shine = (x,y) => ell(x,y,7,7,light,0,.35) + circ(x,y,3,light,1) + circ(x-1,y-1,1,white);
  const piping = (d,c,w) => L(d,w+4) + L(d,w,c);
  const bib = (c,b) => p("M60 124Q100 146 140 124L151 159Q100 180 49 159Z",c)
    + p("M60 122L100 136L140 122L146 133L100 154L54 133Z",b,O3);
  const cap = c => p("M41 47Q100 58 159 47L160 60Q100 72 40 60Z",c);
  const straw = (c,b) => ell(100,47,86,18,c,4) + p("M52 43L63 5Q99 -7 137 5L148 43Q100 54 52 43Z",c)
    + p("M55 28Q100 39 145 28L148 43Q100 54 52 43Z",b,O3);
  const bottle = (x,y,c) => at(x,y,p("M-8 0H8V7L14 13V38Q14 43 9 43H-9Q-14 43 -14 38V13L-8 7Z",c,O3)
    + p("M-10 -4H10V4H-10Z",ivory,O3) + L("M-8 16V34",3,white,.8));
  const outfits = {};
  function wear(k,say,top,face,back,noLoupes) {
    outfits["ch-"+k] = {say:say.split("|"),top,face,back,noLoupes};
  }
  wear("hygienist","Fresh cap, fresh start.|I brought an extra scaler.",
    p("M46 53Q22 39 38 22Q36 7 55 8Q63 -9 82 -2Q100 -14 118 -2Q139 -8 145 8Q164 7 162 22Q178 39 154 53Z",mint)
    + L("M49 30L57 49M66 28L72 49M151 30L143 49M134 28L128 49",3,sea) + cap(sea) + tinyTooth(100,24,3.4,white),
    bib(sea,mint) + piping("M152 175L165 117",ivory,7) + L("M165 117L170 95L181 90L176 85",3));
  wear("climber","That peak has four cusps.|One more switchback.",
    p("M43 49C37 -5 163 -5 157 49Z",coral) + cap(gold),
    bib(coral,gold) + p("M42 67Q100 54 158 67L154 99Q128 117 109 98L100 90L91 98Q72 117 46 99Z",deep)
    + [72,128].map(x=>ell(x,84,20,18,blue,3)+L("M"+(x-12)+" 88l13 -14m-5 18l13 -14",3,white)).join("")
    + [0,6,12].map(d=>ell(42+d,154,17,27,"none",6)+L("M"+(42+d)+" 127a17 27 0 1 1 -1 0",3,gold)).join("")
    + piping("M161 167L180 74",coral,6) + p("M156 78Q172 54 195 68L194 80L177 72Z",steel,O3), "", true);
  wear("gondolier","Mind the bridge!|The last boat home waits for us.", straw("#edbd69",coral),
    bib(ivory,deep)+L("M55 146Q100 165 145 146M51 157Q100 176 149 157",6,coral)
    +p("M136 38Q158 55 175 46L185 85L168 75L161 86L154 58Z",coral,O3),
    p("M156 191L184 15Q175 7 190 4L194 13L166 194L169 210L142 207L146 192Z","#c9864b"));
  wear("prosthodontist","Made to measure.|A perfect fit.",
    p("M51 52C52 30 38 9 63 1Q79 -6 100 8Q127 -9 144 5Q159 15 149 52Z",gold)
    + F("M124 6Q145 20 130 52H149Q161 -6 124 6","#df8530") + L("M63 28Q59 7 78 12",7,ivory)
    + L("M85 14L100 22L116 13M100 22V36",3,"#ac572a") + cap(gold)+spark(140,7,2.8),
    bib(plum,gold)+circ(100,148,10,gold,3)+tinyTooth(100,148,1.2,ivory));
  wear("keeper","A little light for the path.|Back to the meadow you go.",straw("#bccf81",sea)
    + at(134,26,shine(0,0)+ell(5,-7,4,7,ivory,2)+ell(-5,-7,4,7,ivory,2)),
    bib(sea,"#bada89")+bottle(164,125,deep)+shine(165,146)+shine(171,158)+shine(159,160)
    +L("M151 124Q164 88 177 124",3)+shine(138,111)+shine(183,89));
  wear("surgeon","Hands scrubbed.|The lamp is just right.",
    p("M43 52L13 41L24 59L11 80L43 65Z","#33946b")+circ(40,55,10,mint,3)
    +p("M41 53L50 14Q53 3 66 3H134Q147 3 150 14L159 53Z","#43b689")
    + L("M61 39L66 14H93",4,mint)+cap(sea),bib("#43b689",mint)
    +p("M63 130Q100 152 137 130L128 157Q100 173 72 157Z",mint,O3)+L("M75 143Q100 155 125 143",2,sea));
  wear("pharmacist","Check the label twice.|I sort mine by color.",
    p("M49 53L52 17Q100 5 148 17L151 53Z",white)+cap(coral)
    +p("M75 4Q65 -13 84 -18L116 -26Q136 -30 132 -8Q130 -1 119 1L85 9Q78 10 75 4Z",ivory)
    +p("M75 4Q65 -13 84 -18L99 -22L105 4L85 9Q78 10 75 4Z",coral,O3)+L("M81 -8L93 -11",3,white),
    bib(white,coral)+bottle(145,116,gold)+p("M131 135H159V151H131Z",white,O3)+tinyTooth(145,143,1,sea));
  wear("guardian","I’ll take the first hit.|All the way to the fair.",
    p("M107 13Q104 -27 68 -25Q28 -22 20 18L36 11L33 29Q61 9 92 26Z",coral)
    +L("M41 3Q56 -11 76 -10",4,"#ffa57a")+p("M39 57Q42 4 100 4Q158 4 161 57L150 80L143 57H57L50 80Z",steel)
    +p("M89 51L95 4H105L111 51Z",gold,O3)+cap(deep)+[57,100,143].map(x=>circ(x,x===100?58:55,4,gold,1.5)).join(""),
    bib(steel,deep)+p("M129 125L158 114L187 125Q186 165 158 178Q130 165 129 125Z",gold)
    +p("M136 130L158 122L180 130Q176 158 158 169Q140 158 136 130Z",sea,O3)+tinyTooth(158,144,2,white));
  wear("lamp","Dr. Linwood left the batteries in.|Ready for another night?",cap(deep)
    +circ(100,44,26,gold,4)+circ(100,44,18,light,3)+circ(94,39,8,white)
    +L("M100 9V-7M68 19L56 6M132 19L144 6",5,gold),"");
  wear("pack","Just one more chapter.|I think I packed the whole library.","",
    piping("M54 103Q41 124 69 152M146 103Q159 124 131 152","#dc7b42",9)
    +p("M52 129L67 126L71 137L56 141ZM148 129L133 126L129 137L144 141Z",gold,O3),
    p("M14 111L9 52L40 48L48 120ZM147 105L155 39L184 44L175 123Z",coral)
    +p("M24 107L21 35L51 32L61 108ZM139 100L145 59L192 66L181 133Z",mint)
    +L("M25 50L52 47M153 53L181 58",5,ivory)
    +p("M8 96Q100 64 192 96V162Q192 178 173 178H27Q8 178 8 162Z","#d8833f")
    +L("M9 123H191M23 132V152M177 132V152",5,light));
  wear("coat","First day on the floor.|Room for one more pen.","",
    p("M59 121L44 137L46 178Q100 192 154 178L156 137L141 121L100 138Z",white)
    +p("M67 123L80 124L100 138L120 124L133 123L100 163Z",sea,O3)
    +p("M65 120L55 133L72 137L68 145L100 163L80 129ZM135 120L145 133L128 137L132 145L100 163L120 129Z","#dbeaf0",O3)
    +L("M100 163V184",2)+circ(93,171,3,INK)+L("M129 146V161M137 145V161",4,coral)
    +p("M120 152H144V167L132 173L120 167Z",white,O3));
  wear("gown","We made it, Doctor.|Save me a seat in the front row.",
    p("M48 51Q42 7 100 8Q158 7 152 51Z",deep)+p("M13 21L100 -14L187 21L100 48Z",deep)
    +L("M100 18L171 27V68",4,gold)+circ(100,18,6,gold,2)+p("M171 56L162 83H180Z",gold,O3),
    p("M57 118L30 143L39 184L54 171L51 199Q100 212 149 199L146 171L161 184L170 143L143 118L100 139Z",deep)
    + L("M65 166L61 197M135 166L139 197M100 157V202",4,INK)
    +[0,9,18].map(y=>at(0,y,L("M36 151L55 141M164 151L145 141",5,gold))).join("")
    +p("M57 118L100 139L143 118L152 136L100 181L48 136Z","#985ca8")
    +L("M55 132L100 169L145 132",5,gold));

  // Local origin at the center of each yard lot, just above the grass.
  const yard = {}, [cx,cy] = P(1.8,1.8,.2);
  const row = (xs,fn) => xs.map(fn).join("");
  const twinkle = () => spark(-17,-37,.95)+spark(11,-43,1.2)+spark(20,-32,.7);
  function place(id,n,say,draw,bits=twinkle,move) {
    yard["ch-"+id] = {spot:[3.4,3.4],note:n,egg:{n,does:"a little glimmer",say},anim:"tp-sparks 2.2s ease-out",move,
      draw: o => at(cx,cy,G("",ell(0,2,22,8,INK,0,.16)+draw(o), o.journey == null ? "" : ' transform="scale(.78)"')), bits: () => at(cx,cy,bits())};
  }
  const bar = (d,c,w) => L(d,w+2)+L(d,w,c);
  place("lantern","Lantern-lit tooth house","One light for each root.", () =>
    tinyTooth(0,-22,4.9,ivory) + FO("M-6 0V-11A6 6 0 0 1 6 -11V0Z",sea,1.5)+circ(2,-6,1,gold)
    +ell(0,-30,7,7,gold,1.5)+L("M-7 -30H7M0 -37V-23",1.5)
    +row([-13,13],x=>at(x,-17,L("M0 -6V1",2)+FO("M-4 0H4L3 8H-3Z",coral,1)+shine(0,4))));
  place("aurora","Crystals under the northern lights","Even the sky has a night shift.", () =>
    FO("M-23 -21Q-9 -56 4 -44T23 -50L22 -35Q15 -23 0 -30T-23 -21Z",mint,1.4)
    +L("M-15 -33Q-4 -45 5 -39T21 -43",3,"#509ada")
    +row([[-15,-4,-15],[14,-4,20],[0,2,4]],([x,y,a],i)=>at(x,y,G("",FO("M-6 0L-8 -18L0 -29L8 -18L6 0Z",blue,1.6)
      +F("M0 -29L1 -16L-6 0H6L8 -18Z","#4273c0")+L("M-7 -18L1 -16L7 -18M-4 -13V-6",1.5,white),' transform="rotate('+a+') scale('+(i===2?1.1:.72)+')"')))+spark(5,-27,.85));
  place("gondola","A gondola at its mooring","The tide’s coming in.", () =>
    ell(0,0,26,8,blue,1.3)+bar("M12 -4V-39",ivory,5)+L("M10 -12l4 -5m-4 -4l4 -5m-4 -4l4 -5",3,coral)
    +circ(12,-39,3,gold,1)+L("M12 -22Q16 -9 24 -19",1.6)
    +FO("M-15 -11Q-16 -25 -6 -24Q5 -25 5 -9Z",coral,1.4)
    +FO("M-24 -20Q-15 -9 6 -12Q20 -13 25 -24Q23 -1 0 0Q-22 0 -24 -20Z",deep,1.6)
    +L("M-19 -11Q1 1 22 -15",1.6,gold)+bar("M-24 -16V-30H-18M-24 -24H-18",steel,2)
    +bar("M-8 -18L14 5","#a36542",2.2),twinkle,{"":"tp-swing 2s"});
  const windows = xs => row(xs,x=>at(x,0,FO("M-3 -23H3V-13H-3Z",light,1.3)+L("M-2 -18L1 -21",1,white)));
  place("cable","Cable car on its tower","Next stop, Bridgeworks.", () =>
    bar("M-17 1L-11 -45L-4 1M-17 -44H-5",steel,4)+L("M-14 -4L-6 -18H-15M-26 -37L24 -53",2)
    +at(8,0,G("ch-car",bar("M0 -46V-30",gold,3)+circ(0,-48,4,steel,1)
    +FO("M-14 -24Q-13 -32 0 -32T14 -24V-9Q14 -3 8 -3H-8Q-14 -3 -14 -9Z",coral,1.7)
    +windows([-8,0,8])+L("M-13 -10H13",2,ivory))),twinkle,{".ch-car":"tp-swing 2s"});
  place("caps","Glowing mushrooms","Don’t wake the little ones.", () =>
    row([[0,-7,1.2],[-14,1,.8],[13,4,.68]],([x,y,s],i)=>at(x,y,G("",
      ell(0,-23,19,19,light,0,.24)+FO("M-4 0Q-2 -8 -5 -21H5Q2 -9 5 0Q0 3 -4 0Z",light,1.5)
      +ell(0,-19,12,4,ivory,1)+FO("M-13 -19Q-12 -34 0 -34T13 -19Q0 -16 -13 -19Z",[plum,coral,sea][i],1.4)
      +circ(1,-29,2.5,light)+circ(-7,-23,2,light)+circ(7,-23,2,light),' transform="scale('+s+')"')))+shine(-18,-35)+shine(17,-28));
  place("bats","Bone arch with sleeping bats","They’re on the day shift.", () =>
    bar("M-19 -3Q-21 -40 0 -40T19 -3",ivory,8)
    +row([-19,19],x=>at(x,0,FO("M0 -6C-10 -12 -11 5 0 0C11 5 10 -12 0 -6Z",ivory,1.4)))
    +row([-7,6],(x,i)=>at(x,-36+i*3,FO("M0 -2Q-10 6 -5 15L-4 21L0 17L5 21L5 15Q9 5 0 -2Z",deep,1.4)
      +L("M-4 6L4 12",1.4,steel)+L("M-4 13q1 2 3 0M1 13q1 2 3 0",1,ivory))));
  place("train","Night train at the platform","All aboard for the Red Line.", () =>
    FO("M-25 -5H14L25 1L-14 4Z",steel,1.5)+row([-14,13],x=>circ(x,-8,5,INK)+circ(x,-8,2,steel))
    +FO("M-22 -9V-29Q-22 -34 -17 -34H16Q22 -34 22 -29V-9Z","#b53d4e",1.6)
    +FO("M-24 -28Q-22 -37 -16 -37H16Q22 -37 24 -28Z",deep,1.5)+windows([-16,-7,2,14])
    +L("M-22 -11H22M8 -27V-9",1.4,gold)+shine(21,-15)+bar("M-20 4H8",ivory,2));
  place("carousel","The Night Fair carousel","Just one more turn.", () =>
    ell(0,-3,23,8,coral,1.6)+ell(0,-6,23,7,gold,1.4)+bar("M0 -7V-39",coral,4)
    +row([-14,0,14],(x,i)=>at(x,i===1?4:0,L("M0 -34V-8",1.6)+G("ch-pony",
      FO("M-5 -18L-8 -21L-7 -16L-4 -14L-5 -10H-2L0 -14L4 -10L5 -12L3 -16L5 -20L8 -21L5 -25L2 -26L0 -19Z",[ivory,sea,ivory][i],1.1)
      +circ(4,-23,.8,INK))))
    +FO("M-24 -32Q-7 -40 0 -50Q7 -40 24 -32Q0 -24 -24 -32Z",ivory,1.6)
    +F("M0 -49L-7 -30H7ZM0 -49L-15 -31L-23 -32ZM0 -49L15 -31L23 -32Z",coral)
    +circ(0,-51,3,gold,1)+row([-20,-10,0,10,20],x=>circ(x,-29-x*x*.007,2.5,gold,1)),twinkle,{".ch-pony":"tp-swing 2s"});
  place("glass","Terrarium","Three tiny tenants, no rent.", () =>
    FO("M-13 -43Q-10 -36 -19 -29Q-28 -13 -17 -3Q0 3 17 -3Q28 -13 19 -29Q10 -36 13 -43Z","#b9e5e8",1.7)
    +ell(0,-43,15,5,"#cc905d",1.4)+ell(0,-6,18,5,sea,1.3)+L("M-17 -24L-14 -29",3,white)
    +row([[-10,-13,coral],[7,-23,plum],[8,-10,gold]],([x,y,c],i)=>at(x,y,G(i===1?"tp-bob":"ch-germ",
      L("M-5 -5L5 5M-5 5L5 -5M0 -7V7",2)+circ(0,0,5,c,1)+circ(-2,0,1,INK)+circ(2,0,1,INK)))),twinkle,{".ch-germ":"tp-swing 2s"});
  place("mason","Mason, asleep on a crate","He’s keeping the floss warm.", () =>
    FO("M-20 -21H20V0H-20Z","#d59858",1.6)+L("M-18 -18L18 -2M-18 -2L18 -18",3,"#985336")
    +ell(-4,-28,17,11,"#ed994f",1.6)+L("M-13 -37L-11 -31M-6 -39L-5 -33",2.6,"#ad5428")
    +FO("M1 -30L1 -42L8 -37H14L21 -42L20 -30Q23 -19 11 -19T1 -30Z","#ed994f",1.5)
    +ell(11,-24,5,3,ivory)+L("M4 -29q2 3 5 0M13 -29q2 3 5 0M9 -26h4",1.4)
    +bar("M-18 -29Q-28 -12 -11 -15","#ed994f",5)+circ(-10,-15,3,ivory,1)
    +ell(0,-20,5,3,ivory,1),()=>ell(19,-38,4,4,blue,1)+ell(23,-46,3,3,ivory,1));
  place("books","A leaning stack of textbooks","I marked our page.", () =>
    row([coral,sea,gold,plum,blue],(c,i)=>at(i*1.6-4,-i*8,G("",
      FO("M-18 0V-9H18V0Z",ivory,1.3)+L("M17 -8H-17V-1H17",2.4,c)
      +F("M-18 -9H-10V0H-18Z",c)+L("M-5 -5H14",.9,"#dbb783")
      +(i===3?FO("M5 -5H10V7L7 4L5 7Z",coral,1):""),' transform="rotate('+(-3*i)+')"'))),twinkle,{"":"tp-wiggle 2s"});
  place("desk","Test-day desk","Two sharp pencils. Deep breath.", () =>
    bar("M-17 -21V0M17 -21V0M-10 -32V-11M23 -32V-11",deep,3)
    +FO("M-23 -20H17L25 -34H-15Z","#e6ab68",1.6)+FO("M-23 -20H17V-14H-23Z","#b97043",1.4)
    +FO("M-17 -22L-11 -32H6L1 -22Z",ivory,1)+L("M-10 -29H0M-12 -26H-3",1,steel)
    +row([6,12],x=>at(x,-22,bar("M0 0L5 -10",gold,2)+F("M4 -10L7 -14L6 -9Z",INK))));

  const homes = {"ch-practice":{
    note:"The old practice with every window lit", ups:["flag"], upn:{flag:"A flag on the roof"},
    door:[5.5,8.6],brush:[7.7,9.15],statue:[3,9.6],spots:{door:[6.45,10.3]},h:7.7,
    eaves:[[2.4,8.9,4.6],[8.6,8.9,4.6]],foot:[2.6,3,8.4,8.6],
    base:[[2.6,8.6],[8.4,8.6],[8.4,3]],block:[2.4,2.7,8.8,9],
    draw(o){
      let body = T.box(2.6,3,0,5.8,5.6,4.7,{top:ivory,left:"#ffdb93",right:"#d98359"}), lights="";
      body += FO(D([[2.6,8.6,4.7],[5.5,8.6,7.2],[8.4,8.6,4.7]]),"#ffdb93",1.3);
      for(const z of [.35,2.5,4.6]) body+=L(D([[2.6,8.6,z],[8.4,8.6,z],[8.4,3,z]],true),2,ivory);
      for(const side of [false,true]) for(const x of (side?[3.6,5.3,7]:[3.1,5,6.9])) for(const z of [.8,2.9]){
        if(!side && x===5 && z<1) continue;
        const w=T.win(side?"x":"y",side?8.4:8.6,x,x+1,z,z+1.35,{night:true,arch:true});
        body+=w.s; lights+=w.lights;
      }
      body+=T.doorArch("y",8.6,4.8,6.2,2.4,{color:sea});
      body+=FO(D([[4.45,8.6,2.6],[6.55,8.6,2.6],[6.55,9.4,2.4],[4.45,9.4,2.4]]),coral,1.4);
      body+=FO(D([[5.5,2.7,7.3],[8.8,2.7,4.5],[8.8,9,4.5],[5.5,9,7.3]]),sea);
      for(let i=3.5;i<9;i+=.85) body+=L(D([[5.5,i,7.3],[8.8,i,4.5]],true),1,mint,.65);
      body+=bar(D([[2.2,9,4.5],[5.5,9,7.3],[8.8,9,4.5]],true),deep,3.2);
      const [x,y]=P(5.5,8.9,5.5);
      body+=circ(x,y,9,sea,1.6)+tinyTooth(x,y,1.32,ivory);
      if(o.up.flag) body+=T.flagOn(5.5,4,7.2,2);
      return {body,lights};
    }
  }};
  const scenes = {"ch-dusk":T.hillScene({
    noSnow:true,farLift:0,grade:["#f79b75",.08],
    ground:o=>o.night?["#498782","#396770","#30516a",mint]:["#8ac89d","#699e88","#55887f",sea],
    flat:(o,ok)=>T.scatter(827,36,ok,(x,y,i)=>at(x,y,
      L("M-4 -4L0 0L3 -6M0 0V-6",1.5,sea)+(i%3?"":circ(0,-6,2.3,i%2?gold:ivory,.8)))).join(""),
    sky:o=>T.bands(o.night?["#202448","#424475","#81588a","#fa9a79"]:["#675b97","#ca7992","#ffa579","#ffdb93"],0,106)
      +(o.night?T.starField(7,26,83)+T.moon(313,32):T.sun(310,38))
      +F("M30 100H370V300H30Z",o.night?deep:"#537f99"),
    far(o){
      let s=FO("M25 86Q78 58 120 80T220 77T380 83V100H25Z",o.night?"#363a60":"#855976",1.5);
      for(let x=37;x<375;x+=19){
        const h=12+x%13;
        s+=at(x,100,FO("M0 0v-"+h+"l9 -7 10 7V0Z",x%2?deep:sea,1.4)+L("M5 -9v5M13 -9v5",3,light)
          +L("M4 4h12m-9 5h4m-7 5h9",1.8,light,.72));
      }
      return s+at(85,109,FO("M-10 0L-5 -52H5L10 0Z",ivory,1.6)+F("M-7 -36H7L8 -24H-8Z",coral)
        +FO("M-8 -52V-65H8V-52Z",gold,1.6)+FO("M-12 -65L0 -75L12 -65Z",coral,1.5)
        +F("M7 -62L101 -77V-41L7 -56Z",light,.32)+shine(0,-58)+FO("M-29 2Q-4 -13 23 2Z",deep,1.4))
        +at(312,117,G("tp-bob",FO("M-20 -5H19L11 2H-15Z",coral,1.5)+FO("M-16 -9L2 -41V-9ZM6 -32L17 -9H6Z",ivory,1.3)))
        +L("M55 121h23m-15 7h26m206 -2h33m-20 6h18",1.6,ivory,.7);
    }
  })};
  return {k:"crownharbor",homes,scenes,yard,outfits};
}

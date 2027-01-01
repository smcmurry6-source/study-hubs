const S={};S.title=async({p,shot})=>{await p.waitForTimeout(1500);await shot('title')};S.fight=async({p,phase,shot})=>{await p.click('[data-r=loupes]');await phase('question');await p.waitForTimeout(900);await shot('fight')};
S.prac=async({p,phase,shot})=>{await p.click('#toPrac');await phase('practice');await p.evaluate(()=>World.setSpeed(3));await p.waitForTimeout(9000);await p.evaluate(()=>World.setSpeed(1));await p.waitForTimeout(600);await shot('prac')};
const sv={money:500,rooms:['steri','xray','pharmacy'],level:4,seen:[],fights:4,wins:3};const sz={d:{w:1280,h:760},p:{w:390,h:844}};
require('./play.js')(process.argv.slice(2).map(a=>{const [k,z]=a.split('-');return{name:'L'+z,...sz[z],run:S[k],save:k==='prac'?sv:undefined}}));

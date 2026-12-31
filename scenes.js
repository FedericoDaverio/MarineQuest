'use strict';
window.SCENES=[
 {name:['Arrecife tropical','Tropical reef','Barriera tropicale'],bg:'reef',animals:[['Ocellaris clownfish','clown',.19,.32,65],['Longsnout seahorse','seahorse',.74,.62,58],['Common octopus','octopus',.30,.78,85],['Blue sea star','star',.53,.84,61],['Green sea turtle','turtle',.58,.23,105],['Red lionfish','lion',.87,.40,76],['Giant clam','clam',.10,.79,76]]},
 {name:['Mar abierto','Open ocean','Oceano aperto'],bg:'open',animals:[['Blue whale','whale',.23,.26,150],['Common bottlenose dolphin','dolphin',.70,.19,104],['Sailfish','sail',.47,.47,112],['Giant oceanic manta ray','ray',.79,.67,110],['Moon jelly','jelly',.13,.66,64],['Whale shark','shark',.46,.81,130]]},
 {name:['Fondo arenoso','Sandy seabed','Fondale sabbioso'],bg:'sand',animals:[['Southern stingray','ray',.25,.69,109],['Common sole','flatfish',.55,.86,85],['Hermit crab','hermit',.82,.83,76],['Common starfish','star',.09,.86,53],['Common cuttlefish','squid',.70,.39,93],['Sand dollar','sanddollar',.39,.85,47],['Giant moray','eel',.12,.40,100]]},
 {name:['Bosque de algas','Kelp forest','Foresta di kelp'],bg:'kelp',animals:[['Sea otter','otter',.28,.17,100],['California sea lion','seal',.75,.29,104],['Purple sea urchin','urchin',.35,.82,63],['Giant Pacific octopus','octopus',.77,.76,100],['Great white shark','shark',.49,.47,118],['European lobster','lobster',.13,.83,75],['Sunflower sea star','sunstar',.60,.86,62]]},
 {name:['Océano polar','Polar ocean','Oceano polare'],bg:'polar',animals:[['Emperor penguin','penguin',.17,.41,99],['Beluga whale','whale',.62,.27,117],['Narwhal','narwhal',.36,.61,110],['Walrus','walrus',.81,.72,98],['Antarctic krill','shrimp',.17,.79,70],['Leopard seal','seal',.74,.46,100]]},
 {name:['Profundidades','Deep sea','Abissi'],bg:'deep',animals:[['Black seadevil','angler',.22,.27,83],['Vampire squid','squid',.72,.23,93],['Dumbo octopus','dumbo',.47,.53,92],['Giant isopod','isopod',.20,.80,80],['Giant tube worm','worm',.83,.84,81],['Sea pig','seapig',.57,.84,69],['Pelican eel','eel',.87,.46,106]]}
];
window.drawScene=function(canvas,scene,solved,clicked,W=1200,H=650){
 const c=canvas.getContext('2d');canvas.width=W;canvas.height=H;
 // Keep the figures at their original proportions. Expand the environment rather than stretching it.
 const sx=W/1200,sy=H/650,density=Math.max(sx,sy);
 const rand=(i)=>{const a=Math.sin(i*91.37+scene.bg.length*43.7)*43758.5453;return a-Math.floor(a)};
 const shades={reef:['#a7adad','#6a777a','#444b4d'],open:['#b9c0c3','#6a7c84','#34434d'],sand:['#bfc2be','#818989','#646664'],kelp:['#919c99','#535e5e','#363e3d'],polar:['#d6dedf','#899ca1','#586d78'],deep:['#4a535b','#30383e','#171f25']};
 const [a,b,d]=shades[scene.bg];let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,a);grad.addColorStop(.65,b);grad.addColorStop(1,d);c.fillStyle=grad;c.fillRect(0,0,W,H);
 const ellipse=(x,y,rx,ry,fill,stroke=null)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.stroke()}};
 const path=(points,fill,stroke=null)=>{c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.stroke()}};
 // Light shafts and suspended particles, intentionally low contrast.
 c.save();c.globalAlpha=.055;for(let i=0;i<Math.ceil(7*sx);i++)path([[i*200-40,0],[i*200+20,0],[i*200+180,H],[i*200-40,H]],'#fff');c.restore();
 for(let i=0;i<Math.ceil(210*density);i++)ellipse(rand(i+4)*W,rand(i+800)*H,1+rand(i+7)*2,1+rand(i+9)*2,'#ffffff20');
 if(scene.bg==='polar')for(let i=0;i<Math.ceil(11*sx);i++)path([[i*130-30,0],[i*130+115,0],[i*130+65,65+rand(i)*65],[i*130+20,28]],'#e3e5e5');
 if(scene.bg!=='open'){c.beginPath();c.moveTo(0,H*.79);for(let i=0;i<=12;i++)c.lineTo(i*W/12,H*(.78+rand(i+200)*.12));c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle=d;c.fill();for(let i=0;i<Math.ceil(80*density);i++){let x=rand(i+25)*W,y=H*.79+rand(i+91)*H*.21;ellipse(x,y,9+rand(i+42)*25,3+rand(i+56)*10,i%2?'#737b7a':'#515b5c')}}
 function plant(x,y,h,seed){c.save();c.translate(x,y);c.lineCap='round';for(let j=0;j<4;j++){let dx=(j-1.5)*17,hh=h*(.55+rand(seed+j)*.45);c.lineWidth=3;c.strokeStyle='#495454';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(dx*.4,-hh*.25,dx*1.5,-hh*.64,dx,-hh);c.stroke();for(let k=1;k<=4;k++){let t=k/5,xx=dx*t,yy=-hh*t,dir=(k+j)%2?1:-1;c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx+dir*25,-hh*(t+.04),xx+dir*22,-hh*(t+.18));c.quadraticCurveTo(xx+dir*8,-hh*(t+.11),xx,yy);c.fillStyle=j%2?'#838e8a':'#697775';c.fill();c.strokeStyle='#4f5b59';c.lineWidth=1;c.stroke()}}c.restore()}
 function coral(x,y,h){c.save();c.translate(x,y);c.strokeStyle='#9a9d99';c.lineWidth=10;c.lineCap='round';for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(j*27,-h*.45,j*28,-h*(.68+rand(j+46)*.29));c.stroke();c.beginPath();c.moveTo(j*22,-h*.5);c.lineTo(j*35+17,-h*.75);c.stroke()}c.restore()}
 if(scene.bg!=='open'){for(let i=0;i<Math.ceil(14*density);i++){let x=rand(i+581)*W,y=H*(.77+rand(i+641)*.2),rx=20+rand(i+421)*47,ry=8+rand(i+322)*22;ellipse(x,y,rx,ry,'#576260','#414b4c');c.beginPath();c.ellipse(x-4,y-3,rx*.71,ry*.62,0,Math.PI,Math.PI*1.9);c.strokeStyle='#8a9492';c.lineWidth=1.6;c.stroke()}}
 if(['reef','kelp','sand'].includes(scene.bg)){for(let i=0;i<Math.ceil(19*density);i++){const x=rand(i+93)*W,y=H*(.8+rand(i+987)*.19),h=40+rand(i+24)*(scene.bg==='kelp'?245:105); if(scene.bg==='reef'&&i%2)coral(x,y,h);else plant(x,y,h,i)}}
 for(let i=0;i<Math.ceil(9*density);i++){let x=rand(i+1542)*W,y=(.12+rand(i+1640)*.57)*H; c.save();c.globalAlpha=.23;ellipse(x,y,9+rand(i+52)*8,4,'#485658');path([[x+9,y],[x+20,y-6],[x+20,y+6]],'#485658');c.restore()}
 function animal(type,x,y,s,color){c.save();c.translate(x,y);c.scale(s/100,s/100);c.lineWidth=2.4;c.lineJoin='round';c.lineCap='round';
  const colors={clown:'#f18a35',seahorse:'#e4b343',octopus:'#c66c60',star:'#319dcc',turtle:'#65994b',lion:'#c86c44',clam:'#7baaaa',whale:'#578ea9',dolphin:'#829cb4',sail:'#4c9abe',ray:'#377e99',jelly:'#bca9ef',shark:'#608c9a',flatfish:'#b0a47d',hermit:'#dc8353',squid:'#ab6282',sanddollar:'#e7d79f',eel:'#7cb067',otter:'#9f744c',seal:'#9b8f7b',urchin:'#8355b9',lobster:'#ce654a',sunstar:'#e48e48',penguin:'#263b4d',narwhal:'#8f9ba9',walrus:'#b17d56',shrimp:'#e28a9e',angler:'#b49872',dumbo:'#edae80',isopod:'#b9a583',worm:'#ee674f',seapig:'#e8a4ad'};
  let f=color?(colors[type]||'#6eb1ab'):'#7f8686',light=color?'#e7e9cf':'#b7baba',dark=color?'#254452':'#464c4c';
  const E=(x,y,rx,ry,fill=f)=>ellipse(x,y,rx,ry,fill,dark),P=(pts,fill=f)=>path(pts,fill,dark),eye=(x,y)=>{E(x,y,4,4,light);E(x+1,y,2,2,dark)},line=(pts,stroke=dark,w=2)=>{c.strokeStyle=stroke;c.lineWidth=w;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.stroke();c.lineWidth=2.4};
  if(['clown','lion','sail','flatfish','shark','dolphin','whale','narwhal','angler','eel'].includes(type)){
   let wide=['whale','shark','dolphin','narwhal','sail','eel'].includes(type);let rx=wide?59:43,ry=type==='eel'?12:type==='flatfish'?15:wide?21:29;
   P([[rx-5,0],[rx+35,-23],[rx+27,0],[rx+35,23]]);E(0,0,rx,ry);if(type==='whale'||type==='dolphin'||type==='narwhal'){E(-8,9,42,9,light);P([[4,9],[26,38],[35,12]]);}
   if(type==='shark'||type==='dolphin'||type==='sail'){P([[-8,-ry+1],[8,-55],[24,-ry+2]]);P([[1,ry-2],[23,ry+22],[37,ry-4]])}
   if(type==='sail'){P([[-22,-14],[-12,-63],[44,-51],[48,-13]]);P([[-rx+5,-2],[-rx-42,2],[-rx+4,7]],light)}
   if(type==='narwhal')P([[-rx+2,-4],[-rx-47,-18],[-rx+3,2]],light);
   if(type==='clown'){for(let dx of [-20,7,31]){c.save();c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.clip();c.fillStyle=light;c.fillRect(dx,-35,8,70);c.restore()}}
   if(type==='lion'){for(let j=-3;j<=3;j++){line([[j*10,-15],[j*15,-45]],light,4);line([[j*10,12],[j*15,42]],light,4)}}
   if(type==='angler'){line([[-8,-24],[-24,-52],[-45,-48]],dark,3);E(-45,-48,7,7,light);line([[-41,8],[-18,14]],dark,4)}
   if(type==='flatfish'){eye(-22,-5);eye(-12,-5)}else eye(-rx+13,-5);
  }else if(type==='turtle'){E(0,0,43,30);E(-49,-4,13,11);for(let d of [-1,1]){P([[-21,d*18],[-40,d*46],[-9,d*35]]);P([[23,d*18],[40,d*39],[34,d*17]])}E(0,0,27,22,light);line([[-21,-10],[0,0],[21,-10]]);line([[0,0],[0,23]]);eye(-52,-6)}
  else if(['octopus','dumbo','squid'].includes(type)){for(let j=0;j<8;j++){let x=(j-3.5)*10;c.strokeStyle=f;c.lineWidth=10;c.beginPath();c.moveTo(x*.7,9);c.bezierCurveTo(x*1.8,30,x*1.65,54,x*2.2,34);c.stroke();}E(0,-14,30,type==='squid'?36:30);eye(-11,-9);eye(11,-9);if(type==='dumbo'){E(-29,-28,21,12);E(29,-28,21,12)}if(type==='squid'){P([[-23,-24],[0,-61],[23,-24]]);P([[-18,-12],[-37,-40],[-23,-42]]);P([[18,-12],[37,-40],[23,-42]])}}
  else if(['star','sunstar','urchin','sanddollar'].includes(type)){let n=type==='star'?5:type==='sunstar'?18:24,R=40;let pts=[];for(let j=0;j<n*2;j++){let r=j%2?(type==='urchin'?23:15):R;let t=j*Math.PI/n-Math.PI/2;pts.push([Math.cos(t)*r,Math.sin(t)*r])}if(type==='sanddollar'){E(0,0,38,31,light);for(let j=0;j<5;j++){let t=j*2*Math.PI/5;line([[0,0],[Math.cos(t)*22,Math.sin(t)*22]],dark,3)}}else{P(pts);E(0,0,11,11,light)}}
  else if(type==='ray'){P([[-65,-7],[-25,-36],[0,-18],[25,-36],[65,-7],[20,30],[0,25],[-20,30]]);line([[0,25],[12,63],[25,69]],dark,4);eye(-10,-12);eye(10,-12)}
  else if(type==='jelly'){for(let j=-3;j<=3;j++){c.strokeStyle=f;c.lineWidth=4;c.beginPath();c.moveTo(j*9,0);c.bezierCurveTo(j*12,16,j*5,35,j*13,53);c.stroke()}c.beginPath();c.arc(0,0,38,Math.PI,0);c.lineTo(38,4);c.lineTo(-38,4);c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=dark;c.stroke();for(let j=0;j<4;j++)E(-18+j*12,-9,6,6,light)}
  else if(type==='seahorse'){c.strokeStyle=f;c.lineWidth=15;c.beginPath();c.moveTo(3,-21);c.bezierCurveTo(-22,5,15,22,0,35);c.bezierCurveTo(-15,48,-26,27,-10,27);c.stroke();E(0,-26,18,15);P([[-11,-24],[-34,-16],[-11,-12]]);eye(-5,-30);P([[9,-4],[25,5],[12,11]],light)}
  else if(type==='clam'){E(0,5,43,24);P([[-43,0],[-33,-28],[0,-40],[33,-28],[43,0]],light);for(let j=-3;j<=3;j++)line([[0,5],[j*11,-24]],dark,2)}
  else if(['hermit','lobster','shrimp','isopod'].includes(type)){for(let j=0;j<4;j++){line([[-22,j*9-10],[-45,j*11+12]],f,6);line([[22,j*9-10],[45,j*11+12]],f,6)}E(0,0,type==='hermit'?29:19,34);for(let j=-2;j<=2;j++)line([[-15,j*10],[15,j*10]]);if(type==='hermit'){E(6,-10,27,26,light);c.beginPath();c.arc(8,-11,14,0,Math.PI*1.7);c.strokeStyle=dark;c.stroke()}else if(type==='lobster'){E(-35,-27,15,20);E(35,-27,15,20);P([[-20,26],[0,45],[20,26]])}eye(-8,-28);eye(8,-28);line([[-9,-25],[-32,-48]],dark);line([[9,-25],[32,-48]],dark)}
  else if(['otter','seal','walrus','penguin'].includes(type)){E(0,7,type==='penguin'?24:43,type==='penguin'?40:24);E(-25,-18,21,18);E(-29,-13,15,9,light);if(type==='penguin'){E(4,10,16,29,light);P([[-35,-20],[-51,-15],[-34,-9]],'#e7a04c')}else{P([[28,12],[55,27],[35,-1]]);P([[-7,14],[-21,35],[10,24]])}if(type==='walrus'){P([[-38,-8],[-40,22],[-30,-6]],light);P([[-26,-8],[-25,22],[-17,-6]],light)}eye(-32,-22)}
  else if(type==='worm'){for(let j=-2;j<=2;j++){E(j*14,14,7,28,light);E(j*14,-16-rand(j+32)*10,10,13)}}
  else if(type==='seapig'){E(0,0,40,21);for(let j=-2;j<=2;j++)line([[j*13,10],[j*15,33]],f,8);line([[-20,-10],[-30,-29]],f,6);line([[20,-10],[30,-29]],f,6);eye(-31,-4)}
  c.restore();
 }
 let items=scene.animals.map(([name,type,xx,yy,s],i)=>({name,type,x:xx*W,y:yy*H,s,index:i}));
 for(let it of items){let ok=solved.has(it.name);if(clicked===it.name&&!ok){c.beginPath();c.ellipse(it.x,it.y,it.s*.82,it.s*.55,0,0,Math.PI*2);c.strokeStyle='#f9a45d';c.lineWidth=4;c.stroke()}animal(it.type,it.x,it.y,it.s,ok);if(ok){c.fillStyle='#baf7db';c.beginPath();c.arc(it.x+it.s*.45,it.y-it.s*.35,10,0,Math.PI*2);c.fill();c.fillStyle='#176149';c.font='bold 14px system-ui';c.fillText('✓',it.x+it.s*.45-6,it.y-it.s*.35+5)}}
 // Foreground plants partially obscure creatures without blocking their center.
 if(['reef','kelp','sand'].includes(scene.bg))for(let it of items.filter(x=>x.y>H*.55&&!solved.has(x.name))){plant(it.x+it.s*.66,it.y+it.s*.43,it.s*.69,it.index+12)}
 return items;
};

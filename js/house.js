// Coordinates use the map's 1296 by 720 design space.
window.House=(()=>{
 const maps=MAPS_CONFIG;
 function plan(name,bounds,solids){
   const map=maps[name];
   Object.assign(map.bounds,bounds);
   map.colliders.splice(0,map.colliders.length,...solids);
 }
 plan("basement",{y:207,h:172},[[432,312,189,68],[788,304,108,76],[580,207,37,76],[430,209,44,80],[828,205,69,27]]);
 plan("kitchen",{x:522,y:246,w:289,h:137},[[522,253,4,113],[578,313,117,66],[594,293,32,21],[646,293,32,21],[695,313,27,59],[726,346,42,36],[769,294,45,96]]);
 plan("toilet",{x:578,y:226,w:187,h:112},[[578,219,44,18],[578,291,44,50],[629,210,129,25],[743,277,22,60]]);
 plan("bedroom",{y:232,h:109},[[485,215,40,66],[534,219,83,21],[534,242,28,20],[628,205,87,84],[775,218,38,110]]);
 plan("hall",{y:182,h:365},[[430,160,72,77],[598,159,42,76],[639,155,214,158],[853,159,53,131],[819,336,42,35],[634,365,79,159],[485,397,79,124],[729,451,119,72],[433,287,42,43],[482,292,33,32],[430,394,47,150],[862,436,56,111],[438,528,132,24],[630,528,280,24]]);
 plan("mainroom",{x:486,w:378,y:221,h:166},[[483,165,91,84],[481,299,94,86],[582,165,76,59],[670,164,147,72],[673,286,45,95],[769,311,44,69],[815,291,58,100],[815,180,60,55]]);
 plan("outside",{x:345,w:660},[[345,308,362,46],[345,312,44,41],[859,315,110,24],[879,380,35,39]]);
 maps.basement.portals[0].targetY=330;
 maps.hall.portals.find(p=>p.id==="hall_to_basement").targetX=813;
 maps.hall.objects.find(o=>o.id==="hall_hand_mirror").w=55;
 maps.hall.objects.find(o=>o.id==="hall_hand_mirror").h=70;
 maps.hall.objects.find(o=>o.id==="hall_fireplace").h=42;
 maps.basement.objects.push({id:"circle",x:657,y:272,w:84,h:62,label:"Стёртый круг",lines:["Одна из линий оборвана. На бетоне след каблука. Мой.","Мы готовили жертвоприношение, а когда всё пошло наперекосяк, я сам затёр мел подошвой. Поздно."]});
 const palettes=new WeakMap();
 function sprite(img){
   if(!palettes.has(img)){
     const sheet=document.createElement("canvas");sheet.width=img.naturalWidth;sheet.height=img.naturalHeight;
     const g=sheet.getContext("2d");g.filter="grayscale(1) contrast(0.68) brightness(.92)";g.drawImage(img,0,0);
     palettes.set(img,sheet);
   }
   return palettes.get(img);
 }
 function item(c,kind,x,y,size){
   c.save();c.translate(x,y);c.scale(size/100,size/100);
   c.lineJoin="round";c.lineCap="round";
   function path(d,fill,stroke="#332a26",width=3){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}}
   const ink="#302826",bone="#efe2c7",dim="#ab9981";
   if(kind==="pin"){
     c.rotate(.47);path("M-9 40 L-9 -27 Q-10 -46 1 -46 Q16 -47 10 -24 L7 -16 L12 -4 L8 8 L11 22 L9 37",null,ink,9);
     path("M-9 40 L-9 -27 Q-10 -46 1 -46 Q16 -47 10 -24 L7 -16 L12 -4 L8 8 L11 22 L9 37",null,bone,4);
   }else if(kind==="photo"||kind==="note"){
     c.rotate(-.16);path("M-33 -40 H33 V40 H-33Z",bone);
     if(kind==="photo"){
       path("M-27 -34 H27 V26 H-27Z",dim);
       path("M-24 25 Q-23 9 -10 7 Q-23 -14 0 -22 Q21 -14 10 7 Q23 9 24 25",ink);
       path("M-9 -6 Q0 -4 10 -9 L8 2 L0 8 L-8 1Z",bone);
     }else{
       for(let j=0;j<5;j++)path("M-22 "+(-24+j*9)+" q6 -4 11 0 t13 0 t16 0",null,dim,2);
       path("M-16 24 h2 m8 0 h2 m8 0 h13",null,ink,4);
     }
   }else{
     path("M-30 -35 Q0 -46 30 -35 L23 34 Q0 47 -23 34Z","#cbbda982",ink,5);
     if(kind!=="glass"){
       const h=kind==="half"?3:-22;
       path("M-23 "+h+"q23 7 46 0 L19 29 Q0 38 -19 29Z","#91aaac",null);
       path("M-23 "+h+" q23 -6 46 0 q-23 9 -46 0",null,"#d3e3df",3);
     }
     path("M-28 -34 Q0 -24 28 -34 M-20 -23 L-16 16 M-16 24 L-15 27 M-20 33 Q0 41 20 33",null,bone,4);
   }
   c.restore();
 }
 function render(c,id,f,time){
   c.save();
   const oval=(x,y,a,b,color)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill()};
   const path=(d,stroke,fill,w=1.5)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}};
   const ink="#483b34",light="#deceb0";
   function rug(x,y,w,h){
     c.save();c.translate(x,y);c.globalAlpha=.54;c.fillStyle="#755950";c.fillRect(0,0,w,h);
     c.strokeStyle=light;c.lineWidth=1;c.strokeRect(4,3,w-8,h-6);c.strokeRect(7,6,w-14,h-12);
     for(let i=0;i<w;i+=4)path("M"+i+" 0v-3 M"+i+" "+h+"v3",ink);
     for(let i=w/2;i<w-10;i+=27)for(const sign of i===w/2?[1]:[-1,1]){
       c.save();c.translate(w/2+sign*(i-w/2),h/2);path("M-10 0L0 -7L10 0L0 7Z",light);oval(0,0,2,2,light);c.restore();
     }c.restore();
   }
   function star(x,y,r,angle){
     c.save();c.translate(x,y);c.scale(1,.63);c.rotate(angle);
     const tau=Math.PI*2;
     for(let j=0;j<2;j++){
       c.beginPath();c.arc(0,0,r-j*5,.17+j*.09,tau-.03);c.strokeStyle="#6b3029bc";c.lineWidth=2;c.stroke()
     }
     for(let j=0;j<2;j++){
       c.beginPath();for(let i=0;i<=5;i++){
         const a=i*tau*.4-Math.PI/2;
         c.lineTo(Math.cos(a)*(r-6)+Math.sin(i*8+j),Math.sin(a)*(r-6)+Math.cos(i*3+j));
       }c.strokeStyle=j?"#e4c5a584":"#6d322de0";c.lineWidth=j?.8:3.1;c.stroke()
     }
     for(let i=0;i<32;i++){c.rotate(tau/32);path("M0 "+(r-2)+"v"+(i%4?3:8),"#562a25a0")}
     c.restore();
   }
   function candle(x,y){
     oval(x,y,7,2,"#281a18a0");path("M"+(x-3)+" "+y+"v-11h6v11Z",ink,light);oval(x,y-11,3,1,"#a48c77");oval(x,y-14,1,2,ink)
   }
   if(id==="basement"){
     star(698,296,71,.25);star(533,256,36,-.3);
     for(let j=0;j<25;j++)oval(742+Math.sin(j*6.6)*j,309+Math.cos(j*2.2)*j*.64,1+j%3,1,"#713b3285");
     [[634,269],[665,343],[757,261],[740,339],[510,235],[557,276]].forEach(a=>candle(...a));
     path("M747 307l20 9m-22 -5l22 9","#c7b59abf",null,3);
   }
   if(id==="hall"||id==="sleepHall"){
     rug(537,328,270,32);
     item(c,"note",806,465,25);
     oval(615,185,12,9,ink);oval(615,185,9,6,"#b5b4a9");path("M610 192l-9 12",ink,null,5);
     if(!f.elastic)oval(526,405,7,4,ink);
   }
   if(id==="mainroom"){rug(585,267,77,101);item(c,"note",798,235,22)}
   if(id==="bedroom"||id==="sleepRoom"){
     path("M566 175V125Q586 104 606 125V175Z",ink,"#a59d90",3);
     path("M573 146l14 -18m-14 27l18 -23","#e3dac279",null,3);
     if(id==="sleepRoom"){const face=AssetManager.getImage("assets/pictures/dream_mirror_eyes_open.jpg");if(face.naturalWidth)c.drawImage(face,face.naturalWidth*.404,face.naturalHeight*.18,face.naturalWidth*.19,face.naturalHeight*.64,571,128,30,43)}
     if(f.done_bedroom_check)item(c,"photo",571,193,23);
   }
   if(id==="toilet"||id==="sleepMirror"){
     if(!f.hairpin)item(c,"pin",712,196,20);
     rug(637,247,80,36);
   }
   if(id==="kitchen"){
     path("M587 327h98l1 30h-100Z","#796352","#cbb69091");
     for(const x of [610,664]){oval(x,342,15,9,ink);oval(x,341,14,8,"#c8baa1");oval(x,341,10,5,"#aa9884")}
     if(!f.hasGlass&&!f.water){item(c,"glass",514,309,29);oval(516,287+Math.sin(time*3)*2,2,2,"#ffedc2")}
     if(f.table_done){item(c,"glass",639,331,25);path("M601 340l9 -6l8 8l-11 5Z",ink,"#9a744b")}
     path("M545 197q-1 -18 14 -16v9",ink,null,4);oval(560,198+Math.sin(time*3)*3,1.5,2,"#c9d7d6");
   }
   c.restore();
 }
 return {render,item,sprite};
})();

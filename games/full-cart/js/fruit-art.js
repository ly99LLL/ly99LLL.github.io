/* FULL CART fruit art v2 — hand-drawn Canvas fruit identities, NO numeric badges.
 * Sphere silhouettes stay within the engine radius. World, orders and atlas share this renderer.
 * All details are procedural and deterministic; no images, fonts or network assets.
 */
(function (root) {
  'use strict';
  var COLORS = [null,
    ['#ff9b9b','#eb3452','#a50e32'],
    ['#d6a5f6','#9552cc','#52217f'],
    ['#fff5a0','#f3ce35','#d29b16'],
    ['#ffe0ac','#f7977d','#ce5e62'],
    ['#d8b17d','#a57447','#603c28'],
    ['#ade895','#61b965','#28754a']
  ];
  var TAU = Math.PI * 2;
  function circle(c,x,y,r){c.beginPath();c.arc(x,y,r,0,TAU);}
  function ellipse(c,x,y,rx,ry,angle){c.beginPath();c.ellipse(x,y,rx,ry,angle||0,0,TAU);}
  function leaf(c,x,y,size,angle) {
    c.save();c.translate(x,y);c.rotate(angle||0);c.scale(size,size);
    var g=c.createLinearGradient(-1,-.4,1,.4);g.addColorStop(0,'#81bd60');g.addColorStop(1,'#2d7244');
    c.fillStyle=g;c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.25,-.7,.65,-.6,1,0);c.bezierCurveTo(.4,.65,-.45,.5,-1,0);c.fill();
    c.strokeStyle='#b1d98c';c.lineWidth=.07;c.beginPath();c.moveTo(-.85,0);c.quadraticCurveTo(0,-.09,.8,0);c.stroke();c.restore();
  }
  function stem(c,x,y) {
    c.strokeStyle='#526337';c.lineWidth=.09;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-.1,y-.2,x+.13,y-.37,x+.17,y-.45);c.stroke();
  }
  function cherry(c) {
    // A glossy red cherry, its characteristic dimple and green stem.
    c.strokeStyle='rgba(114,13,41,.38)';c.lineWidth=.09;c.beginPath();c.moveTo(-.21,-.61);c.quadraticCurveTo(.02,-.42,.23,-.61);c.stroke();
    stem(c,.01,-.52);leaf(c,.37,-.73,.34,-.2);
    var blush=c.createRadialGradient(-.3,-.13,.01,-.25,-.04,.62);blush.addColorStop(0,'rgba(255,171,169,.3)');blush.addColorStop(1,'rgba(255,171,169,0)');c.fillStyle=blush;circle(c,-.18,-.02,.76);c.fill();
    c.fillStyle='rgba(255,235,222,.74)';ellipse(c,-.37,-.31,.105,.18,.45);c.fill();
    c.fillStyle='rgba(255,255,241,.8)';circle(c,-.16,-.54,.045);c.fill();
  }
  function grapes(c) {
    // Individual grapes form a recognizable bunch instead of an abstract purple ring.
    var berries=[[-.36,-.4,.38],[.28,-.43,.39],[-.58,.03,.32],[.02,.03,.4],[.55,.06,.32],[-.28,.47,.35],[.28,.48,.34],[.02,.78,.22]];
    for(var i=0;i<berries.length;i++){
      var b=berries[i],g=c.createRadialGradient(b[0]-.12,b[1]-.15,.01,b[0],b[1],b[2]);
      g.addColorStop(0,'#d8b3f3');g.addColorStop(.44,'#a46bd0');g.addColorStop(1,'#6b3399');
      c.fillStyle=g;circle(c,b[0],b[1],b[2]);c.fill();c.strokeStyle='rgba(75,26,117,.5)';c.lineWidth=.035;c.stroke();
      c.fillStyle='rgba(255,239,255,.55)';ellipse(c,b[0]-.1,b[1]-.12,b[2]*.14,b[2]*.23,.6);c.fill();
    }
    c.strokeStyle='#577b3b';c.lineWidth=.09;c.beginPath();c.moveTo(-.05,-.62);c.quadraticCurveTo(.01,-.82,.25,-.94);c.stroke();
    leaf(c,-.22,-.76,.36,.36);leaf(c,.34,-.75,.31,-.24);
  }
  function lemon(c) {
    // Yellow citrus peel, soft lengthwise ribs and a small leaf.
    c.strokeStyle='rgba(175,124,12,.24)';c.lineWidth=.045;
    for(var k=-1;k<=1;k+=2){c.beginPath();c.moveTo(k*.12,-.86);c.bezierCurveTo(k*.68,-.4,k*.66,.4,k*.1,.88);c.stroke();}
    c.fillStyle='rgba(173,121,17,.16)';
    for(var i=0;i<36;i++){var a=i*2.399963,r=.3+((i*17)%59)/100;circle(c,Math.cos(a)*r,Math.sin(a)*r,.018+(i%3)*.004);c.fill();}
    c.fillStyle='#d3a225';ellipse(c,.04,.88,.095,.05,0);c.fill();
    stem(c,0,-.75);leaf(c,.33,-.75,.35,.1);
    c.fillStyle='rgba(255,255,229,.65)';ellipse(c,-.34,-.23,.105,.26,.38);c.fill();
  }
  function peach(c) {
    // Two peach lobes, the central cleft and a leaf distinguish it from citrus.
    var g=c.createRadialGradient(-.46,.12,.01,-.25,.05,.92);g.addColorStop(0,'rgba(255,228,167,.8)');g.addColorStop(1,'rgba(255,177,146,0)');c.fillStyle=g;circle(c,-.14,.06,.95);c.fill();
    var red=c.createRadialGradient(.56,.22,.01,.55,.2,.75);red.addColorStop(0,'rgba(230,87,106,.55)');red.addColorStop(1,'rgba(245,119,125,0)');c.fillStyle=red;circle(c,.34,.15,.88);c.fill();
    c.strokeStyle='rgba(167,77,68,.53)';c.lineWidth=.045;c.beginPath();c.moveTo(-.04,-.68);c.bezierCurveTo(.25,-.29,-.22,.27,.02,.86);c.stroke();
    c.strokeStyle='rgba(255,227,170,.6)';c.lineWidth=.045;c.beginPath();c.moveTo(-.11,-.59);c.bezierCurveTo(.12,-.22,-.29,.26,-.06,.77);c.stroke();
    c.fillStyle='#9f593d';ellipse(c,-.03,-.72,.13,.065,.1);c.fill();stem(c,-.03,-.7);leaf(c,.36,-.73,.41,-.26);
    c.fillStyle='rgba(255,246,218,.63)';ellipse(c,-.44,-.24,.13,.22,.35);c.fill();
  }
  function coconut(c) {
    // Fibrous warm brown husk, three inset 'eyes' — not a geometric symbol.
    for(var i=0;i<28;i++){
      var x=-.94+i*.072;
      c.strokeStyle=i%2?'rgba(241,207,148,.26)':'rgba(70,38,24,.2)';c.lineWidth=.013+(i%3)*.006;
      c.beginPath();c.moveTo(x,-1);c.bezierCurveTo(x-.22,-.25,x+.2,.35,x-.08,1);c.stroke();
    }
    var eyes=[[-.24,-.27],[.25,-.31],[.03,.12]];
    for(var j=0;j<eyes.length;j++){var e=eyes[j];c.fillStyle='rgba(244,207,147,.5)';ellipse(c,e[0]-.01,e[1]-.035,.105,.125,-.18);c.fill();c.fillStyle='#513423';ellipse(c,e[0],e[1],.075,.09,-.18);c.fill();c.fillStyle='#2f211a';ellipse(c,e[0]+.015,e[1]+.015,.035,.048,-.18);c.fill();}
    c.fillStyle='rgba(255,229,178,.28)';ellipse(c,-.43,-.27,.12,.24,.3);c.fill();
  }
  function watermelon(c) {
    // The whole watermelon's characteristic dark rippling longitudinal stripes.
    for(var i=-2;i<=2;i++){
      var x=i*.38;c.strokeStyle=i%2?'#3f8c4e':'#39844a';c.lineWidth=.135;
      c.beginPath();c.moveTo(x*.38,-1);c.bezierCurveTo(x+.1,-.56,x-.12,.35,x*.42,1);c.stroke();
      c.strokeStyle='rgba(204,238,159,.35)';c.lineWidth=.035;c.beginPath();c.moveTo(x*.38+.07,-1);c.bezierCurveTo(x+.17,-.56,x-.05,.35,x*.42+.06,1);c.stroke();
    }
    c.strokeStyle='#52763b';c.lineWidth=.055;c.beginPath();c.moveTo(.04,-.7);c.bezierCurveTo(-.1,-.9,.29,-.98,.3,-.75);c.bezierCurveTo(.3,-.62,.11,-.67,.19,-.79);c.stroke();
    c.fillStyle='rgba(239,255,208,.46)';ellipse(c,-.42,-.25,.12,.29,.35);c.fill();
  }
  var DETAILS=[null,cherry,grapes,lemon,peach,coconut,watermelon];
  function draw(c,x,y,tier,r,opts) {
    opts=opts||{};tier=Math.max(1,Math.min(6,tier|0));
    c.save();c.translate(x,y);
    var scale=opts.scale==null?1:opts.scale;
    var squash=Math.max(0,Math.min(1,opts.squash||0));
    c.scale(r*scale*(1+squash*.13),r*scale*(1-squash*.11));
    c.globalAlpha=opts.alpha==null?1:opts.alpha;
    var cols=COLORS[tier],g=c.createRadialGradient(-.32,-.4,.05,.04,.12,1.05);
    g.addColorStop(0,cols[0]);g.addColorStop(.52,cols[1]);g.addColorStop(1,cols[2]);
    c.fillStyle=g;circle(c,0,0,1);c.fill();
    c.save();circle(c,0,0,1);c.clip();DETAILS[tier](c);c.restore();
    c.strokeStyle=cols[2];c.lineWidth=.035;circle(c,0,0,.9825);c.stroke();
    // Restrained lower rim gives volume without the old ring/number badge.
    c.strokeStyle='rgba(255,246,216,.28)';c.lineWidth=.018;c.beginPath();c.arc(0,0,.95,.32,2.55);c.stroke();
    c.restore();
  }
  root.FullCartFruitArt={draw:draw,names:['','樱桃','葡萄','柠檬','桃子','椰子','西瓜'],numericBadges:false};
})(typeof window!=='undefined'?window:globalThis);

"use strict";
/* ============================================================
   常量 / 器件符号库（局部坐标，中心 0,0；w/h 为端口包围盒）
============================================================ */
var SVGNS="http://www.w3.org/2000/svg";
var ACC="#0e6b6f";
var KIND={
  beam:{color:"#e0531f",w:3.0,glow:.16,dash:"",arrow:1},
  fiber:{color:"#d9a514",w:2.6,glow:.10,dash:"",arrow:1},
  gas :{color:"#2f7f9e",w:2.4,glow:.08,dash:"9 6",arrow:1},
  elec:{color:"#3f9d63",w:2.0,glow:.06,dash:"",arrow:1},
  data:{color:"#7a8794",w:1.8,glow:0,dash:"5 5",arrow:1},
  flow:{color:"#33424a",w:2.2,glow:0,dash:"",arrow:1}
};


/* ============================================================
   状态 / 撤销重做
============================================================ */
var STORE_KEY="lightpath-studio-2d-v1";
var state={nodes:[],edges:[],settings:{labels:true,grid:true,snap:true,ruler:true,lw:2.6,scale:3}};
var refImg=null;
var view={x:80,y:360,k:1};
var tool="select";
var linkKind="beam";
var selNodes=[], selEdge=null;
var drag=null, link=null, pan=null, marquee=null, spaceDown=false;
var undoStack=[], redoStack=[];
var clipboard=null;
var libQuery="";
var collapsedCats={};
var uid=function(p){return p+"_"+Math.random().toString(36).slice(2,8)};

function snapshot(){return JSON.stringify({n:state.nodes,e:state.edges})}
function commit(){
  try{ undoStack.push(snapshot()); if(undoStack.length>80) undoStack.shift(); redoStack=[]; }catch(_){}
  save();
}
function restore(s){
  var o=JSON.parse(s); state.nodes=o.n; state.edges=o.e; selNodes=[]; selEdge=null; renderAll(); save();
}
function undo(){ if(!undoStack.length)return; redoStack.push(snapshot()); restore(undoStack.pop()); }
function redo(){ if(!redoStack.length)return; undoStack.push(snapshot()); restore(redoStack.pop()); }
function save(){
  try{ localStorage.setItem(STORE_KEY,JSON.stringify(
    {nodes:state.nodes,edges:state.edges,settings:state.settings})); }catch(_){}
}
function load(){
  try{
    var d=JSON.parse(localStorage.getItem(STORE_KEY));
    if(d&&d.nodes){ state.nodes=d.nodes; state.edges=d.edges||[];
      state.settings=Object.assign(state.settings,d.settings||{}); purgeEdges(); return true; }
  }catch(_){}
  return false;
}

/* ============================================================
   几何 / 路由
============================================================ */
var GRID=24;
function snapVal(v){ return state.settings.snap?Math.round(v/GRID)*GRID:v; }
function nodeById(id){return state.nodes.find(function(n){return n.id===id})}
function selObjs(){return selNodes.map(nodeById).filter(Boolean)}
function sideVec(side,rotDeg){
  var r=rotDeg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
  var lx,ly;
  if(side==="e"){lx=1;ly=0} else if(side==="w"){lx=-1;ly=0}
  else if(side==="n"){lx=0;ly=-1} else {lx=0;ly=1}
  return {x:lx*c-ly*s, y:lx*s+ly*c};
}
function portPos(n,side){
  var t=TYPES[n.type], hw=(t.w/2)*(n.s||1), hh=(t.h/2)*(n.s||1);
  var lx=0,ly=0;
  if(side==="e")lx=hw; else if(side==="w")lx=-hw;
  else if(side==="n")ly=-hh; else ly=hh;
  var r=(n.rot||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
  return {x:n.x+lx*c-ly*s, y:n.y+lx*s+ly*c};
}
function portNormal(n,side){return sideVec(side,n.rot||0)}
function edgeColor(ed){ return ed.color||(KIND[ed.kind]||KIND.beam).color; }
function clientToWorld(cx,cy){
  var svg=document.getElementById("stage");
  var pt=svg.createSVGPoint(); pt.x=cx; pt.y=cy;
  var m=svg.getScreenCTM(); if(!m) return {x:0,y:0};
  var p=pt.matrixTransform(m.inverse());
  return {x:(p.x-view.x)/view.k, y:(p.y-view.y)/view.k};
}
function edgePath(a,sa,b,sb){
  var da=portNormal(a.node,a.side), db=portNormal(b.node,b.side);
  var p0=portPos(a.node,a.side), p1=portPos(b.node,b.side);
  var ax=Math.abs(da.x)>.5?"h":"v", bx=Math.abs(db.x)>.5?"h":"v";
  var pts=[p0];
  if(ax==="h"&&bx==="h"){ var mx=(p0.x+p1.x)/2; pts.push({x:mx,y:p0.y},{x:mx,y:p1.y}); }
  else if(ax==="v"&&bx==="v"){ var my=(p0.y+p1.y)/2; pts.push({x:p0.x,y:my},{x:p1.x,y:my}); }
  else if(ax==="h"&&bx==="v"){ pts.push({x:p1.x,y:p0.y}); }
  else { pts.push({x:p0.x,y:p1.y}); }
  pts.push(p1);
  return "M"+pts.map(function(p){return p.x.toFixed(1)+" "+p.y.toFixed(1)}).join(" L");
}

/* ============================================================
   渲染
============================================================ */
function mk(tag,attrs,parent){
  var e=document.createElementNS(SVGNS,tag);
  for(var k in attrs){ if(k==="text") e.textContent=attrs[k]; else e.setAttribute(k,attrs[k]); }
  if(parent) parent.appendChild(e); return e;
}
function escAttr(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function purgeEdges(){
  var ids={}; state.nodes.forEach(function(n){ids[n.id]=1});
  state.edges=state.edges.filter(function(e){return ids[e.from.n]&&ids[e.to.n]});
}
function renderDefs(){
  var defs=document.getElementById("defs");
  Object.keys(KIND).forEach(function(k){
    var id="arr-"+k;
    if(!document.getElementById(id)){
      var m=mk("marker",{id:id,markerWidth:9,markerHeight:9,refX:7.5,refY:3,
        orient:"auto",markerUnits:"userSpaceOnUse"},defs);
      mk("path",{d:"M0,0 L8,3 L0,6 Z",fill:KIND[k].color},m);
    }
  });
}
function ensureColorMarker(id,color){
  var defs=document.getElementById("defs");
  var m=document.getElementById(id);
  if(!m){
    m=mk("marker",{id:id,markerWidth:9,markerHeight:9,refX:7.5,refY:3,
      orient:"auto",markerUnits:"userSpaceOnUse"},defs);
    mk("path",{d:"M0,0 L8,3 L0,6 Z",fill:color},m);
  }else{ var p=m.querySelector("path"); if(p) p.setAttribute("fill",color); }
}
function applyView(){
  document.getElementById("viewport").setAttribute("transform",
    "translate("+view.x+","+view.y+") scale("+view.k+")");
  renderRuler();
}
function renderRuler(){
  var rt=document.getElementById("rulerTop"), rl=document.getElementById("rulerLeft");
  var on=state.settings.ruler!==false;
  rt.style.display=rl.style.display=on?"":"none";
  if(!on)return;
  rt.innerHTML=""; rl.innerHTML="";
  var W=rt.clientWidth, H=rl.clientHeight;
  var step=view.k<0.3?200:view.k<0.6?100:view.k<1.2?50:25;
  var wx0=-view.x/view.k, wx1=(W-view.x)/view.k;
  var wy0=-view.y/view.k, wy1=(H-view.y)/view.k;
  for(var x=Math.floor(wx0/step)*step;x<=wx1;x+=step){
    var px=(x*view.k+view.x);
    var t=document.createElement("div"); t.className="tick"; t.style.left=px+"px"; t.style.height="7px"; rt.appendChild(t);
    var n=document.createElement("div"); n.className="num"; n.style.left=(px+3)+"px"; n.style.top="4px"; n.textContent=x; rt.appendChild(n);
  }
  for(var y=Math.floor(wy0/step)*step;y<=wy1;y+=step){
    var py=(y*view.k+view.y);
    var t=document.createElement("div"); t.className="tickv"; t.style.top=py+"px"; t.style.width="7px"; rl.appendChild(t);
    var n=document.createElement("div"); n.className="num"; n.style.top=(py-4)+"px"; n.style.left="3px"; n.textContent=y; rl.appendChild(n);
  }
}
function renderRef(){
  var layer=document.getElementById("refLayer"); layer.innerHTML="";
  if(!refImg){ document.getElementById("refbar").classList.remove("show"); return; }
  document.getElementById("refbar").classList.add("show");
  var im=mk("image",{x:-420,y:-260,width:840,height:520,
    href:refImg.data,"xlink:href":refImg.data,opacity:refImg.opacity,
    style:refImg.locked?"pointer-events:none":"pointer-events:auto"},layer);
  im.setAttribute("preserveAspectRatio","xMidYMid meet");
}
function renderEdges(){
  var layer=document.getElementById("edgeLayer"); layer.innerHTML="";
  state.edges.forEach(function(ed){
    var a={node:nodeById(ed.from.n),side:ed.from.p}, b={node:nodeById(ed.to.n),side:ed.to.p};
    if(!a.node||!b.node) return;
    var kd=KIND[ed.kind]||KIND.beam, lw=(ed.lw||state.settings.lw||2.6);
    var d=edgePath(a,ed.from.p,b,ed.to.p), col=edgeColor(ed);
    var g=mk("g",{class:"edge"+(selEdge===ed.id?" sel":"")},layer);
    mk("path",{class:"edge-hit",d:d,"data-eid":ed.id},g);
    if(kd.glow>0)
      mk("path",{class:"edge-glow",fill:"none",d:d,stroke:col,"stroke-width":lw*3.2,opacity:kd.glow,"stroke-dasharray":kd.dash},g);
    var arrowOn=ed.arrow===false?false:kd.arrow;
    var mid;
    if(ed.color){ mid="arr-"+ed.id; ensureColorMarker(mid,ed.color); }
    else mid=KIND[ed.kind]?("arr-"+ed.kind):"arr-beam";
    mk("path",{class:"edge-main",fill:"none",d:d,stroke:col,"stroke-width":lw,
      "stroke-dasharray":kd.dash,"marker-end":arrowOn?("url(#"+mid+")"):""},g);
  });
}
function renderNodes(){
  var nl=document.getElementById("nodeLayer"), ll=document.getElementById("labelLayer");
  nl.innerHTML=""; ll.innerHTML="";
  state.nodes.forEach(function(n){
    var t=TYPES[n.type]; if(!t) return;
    var sc=n.s||1, on=selNodes.indexOf(n.id)>=0;
    var g=mk("g",{class:"node"+(on?" sel":""),"data-id":n.id,
      transform:"translate("+n.x+","+n.y+") rotate("+(n.rot||0)+") scale("+sc+")"},nl);
    mk("rect",{class:"hitrect",x:-t.w/2-8,y:-t.h/2-8,width:t.w+16,height:t.h+16},g);
    if(!t.text){
      var sym=mk("g",{},g);
      sym.innerHTML=t.svg;
      if(n.fill){ var bf=sym.querySelector("[data-body]"); if(bf)bf.setAttribute("fill",n.fill); }
      if(n.stroke){ var bs=sym.querySelector("[data-body]"); if(bs)bs.setAttribute("stroke",n.stroke); }
      if(t.waveform){ var wp=sym.querySelector(".wave-path"); if(wp)wp.setAttribute("stroke", n.waveColor||t.wave); }
      t.ports.forEach(function(sd){
        var px=0,py=0;
        if(sd==="e")px=t.w/2; if(sd==="w")px=-t.w/2;
        if(sd==="n")py=-t.h/2; if(sd==="s")py=t.h/2;
        mk("circle",{class:"port","data-nid":n.id,"data-side":sd,cx:px,cy:py,r:5.2},g);
      });
      if(on)
        mk("rect",{class:"selbox",x:-t.w/2-7,y:-t.h/2-7,width:t.w+14,height:t.h+14,rx:9,
          fill:"none",stroke:ACC,"stroke-width":1.6,"stroke-dasharray":"6 4","pointer-events":"none"},g);
    }
    var inBox=t.text||t.principle||t.box;
    if(state.settings.labels && n.label){
      var lp={x:n.x,y:n.y};
      if(!inBox){
        var r=(n.rot||0)*Math.PI/180, lyy=t.h/2+17;
        lp={x:n.x+(0*Math.cos(r)-lyy*Math.sin(r))*sc, y:n.y+(0*Math.sin(r)+lyy*Math.cos(r))*sc};
      }else if(t.labelTop){
        lp.y=n.y-(t.h/2*sc)+13*sc;
      }
      var attrs={class:"nlabel"+(t.text?" textlabel":""),x:lp.x,y:lp.y,"data-lid":n.id,
        "font-size":n.labelSize||(t.text?19:15),"font-weight":n.bold?700:600};
      if(inBox) attrs["dominant-baseline"]="central";
      var txt=mk("text",attrs,ll);
      txt.textContent=n.label;
    }
  });
}
function renderOverlay(){
  var ov=document.getElementById("overlay"); ov.innerHTML="";
  if(link){
    var n=nodeById(link.from.n);
    if(n){ var p0=portPos(n,link.from.p);
      mk("path",{d:"M"+p0.x+" "+p0.y+" L"+link.cur.x+" "+link.cur.y,
        fill:"none",stroke:KIND[link.kind].color,"stroke-width":2.2,
        "stroke-dasharray":"6 5","pointer-events":"none"},ov); }
  }
  if(marquee){
    var x=Math.min(marquee.x0,marquee.x1), y=Math.min(marquee.y0,marquee.y1);
    var w=Math.abs(marquee.x1-marquee.x0), h=Math.abs(marquee.y1-marquee.y0);
    mk("rect",{class:"marquee",x:x,y:y,width:w,height:h},ov);
  }
}
function renderCanvas(){ applyView(); renderRef(); renderEdges(); renderNodes(); renderOverlay(); }
function renderAll(){ renderDefs(); renderCanvas(); renderPanel();
  var eh=document.getElementById("emptyHint"); if(eh) eh.style.display=state.nodes.length?"none":"flex";
}

/* ============================================================
   对齐 / 层级 / 复制粘贴 / 删除
============================================================ */
function alignNodes(mode){
  var ns=selObjs(); if(ns.length<2) return;
  var xs=ns.map(n=>n.x), ys=ns.map(n=>n.y);
  var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs);
  var minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);
  commit();
  ns.forEach(function(n){
    if(mode==="left")n.x=minX; else if(mode==="hcenter")n.x=(minX+maxX)/2; else if(mode==="right")n.x=maxX;
    if(mode==="top")n.y=minY; else if(mode==="vcenter")n.y=(minY+maxY)/2; else if(mode==="bottom")n.y=maxY;
  });
  if(mode==="hspan"){ var s=ns.slice().sort((a,b)=>a.x-b.x),g=(maxX-minX)/(ns.length-1); s.forEach((n,i)=>n.x=minX+g*i); }
  if(mode==="vspan"){ var s=ns.slice().sort((a,b)=>a.y-b.y),g=(maxY-minY)/(ns.length-1); s.forEach((n,i)=>n.y=minY+g*i); }
  renderAll();
}
function layerNode(id,top){
  var i=state.nodes.findIndex(n=>n.id===id); if(i<0)return;
  var x=state.nodes.splice(i,1)[0]; top?state.nodes.push(x):state.nodes.unshift(x);
}
function copySelection(){
  var ns=selObjs(); if(!ns.length){clipboard=null;return;}
  var ids={}; ns.forEach(n=>ids[n.id]=1);
  var es=state.edges.filter(e=>ids[e.from.n]&&ids[e.to.n]);
  clipboard={nodes:JSON.parse(JSON.stringify(ns)),edges:JSON.parse(JSON.stringify(es))};
}
function pasteClipboard(){
  if(!clipboard)return; commit();
  var idMap={}, ns=[];
  clipboard.nodes.forEach(o=>{ var n=JSON.parse(JSON.stringify(o)); n.id=uid("n"); n.x+=GRID; n.y+=GRID;
    idMap[o.id]=n.id; state.nodes.push(n); ns.push(n); });
  clipboard.edges.forEach(e=>{ var ne=JSON.parse(JSON.stringify(e)); ne.id=uid("e");
    ne.from.n=idMap[e.from.n]; ne.to.n=idMap[e.to.n]; state.edges.push(ne); });
  selNodes=ns.map(n=>n.id); selEdge=null; renderAll();
}
function deleteSelection(){
  if(!selNodes.length&&!selEdge)return; commit();
  if(selNodes.length){ var ids={}; selNodes.forEach(id=>ids[id]=1);
    state.edges=state.edges.filter(e=>!ids[e.from.n]&&!ids[e.to.n]);
    state.nodes=state.nodes.filter(n=>!ids[n.id]); }
  if(selEdge) state.edges=state.edges.filter(e=>e.id!==selEdge);
  selNodes=[]; selEdge=null; renderAll();
}

/* ============================================================
   右侧属性面板
============================================================ */
function renderPanel(){
  var box=document.getElementById("insp");
  var multi=selNodes.length>1;
  if(!selNodes.length&&!selEdge){
    box.innerHTML=
      '<h3>画布设置</h3><div class="sub">未选中任何器件</div>'+
      '<label class="check"><input type="checkbox" id="setLabels" '+(state.settings.labels?"checked":"")+'> 显示器件标注</label>'+
      '<label class="check"><input type="checkbox" id="setGrid" '+(state.settings.grid?"checked":"")+'> 显示点阵网格</label>'+
      '<label class="check"><input type="checkbox" id="setSnap" '+(state.settings.snap?"checked":"")+'> 网格吸附对齐</label>'+
      '<label class="check"><input type="checkbox" id="setRuler" '+(state.settings.ruler?"checked":"")+'> 显示标尺</label>'+
      '<div class="divider"></div>'+
      '<div class="field"><label>默认连线线宽</label><input type="range" id="setLw" min="1.4" max="6" step="0.2" value="'+state.settings.lw+'"></div>'+
      '<div class="field"><label>导出倍率（PNG）</label><select id="setScale">'+
        [2,3,4].map(s=>'<option value="'+s+'" '+(state.settings.scale===s?"selected":"")+'>'+s+'× 高清</option>').join("")+
      '</select></div>'+
      '<div class="divider"></div>'+
      '<div class="kv"><b>快速上手</b><br>点选或拖入器件/框图摆放；按住器件边缘端口拖出连线，顶部切换光路/光纤/气路/电信号/数据/流程；拖框多选，双击改标注，框选后可对齐、置顶置底。</div>'+
      '<button class="ghost" id="fitBtn2">适应全部器件</button>';
    document.getElementById("setLabels").onchange=e=>{state.settings.labels=e.target.checked;renderCanvas();save()};
    document.getElementById("setGrid").onchange=e=>{state.settings.grid=e.target.checked;
      document.getElementById("gridRect").style.display=e.target.checked?"":"none";save()};
    document.getElementById("setSnap").onchange=e=>{state.settings.snap=e.target.checked;save()};
    document.getElementById("setRuler").onchange=e=>{state.settings.ruler=e.target.checked;applyView();save()};
    document.getElementById("setLw").oninput=e=>{state.settings.lw=parseFloat(e.target.value);renderEdges();save()};
    document.getElementById("setScale").onchange=e=>{state.settings.scale=parseInt(e.target.value);save()};
    document.getElementById("fitBtn2").onclick=fitView;
    document.getElementById("gridRect").style.display=state.settings.grid?"":"none";
    return;
  }
  if(selEdge&&!selNodes.length){
    var ed=state.edges.find(x=>x.id===selEdge);
    if(!ed){selEdge=null;return renderPanel();}
    box.innerHTML=
      '<h3>连线</h3><div class="sub">'+ed.from.p+' → '+ed.to.p+'</div>'+
      '<div class="field"><label>类型</label><select id="eKind">'+
        Object.keys(KIND).map(k=>{var nm={beam:"光路",fiber:"光纤",gas:"气路",elec:"电信号",data:"数据",flow:"流程"}[k];
          return '<option value="'+k+'" '+(ed.kind===k?"selected":"")+'>'+nm+'</option>';}).join("")+
      '</select></div>'+
      '<div class="field"><label>线宽</label><input type="range" id="eLw" min="1.2" max="7" step="0.2" value="'+(ed.lw||state.settings.lw)+'"></div>'+
      '<div class="field"><label>颜色</label><div class="colorrow"><input type="color" id="eColor" value="'+edgeColor(ed)+'"><span class="sw">自定义连线颜色</span></div></div>'+
      '<label class="check"><input type="checkbox" id="eArrow" '+(ed.arrow!==false?"checked":"")+'> 末端箭头</label>'+
      '<div class="divider"></div><button class="danger" id="delEdge">删除连线</button>';
    document.getElementById("eKind").onchange=e=>{commit();ed.kind=e.target.value;renderEdges();save()};
    document.getElementById("eLw").oninput=e=>{ed.lw=parseFloat(e.target.value);renderEdges()};
    document.getElementById("eLw").onchange=commit;
    document.getElementById("eColor").oninput=e=>{ed.color=e.target.value;renderEdges()};
    document.getElementById("eColor").onchange=commit;
    document.getElementById("eArrow").onchange=e=>{commit();ed.arrow=e.target.checked;renderEdges()};
    document.getElementById("delEdge").onclick=deleteSelection;
    return;
  }
  var ns=selObjs();
  if(multi){
    box.innerHTML=
      '<h3>多选 '+ns.length+' 个器件</h3><div class="sub">对齐 / 分布 / 层级</div>'+
      '<div class="aligngrid">'+
        '<button data-a="left" title="左对齐">⇤左</button><button data-a="hcenter" title="水平居中">⇼中</button><button data-a="right" title="右对齐">⇥右</button>'+
        '<button data-a="top" title="上对齐">⤒上</button><button data-a="vcenter" title="垂直居中">⇵中</button><button data-a="bottom" title="下对齐">⤓下</button>'+
        '<button data-a="hspan" title="水平等距">⇤⇥等距</button><button data-a="vspan" title="垂直等距">⇵⇵等距</button>'+
      '</div>'+
      '<div class="seg"><button id="front">置顶</button><button id="back">置底</button></div>'+
      '<div class="divider"></div>'+
      '<button class="danger" id="delNode">删除所选（'+ns.length+'）</button>';
    box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>alignNodes(b.dataset.a));
    document.getElementById("front").onclick=()=>{commit();ns.forEach(n=>layerNode(n.id,true));renderAll()};
    document.getElementById("back").onclick=()=>{commit();ns.forEach(n=>layerNode(n.id,false));renderAll()};
    document.getElementById("delNode").onclick=deleteSelection;
    return;
  }
  var n=ns[0], t=TYPES[n.type];
  if(!t){ selNodes=[]; return renderPanel(); }
  box.innerHTML=
    '<h3>'+t.name+'</h3><div class="sub">'+t.en+' · '+n.type+'</div>'+
    '<div class="field"><label>器件标注（如 激光源模块 / 透镜 / 光电探测器）</label>'+
      '<input type="text" id="pLabel" value="'+escAttr(n.label)+'"></div>'+
    '<div class="row2">'+
      '<div class="field"><label>旋转角</label><input type="number" id="pRot" step="15" value="'+(n.rot||0)+'"></div>'+
      '<div class="field"><label>缩放</label><input type="range" id="pScale" min="0.3" max="4" step="0.05" value="'+(n.s||1)+'"></div></div>'+
    '<div class="seg" style="margin-bottom:12px">'+
      '<button id="rL">⟲ -15°</button><button id="rR">+15° ⟳</button><button id="r90">90°</button></div>'+
    '<div class="row2">'+
      '<div class="field"><label>X</label><input type="number" id="pX" value="'+Math.round(n.x)+'"></div>'+
      '<div class="field"><label>Y</label><input type="number" id="pY" value="'+Math.round(n.y)+'"></div></div>'+
    (t.text||t.principle?'':'<div class="field"><label>机身颜色</label><div class="colorrow"><input type="color" id="pFill" value="'+(n.fill||"#aebcc4")+'"><span class="sw">主体填充</span></div></div>')+
    (t.waveform?'<div class="field"><label>波形颜色</label><div class="colorrow"><input type="color" id="pWave" value="'+(n.waveColor||t.wave)+'"><span class="sw">曲线颜色</span></div></div>':'')+
    '<div class="row2">'+
      '<div class="field"><label>标注字号</label><input type="number" id="pSize" min="10" max="28" step="1" value="'+(n.labelSize||(t.text?19:15))+'"></div>'+
      '<div class="field"><label>加粗</label><select id="pBold"><option value="0" '+(n.bold?"":"selected")+'>常规</option><option value="1" '+(n.bold?"selected":"")+'>加粗</option></select></div></div>'+
    '<div class="seg" style="margin:10px 0"><button id="front">置顶</button><button id="back">置底</button></div>'+
    '<button class="danger" id="delNode">删除器件</button>';
  var lab=document.getElementById("pLabel");
  lab.oninput=()=>{n.label=lab.value;renderNodes()}; lab.onchange=commit;
  function rot(v){commit();n.rot=v;renderAll()}
  document.getElementById("pRot").onchange=e=>rot(parseFloat(e.target.value)||0);
  document.getElementById("rL").onclick=()=>rot((n.rot||0)-15);
  document.getElementById("rR").onclick=()=>rot((n.rot||0)+15);
  document.getElementById("r90").onclick=()=>rot((n.rot||0)+90);
  document.getElementById("pScale").oninput=e=>{n.s=parseFloat(e.target.value);renderNodes()};
  document.getElementById("pScale").onchange=commit;
  document.getElementById("pX").onchange=e=>{commit();n.x=snapVal(parseFloat(e.target.value)||0);renderAll()};
  document.getElementById("pY").onchange=e=>{commit();n.y=snapVal(parseFloat(e.target.value)||0);renderAll()};
  var pf=document.getElementById("pFill"); if(pf) pf.oninput=e=>{n.fill=e.target.value;renderNodes()};
  if(pf) pf.onchange=commit;
  var pw=document.getElementById("pWave"); if(pw) pw.oninput=e=>{n.waveColor=e.target.value;renderNodes()};
  if(pw) pw.onchange=commit;
  document.getElementById("pSize").onchange=e=>{commit();n.labelSize=parseInt(e.target.value)||15;renderNodes()};
  document.getElementById("pBold").onchange=e=>{commit();n.bold=e.target.value==="1";renderNodes()};
  document.getElementById("front").onclick=()=>{commit();layerNode(n.id,true);renderAll()};
  document.getElementById("back").onclick=()=>{commit();layerNode(n.id,false);renderAll()};
  document.getElementById("delNode").onclick=deleteSelection;
  setTimeout(()=>{lab.focus();lab.select()},0);
}

/* ============================================================
   器件库 / 添加
============================================================ */
function buildLibrary(){
  var lib=document.getElementById("lib"); lib.innerHTML="";
  CATS.forEach((c,i)=>{ if(i>0) collapsedCats[c]=true; });
  var search=document.createElement("input");
  search.className="libsearch"; search.placeholder="搜索器件…"; search.value=libQuery;
  search.oninput=()=>{libQuery=search.value;renderLibrary()};
  lib.appendChild(search);
  renderLibrary();
  var stage=document.getElementById("stage");
  stage.addEventListener("dragover",e=>e.preventDefault());
  stage.addEventListener("drop",e=>{
    var k=e.dataTransfer.getData("text/type"); if(!k||!TYPES[k])return;
    e.preventDefault(); var p=clientToWorld(e.clientX,e.clientY); addNode(k,p.x,p.y);
  });
}
function renderLibrary(){
  var lib=document.getElementById("lib");
  lib.querySelectorAll(".catgroup").forEach(x=>x.remove());
  var q=libQuery.trim().toLowerCase();
  CATS.forEach(function(cat){
    var list=Object.keys(TYPES).filter(k=>TYPES[k].cat===cat &&
      (!q||TYPES[k].name.toLowerCase().includes(q)||TYPES[k].en.toLowerCase().includes(q)));
    if(!list.length)return;
    var g=document.createElement("div"); g.className="catgroup";
    var isColl=!q && !!collapsedCats[cat];
    var head=document.createElement("button"); head.className="cathead";
    head.innerHTML='<span class="car">'+(isColl?"▸":"▾")+'</span><span class="catt">'+cat+'</span><span class="cnt">'+list.length+'</span>';
    head.onclick=function(){ collapsedCats[cat]=!collapsedCats[cat]; renderLibrary(); };
    g.appendChild(head);
    var body=document.createElement("div"); body.className="catbody"+(isColl?" collapsed":"");
    list.forEach(function(k){
      var t=TYPES[k], iw=t.iw||t.w, ih=t.ih||t.h;
      var vw=Math.max(iw+20,64), vh=Math.max(ih+20,58);
      var vb=(-vw/2)+" "+(-vh/2)+" "+vw+" "+vh;
      var art=t.icon||t.svg;
      var b=document.createElement("button"); b.className="pitem"; b.draggable=true;
      b.innerHTML='<svg viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet">'+(art||
        '<text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#2a3642">T</text>')+
        '</svg><span><span class="nm">'+t.name+'</span><br><span class="en">'+t.en+'</span></span>';
      b.onclick=()=>addNode(k,null,null);
      b.addEventListener("dragstart",e=>e.dataTransfer.setData("text/type",k));
      body.appendChild(b);
    });
    g.appendChild(body);
    lib.appendChild(g);
  });
  if(!lib.querySelector(".pitem")){
    var e=document.createElement("div"); e.className="lib-empty"; e.textContent="无匹配器件"; lib.appendChild(e);
  }
}
function addNode(type,x,y){
  commit();
  if(x==null){ var rc=document.getElementById("stage").getBoundingClientRect();
    var c=clientToWorld(rc.left+rc.width/2,rc.top+rc.height/2);
    x=c.x+(Math.random()*40-20); y=c.y+(Math.random()*40-20); }
  x=snapVal(x); y=snapVal(y);
  var t=TYPES[type];
  var n={id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:(t.text||t.principle||t.box)?(t.label||""):t.name};
  state.nodes.push(n); selNodes=[n.id]; selEdge=null; renderAll(); save();
}

/* ============================================================
   指针交互 / 键盘
============================================================ */
var svg=document.getElementById("stage");
svg.addEventListener("pointerdown",function(e){
  var w=clientToWorld(e.clientX,e.clientY);
  var portEl=e.target.closest?e.target.closest(".port"):null;
  var edgeEl=e.target.closest?e.target.closest(".edge-hit"):null;
  var nodeEl=e.target.closest?e.target.closest(".node"):null;
  if(portEl){
    link={from:{n:portEl.getAttribute("data-nid"),p:portEl.getAttribute("data-side")},cur:w,kind:linkKind};
    document.getElementById("overlay").classList.add("linking");
    svg.setPointerCapture(e.pointerId); e.preventDefault(); return;
  }
  if(edgeEl){ selEdge=edgeEl.getAttribute("data-eid"); selNodes=[]; renderAll(); return; }
  if(nodeEl){
    var id=nodeEl.getAttribute("data-id");
    if(e.shiftKey){ var i=selNodes.indexOf(id); i>=0?selNodes.splice(i,1):selNodes.push(id); }
    else if(selNodes.indexOf(id)<0) selNodes=[id];
    var base=nodeById(id);
    drag={base:id, dx:w.x-base.x, dy:w.y-base.y,
      offs:selNodes.map(x=>{var o=nodeById(x);return o?{id:x,x:o.x,y:o.y}:null}).filter(Boolean), moved:false};
    svg.setPointerCapture(e.pointerId); return;
  }
  selNodes=[]; selEdge=null;
  if(e.button===1||spaceDown){
    pan={sx:e.clientX,sy:e.clientY,ox:view.x,oy:view.y};
    svg.classList.add("pan"); svg.setPointerCapture(e.pointerId); e.preventDefault(); return;
  }
  marquee={x0:w.x,y0:w.y,x1:w.x,y1:w.y};
});
window.addEventListener("pointermove",function(e){
  if(pan){
    view.x=pan.ox+(e.clientX-pan.sx); view.y=pan.oy+(e.clientY-pan.sy); applyView(); return;
  }
  if(drag){
    var w=clientToWorld(e.clientX,e.clientY), base=nodeById(drag.base);
    if(base){
      var nx=snapVal(w.x-drag.dx), ny=snapVal(w.y-drag.dy), ddx=nx-base.x, ddy=ny-base.y;
      drag.offs.forEach(o=>{var oN=nodeById(o.id); if(oN){oN.x=snapVal(o.x+ddx); oN.y=snapVal(o.y+ddy);}});
      base.x=nx; base.y=ny; drag.moved=true; renderNodes(); renderEdges();
    }
  }else if(link){
    link.cur=clientToWorld(e.clientX,e.clientY); renderOverlay();
  }else if(marquee){
    var w2=clientToWorld(e.clientX,e.clientY); marquee.x1=w2.x; marquee.y1=w2.y; renderOverlay();
  }
});
window.addEventListener("pointerup",function(e){
  if(pan){ pan=null; svg.classList.remove("pan"); return; }
  if(drag){ if(drag.moved){commit();renderPanel();} drag=null; }
  if(link){
    var el=document.elementFromPoint(e.clientX,e.clientY);
    var pe=el&&el.closest?el.closest(".port"):null;
    if(pe){
      var tn=pe.getAttribute("data-nid"), tp=pe.getAttribute("data-side");
      if(tn!==link.from.n||tp!==link.from.p){
        var dup=state.edges.some(ed=>
          (ed.from.n===link.from.n&&ed.from.p===link.from.p&&ed.to.n===tn&&ed.to.p===tp)||
          (ed.to.n===link.from.n&&ed.to.p===link.from.p&&ed.from.n===tn&&ed.from.p===tp));
        if(!dup){ commit();
          state.edges.push({id:uid("e"),from:{n:link.from.n,p:link.from.p},to:{n:tn,p:tp},
            kind:link.kind,lw:state.settings.lw,arrow:true}); save(); }
      }
    }
    link=null; document.getElementById("overlay").classList.remove("linking"); renderAll();
  }
  if(marquee){
    var x0=Math.min(marquee.x0,marquee.x1),x1=Math.max(marquee.x0,marquee.x1);
    var y0=Math.min(marquee.y0,marquee.y1),y1=Math.max(marquee.y0,marquee.y1);
    if(Math.abs(x1-x0)>4||Math.abs(y1-y0)>4){
      selNodes=state.nodes.filter(n=>{var t=TYPES[n.type],hx=t.w/2*n.s,hy=t.h/2*n.s;
        return n.x+hx>x0&&n.x-hx<x1&&n.y+hy>y0&&n.y-hy<y1;}).map(n=>n.id);
    }
    marquee=null; renderAll();
  }
});
svg.addEventListener("contextmenu",e=>e.preventDefault());
svg.addEventListener("dblclick",function(e){
  var ne=e.target.closest?e.target.closest(".node"):null;
  if(ne){ selNodes=[ne.getAttribute("data-id")]; selEdge=null; renderAll();
    var inp=document.getElementById("pLabel"); if(inp)inp.focus(),inp.select(); }
});
svg.addEventListener("wheel",function(e){
  e.preventDefault();
  var factor=e.deltaY<0?1.12:1/1.12, rect=svg.getBoundingClientRect();
  var mx=e.clientX-rect.left, my=e.clientY-rect.top;
  var wx=(mx-view.x)/view.k, wy=(my-view.y)/view.k;
  view.k=Math.max(.12,Math.min(8,view.k*factor));
  view.x=mx-wx*view.k; view.y=my-wy*view.k; applyView();
},{passive:false});

window.addEventListener("keydown",function(e){
  var tag=(e.target.tagName||"").toLowerCase();
  if(tag==="input"||tag==="select"||tag==="textarea")return;
  var mod=e.ctrlKey||e.metaKey, k=e.key.toLowerCase();
  if(e.key===" "){spaceDown=true;e.preventDefault();return;}
  if(mod&&k==="z"&&e.shiftKey){e.preventDefault();redo();return;}
  if(mod&&k==="y"){e.preventDefault();redo();return;}
  if(mod&&k==="z"){e.preventDefault();undo();return;}
  if(mod&&k==="c"){e.preventDefault();copySelection();return;}
  if(mod&&k==="x"){e.preventDefault();copySelection();deleteSelection();return;}
  if(mod&&k==="v"){e.preventDefault();pasteClipboard();return;}
  if(e.key==="Delete"||e.key==="Backspace"){deleteSelection();return;}
  if(e.key==="r"||e.key==="R"){
    if(selNodes.length){commit();selObjs().forEach(n=>n.rot=(n.rot||0)+15);renderAll();}
  }
  if(e.key==="Escape"){selNodes=[];selEdge=null;link=null;renderAll();}
  if(k==="v")setTool("select");
  if(k==="c"&&!mod)setTool("link");
});
window.addEventListener("keyup",function(e){ if(e.key===" ")spaceDown=false; });

/* ============================================================
   工具栏 / 视图
============================================================ */
function setTool(t){
  tool=t;
  document.getElementById("toolSelect").classList.toggle("active",t==="select");
  document.getElementById("toolLink").classList.toggle("active",t==="link");
  var stg=document.getElementById("stage");
  stg.style.cursor=t==="link"?"crosshair":"default";
  stg.classList.toggle("linkmode",t==="link");
}
document.getElementById("toolSelect").onclick=()=>setTool("select");
document.getElementById("toolLink").onclick=()=>setTool("link");
function syncKindDot(){ var d=document.getElementById("kindDot"); if(d) d.style.background=KIND[linkKind].color; }
document.getElementById("linkKind").onchange=e=>{linkKind=e.target.value;syncKindDot();};
document.getElementById("undoBtn").onclick=undo;
document.getElementById("redoBtn").onclick=redo;
document.getElementById("zoomIn").onclick=()=>zoomAt(1.2);
document.getElementById("zoomOut").onclick=()=>zoomAt(1/1.2);
document.getElementById("zoomFit").onclick=fitView;
function zoomAt(f){
  var rect=svg.getBoundingClientRect(), cx=rect.width/2, cy=rect.height/2;
  var wx=(cx-view.x)/view.k, wy=(cy-view.y)/view.k;
  view.k=Math.max(.12,Math.min(8,view.k*f));
  view.x=cx-wx*view.k; view.y=cy-wy*view.k; applyView();
}
function contentBBox(){
  var minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  state.nodes.forEach(function(n){
    var t=TYPES[n.type],sc=n.s||1,r=(n.rot||0)*Math.PI/180;
    var hw=t.w/2*sc,hh=t.h/2*sc;
    [[-hw,-hh],[hw,-hh],[-hw,hh],[hw,hh]].forEach(c=>{
      var x=n.x+c[0]*Math.cos(r)-c[1]*Math.sin(r);
      var y=n.y+c[0]*Math.sin(r)+c[1]*Math.cos(r);
      minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
    });
    if(n.label)maxY+=22*sc;
  });
  if(!isFinite(minX))return {x:-400,y:-200,w:800,h:400};
  return {x:minX-50,y:minY-40,w:maxX-minX+100,h:maxY-minY+90};
}
function fitView(){
  var bb=contentBBox(), rect=svg.getBoundingClientRect();
  var k=Math.min(rect.width/bb.w,rect.height/bb.h,2.2)*.96;
  view.k=Math.max(.12,k);
  view.x=rect.width/2-(bb.x+bb.w/2)*view.k;
  view.y=rect.height/2-(bb.y+bb.h/2)*view.k;
  applyView();
}

/* ---------- 参考底图 ---------- */
document.getElementById("refBtn").onclick=()=>document.getElementById("refFile").click();
document.getElementById("refFile").onchange=e=>{
  var f=e.target.files[0]; if(!f)return;
  var rd=new FileReader();
  rd.onload=()=>{refImg={data:rd.result,opacity:.45,locked:true,name:f.name};
    document.getElementById("refOpacity").value=.45;
    document.getElementById("refLock").checked=true; renderRef();};
  rd.readAsDataURL(f);
};
document.getElementById("refOpacity").oninput=e=>{if(refImg){refImg.opacity=parseFloat(e.target.value);renderRef()}};
document.getElementById("refLock").onchange=e=>{if(refImg){refImg.locked=e.target.checked;renderRef()}};
document.getElementById("refRemove").onclick=()=>{refImg=null;renderRef()};

/* ---------- 模板 / 清空 ---------- */

function loadTemplate(name){
  var t=TEMPLATES[name]; if(!t)return;
  var NM={tdlas:"TDLAS",lites:"LITES","tdlas-principle":"TDLAS 原理","lites-principle":"LITES 原理",flow:"技术路线图"};
  var nm=NM[name]||name;
  if(state.nodes.length&&!confirm("载入 "+nm+" 模板将替换当前画布，确定？")){tplSelect.value=currentTpl;return;}
  commit(); var d=t(); state.nodes=d.nodes; state.edges=d.edges; purgeEdges();
  currentTpl=name; selNodes=[];selEdge=null;renderAll();setTimeout(fitView,30);save();
}
var tplSelect=document.getElementById("tplSelect");
tplSelect.onchange=function(){loadTemplate(this.value)};
document.getElementById("clearBtn").onclick=function(){
  if(!confirm("清空全部器件与连线？"))return;
  commit(); state.nodes=[];state.edges=[];selNodes=[];selEdge=null;renderAll();save();
};

/* ---------- 工程存取 ---------- */
document.getElementById("saveJson").onclick=function(){
  var blob=new Blob([JSON.stringify({nodes:state.nodes,edges:state.edges,settings:state.settings},null,2)],{type:"application/json"});
  download(blob,"LightPath2D-project_"+stamp()+".json");
};
document.getElementById("openJson").onclick=()=>document.getElementById("jsonFile").click();
document.getElementById("jsonFile").onchange=function(e){
  var f=e.target.files[0];if(!f)return; var rd=new FileReader();
  rd.onload=function(){try{var d=JSON.parse(rd.result);
    commit();state.nodes=d.nodes||[];state.edges=d.edges||[];
    if(d.settings)state.settings=Object.assign(state.settings,d.settings);
    purgeEdges(); selNodes=[];selEdge=null;renderAll();setTimeout(fitView,30);save();
  }catch(err){alert("工程文件解析失败："+err.message)}};
  rd.readAsText(f);
};
function stamp(){var d=new Date(),p=x=>String(x).padStart(2,"0");
  return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"_"+p(d.getHours())+p(d.getMinutes())}
function download(blob,name){
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),400);a.remove();
}

/* ---------- 导出 SVG / PNG ---------- */
function buildExportNode(includeRef){
  var bb=contentBBox(), clone=svg.cloneNode(true);
  clone.querySelectorAll(".port,.selbox,.edge-hit,#overlay,#gridRect,.hitrect,.marquee")
    .forEach(n=>n.remove());
  clone.querySelectorAll(".edge.sel,.node.sel").forEach(n=>n.classList.remove("sel"));
  if(!includeRef){var rl=clone.querySelector("#refLayer"); if(rl)rl.innerHTML="";}
  clone.setAttribute("xmlns",SVGNS);
  clone.setAttribute("viewBox",bb.x+" "+bb.y+" "+bb.w+" "+bb.h);
  clone.setAttribute("width",Math.round(bb.w)); clone.setAttribute("height",Math.round(bb.h));
  clone.querySelector("#viewport").removeAttribute("transform");
  var bg=mk("rect",{x:bb.x,y:bb.y,width:bb.w,height:bb.h,fill:"#ffffff"});
  clone.insertBefore(bg,clone.firstChild);
  var st=document.createElementNS(SVGNS,"style");
  st.textContent='text{font-family:"Microsoft YaHei","SimHei",sans-serif}'+
    '.edge-main,.edge-glow{fill:none;stroke-linecap:round;stroke-linejoin:round}';
  clone.insertBefore(st,clone.firstChild);
  return {node:clone,bb:bb};
}
function svgText(clone){return new XMLSerializer().serializeToString(clone)}
document.getElementById("exportSvg").onclick=function(){
  var ex=buildExportNode(false);
  var blob=new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n'+svgText(ex.node)],{type:"image/svg+xml;charset=utf-8"});
  download(blob,"LightPath2D_"+stamp()+".svg");
};
document.getElementById("exportPng").onclick=function(){
  var ex=buildExportNode(false), scale=state.settings.scale||3, txt=svgText(ex.node), bb=ex.bb;
  var url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(txt), img=new Image();
  img.onload=function(){
    var cv=document.createElement("canvas");
    cv.width=Math.round(bb.w*scale); cv.height=Math.round(bb.h*scale);
    var ctx=cv.getContext("2d"); ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,cv.height);
    ctx.drawImage(img,0,0,cv.width,cv.height);
    cv.toBlob(b=>download(b,"LightPath2D_"+stamp()+"_"+scale+"x.png"),"image/png");
  };
  img.onerror=()=>alert("PNG 导出失败，可改用 SVG 导出");
  img.src=url;
};

/* ---------- 启动 ---------- */
buildLibrary();
renderDefs();
if(!load()){var d=tdlasTemplate();state.nodes=d.nodes;state.edges=d.edges;}
renderAll();
syncKindDot();
fitView();
setTimeout(fitView,60);
window.addEventListener("resize",applyView);
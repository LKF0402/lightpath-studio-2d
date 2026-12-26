// 默认案例模板：TDLAS / LITES 节点与连线。依赖全局 uid（app.js 定义）。

function tdlasTemplate(){
  var N=function(type,x,y,label){return {id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:label}};
  var laser=N("laser",-336,-60,"激光源模块"), l1=N("lens",-168,-60,"透镜"), cell=N("cell",24,-60,"长光程气体池"),
      l2=N("lens",192,-60,"透镜"), pd=N("detector",360,-60,"光电探测器"),
      drv=N("module",-336,132,"通用机箱模块"), tia=N("tia",120,132,"跨阻放大器"),
      lock=N("lockin",288,132,"锁相/采集机箱"), pc=N("pc",456,132,"计算机"),
      cyl=N("cylinder",-336,-192,"气瓶"), mfc=N("mfc",-168,-192,"质量流量计"), pump=N("pump",24,-192,"真空泵");
  var nodes=[laser,l1,cell,l2,pd,drv,tia,lock,pc,cyl,mfc,pump];
  var E=(f,fp,t,tp,kind)=>({id:uid("e"),from:{n:f.id,p:fp},to:{n:t.id,p:tp},kind:kind,lw:2.6,arrow:true});
  var edges=[E(laser,"e",l1,"w","beam"),E(l1,"e",cell,"w","beam"),E(cell,"e",l2,"w","beam"),
    E(l2,"e",pd,"w","beam"),
    E(drv,"e",laser,"s","elec"),E(pd,"s",tia,"w","elec"),E(tia,"e",lock,"w","elec"),
    E(lock,"e",pc,"w","data"),
    E(cyl,"e",mfc,"w","gas"),E(mfc,"e",cell,"n","gas"),E(cell,"s",pump,"w","gas")];
  return {nodes:nodes,edges:edges};
}
function litesTemplate(){
  var N=function(type,x,y,label){return {id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:label}};
  var laser=N("laser",-336,-60,"激光源模块"), l1=N("lens",-168,-60,"透镜"), cell=N("cell",24,-60,"长光程气体池"),
      l2=N("lens",192,-60,"透镜"), qtf=N("qtf",360,-60,"石英音叉 QTF"),
      drv=N("module",-336,132,"通用机箱模块"), tia=N("tia",120,132,"跨阻放大器"),
      lock=N("lockin",288,132,"锁相/采集机箱"), pc=N("pc",456,132,"计算机");
  var nodes=[laser,l1,cell,l2,qtf,drv,tia,lock,pc];
  var E=(f,fp,t,tp,kind)=>({id:uid("e"),from:{n:f.id,p:fp},to:{n:t.id,p:tp},kind:kind,lw:2.6,arrow:true});
  var edges=[E(laser,"e",l1,"w","beam"),E(l1,"e",cell,"w","beam"),E(cell,"e",l2,"w","beam"),
    E(l2,"e",qtf,"w","beam"),
    E(drv,"e",laser,"s","elec"),E(qtf,"s",tia,"w","elec"),E(tia,"e",lock,"w","data"),
    E(lock,"e",pc,"w","data")];
  return {nodes:nodes,edges:edges};
}
function tdlasPrinciple(){
  var N=function(type,x,y,label){return {id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:label||""}};
  var nodes=[
    N("pbox",-520,-150,"波长调制"), N("pbox",-120,-150,"气体吸收"), N("pbox",300,-150,"谐波检测"),
    N("wfSine",-520,-50), N("wfAbs",-120,-50), N("wf2f",300,-50),
    N("laser",-520,120,"激光源模块"), N("cell",-120,120,"长光程气体池"), N("detector",300,120,"光电探测器"),
    N("lockin",300,250,"锁相/采集机箱")
  ];
  var E=(f,fp,t,tp,kind)=>({id:uid("e"),from:{n:f.id,p:fp},to:{n:t.id,p:tp},kind:kind,lw:2.6,arrow:true});
  var laser=nodes[6], cell=nodes[7], pd=nodes[8], lock=nodes[9];
  var edges=[E(laser,"e",cell,"w","beam"),E(cell,"e",pd,"w","beam"),E(pd,"s",lock,"w","elec")];
  return {nodes:nodes,edges:edges};
}
function litesPrinciple(){
  var N=function(type,x,y,label){return {id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:label||""}};
  var nodes=[
    N("pbox",-560,-150,"调制激光"), N("pbox",-200,-150,"分子吸收"), N("pbox",160,-150,"热弹性波"), N("pbox",480,-150,"QTF 振动"),
    N("laser",-560,110,"激光源模块"), N("cell",-200,110,"长光程气体池"), N("hotspot",-200,110),
    N("qtf",200,110,"石英音叉 QTF"), N("lockin",480,230,"锁相/采集机箱")
  ];
  var E=(f,fp,t,tp,kind)=>({id:uid("e"),from:{n:f.id,p:fp},to:{n:t.id,p:tp},kind:kind,lw:2.6,arrow:true});
  var laser=nodes[4], cell=nodes[5], qtf=nodes[7], lock=nodes[8];
  var edges=[E(laser,"e",cell,"w","beam"),E(cell,"e",qtf,"w","beam"),E(qtf,"s",lock,"w","data")];
  return {nodes:nodes,edges:edges};
}
/* ---------- 技术路线图 / 流程图演示 ---------- */
function flowDemo(){
  var N=function(type,x,y,label){return {id:uid("n"),type:type,x:x,y:y,rot:0,s:1,label:label}};
  var start=N("flowStart",-300,-60,"开始"),
      s1=N("flowProc",-100,-60,"文献调研"),
      s2=N("flowProc",100,-60,"仿真建模"),
      d=N("flowDecide",300,-60,"可行?"),
      s3=N("flowProc",100,132,"实验验证"),
      doc=N("flowDoc",300,132,"结论与论文");
  var grp={id:uid("n"),type:"flowGroup",x:200,y:110,rot:0,s:1.5,label:"方案迭代"};
  var nodes=[grp,start,s1,s2,d,s3,doc];
  var E=(f,fp,t,tp,kind)=>({id:uid("e"),from:{n:f.id,p:fp},to:{n:t.id,p:tp},kind:kind,lw:2.6,arrow:true});
  var edges=[E(start,"e",s1,"w","flow"),E(s1,"e",s2,"w","flow"),E(s2,"e",d,"w","flow"),
    E(d,"s",s3,"n","flow"),E(s3,"e",doc,"w","flow")];
  return {nodes:nodes,edges:edges};
}
var TEMPLATES={tdlas:tdlasTemplate,lites:litesTemplate,
  "tdlas-principle":tdlasPrinciple,"lites-principle":litesPrinciple,flow:flowDemo}, currentTpl="tdlas";
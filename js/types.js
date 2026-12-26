// 器件符号库：TYPES（外形 SVG）+ CATS（分类）。全局变量，由 app.js 使用。

var TYPES={
  laser:{cat:"光源/电子学",name:"激光源模块",en:"Laser",w:96,h:46,ports:["e","w","s"],label:"ICL",
    svg:'<ellipse cx="0" cy="25" rx="40" ry="5" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-48,-23 48,-23 55,-28 -41,-28" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="48,-23 55,-28 55,18 48,23" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-48" y="-23" width="96" height="46" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.3"/>'+
         '<rect x="-48" y="-23" width="5" height="46" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-48" y="11" width="96" height="12" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-42" cy="-17" r="1.2" fill="#56666f"/><circle cx="42" cy="-17" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-39" y="-13" width="30" height="26" rx="3" fill="url(#g-panel)" stroke="#000" stroke-opacity=".45"/>'+
         '<circle cx="-33" cy="-6" r="2.4" fill="#d84a3a"/><circle cx="-33" cy="5" r="2.4" fill="#3f9d63"/>'+
         '<rect x="-24" y="-9" width="6" height="6" rx="1" fill="#c2cfd6"/><rect x="-15" y="-9" width="6" height="6" rx="1" fill="#c2cfd6"/>'+
         '<line x1="-24" y1="2" x2="-12" y2="2" stroke="#6f8089" stroke-width="1.5"/><line x1="-24" y1="6" x2="-16" y2="6" stroke="#6f8089" stroke-width="1.5"/>'+
         '<rect x="28" y="-13" width="12" height="26" rx="2" fill="url(#g-metal-dark)"/>'+
         '<circle cx="45" cy="0" r="7" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.1"/>'+
         '<circle cx="45" cy="0" r="4.6" fill="#e0531f" stroke="#9c3a14" stroke-width="1"/>'+
         '<circle cx="43.6" cy="-1.4" r="1.4" fill="#ffb59a" opacity=".85"/>'+
         '<rect x="-39" y="10" width="14" height="5" rx="1" fill="#56666f" opacity=".35"/>'},
  module:{cat:"光源/电子学",name:"通用机箱模块",en:"Module",w:96,h:46,ports:["e","w"],label:"Driver",
    svg:'<ellipse cx="0" cy="25" rx="40" ry="5" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-48,-23 48,-23 55,-28 -41,-28" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="48,-23 55,-28 55,18 48,23" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-48" y="-23" width="96" height="46" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.3"/>'+
         '<rect x="-48" y="-23" width="5" height="46" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-48" y="11" width="96" height="12" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-42" cy="-17" r="1.2" fill="#56666f"/><circle cx="42" cy="-17" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-39" y="-13" width="26" height="26" rx="3" fill="url(#g-panel)" stroke="#000" stroke-opacity=".45"/>'+
         '<rect x="-35" y="-8" width="6" height="6" rx="1" fill="#c2cfd6"/><rect x="-25" y="-8" width="6" height="6" rx="1" fill="#c2cfd6"/>'+
         '<rect x="-35" y="3" width="6" height="6" rx="1" fill="#c2cfd6"/><rect x="-25" y="3" width="6" height="6" rx="1" fill="#c2cfd6"/>'+
         '<rect x="-4" y="-10" width="40" height="3" rx="1.5" fill="#56666f" opacity=".55"/>'+
         '<rect x="-4" y="-4" width="40" height="3" rx="1.5" fill="#56666f" opacity=".55"/>'+
         '<rect x="-4" y="2" width="40" height="3" rx="1.5" fill="#56666f" opacity=".55"/>'+
         '<rect x="-4" y="8" width="40" height="3" rx="1.5" fill="#56666f" opacity=".55"/>'+
         '<rect x="-39" y="10" width="14" height="5" rx="1" fill="#56666f" opacity=".35"/>'},
  lockin:{cat:"光源/电子学",name:"锁相/采集机箱",en:"Lock-in / DAQ",w:100,h:54,ports:["w","e"],label:"Lock-in",
    svg:'<ellipse cx="0" cy="29" rx="42" ry="5" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-50,-27 50,-27 57,-32 -43,-32" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="50,-27 57,-32 57,22 50,27" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-50" y="-27" width="100" height="54" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.3"/>'+
         '<rect x="-50" y="-27" width="5" height="54" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-50" y="13" width="100" height="14" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-44" cy="-21" r="1.2" fill="#56666f"/><circle cx="44" cy="-21" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-42" y="-18" width="50" height="26" rx="3" fill="url(#g-panel)" stroke="#000" stroke-opacity=".45"/>'+
         '<polyline points="-38,-5 -31,-5 -27,-12 -21,6 -15,-11 -9,-5 -2,-5" fill="none" stroke="#57e0a0" stroke-width="1.7"/>'+
         '<circle cx="22" cy="-6" r="7.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.1"/>'+
         '<circle cx="22" cy="-6" r="5.4" fill="#93a3ab" stroke="#33424a" stroke-width="1"/><circle cx="22" cy="-6" r="2.2" fill="#33424a"/>'+
         '<line x1="22" y1="-12" x2="22" y2="-9" stroke="#33424a" stroke-width="1.2"/>'+
         '<circle cx="38" cy="-6" r="7.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.1"/>'+
         '<circle cx="38" cy="-6" r="5.4" fill="#93a3ab" stroke="#33424a" stroke-width="1"/><circle cx="38" cy="-6" r="2.2" fill="#33424a"/>'+
         '<line x1="38" y1="-12" x2="38" y2="-9" stroke="#33424a" stroke-width="1.2"/>'+
         '<circle cx="-34" cy="15" r="3" fill="#d84a3a" stroke="#7a2018" stroke-width="1"/><circle cx="-24" cy="15" r="3" fill="#26363f" stroke="#000" stroke-width="1"/>'+
         '<rect x="-14" y="13" width="34" height="4" rx="1" fill="#56666f" opacity=".4"/>'},
  mirror:{cat:"光学元件",name:"反射镜",en:"Mirror",w:52,h:52,ports:["w","e","n","s"],label:"M",
    svg:'<ellipse cx="0" cy="25" rx="18" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<path d="M-14 22 L14 22 L0 11 Z" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect x="-2.5" y="2" width="5" height="10" fill="#56666f"/>'+
         '<g transform="rotate(45)"><circle cx="0" cy="0" r="16" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.2"/>'+
         '<circle cx="0" cy="0" r="12.5" fill="url(#g-metal)" stroke="#7fb6c9" stroke-width="1"/>'+
         '<circle cx="0" cy="0" r="9" fill="url(#g-lens)" opacity=".55"/>'+
         '<ellipse cx="-4" cy="-4" rx="4" ry="2.6" fill="#fff" opacity=".75"/>'+
         '<rect x="-17" y="-2.5" width="4.5" height="5" fill="#2b3a42"/><rect x="12.5" y="-2.5" width="4.5" height="5" fill="#2b3a42"/></g>'},
  lens:{cat:"光学元件",name:"透镜",en:"Lens",w:40,h:54,ports:["w","e"],label:"L",
    svg:'<ellipse cx="0" cy="26" rx="15" ry="4" fill="#1f2d33" opacity=".14"/>'+
         '<path d="M0 -25 C14 -15 14 15 0 25 C-14 15 -14 -15 0 -25 Z" fill="url(#g-lens)" stroke="#5fa8bf" stroke-width="1.3"/>'+
         '<path d="M-5 -20 C3 -11 3 11 -5 20" fill="none" stroke="#fff" stroke-width="1.8" opacity=".9"/>'+
         '<path d="M6 -18 C10 -8 10 8 6 18" fill="none" stroke="#7db9cd" stroke-width="1" opacity=".6"/>'+
         '<line x1="0" y1="-24" x2="0" y2="24" stroke="#5fa8bf" stroke-width=".8" opacity=".5"/>'},
  dm:{cat:"光学元件",name:"二向色/分束镜",en:"DM / BS",w:52,h:52,ports:["w","e","n","s"],label:"DM",
    svg:'<ellipse cx="0" cy="25" rx="18" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<g transform="rotate(45)"><rect x="-7" y="-23" width="14" height="46" rx="2" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1.1"/>'+
         '<line x1="-7" y1="-8" x2="7" y2="-8" stroke="#4a90a8" stroke-width="2.2"/>'+
         '<line x1="-7" y1="8" x2="7" y2="8" stroke="#e0a24a" stroke-width="2.2"/>'+
         '<ellipse cx="-2" cy="-14" rx="2.4" ry="4" fill="#fff" opacity=".65"/></g>'+
         '<path d="M-11 22 L11 22 L0 13 Z" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'},
  waveplate:{cat:"光学元件",name:"波片",en:"Waveplate",w:40,h:54,ports:["w","e"],label:"WP",
    svg:'<ellipse cx="0" cy="26" rx="14" ry="4" fill="#1f2d33" opacity=".14"/>'+
         '<rect x="-2" y="16" width="4" height="8" fill="#8b99a2"/>'+
         '<ellipse cx="0" cy="0" rx="12" ry="25" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.2"/>'+
         '<ellipse cx="0" cy="0" rx="9" ry="21" fill="url(#g-glass)" stroke="#7fb6c9" stroke-width="1"/>'+
         '<ellipse cx="0" cy="0" rx="4.5" ry="15" fill="#cfeaf2" fill-opacity=".55"/>'+
         '<ellipse cx="-2.5" cy="-6" rx="2.2" ry="6" fill="#fff" opacity=".65"/>'},
  fiber:{cat:"光学元件",name:"光纤法兰",en:"Fiber",w:58,h:34,ports:["w","e"],label:"Fiber",
    svg:'<ellipse cx="0" cy="18" rx="24" ry="4" fill="#1f2d33" opacity=".15"/>'+
         '<rect x="-27" y="-12" width="18" height="24" rx="3" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<rect x="9" y="-12" width="18" height="24" rx="3" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<circle cx="-18" cy="0" r="5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="-18" cy="0" r="3.2" fill="url(#g-panel)"/><circle cx="-18" cy="0" r="1.5" fill="#e6c97e"/>'+
         '<circle cx="18" cy="0" r="5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="18" cy="0" r="3.2" fill="url(#g-panel)"/><circle cx="18" cy="0" r="1.5" fill="#e6c97e"/>'+
         '<path d="M-9 0 C-3 -12 3 12 9 0" fill="none" stroke="#d9a514" stroke-width="3"/>'},
  cell:{cat:"气体/探测",name:"长光程气体池",en:"Gas cell",w:176,h:48,ports:["w","e","n","s"],label:"Gas cell",
    svg:'<ellipse cx="0" cy="22" rx="80" ry="5" fill="#1f2d33" opacity=".14"/>'+
         '<rect x="-86" y="-16" width="172" height="32" rx="7" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<rect x="-70" y="-11" width="140" height="22" rx="6" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<rect x="-70" y="-11" width="140" height="7" rx="6" fill="#fff" opacity=".45"/>'+
         '<line x1="-60" y1="0" x2="60" y2="0" stroke="#5fa8bf" stroke-width="1.5" stroke-dasharray="5 5"/>'+
         '<rect x="-86" y="-18" width="13" height="36" rx="2.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect x="73" y="-18" width="13" height="36" rx="2.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect x="-99" y="-7" width="13" height="14" rx="2" fill="url(#g-metal)" stroke="#56666f" stroke-width="1"/>'+
         '<rect x="86" y="-7" width="13" height="14" rx="2" fill="url(#g-brass)" stroke="#9c7a34" stroke-width="1"/>'+
         '<rect x="-30" y="-20" width="8" height="6" rx="1.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".8"/>'+
         '<rect x="22" y="-20" width="8" height="6" rx="1.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".8"/>'},
  qtf:{cat:"气体/探测",name:"石英音叉 QTF",en:"QTF",w:52,h:78,ports:["w","s","e"],label:"QTF",
    svg:'<ellipse cx="0" cy="37" rx="16" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<line x1="-6" y1="27" x2="-6" y2="36" stroke="#33424a" stroke-width="2.6"/>'+
         '<line x1="6" y1="27" x2="6" y2="36" stroke="#33424a" stroke-width="2.6"/>'+
         '<rect data-body x="-14" y="13" width="28" height="15" rx="3" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<path d="M-5.5 15 L-5.5 -24 M5.5 15 L5.5 -24 M-5.5 15 Q0 21 5.5 15" fill="none" stroke="url(#g-brass)" stroke-width="4" stroke-linecap="round"/>'+
         '<line x1="-5.5" y1="-19" x2="-5.5" y2="9" stroke="#f6e2ac" stroke-width="1.2"/>'+
         '<line x1="5.5" y1="-19" x2="5.5" y2="9" stroke="#f6e2ac" stroke-width="1.2"/>'+
         '<circle cx="-5.5" cy="-24" r="2.2" fill="#ecc97e"/><circle cx="5.5" cy="-24" r="2.2" fill="#ecc97e"/>'+
         '<rect x="-8.5" y="-8" width="6" height="2.4" rx="1" fill="#8a6a24"/><rect x="2.5" y="-8" width="6" height="2.4" rx="1" fill="#8a6a24"/>'},
  detector:{cat:"气体/探测",name:"光电探测器",en:"Detector",w:52,h:54,ports:["w","e","s"],label:"PD",
    svg:'<ellipse cx="0" cy="29" rx="18" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-26,-27 26,-27 32,-31 -20,-31" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="26,-27 32,-31 32,23 26,27" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-26" y="-27" width="52" height="54" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-26" y="-27" width="5" height="54" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-26" y="13" width="52" height="10" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-19" cy="-21" r="1.2" fill="#56666f"/><circle cx="19" cy="-21" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-12" y="-18" width="24" height="6" rx="1.5" fill="url(#g-metal-dark)"/>'+
         '<circle cx="0" cy="-5" r="12" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.2"/>'+
         '<circle cx="0" cy="-5" r="9.5" fill="url(#g-metal)" stroke="#56666f" stroke-width="1"/>'+
         '<circle cx="0" cy="-5" r="7" fill="url(#g-metal-dark)"/>'+
         '<circle cx="0" cy="-5" r="5.4" fill="url(#g-lenscap)"/>'+
         '<circle cx="0" cy="-5" r="3.2" fill="#57e0a0" opacity=".55"/>'+
         '<ellipse cx="-2.4" cy="-8" rx="2.4" ry="1.5" fill="#fff" opacity=".42"/>'+
         '<rect x="-13" y="10" width="10" height="5" rx="1" fill="#56666f" opacity=".35"/>'+
         '<line x1="-8" y1="21" x2="-8" y2="29" stroke="#33424a" stroke-width="2.4"/>'+
         '<line x1="8" y1="21" x2="8" y2="29" stroke="#33424a" stroke-width="2.4"/>'},
  camera:{cat:"气体/探测",name:"相机 / CCD",en:"Camera",w:66,h:50,ports:["w","e"],label:"CCD",
    svg:'<ellipse cx="0" cy="27" rx="29" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-31,-17 31,-17 37,-21 -25,-21" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="31,-17 37,-21 37,19 31,23" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-31" y="-17" width="62" height="34" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-31" y="-17" width="5" height="34" fill="#ffffff" opacity=".18"/>'+
         '<circle cx="-26" cy="-12" r="1.2" fill="#56666f"/><circle cx="-26" cy="12" r="1.2" fill="#56666f"/>'+
         '<rect x="-31" y="-7" width="8" height="14" fill="#8b99a2" opacity=".7"/>'+
         '<rect x="10" y="-11" width="15" height="22" rx="2.5" fill="url(#g-metal-dark)"/>'+
         '<circle cx="20" cy="0" r="10" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.2"/>'+
         '<circle cx="20" cy="0" r="7.5" fill="url(#g-metal)" stroke="#56666f" stroke-width="1"/>'+
         '<circle cx="20" cy="0" r="5.4" fill="url(#g-lenscap)"/>'+
         '<circle cx="20" cy="0" r="3.2" fill="#7fb6c9" opacity=".85"/>'+
         '<ellipse cx="17.6" cy="-3" rx="2.2" ry="1.4" fill="#fff" opacity=".4"/>'+
         '<rect x="-20" y="9" width="14" height="5" rx="1" fill="#56666f" opacity=".35"/>'},
  sample:{cat:"气体/探测",name:"样品 / 样品台",en:"Sample",w:58,h:50,ports:["w","e","n"],label:"Sample",
    svg:'<ellipse cx="0" cy="23" rx="26" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect x="-24" y="15" width="48" height="6" rx="2" fill="url(#g-metal)" stroke="#56666f" stroke-width="1"/>'+
         '<rect x="-3" y="-2" width="6" height="17" fill="#8b99a2" stroke="#56666f" stroke-width=".8"/>'+
         '<rect data-body x="-17" y="-14" width="34" height="12" rx="2" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<rect x="-12" y="-11" width="24" height="6" rx="1.5" fill="url(#g-panel)"/>'+
         '<ellipse cx="0" cy="-8" rx="8" ry="2.6" fill="#7fb6c9" opacity=".7"/>'+
         '<rect x="-15" y="-13" width="4" height="3" fill="#56666f"/><rect x="11" y="-13" width="4" height="3" fill="#56666f"/>'+
         '<path d="M-20 21 L-25 27 M20 21 L25 27" fill="none" stroke="#33424a" stroke-width="2"/>'},
  isolator:{cat:"光学元件",name:"光隔离器",en:"Optical isolator",w:56,h:46,ports:["w","e"],label:"OI",
    svg:'<ellipse cx="0" cy="22" rx="24" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect data-body x="-24" y="-15" width="48" height="30" rx="14" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-24" y="-15" width="9" height="30" rx="4" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/>'+
         '<rect x="15" y="-15" width="9" height="30" rx="4" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/>'+
         '<rect x="-13" y="-9" width="26" height="18" rx="3" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<path d="M-7 0 L7 0 M3 -5 L10 0 L3 5" fill="none" stroke="#0e6b6f" stroke-width="2" stroke-linecap="round"/>'+
         '<ellipse cx="0" cy="-8" rx="12" ry="3" fill="#fff" opacity=".25"/>'},
  pbs:{cat:"光学元件",name:"偏振分束器",en:"PBS",w:52,h:52,ports:["w","e","n","s"],label:"PBS",
    svg:'<ellipse cx="0" cy="25" rx="18" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<g transform="rotate(45)"><rect x="-16" y="-16" width="32" height="32" rx="3" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1.1"/>'+
         '<line x1="-16" y1="0" x2="16" y2="0" stroke="#4a90a8" stroke-width="2.2"/>'+
         '<line x1="0" y1="-16" x2="0" y2="16" stroke="#e0a24a" stroke-width="2.2"/></g>'+
         '<path d="M-11 22 L11 22 L0 13 Z" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'},
  coupler:{cat:"光学元件",name:"光纤耦合器",en:"Coupler",w:64,h:36,ports:["w","e"],label:"Coupler",
    svg:'<ellipse cx="0" cy="18" rx="26" ry="4" fill="#1f2d33" opacity=".15"/>'+
         '<rect x="-30" y="-12" width="16" height="24" rx="3" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<rect x="14" y="-12" width="16" height="24" rx="3" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<path d="M-14 0 L0 0 M0 0 L14 -7 M0 0 L14 7" fill="none" stroke="#d9a514" stroke-width="3"/>'+
         '<circle cx="-22" cy="0" r="3.4" fill="url(#g-panel)"/><circle cx="-22" cy="0" r="1.4" fill="#e6c97e"/>'+
         '<circle cx="22" cy="0" r="3.4" fill="url(#g-panel)"/><circle cx="22" cy="0" r="1.4" fill="#e6c97e"/>'+
         '<circle cx="0" cy="0" r="3" fill="url(#g-lens)" opacity=".8"/>'},
  oap:{cat:"光学元件",name:"离轴抛物面镜",en:"OAP",w:52,h:52,ports:["w","e","n","s"],label:"OAP",
    svg:'<ellipse cx="0" cy="25" rx="18" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect x="-2" y="12" width="4" height="12" fill="#8b99a2"/>'+
         '<path d="M-15 16 Q15 16 15 -12 Q0 -2 -15 16 Z" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.1"/>'+
         '<path d="M-11 12 Q11 12 11 -8 Q0 -1 -11 12 Z" fill="url(#g-metal)" stroke="#7fb6c9" stroke-width="1"/>'+
         '<path d="M-11 12 Q11 12 11 -8" fill="none" stroke="#cdd8de" stroke-width="1.5" opacity=".85"/>'+
         '<ellipse cx="-4" cy="-6" rx="3" ry="1.8" fill="#fff" opacity=".55"/>'},
  multiCell:{cat:"光学元件",name:"多通池",en:"Multi-pass",w:176,h:52,ports:["w","e"],label:"MPC",
    svg:'<ellipse cx="0" cy="24" rx="80" ry="5" fill="#1f2d33" opacity=".14"/>'+
         '<rect data-body x="-86" y="-18" width="172" height="36" rx="7" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<rect x="-72" y="-12" width="144" height="24" rx="6" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<path d="M-64 0 L64 0 M-64 0 L-40 -10 L-16 0 L8 -10 L32 0 L56 -10" fill="none" stroke="#5fa8bf" stroke-width="1.4" stroke-dasharray="5 4"/>'+
         '<ellipse cx="-64" cy="0" rx="3" ry="9" fill="url(#g-metal-dark)"/><ellipse cx="64" cy="0" rx="3" ry="9" fill="url(#g-metal-dark)"/>'+
         '<rect x="-86" y="-20" width="13" height="40" rx="2.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect x="73" y="-20" width="13" height="40" rx="2.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'},
  aom:{cat:"光学元件",name:"声光调制器",en:"AOM",w:60,h:48,ports:["w","e"],label:"AOM",
    svg:'<ellipse cx="0" cy="25" rx="26" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-27,-17 27,-17 33,-21 -21,-21" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="27,-17 33,-21 33,19 27,23" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-27" y="-17" width="54" height="34" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-27" y="-17" width="5" height="34" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-16" y="-24" width="32" height="9" rx="2" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<line x1="-6" y1="-24" x2="-6" y2="-17" stroke="#33424a" stroke-width="1.4"/>'+
         '<rect x="-20" y="-10" width="40" height="20" rx="2" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<path d="M-27 0 L-6 0 M-6 0 L18 -9 M-6 0 L18 9" fill="none" stroke="#d9a514" stroke-width="1.8"/>'},
  bpd:{cat:"气体/探测",name:"平衡探测器",en:"BPD",w:66,h:50,ports:["w","e"],label:"BPD",
    svg:'<ellipse cx="0" cy="24" rx="30" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect x="-26" y="14" width="52" height="6" rx="2" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<polygon points="-26,-14 -6,-14 -2,-17 -30,-17" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="-6,-14 -2,-17 -2,12 -6,14" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-26" y="-14" width="20" height="26" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<polygon points="6,-14 26,-14 30,-17 10,-17" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="26,-14 30,-17 30,12 26,14" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="6" y="-14" width="20" height="26" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.1"/>'+
         '<circle cx="-16" cy="-1" r="8" fill="url(#g-metal-dark)"/><circle cx="-16" cy="-1" r="5" fill="url(#g-lenscap)"/><circle cx="-16" cy="-1" r="2.6" fill="#57e0a0" opacity=".55"/>'+
         '<circle cx="16" cy="-1" r="8" fill="url(#g-metal-dark)"/><circle cx="16" cy="-1" r="5" fill="url(#g-lenscap)"/><circle cx="16" cy="-1" r="2.6" fill="#57e0a0" opacity=".55"/>'+
         '<line x1="-16" y1="12" x2="-16" y2="14" stroke="#33424a" stroke-width="2"/><line x1="16" y1="12" x2="16" y2="14" stroke="#33424a" stroke-width="2"/>'},
  etalon:{cat:"光学元件",name:"标准具",en:"Etalon",w:56,h:46,ports:["w","e"],label:"Etalon",
    svg:'<ellipse cx="0" cy="22" rx="24" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect x="-18" y="14" width="36" height="5" rx="1.5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-14" y="-16" width="10" height="30" rx="1.5" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<rect x="4" y="-16" width="10" height="30" rx="1.5" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<line x1="-18" y1="-16" x2="18" y2="-16" stroke="#2b3a42" stroke-width="2"/>'+
         '<line x1="-18" y1="14" x2="18" y2="14" stroke="#2b3a42" stroke-width="2"/>'+
         '<path d="M-12 8 C-6 8 -4 -6 0 -6 C4 -6 6 8 12 8" fill="none" stroke="#0e6b6f" stroke-width="1.3"/>'},
  /* ---------- 气路 / 气源 ---------- */
  cylinder:{cat:"气路/气源",name:"气瓶",en:"Gas cylinder",w:40,h:72,ports:["s","e"],label:"Gas",
    svg:'<rect data-body x="-15" y="-26" width="30" height="52" rx="12" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-12" y="-22" width="4.5" height="44" rx="2.2" fill="#ffffff" opacity=".25"/>'+
         '<rect x="7.5" y="-22" width="4.5" height="44" rx="2.2" fill="#56666f" opacity=".25"/>'+
         '<path d="M-15 -26 C-15 -33 15 -33 15 -26" fill="url(#g-metal-dark)" stroke="#56666f" stroke-width="1"/>'+
         '<rect x="-4" y="-37" width="8" height="9" rx="1.5" fill="url(#g-metal-dark)"/>'+
         '<rect x="-9" y="-30" width="18" height="5" rx="1.5" fill="#56666f" opacity=".6"/>'+
         '<circle cx="7" cy="-27" r="1.6" fill="#e0531f"/>'+
         '<rect x="-10" y="2" width="20" height="13" rx="2" fill="#eef4f5" stroke="#93a3ab" stroke-width=".8"/>'+
         '<rect x="-7" y="5" width="14" height="2" rx="1" fill="#93a3ab" opacity=".6"/><rect x="-7" y="9" width="10" height="2" rx="1" fill="#93a3ab" opacity=".6"/>'+
         '<rect x="-15" y="18" width="30" height="6" rx="3" fill="#56666f" opacity=".25"/>'},
  mfc:{cat:"气路/气源",name:"质量流量计",en:"MFC",w:64,h:44,ports:["w","e"],label:"MFC",
    svg:'<ellipse cx="0" cy="23" rx="27" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-32,-22 32,-22 39,-26 -25,-26" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="32,-22 39,-26 39,18 32,22" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-32" y="-22" width="64" height="44" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-32" y="-22" width="5" height="44" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-32" y="9" width="64" height="11" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-26" cy="-16" r="1.1" fill="#56666f"/><circle cx="26" cy="-16" r="1.1" fill="#2b3a42"/>'+
         '<rect x="-24" y="-11" width="13" height="22" rx="2" fill="url(#g-glass)" stroke="#5fa8bf" stroke-width="1"/>'+
         '<line x1="-20" y1="-7" x2="-16" y2="-7" stroke="#5fa8bf" stroke-width=".7"/><line x1="-20" y1="0" x2="-16" y2="0" stroke="#5fa8bf" stroke-width=".7"/><line x1="-20" y1="7" x2="-16" y2="7" stroke="#5fa8bf" stroke-width=".7"/>'+
         '<circle cx="-17.5" cy="3" r="2.2" fill="#e0531f"/>'+
         '<rect x="-5" y="-11" width="27" height="16" rx="2" fill="url(#g-panel)" stroke="#000" stroke-opacity=".4"/>'+
         '<polyline points="-2,3 2,-4 6,4" fill="none" stroke="#57e0a0" stroke-width="1.3"/>'+
         '<circle cx="18" cy="10" r="4.6" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="18" cy="10" r="3" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><circle cx="18" cy="10" r="1.3" fill="#33424a"/>'},
  pump:{cat:"气路/气源",name:"真空泵",en:"Pump",w:64,h:50,ports:["s","e","w"],label:"Pump",
    svg:'<ellipse cx="0" cy="24" rx="27" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect x="-26" y="14" width="52" height="6" rx="2" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<circle data-body cx="-8" cy="-2" r="15" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<ellipse cx="-11" cy="-7" rx="5" ry="3" fill="#fff" opacity=".25"/>'+
         '<circle cx="-8" cy="-2" r="10" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<path d="M-8 -2 L-8 -11 M-8 -2 L1 4 M-8 -2 L-17 4" fill="none" stroke="#cdd8de" stroke-width="1.8" stroke-linecap="round"/>'+
         '<rect x="8" y="-11" width="18" height="20" rx="3" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect x="12" y="-6" width="10" height="2.4" rx="1.2" fill="#56666f" opacity=".6"/><rect x="12" y="0" width="10" height="2.4" rx="1.2" fill="#56666f" opacity=".6"/>'+
         '<circle cx="-19" cy="-13" r="1.1" fill="#56666f"/>'},
  gauge:{cat:"气路/气源",name:"压力表/真空计",en:"Gauge",w:44,h:44,ports:["s"],label:"Gauge",
    svg:'<circle cx="0" cy="-2" r="16" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<circle cx="0" cy="-2" r="12" fill="#fff" stroke="#93a3ab" stroke-width="1"/>'+
         '<line x1="0" y1="-2" x2="7" y2="-9" stroke="#d84a3a" stroke-width="1.6" stroke-linecap="round"/>'+
         '<circle cx="0" cy="-2" r="1.8" fill="#33424a"/>'+
         '<rect x="-4" y="12" width="8" height="8" rx="1.5" fill="url(#g-metal-dark)"/>'},
  mixTank:{cat:"气路/气源",name:"混气罐",en:"Mix tank",w:56,h:52,ports:["w","e"],label:"Mix",
    svg:'<ellipse cx="0" cy="24" rx="24" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<rect data-body x="-21" y="-18" width="42" height="36" rx="9" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<ellipse cx="0" cy="-18" rx="12" ry="4.5" fill="#71828b"/>'+
         '<ellipse cx="0" cy="18" rx="12" ry="4.5" fill="#56666f" opacity=".5"/>'+
         '<rect x="-4" y="-26" width="8" height="8" rx="1.5" fill="url(#g-metal-dark)"/>'+
         '<rect x="-13" y="-3" width="26" height="10" rx="2" fill="#eef4f5" stroke="#93a3ab" stroke-width=".8"/>'},
  valve:{cat:"气路/气源",name:"阀门",en:"Valve",w:44,h:40,ports:["w","e","n"],label:"V",
    svg:'<line x1="-18" y1="0" x2="-11" y2="0" stroke="#56666f" stroke-width="2.4"/><line x1="11" y1="0" x2="18" y2="0" stroke="#56666f" stroke-width="2.4"/><line x1="0" y1="-11" x2="0" y2="-17" stroke="#56666f" stroke-width="2.4"/>'+
         '<circle cx="0" cy="0" r="11" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<circle cx="0" cy="0" r="5" fill="url(#g-panel)"/>'+
         '<circle cx="0" cy="-15" r="4.5" fill="url(#g-brass)" stroke="#9c7a34" stroke-width="1"/>'+
         '<line x1="-4.5" y1="-15" x2="4.5" y2="-15" stroke="#9c7a34" stroke-width="1"/><line x1="0" y1="-19.5" x2="0" y2="-10.5" stroke="#9c7a34" stroke-width="1"/>'},
  /* ---------- 电子学仪器 ---------- */
  fg:{cat:"光源/电子学",name:"函数发生器",en:"Function gen.",w:84,h:50,ports:["w","e"],label:"FG",
    svg:'<ellipse cx="0" cy="27" rx="37" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-42,-25 42,-25 49,-30 -35,-30" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="42,-25 49,-30 49,20 42,25" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-42" y="-25" width="84" height="50" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-42" y="-25" width="5" height="50" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-42" y="9" width="84" height="11" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-36" cy="-19" r="1.2" fill="#56666f"/><circle cx="36" cy="-19" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-36" y="-13" width="36" height="26" rx="2" fill="url(#g-panel)" stroke="#000" stroke-opacity=".4"/>'+
         '<polyline points="-33,2 -28,-7 -23,7 -18,-2 -13,2" fill="none" stroke="#57e0a0" stroke-width="1.5"/>'+
         '<rect x="10" y="-11" width="8" height="8" rx="1" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><rect x="22" y="-11" width="8" height="8" rx="1" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/>'+
         '<rect x="10" y="1" width="8" height="8" rx="1" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><rect x="22" y="1" width="8" height="8" rx="1" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/>'+
         '<circle cx="34" cy="-5" r="6" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/>'+
         '<circle cx="34" cy="-5" r="4.2" fill="#93a3ab" stroke="#33424a" stroke-width=".9"/><circle cx="34" cy="-5" r="1.6" fill="#33424a"/>'},
  tia:{cat:"光源/电子学",name:"跨阻放大器",en:"TIA",w:56,h:44,ports:["w","e"],label:"TIA",
    svg:'<ellipse cx="0" cy="23" rx="25" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-28,-22 28,-22 34,-26 -22,-26" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="28,-22 34,-26 34,18 28,22" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-28" y="-22" width="56" height="44" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-28" y="-22" width="5" height="44" fill="#ffffff" opacity=".18"/>'+
         '<circle cx="-24" cy="0" r="6" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/><circle cx="-24" cy="0" r="3" fill="#c2cfd6"/><circle cx="-24" cy="0" r="1.4" fill="#33424a"/>'+
         '<circle cx="24" cy="0" r="6" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1"/><circle cx="24" cy="0" r="3" fill="#c2cfd6"/><circle cx="24" cy="0" r="1.4" fill="#33424a"/>'+
         '<path d="M-8 10 L12 0 L-8 -10 Z" fill="#eef4f5" stroke="#93a3ab" stroke-width="1"/>'+
         '<circle cx="2" cy="0" r="1.6" fill="#33424a"/>'+
         '<rect x="-10" y="11" width="14" height="4" rx="1" fill="#56666f" opacity=".35"/>'},
  pc:{cat:"光源/电子学",name:"计算机",en:"PC",w:70,h:54,ports:["w","e"],label:"PC",
    svg:'<ellipse cx="0" cy="29" rx="31" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-30,-22 30,-22 37,-27 -23,-27" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="30,-22 37,-27 37,16 30,21" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-30" y="-22" width="60" height="38" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-30" y="-22" width="5" height="38" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-25" y="-17" width="50" height="27" rx="2" fill="url(#g-panel)" stroke="#000" stroke-opacity=".4"/>'+
         '<rect x="-21" y="-13" width="21" height="18" rx="1.5" fill="#26363f" stroke="#3f555f" stroke-width=".8"/>'+
         '<rect x="4" y="-13" width="16" height="18" rx="1.5" fill="#26363f" stroke="#3f555f" stroke-width=".8"/>'+
         '<line x1="-19" y1="-9" x2="-3" y2="-9" stroke="#57e0a0" stroke-width="1.1"/>'+
         '<polyline points="-19,-3 -16,-6 -13,-1 -10,-5 -7,-3" fill="none" stroke="#57e0a0" stroke-width="1"/>'+
         '<line x1="6" y1="-9" x2="18" y2="-9" stroke="#d9a514" stroke-width="1.1"/>'+
         '<polyline points="6,-3 9,-6 12,-1 15,-5" fill="none" stroke="#d9a514" stroke-width="1"/>'+
         '<rect x="-6" y="16" width="12" height="5" fill="url(#g-metal-dark)"/>'+
         '<rect x="-22" y="21" width="44" height="5" rx="2" fill="url(#g-metal)" stroke="#56666f" stroke-width="1"/>'+
         '<line x1="-16" y1="23.5" x2="16" y2="23.5" stroke="#c2cfd6" stroke-width="1"/>'},
  scope:{cat:"光源/电子学",name:"示波器",en:"Oscilloscope",w:84,h:54,ports:["w","e"],label:"Scope",
    svg:'<ellipse cx="0" cy="28" rx="37" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-42,-27 42,-27 49,-32 -35,-32" fill="#d9e6ec" stroke="#56666f" stroke-width="1"/>'+
         '<polygon points="42,-27 49,-32 49,22 42,27" fill="#52636c" stroke="#2b3a42" stroke-width="1"/>'+
         '<rect data-body x="-42" y="-27" width="84" height="54" fill="url(#g-metal)" stroke="#56666f" stroke-width="1.2"/>'+
         '<rect x="-42" y="-27" width="5" height="54" fill="#ffffff" opacity=".18"/>'+
         '<rect x="-42" y="13" width="84" height="11" fill="#56666f" opacity=".26"/>'+
         '<circle cx="-36" cy="-21" r="1.2" fill="#56666f"/><circle cx="36" cy="-21" r="1.2" fill="#2b3a42"/>'+
         '<rect x="-37" y="-15" width="50" height="30" rx="2" fill="url(#g-panel)" stroke="#000" stroke-opacity=".4"/>'+
         '<polyline points="-34,0 -28,-9 -22,7 -16,-3 -10,2" fill="none" stroke="#57e0a0" stroke-width="1.5"/>'+
         '<polyline points="-34,7 -28,1 -22,11 -16,1 -10,7" fill="none" stroke="#d9a514" stroke-width="1.3"/>'+
         '<circle cx="26" cy="-10" r="5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="26" cy="-10" r="3.4" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><circle cx="26" cy="-10" r="1.4" fill="#33424a"/>'+
         '<circle cx="26" cy="2" r="5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="26" cy="2" r="3.4" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><circle cx="26" cy="2" r="1.4" fill="#33424a"/>'+
         '<circle cx="26" cy="13" r="5" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width=".9"/><circle cx="26" cy="13" r="3.4" fill="#93a3ab" stroke="#33424a" stroke-width=".8"/><circle cx="26" cy="13" r="1.4" fill="#33424a"/>'+
         '<circle cx="-28" cy="18" r="2.6" fill="#26363f" stroke="#000" stroke-width=".8"/><circle cx="-16" cy="18" r="2.6" fill="#26363f" stroke="#000" stroke-width=".8"/>'},
  daq:{cat:"光源/电子学",name:"DAQ 采集卡",en:"DAQ",w:60,h:40,ports:["w","e"],label:"DAQ",
    svg:'<ellipse cx="0" cy="20" rx="26" ry="4" fill="#1f2d33" opacity=".16"/>'+
         '<polygon points="-30,-20 30,-20 36,-24 -24,-24" fill="#7d8f98" stroke="#2b3a42" stroke-width="1"/>'+
         '<polygon points="30,-20 36,-24 36,16 30,20" fill="#2b3a42" stroke="#1b282e" stroke-width="1"/>'+
         '<rect data-body x="-30" y="-20" width="48" height="40" fill="url(#g-metal-dark)" stroke="#2b3a42" stroke-width="1.1"/>'+
         '<rect x="-30" y="-20" width="5" height="40" fill="#ffffff" opacity=".14"/>'+
         '<rect x="-24" y="-9" width="28" height="18" rx="2" fill="url(#g-panel)" stroke="#000" stroke-opacity=".4"/>'+
         '<line x1="-20" y1="-3" x2="-6" y2="-3" stroke="#57e0a0" stroke-width="1.4"/>'+
         '<line x1="-20" y1="2" x2="-10" y2="2" stroke="#6f8089" stroke-width="1.1"/>'+
         '<g fill="#e6c97e">'+
         '<rect x="22" y="-10" width="3" height="6"/><rect x="22" y="-2" width="3" height="6"/><rect x="22" y="6" width="3" height="6"/>'+
         '<rect x="26" y="-10" width="3" height="6"/><rect x="26" y="-2" width="3" height="6"/><rect x="26" y="6" width="3" height="6"/></g>'+
         '<circle cx="-25" cy="11" r="1.1" fill="#56666f"/>'},
  text:{cat:"标注",name:"纯文本",en:"Text",w:130,h:30,ports:[],label:"文本标注",text:true,svg:""},
  /* ---------- 原理示意图元（静态示意线形，无端口） ---------- */
  pbox:{cat:"原理示意",name:"环节框",en:"Process box",w:150,h:50,ports:[],principle:true,label:"环节",
    svg:'<rect x="-75" y="-25" width="150" height="50" rx="10" fill="#eef4f5" stroke="#b9cfd2" stroke-width="1.2"/>'+
         '<rect x="-75" y="-25" width="5" height="50" rx="2.5" fill="#0e6b6f"/>'+
         '<rect x="-66" y="-18" width="128" height="6" rx="3" fill="#fff" opacity=".55"/>'},
  wfSine:{cat:"原理示意",name:"调制正弦",en:"Sine",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#3f9d63",label:"",
    svg:'<path class="wave-path" d="M-65,0 C-54,-16 -43,-16 -32,0 C-21,16 -10,16 0,0 C11,-16 22,-16 33,0 C44,16 55,16 65,0" fill="none" stroke="#3f9d63" stroke-width="2"/>'},
  wfRamp:{cat:"原理示意",name:"扫描锯齿",en:"Ramp",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#5b7a8a",label:"",
    svg:'<path class="wave-path" d="M-65,-18 L50,-18 L65,18" fill="none" stroke="#5b7a8a" stroke-width="2"/>'},
  wfAbs:{cat:"原理示意",name:"吸收透射谷",en:"Transmission",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#e0531f",label:"",
    svg:'<path class="wave-path" d="M-65,0 L-25,0 C-12,0 -10,16 0,16 C10,16 12,0 25,0 L65,0" fill="none" stroke="#e0531f" stroke-width="2"/>'},
  wfLorentz:{cat:"原理示意",name:"吸收峰",en:"Absorption peak",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#e0531f",label:"",
    svg:'<path class="wave-path" d="M-65,18 C-28,18 -14,-18 0,-18 C14,-18 28,18 65,18" fill="none" stroke="#e0531f" stroke-width="2"/>'},
  wf1f:{cat:"原理示意",name:"一次谐波 1f",en:"1f harmonic",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#0e6b6f",label:"",
    svg:'<path class="wave-path" d="M-65,0 C-30,0 -18,-16 0,0 C18,16 30,0 65,0" fill="none" stroke="#0e6b6f" stroke-width="2"/>'},
  wf2f:{cat:"原理示意",name:"二次谐波 2f",en:"2f harmonic",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#0e6b6f",label:"",
    svg:'<path class="wave-path" d="M-65,0 C-30,0 -16,-16 0,-16 C16,-16 30,0 65,0" fill="none" stroke="#0e6b6f" stroke-width="2"/>'},
  wfPulse:{cat:"原理示意",name:"脉冲方波",en:"Pulse",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#3f9d63",label:"",
    svg:'<path class="wave-path" d="M-65,10 L-34,10 L-34,-10 L6,-10 L6,10 L65,10" fill="none" stroke="#3f9d63" stroke-width="2"/>'},
  wfDecay:{cat:"原理示意",name:"振动衰减",en:"Damping",w:150,h:64,ports:[],principle:true,waveform:true,wave:"#0e6b6f",label:"",
    svg:'<path class="wave-path" d="M-65,6 C-52,-8 -38,10 -24,-6 C-10,5 10,-5 24,6 C38,-10 52,8 65,-6" fill="none" stroke="#0e6b6f" stroke-width="2"/>'},
  hotspot:{cat:"原理示意",name:"吸收/热区",en:"Hot spot",w:120,h:60,ports:[],principle:true,label:"",
    svg:'<ellipse cx="0" cy="0" rx="52" ry="22" fill="#e0531f" opacity=".16"/>'+
        '<ellipse cx="0" cy="0" rx="34" ry="14" fill="#e0652a" opacity=".22"/>'+
        '<ellipse cx="0" cy="0" rx="18" ry="8" fill="#ffb59a" opacity=".3"/>'},
  /* ---------- 流程图 / 技术路线图（框图：文字框内居中，可改色） ---------- */
  flowStart:{cat:"流程图/路线图",name:"开始 / 结束",en:"Start / End",w:140,h:48,ports:["e","w"],box:true,label:"开始",
    svg:'<rect data-body x="-70" y="-24" width="140" height="48" rx="24" fill="#e8f1f4" stroke="#7fb6c9" stroke-width="1.4"/>'+
        '<rect x="-70" y="-24" width="140" height="10" rx="24" fill="#fff" opacity=".4"/>'},
  flowProc:{cat:"流程图/路线图",name:"流程步骤",en:"Process",w:150,h:50,ports:["e","w","n","s"],box:true,label:"步骤",
    svg:'<rect data-body x="-75" y="-25" width="150" height="50" rx="8" fill="#eef4f5" stroke="#b9cfd2" stroke-width="1.4"/>'+
        '<rect x="-75" y="-25" width="6" height="50" rx="3" fill="#0e6b6f"/>'},
  flowDecide:{cat:"流程图/路线图",name:"判断分支",en:"Decision",w:130,h:80,ports:["e","w","n","s"],box:true,label:"判断",
    svg:'<polygon data-body points="0,-40 65,0 0,40 -65,0" fill="#fdf3ec" stroke="#e0a24a" stroke-width="1.4"/>'+
        '<line x1="0" y1="-28" x2="0" y2="28" stroke="#e0a24a" stroke-width=".8" opacity=".35"/>'},
  flowIO:{cat:"流程图/路线图",name:"输入 / 输出",en:"Input / Output",w:150,h:50,ports:["e","w"],box:true,label:"输入/输出",
    svg:'<polygon data-body points="-59,-25 75,-25 59,25 -75,25" fill="#eef4f5" stroke="#93a3ab" stroke-width="1.4"/>'},
  flowDoc:{cat:"流程图/路线图",name:"文档 / 数据",en:"Document",w:150,h:56,ports:["e","w"],box:true,label:"文档",
    svg:'<path data-body d="M-75,-28 L75,-28 L75,14 Q56,26 37,14 Q18,26 0,14 Q-18,26 -37,14 Q-56,26 -75,14 Z" fill="#f4f0ea" stroke="#c2a878" stroke-width="1.4"/>'+
        '<line x1="-75" y1="-14" x2="75" y2="-14" stroke="#c2a878" stroke-width="1" opacity=".5"/>'},
  flowGroup:{cat:"流程图/路线图",name:"分组 / 阶段框",en:"Group",w:280,h:170,ports:[],box:true,labelTop:true,label:"分组",
    svg:'<rect data-body x="-140" y="-85" width="280" height="170" rx="12" fill="#f3f6f7" stroke="#cdd8dc" stroke-width="1.3" stroke-dasharray="7 5"/>'+
        '<rect x="-140" y="-85" width="280" height="26" rx="12" fill="#e6eef0"/>'+
        '<rect x="-140" y="-72" width="280" height="13" fill="#e6eef0"/>'}
};
var CATS=["光源/电子学","光学元件","气体/探测","气路/气源","原理示意","流程图/路线图","标注"];
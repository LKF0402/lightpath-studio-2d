# 同类开源项目对标调研

> 调研时间：2026-12-26。本文件用于记录同类 2D 绘图 / 节点 / 流程编辑器的取舍依据，供后续迭代参考。
> 自研定位：**离线零依赖、手写 SVG、file:// 双击可用、器件/框图拖拽 + 端口拉线、PNG/SVG 矢量导出**，面向光路原理图与流程图 / 技术路线图的论文级示意。

## 1. 自研坐标

- **渲染后端**：原生 SVG DOM（可选中、可无损矢量导出），不使用 Canvas / WebGL 重绘。
- **运行形态**：无 UI 框架、无 npm 构建链、无 CDN、无 fetch/XHR，数据留在本机浏览器（localStorage + JSON 工程导出）。
- **场景垂直**：光路 / 原理示意 / 流程框图，不做通用办公图（UML、网络拓扑、电路等），不做光学物理追迹仿真。

## 2. 对标清单

star / 语言为 GitHub 一手检索结果（2026-12-26）；许可列仅标注官方明确者，其余以各仓库 `LICENSE` 为准。

| 项目 | 仓库 / 主页 | 技术栈 | 规模 | 渲染 / 导出 | 离线 | 对自研的取舍 |
| --- | --- | --- | --- | --- | --- | --- |
| xyflow（React Flow / Svelte Flow / Vue Flow） | [xyflow/xyflow](https://github.com/xyflow/xyflow) | TypeScript，绑 React/Svelte/Vue | 39.5k star | SVG/DOM；节点图可下载 | 需打包，非 file:// 直开 | **交互范式借鉴**；框架锁定 + 构建链，不学其架构 |
| Excalidraw | [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | TypeScript，MIT | 138k star | Canvas 手绘风；IndexedDB 本地存储 | 浏览器内可离线 | 本地存储思路参考；**手绘笔触不适合写实仪器示意** |
| tldraw | [tldraw/tldraw](https://github.com/tldraw/tldraw) | TypeScript，React SDK | 52k star | Canvas 无限画布；协作同步 | SDK 生产需授权 | **授权壁垒 + React/Canvas**，不采用 |
| litegraph.js | [jagenjo/litegraph.js](https://github.com/jagenjo/litegraph.js) | JavaScript | 8.2k star | HTML5 Canvas2D；JSON 导出 | 客户端可跑 | 节点编程场景；**Canvas 渲染、矢量导出弱，避开** |
| Rete.js | [retejs](https://github.com/retejs) | TypeScript，多框架插件 | 中等 | 可插拔编辑器 | 需装配 | 模块化思路参考；**插件链 + 框架绑定，复杂** |
| maxGraph（draw.io 底层） | [maxGraph/maxGraph](https://github.com/maxGraph/maxGraph) | TypeScript（mxGraph 延续） | 成熟 | SVG/Canvas；海量图库 | 桌面端可离线 | 图库分类 / 标注 / 快捷键参考；**功能庞大、mxGraph 已停更** |
| draw.io / diagrams.net | [官网文档](https://www.drawio.com/docs/features/) | maxGraph | 完整应用 | 全格式导出 | 客户端处理可离线 | 通用办公图全谱系，**不追其体积** |
| JointJS | [官方博客](https://www.jointjs.com/blog/javascript-diagramming-libraries) | SVG 框架无关 | 成熟（2010–） | SVG；免费核心 + 商业+ | — | SVG 渲染参考；**高级功能付费、核心偏重** |
| Anniedrawing | [npm](https://www.npmjs.com/package/anniedrawing) | TypeScript，无框架，MIT（据 npm 页） | <100 KiB gzip | JSON / SVG / PNG 导出 | 浏览器内 | 轻量离线架构同向，导出格式可对标 |
| @pallattu/flow | [npm](https://www.npmjs.com/package/@pallattu/flow) | TypeScript，零依赖 | 新 | 形状 / 图标徽章 / 边标记 / 泳道布局 | 浏览器内 | 图元与连线标记可借鉴（源码未逐一核验） |
| thoth-flow | [npm](https://www.npmjs.com/package/thoth-flow) | WebGL2 / Canvas2D | pre-release | GPU 大画布 | — | 预发布；**不跟 GPU 重渲染路线** |

### 光学专用工具（非同类，仅供边界确认）

gtrace、cherry、Optiland、Lunima、maiman、OPOSSUM 等均为**物理仿真 / 光线追迹 / 链路建模**类，输出数值或仿真可视化，不做静态示意线形拖拽绘图。自研不引入参数计算，与这类工具不同类。

## 3. 可取精华

**交互范式**（参考 xyflow / draw.io）
- 连线样式可选：直线 / 直角阶梯 / 平滑阶梯 / 贝塞尔曲线（当前仅直角正交折线）。
- 多选支持套索（自由曲线），与现有矩形框选互补。
- 拉线允许拖顶点手动微调路径；节点拖拽时出水平 / 垂直对齐参考线。
- 双击直接改标注（已具备）。

**图元与连线标记**（参考 @pallattu/flow / draw.io）
- 边箭头扩到多类型：实心三角、空心三角、棒棒糖、插座形、无箭头（当前仅实心三角一种）。
- 器件库保持分类折叠 + 名称 / 英文搜索（已具备），图标徽章可再分层。

**导出与工程格式**
- 工程 JSON 可回读、可分享；保证字段向后兼容。
- SVG / PNG 矢量导出保持，作为核心优势。

**架构与隐私**
- 坚持无框架、无构建链、无 CDN、数据留本机；与 Excalidraw IndexedDB、draw.io 客户端处理一致的隐私取向。

## 4. 应避糟粕

1. **框架锁定**：xyflow / Rete 绑 React 或需插件装配，脱离构建链无法 `file://` 双击运行；不引入框架、不做 npm 打包。
2. **重型通用化**：draw.io 堆到办公图 / UML / 网络全谱系，mxGraph 停更；JointJS 核心重、高级件付费。只聚焦光路 / 流程示意垂直场景。
3. **Canvas / WebGL 渲染**：litegraph、thoth-flow 用画布或 GPU 绘制，文字不可选、矢量导出弱；继续用 SVG DOM 保住矢量可编辑性。
4. **授权壁垒**：tldraw 生产需 key，GoJS / jsPlumb 商业收费；只借鉴开源可用部分。
5. **风格错位**：Excalidraw 手绘笔触不适合论文级写实仪器示意；不混入物理追迹 / 参数计算。

## 5. 落地优先级

| 优先级 | 事项 | 参考来源 |
| --- | --- | --- |
| 高 | 连线增加平滑阶梯 / 贝塞尔可选；边箭头多类型 | xyflow 边类型、@pallattu/flow 边标记 |
| 中 | 套索多选；拖拽对齐参考线；拉线顶点微调 | xyflow 套索、draw.io 路径手调 |
| 低 | 工程 JSON 字段向后兼容说明；库内图标徽章分层 | 轻量工程化 |
| 不做 | 框架迁移、协作、Canvas 重渲染、仿真计算、通用办公图扩充 | 上述糟粕项 |

## 6. 核验说明

- GitHub 一手检索：仓库名、描述、语言、star 数来自连接器检索结果（2026-12-26）。
- 许可：xyflow、Excalidraw 为 MIT（官方明确）；其余仓库许可以各自 `LICENSE` 文件为准，未在本文件臆测。
- npm 包（anniedrawing、@pallattu/flow、thoth-flow）的能力描述来自 npm 页元信息，未逐一克隆核验源码结构；如需深入复用，再单独拉取核对。

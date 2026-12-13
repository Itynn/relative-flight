# RELATIVE. — 相对时间

公元 2186 年，从24 个真实航站和 20 个科幻航站中选两个，看看一次近光速旅行会让你与故乡相差多少年。React 18、TypeScript、Vite 5，纯前端，星图和 PNG 票根均在浏览器本地绘制。

## 本地运行

使用 Node.js 22 或 24，在本目录执行：

```sh
npm ci
npm run dev
```

打开终端打印的本地地址，通常为 http://127.0.0.1:5173/ 。

运行 `npm run build` 进行类型检查并构建静态文件到 `dist/`。`npm run preview` 可在本地预览该构建。Vercel 可选择 Vite 预设，构建命令为 `npm run build`，输出目录为 `dist`。

## 体验

默认从地球飞往织女星，航速 0.99c。点星体可更换目的地；点表单左侧的「出发地」或「目的地」可切换星图选点目标。右侧站名打开搜索选择器，支持中文、英文和代码搜索，也可以交换起终点。年龄直接在首页选填。点日期或在「科学原理」中选择「调整巡航速度」可更改速度。6.5 秒航行动画可跳过。抵达后可下载 与屏幕票根共用同一张 SVG 生成的高清 PNG。

「返回出发地」会反向飞行，并继续累加两只时钟、年龄与日期。「再次启航」开启独立的新实验，以刚抵达的航站作为默认起点，重新从 2186-01-01 出发。

点「科幻航站」或起终点站名可切换真实星空和科幻航站。星图保留十个常驻地点，选中的其他航站会自动出现在图中。支持搜索作品名和跨作品航行。科幻坐标为本模拟自行设定，航时沿用相同的物理模型。

## 物理与数据

航站背景为虚构。所有恒星锁定在共同静止参考系内，地球近似太阳系原点。忽略引力、星体相对运动和加减速。天空布局仅为示意，实际距离独立计算。

- 原始位置取自 [NASA HEASARC · Hipparcos New Astrometric Catalog](https://heasarc.gsfc.nasa.gov/W3Browse/all/hipnewcat.html)，van Leeuwen (2007)，历元 J1991.25。`src/model.ts` 保存23 个 HIP 编号、赤经、赤纬及视差。以视差换算日心距离，再转换为三维直角坐标，取两点间欧氏距离。
- β = v/c，限定 0 < β < 1。距离 D 用光年表示，坐标时间 t = D/β，固有时间 τ = t√(1−β²)，时差 Δ = t−τ。公式可查 [OpenStax](https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation)，距离背景见 [NASA](https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html)。
- 舰载时钟与出发地时钟共用航程完成比例。出发地读数代表共同参考系坐标时间，未模拟望远镜实时接收的光信号。
- 以儒略年（365.25 日）将累计坐标时间转换为公历抵达年份。年龄直接加上相应累计年数。计算保留浮点精度，显示时取两位小数。
- 地球到织女星（HIP 91262）约 25.04 光年，0.99c 时旅行者经历 3.57 年，出发地经过 25.30 年，相差 21.73 年，抵达年份为 2211。相同速度往返累计约 7.14 年与 50.60 年。

航行背景选用 ESO/S. Brunier 的摄影作品，作为本地 JPEG 随项目加载；页面以灰度、旋转和裁切呈现。 [The Milky Way panorama](https://www.eso.org/public/images/eso0932a/) · [ESO 图像使用说明](https://www.eso.org/public/outreach/copyright/)

# 如何启动项目？
下载到本地后，让你的 AI 工具打开本项目即可

下面是手动启动方式：
- 切换到对应项目的文件夹，执行以下命令：
```bash
python3 -m http.server 8767 --bind 0.0.0.0
```

本机访问：

```text
http://127.0.0.1:8767/
```

# 代码仓库
<https://github.com/hhmy27/Qwen3.7-Max-Case>

# 提示词
## music-cover-3d
本项目是由之前的项目改造而来，使用 three.js 添加了 3D 效果
之前项目代码在：<https://github.com/hhmy27/music-cover>

提示词：
参考我本地的 music-cover 这个项目，我希望你用 three.js 在webview 之中，把这些专辑封面改成 3D 的 CD 盒子，就是能够通过鼠标运动来查看这里面专辑 CD 封面，保持原来的项目设计风格以及细节不变，你要做的就只是把这个专辑封面，从图片卡片，改成一个 CD 盒子的形式，你可以拷贝项目到当前文件夹下，然后在此基础上进行修改

## 3dmotion
### 第一版本
请帮我新建一个纯静态前端项目，实现一个“水平无限滚动的 3D 卡片堆叠效果”。

效果要求：

1. 页面中间是一组竖版卡片，卡片横向排布，并形成类似 3D 堆叠/卡牌队列的视觉。
2. 用户向下滚动鼠标滚轮时，卡片整体向右侧内容推进；向上滚动时，往左侧内容返回。
3. 横向滚动必须是无限循环的，不能滚到尽头。
4. 卡片需要有空间深度：中间卡片最大、最亮、z 轴最靠前；左右两侧卡片逐渐变小、变暗、退到后方。
5. 卡片不能有扭曲、倾斜、旋转效果，不要 rotate、skew，只允许 x 位移、z 深度、scale、brightness/saturation/opacity 变化。
6. 滚动需要有惯性和平滑感，用 requestAnimationFrame 实现 current 追赶 target 的缓动。
7. 支持鼠标滚轮、触摸滑动、方向键。
8. 页面风格做成暗色、科技感、卡牌收藏册/未来档案的视觉，有网格背景、噪点纹理、荧光描边。
9. 不要做介绍型 landing page，首屏就是可交互的卡片效果。
10. 做好移动端适配，手机上标题、卡片、底部 readout 不要重叠。

技术要求：

- 使用原生 HTML、CSS、JavaScript，不使用 React，不使用构建工具。
- CSS 使用 perspective 和 transform-style: preserve-3d。
- JS 里维护 state.current 和 state.target。
- wheel 事件里读取 deltaY，把垂直滚轮转换为水平进度。
- 每帧根据每张卡片与中心点的距离计算：
  - x 横向位置
  - z 深度
  - scale 缩放
  - opacity
  - brightness / saturation
  - z-index
- 使用 signed wrap / modulo 的方式实现无限循环。
- 卡片数据可以写在 JS 数组里，然后复制两遍或多遍来制造无缝循环。
- 最终输出 index.html、styles.css、main.js 三个文件。

重点实现要求：

- 不要做离散 carousel，不要只用 Math.round/currentIndex 来切换卡片。
- state.current 必须是连续滚动进度，小数部分必须参与每一帧的卡片 transform 计算。
- 每一帧计算：
  const base = Math.floor(state.current)
  const frac = state.current - base
  const pos = offset - frac
  const x = pos * spacing
  const distance = Math.abs(pos)
- x、z、scale、opacity、brightness 都必须基于 pos/distance 连续变化。
- Math.round 只能用于 readout/当前卡片编号，不能用于卡片位置计算。
- 卡片间距必须小于卡片宽度，例如 spacing = cardWidth * 0.72，让左右卡片有明显重叠。
- 下滚时内容向左移动，右侧卡片进入中心；上滚时内容向右移动，左侧卡片回到中心。
- 必须使用 CSS perspective + translate3d(x, y, z) + scale 做 3D 深度。
- 禁止 rotate/skew。
- 验收标准：轻微滚动 100px 时，中心卡片的 transform x 值必须连续变化，而不是等到换 index 才跳变。

### 第二版本
请把当前页面 UI 改成类似 Codrops 实验网页 / 未来卡牌收藏册 / 高对比视觉海报的风格，而不是普通赛博仪表盘。

核心视觉参考：

- 首屏就是一个强视觉的交互卡片堆叠，不要做后台 dashboard。
- 页面要有巨大、醒目的标题，例如 HORIZONTAL STACK MOTION，占据顶部第一视觉。
- 卡片必须使用真实图片作为主体内容，不要只用 glyph、几何图标或空卡片。
- 中心卡片要像一张精致的未来交易卡：大图占上半部分，下面有标题、版本号、subtitle、短描述。
- 左右卡片也要能看到真实图片和卡片结构，而不是暗到看不清。
- 整体要有“设计 demo / Codrops showcase”的感觉，而不是“军事终端 / 数据面板”。

配色风格：

- 背景是深黑，但要有轻微纹理、网格和暗角。
- 主文字使用温暖象牙白：#F4EFE2 / #EDE6D6。
- 不要全屏青色霓虹。
- 使用少量高能强调色：酸性黄绿 #D7FF49、橙红 #FF5F3D、冷蓝 #84D7FF。
- 色彩要有冲突和活力，但不能变成纯赛博蓝。
- 卡片边框可以根据卡片变化使用不同 accent color，但整体仍然统一。

排版要求：

- 顶部大标题要非常大胆，使用粗重 display 字体，例如 Archivo Black / Impact 类风格。
- 小字使用等宽字体，作为辅助信息。
- 标题要像视觉海报，不要像普通导航栏文字。
- 页面不要堆太多小字，保留视觉呼吸感。

卡片设计：

- 卡片宽高比为 2:3。
- 卡片顶部是正方形或接近正方形的大图片区域。
- 图片下面是卡片信息区：标题、版本号、subtitle、description。
- 卡片有半透明深色底、细边框、轻微内高光、柔和阴影。
- 中心卡片最亮、最大、最清晰；两侧逐渐变暗、变小、退后。
- 不要把卡片做成空的玻璃面板。
- 不要只放一个图标在中间。

背景要求：

- 使用深黑背景 + 微弱网格 + 噪点纹理。
- 网格必须非常克制，不能抢卡片。
- 可以有轻微暗角和中心聚光，让中心卡片成为焦点。
- 不要大面积蓝色发光，不要廉价 neon glow。

动效要求：

- 保留水平无限滚动。
- 向下滚动时，右侧卡片进入中心；向上滚动时，左侧卡片进入中心。
- 卡片保持正面朝向，不允许 rotate/skew。
- 只使用 x 位移、z 深度、scale、opacity、brightness、saturation。
- 使用 CSS perspective + translate3d 实现 3D 深度。
- 使用 requestAnimationFrame 实现平滑惯性。

布局要求：

- 页面中间是卡片堆叠。
- 顶部大标题不要遮挡中心卡片。
- 左下角可以有一个简洁 readout，显示当前卡片编号和标题。
- 不要做复杂 footer 状态栏，不要像监控系统。
- 移动端必须保持标题、卡片、readout 不重叠。

负面要求：

- 不要 cyberpunk dashboard。
- 不要全黑加青色线框。
- 不要只有 glyph 的空卡片。
- 不要小字过多。
- 不要把卡片做得太暗。
- 不要去掉真实图片。
- 不要重写成普通 carousel。

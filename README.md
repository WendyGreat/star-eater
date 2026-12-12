<div align="center">

<img src="img/promo-cover.jpg" alt="STAR EATER · 噬星者 — Solar System Defense" width="100%">

# 噬星者 · STAR EATER

**挥挥手，捏爆陨石，守住十颗行星。**
**Wave your hand, crush the meteors, guard ten planets.**

一个跑在浏览器里的体感天文科普小游戏 · A motion-controlled astronomy game in your browser

[![在线试玩 Play](https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E8%AF%95%E7%8E%A9-PLAY%20NOW-ffb347?style=for-the-badge)](https://wendygreat.github.io/star-eater/)
[![科普站 Science](https://img.shields.io/badge/%E8%A1%8C%E6%98%9F%E7%A7%91%E6%99%AE%E7%AB%99-SCIENCE%20SITE-4a90d9?style=for-the-badge)](https://wendygreat.github.io/space-for-kids-3d/)
[![three.js](https://img.shields.io/badge/three.js-r160-black?style=flat-square)](https://threejs.org/)
[![No Build](https://img.shields.io/badge/build-none-brightgreen?style=flat-square)](#技术实现--tech-notes)
[![License](https://img.shields.io/badge/license-free%20for%20learning%20%26%20teaching-informational?style=flat-square)](#使用与授权--usage)

</div>

---

## 这是什么 · What is this

你是一颗会「长大」的陨石。太阳系边缘的碎石不断朝行星飞来，**吞掉比你小的，躲开比你大的**，替月球、水星、火星、金星、地球、海王星、天王星、土星、木星和太阳挡下十波陨石雨。

不是点击消除，也不是键盘操作——**抬起手，摄像头看见你的手**：捏合手指就把目标陨石捏碎，握拳放出超声波，双手合十清空整个屏幕。没有摄像头的电脑，用鼠标一样能玩。

> You are a rock that grows. Meteors keep coming for the planets — **swallow the small ones, dodge the big ones** — and hold the line for the Moon, Mercury, Mars, Venus, Earth, Neptune, Uranus, Saturn, Jupiter and the Sun.
>
> No keyboard, no clicking tiles: **raise your hand and the camera sees it.** Pinch to crush, make a fist to fire a shockwave, put your palms together to clear the screen. Mouse mode is one click away.

<div align="center">
<img src="img/art-motion.jpg" alt="Motion control: your hand moves the asteroid" width="86%">
</div>

## 三个关键词 · Three things it is good at

**① 体感 · Motion control**
只用一颗普通摄像头，不戴手套、不拿手柄。手在镜头前 40–80 厘米处自然挥动即可，手心的陨石会跟着走。手指捏合是「捏爆」，握拳是「超声波」，双手合十是「清屏大爆炸」——三个动作对应三个技能，孩子看一遍就会。

**② 天文科普 · Space science**
十关就是太阳系由近及远的真实顺序，每颗行星用真实的直径、真实的公转位置做背景，关卡里能直接看到土星环、木星大红斑、月球环形山。首页是一整张可以自由旋转缩放的太阳系 3D 图，点行星就进关，旁边就是[行星科普站](https://wendygreat.github.io/space-for-kids-3d/)——玩完一关，顺手看看这颗星球到底是什么样。

**③ 老少皆宜 · For all ages**
没有暴力画面，没有失败惩罚式的挫败感：打不过可以重来，攒到的星星可以换外壳和道具。手机、平板、笔记本、台式机都能跑，中文英文一键切换（首次进入默认英文，方便海外朋友）。

<div align="center">
<img src="img/art-solar.jpg" alt="The ten planets of the solar system" width="100%">
</div>

## 怎么玩 · How to play

| 想做的事 | 体感模式（摄像头） | 鼠标模式 |
| --- | --- | --- |
| 移动陨石 | 手掌在镜头前移动 | 移动鼠标 |
| 捏爆小陨石 | **拇指与食指捏合** | **左键单击** |
| 超声波（震碎周围） | **握拳** | **左键双击** |
| 清屏大爆炸 | **双手合十** | **右键** |
| 暂停 | 底栏「暂停」 | 底栏「暂停」 |

规则很简单：**只能吃比你小的石头**，撞上比你大的会掉血掉分；行星血量掉光就输了。每关按剩余血量给 1–3 颗星，星星用来解锁商店里的金属壳、银壳、金壳，以及超声波强化、清屏次数、引力吸附、装甲、推进器和行星护盾。

还有一条「小行星带」无尽模式：180 秒内能吃多少吃多少，专治手痒。

<div align="center">
<img src="img/shot-hub.jpg" alt="Home: the solar system is the level select" width="49%">
<img src="img/shot-level.jpg" alt="Gameplay: guard the Moon" width="49%">
</div>

## 关于手部动作与健康 · A note on hand movement

这一节想说清楚两件事：我们**为什么**把手部动作做成核心玩法，以及它**不是什么**。

**设计上的考虑：**
- 体感模式要求玩的人持续抬手、转腕、开合手指——「捏合」本质上就是一次**拇指与食指的对指动作**，这是手部精细动作里最基础的一环；「握拳、张开」则是反复的抓握练习。
- 手一直在动，人就不会一直瘫在椅子里。对久坐的大人、写作业的孩子、坐得久的长辈来说，它是一个「让人愿意动一动」的由头，而不是又一块盯着的屏幕。
- 适度的上肢与手部活动有助于局部血液循环，这是常识层面的生理规律；把训练藏进游戏里，人才肯坚持。

**它不是什么（请务必读）：**
- 本项目是一个**科普游戏**，**不是医疗器械**，也不提供任何诊断、治疗或康复方案。
- 我们**不承诺**它能预防心血管疾病、脑血栓、心脏病，也**不承诺**任何术后康复效果。这类结论必须由临床研究给出，几句宣传语代替不了。
- 如果你或家人正处于心脑血管疾病治疗期、脑卒中（脑血栓）术后恢复期，**任何活动都请先问主治医生或康复治疗师**。他们同意之后，这个游戏可以作为一种轻松的辅助练习（例如用它做对指训练的趣味引导），但**不能替代**规范的康复训练和药物治疗。
- 玩的时候量力而行：手酸了就停，别为了刷分硬撑；摄像头模式下不要站着大幅甩臂，坐着玩最稳。

> **In short:** the gestures are real hand exercise and real fun — but this is a science game, not a medical device. We make **no claim** about preventing cardiovascular disease, stroke or heart disease, and no claim about post-stroke rehabilitation outcomes. If you are in treatment or recovering from surgery, ask your doctor or physiotherapist first; then enjoy it as a playful extra, never as a replacement for proper rehab.

## 关卡 · Levels

| # | 行星 Planet | 直径 Diameter | 波次 Waves |
| --- | --- | --- | --- |
| ① | 月球 Moon | 3,474 km | 5 |
| ② | 水星 Mercury | 4,879 km | 5 |
| ③ | 火星 Mars | 6,779 km | 5 |
| ④ | 金星 Venus | 12,104 km | 6 |
| ⑤ | 地球 Earth | 12,742 km | 6 |
| ⑥ | 海王星 Neptune | 49,244 km | 6 |
| ⑦ | 天王星 Uranus | 50,724 km | 6 |
| ⑧ | 土星 Saturn | 116,460 km | 7 |
| ⑨ | 木星 Jupiter | 139,820 km | 7 |
| ⑩ | 太阳 Sun | 1,391,000 km | 8 |

顺序就是太阳系由近及远的真实次序；打完一关才解锁下一颗，结算页的「下一关」只有通过才会亮。

## 技术实现 · Tech notes

- **纯静态**：一个 `index.html` + 几个资源目录，没有构建、没有 npm、没有后端。扔进任何静态托管就能跑。
- **three.js r160** 以 base64 data URL 的形式内联在 `lib/three.data.js` 里，所以 `file://` 双击打开也不会被模块 CORS 拦住。
- **手部追踪**：MediaPipe Tasks Vision 的 `HandLandmarker`，21 个关键点，识别捏合距离、握拳张合、双手掌心距离。全部在浏览器本地推理，**画面不上传**。
- **陨石是程序化生成的**：球面噪声起伏 + 随机陨石坑 + 顶点色斑驳，每种石头 3 个外形变体、按尺寸切换细分，所以每颗石头长得都不一样。
- **声音**：Web Audio 播放的音乐与音效，切场景会淡入淡出，右上角可一键静音。
- **双语**：同一份 HTML 里 `zh` / `en` 两套文案，`html.lang-en` 一个 class 切换，连 3D 首页的星球标签和结算页都会跟着切。

## 本地运行 · Run locally

```bash
# 方式一：直接双击 index.html（Chrome / Edge）
# 方式二：起个静态服务（体感模式需要 https 或 localhost 才能拿到摄像头）
python -m http.server 8000
# 然后打开 http://localhost:8000
```

体感模式**必须**在 `https://` 或 `localhost` 下才能调用摄像头；`http://` 的局域网地址会被浏览器直接拒绝。

## 部署 · Deploy

仓库根目录就是站点根目录：

1. Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`；
2. 等一分钟，访问 `https://<你的用户名>.github.io/star-eater/`；
3. 想放到自己的域名下，把这几个目录整个丢进任意静态托管（Netlify / Vercel / OSS / Nginx）也一样能跑。

## 关键词 · Keywords

`体感游戏` `网页游戏` `天文科普` `太阳系` `行星` `儿童科普` `科学教育` `手部训练` `对指练习` `老少皆宜` `中英双语` `three.js` `HTML5` `WebGL` `MediaPipe` `手部追踪` `摄像头互动` `无插件` `静态网站`

`motion control game` `webcam game` `hand tracking` `browser game` `space education` `astronomy for kids` `solar system` `science game` `educational game` `hand exercise` `fine motor practice` `all ages` `bilingual` `threejs` `mediapipe` `html5 canvas` `no build` `static site`

## 使用与授权 · Usage

代码可自由用于学习、教学和二次创作，转载或改编请注明出处并保留本说明。游戏内的图片、音乐、音效为项目自制或 AI 生成，请勿单独抽取商用。

Code is free for learning, teaching and remixing — please credit the source. Art, music and SFX are made for this project; please don't resell them standalone.

## 致谢 · Credits

- 3D 引擎：[three.js](https://threejs.org/)
- 手部识别：[MediaPipe](https://developers.google.com/mediapipe)
- 天文数据：NASA Planetary Fact Sheet
- 姊妹项目：[行星科普站 space-for-kids-3d](https://wendygreat.github.io/space-for-kids-3d/)

<div align="center">

**如果它让你家孩子多问了一句「土星为什么有环」，这个项目就值了。**
**If it made a kid ask "why does Saturn have rings?", this project did its job.**

</div>
# 圣诞星跃 · Jingle Orbit

[在线试玩](https://weakdream.github.io/DEERFLAPPY/) · 双击 JingleOrbit.html 可离线游玩。

## 操作

- 点击上半屏或按 ↓ 召唤倒挂树冠下压。点击下半屏或按 ↑ 召唤正立树冠上托。
- 同向连点叠加速度，反向点抵消惯性。松手滑行减速，星球没有重力。完全飞出上沿或下沿才会失败。
- 亮圈标记下一颗音符星。摘星奏出原音，漏星会短暂滑向错音。Esc 暂停。

## 曲目

《铃儿响叮当》游戏编曲，138 BPM，32 小节，102 颗星。主歌从极光星的冰晶铃过渡到蜜糖星的合成器，副歌在冰镜星用合成京胡与锣鼓接奏，再转入暮火星的木琴与手鼓。最后四小节每小节切换一次背景和音色。

## 开发

直接打开 index.html 即可运行。song.js 定义音符、星位和转场时刻，music.js 用 Web Audio 合成音色，game.js 管理 Three.js 场景和飞行，sky.js 与 panels.js 绘制星球。修改后运行 `node build.cjs` 更新离线版。Three.js r160 的许可见 THREE-LICENSE.txt。

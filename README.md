# 六卡片 · 连续运镜空间画廊（Remotion 复刻）

用 Remotion 复刻的一段 13 秒动效：深灰色摄影棚墙面上，两排带白边的卡片沿水平画廊依次掠过，镜头先轻微左移并推近，再持续向右横移，末尾减速停住。

## 参考片段分析

| 维度 | 观察结果 |
| --- | --- |
| 画幅 | 1920×1080，60 fps，776 帧（约 12.99 s） |
| 背景 | 近黑暖灰 `#191919`，中心略亮，边缘暗角，极轻胶片颗粒 |
| 卡片 | 白色细边（约 11 px），尺寸约 800×460（设计空间），带柔和投影；两排对齐，间距约 880 px |
| 相机 | 0–2 s 从 `scale 0.63` 推近到 `1.0`，同时向左微移；2 s 后持续向右横移，约 550 px/s，11.5 s 后减速 |
| 转场 | 无切镜；卡片从左出画、右侧新卡入画，全部由相机位移产生 |
| 内容 | 暖橙/红色调创作者场景、剪影光环、手机产品图、奶油色文案卡、巨大橙色 `U.G.C.` 字卡 |
| 强调色 | 橙色 `#ff6a00`；文字卡为奶油底 `#f2efe6` + 深色无衬线字 |
| 音频 | 原片段带一条氛围音乐轨，已作为可选素材放入 `public/audio/` |

相机轨迹和卡片世界坐标是通过对参考视频逐帧检测白色边框、透视校正、特征匹配后拟合得到的，参数集中在 `src/data.ts`。

## 目录

- `src/data.ts` — 相机关键帧、卡片世界坐标、时间轴常量
- `src/Gallery.tsx` — 场景组件：相机插值、卡片布局、背景与颗粒
- `src/Root.tsx` / `src/index.ts` — Remotion 注册入口
- `public/assets/` — 从参考片段校正、去边后得到的六张卡片图
- `public/audio/reference.m4a` — 原片段音轨（如不需要可在 `Gallery.tsx` 中移除 `<Audio>`）

## 本地运行

```bash
npm install
npm start            # 打开 Remotion Studio 预览
```

## 渲染

```bash
npm run render       # 输出 out/six-cards-gallery.mp4 (H.264, 1920x1080, 60fps)
```

等价命令：

```bash
npx remotion render SixCardsGallery out/six-cards-gallery.mp4 --codec=h264 --crf=18
```

抽取单帧：

```bash
npm run still        # out/frame.png（第 120 帧）
```

## 说明

本项目仅用于动效复刻练习。卡片素材取自用户提供的参考片段并经过透视校正；音频文件同样来自该片段，若用于公开发布请自行替换或移除。

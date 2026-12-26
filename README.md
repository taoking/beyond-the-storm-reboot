# 风雪之外 · Beyond the Storm Reboot

一间可以陪人工作的风雪木屋。人在现实里专注，屋里的人也照自己的节奏生活。天气好时，可以走进松林，带点东西回来。

[阅读重启报告](docs/报告.md) · [下载七页 PDF 原版](docs/风雪之外_重启报告.pdf) · [查看模拟结果](verification/results)

![风雪木屋早期概念图](docs/images/概念.png)

## 当前进度

2026 年 12 月 27 日，已用[原项目 556edee](https://github.com/taoking/beyond-the-storm/tree/556edee) 复跑四份模拟，结果与 12 月 20 日一致。本仓库用于重启设计与验证，游戏源码仍在原项目。

## 第一轮要验证什么

- 工作时不开面板，能否从炉火、脚步和门口的痕迹知道屋里有人生活？
- 完成一次专注后，能否看出刚才这段时间留下了什么？
- 去一次松林，回家时是否认得出自己带回的东西？

先用一个雪天、两个固定视角和一次短途采集做出可玩的版本，再用五个工作日判断是否值得继续扩展。

## 复验

使用 Node.js 26，在本仓库根目录执行以下命令，将参数替换为原项目的 game 目录。脚本只读取原项目，临时结果将与仓库内的基准文件逐一比较。

```sh
sh verification/check.sh "/path/to/Beyond the Storm-new/game"
```

[首轮](verification/首轮.mjs)模拟新档立即开始 25/5，[时差](verification/时差.mjs)比较不同启动时刻。[观察](verification/观察.mjs)是独立的正向计时补充实验，使用另一组种子。长期陪伴数据由原项目的 tools/report.ts 生成。以上指标衡量角色位置，不能代替真人体验。

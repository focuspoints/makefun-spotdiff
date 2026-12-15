# Postcat · 猫咪邮差找不同

[![make.fun 赏金赛](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![排名](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/focuspoints/makefun-spotdiff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![奖励](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/focuspoints/makefun-spotdiff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

黑猫邮差带着四对明信片出发了。从晴湾的灯塔到夜空中的邮船，找到左右画面里悄悄变样的细节，把信送到下一站。

![晴湾关卡的实机画面](screenshots/01-bay.jpg)

## 开始游戏

用桌面版 Chrome 打开 [game/index.html](game/index.html) 即可离线玩。也可以在仓库根目录运行以下命令，访问 [本地游戏](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory game
```

点击任意一侧的不同之处，两张图会同时画圈。顶部的 **left** 表示还差几处。每关有三次提示，虚线圈只指示范围，需要自己点中才算找到。

| 操作 | 键盘 |
| --- | --- |
| 移动双图准星 | 方向键，按住 Shift 微调 |
| 标记当前位置 | 空格或 Enter |
| 开关双图放大镜 | Z |
| 请求提示 | H |
| 暂停或继续 | P 或 Esc |
| 重玩本关 | R 后确认 |
| 开关音效 | M |

## 送信路线与计分

| 站点 | 要找的差异 | 限时 |
| --- | ---: | ---: |
| 晴湾灯塔 · Sunbell Bay | 6 | 120 秒 |
| 温室邮局 · Glasshouse Post | 7 | 115 秒 |
| 红枫快车 · Maple Express | 8 | 110 秒 |
| 午夜邮航 · Midnight Air | 9 | 105 秒 |

每处基础分为 100 分。间隔小于 6.5 秒连续找对，第二次得 200 分，第三次起每次得 300 分。点错会扣 5 秒并中断连击，重复点击已圈出的差异不扣分。过关时，剩余时间每秒奖励 2 分，每次未用的提示奖励 50 分。

切到其他标签页会自动暂停。时间用尽可以重试，保留前面各关的得分。整条路线有 42 处候选差异，一趟找 30 处。通关后选 **New trip** 换一组细节。

## 生成评审材料

使用 Node.js 22.18 或以上版本，在仓库根目录执行以下命令。

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

程序将 `game/` 和 `screenshots/` 写入输出目录，调用官方的 `vendor/makefun-game.ts` 生成 `dossier.json`。评测环境默认输出到 `/output`。

所有场景与角色均由 Canvas 在本地绘制，音效由 Web Audio 合成。四张截图记录了浏览器中的实际游玩过程。

代码按 [MIT 许可证](LICENSE) 发布。

# xxx｜游戏策划作品集

**玩法 / 关卡策划实习 · 中国传媒大学 · 2029 届**

> [查看在线作品集](https://ly99lll.github.io/)　·　[试玩《口袋引力》](https://ly99lll.github.io/games/pocket-gravity/)　·　[试玩《满单！》](https://ly99lll.github.io/games/full-cart/)
>
> 站点已发布并通过 GitHub Pages 构建（仓库 `ly99LLL.github.io`，`main` 分支根目录）；上述链接均已实测返回 HTTP 200。

| 作品 | 设计重点 | 展示方式 |
| --- | --- | --- |
| **口袋引力 Pocket Gravity** | 四向牵引、教学关卡、BFS 可解性 | [页面案例](https://ly99lll.github.io/#pocket-gravity) · [在线试玩](https://ly99lll.github.io/games/pocket-gravity/) |
| **满单！ FULL CART** | 订单目标、合成操作与难度节奏 | [页面案例](https://ly99lll.github.io/#full-cart) · [在线试玩](https://ly99lll.github.io/games/full-cart/) |
| **烽烟四起 Rise of Flames** | 「守·望」赛题 → 多步操作链、提示分层 | [页面案例](https://ly99lll.github.io/#rise-of-flames) · [作品页](https://atompie.osgame.org/assets/1400) · [开源仓库](https://atomgit.com/melonLi/riseOfFlames) |
| **拆布 UNRAVEL** | 一笔路线、逐针反馈与穿叠信息 | [页面图文](https://ly99lll.github.io/#unravel)；**无试玩入口** |

![口袋引力 H5 原型截图](assets/pocket-gravity.webp)

此目录是可以直接放到 **GitHub Pages 仓库根目录** 的纯静态站点。首页为 `index.html`；`games/pocket-gravity/` 与 `games/full-cart/` 是本地 H5 原型的可玩静态发行包；`assets/` 是从原型实际运行中取得的作品截图。《拆布 UNRAVEL》仅展示截图与设计说明，未放试玩入口。

## 本地检查

在本目录启动静态服务器：

```powershell
python -m http.server 8765
```

然后打开 `http://127.0.0.1:8765/`，依次检查首页、两款游戏的「开始试玩」、三张可点击放大的截图，以及窄屏排版。关卡数、求解器/回归记录与玩家体验不应混为一谈：页面明确注明 BFS、固定种子模拟、自动化检查无法替代真人试玩。

## 已完成的发布状态与后续更新

站点当前已发布：仓库 `ly99LLL.github.io`（Public），Pages 来源为 `main` 分支根目录，线上首页 https://ly99lll.github.io/ 与两个试玩页均返回 HTTP 200。

日常更新只需在本目录提交并推送：

```powershell
git add .
git commit -m "docs: 更新作品集内容"
git push
```

推送后等待 Pages 重新构建（通常 30–90 秒），再刷新线上地址确认。若改用其他仓库名，例如 `game-portfolio`，相对链接仍可用，但简历中的作品集地址必须同步改写。

## 发布前核对

- [ ] 页面中的 `xxx` 已替换为真实姓名，且允许公开；联系信息未提供，因此当前只展示 GitHub 主页。
- [x] 浏览器实测首页与两款试玩：三张截图均加载，无横向溢出，无控制台报错（仅游戏自身缺 favicon，已由站点根目录 `favicon.ico` 兜底）。
- [x] 《拆布》仅有图片说明，没有试玩链接。
- [ ] 原型及截图不包含账户密钥、他人个人信息、付费授权素材或不可公开的比赛文档。
- [x] 两版简历中的作品集 URL 与实际公开地址一致；未确认的个人职责/比赛奖项不要写为既成事实。

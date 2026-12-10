# xxx｜游戏策划作品集

**玩法 / 关卡策划实习 · 中国传媒大学 · 2029 届**

> [查看在线作品集](https://ly99LLL.github.io/)　·　[试玩《口袋引力》](https://ly99LLL.github.io/games/pocket-gravity/)　·　[试玩《满单！》](https://ly99LLL.github.io/games/full-cart/)
>
> 上述在线链接须在首次启用 GitHub Pages 并确认站点上线后才可用；如果仓库名不是 `ly99LLL.github.io`，请按实际项目路径同步改写本页链接。

| 作品 | 设计重点 | 展示方式 |
| --- | --- | --- |
| **口袋引力 Pocket Gravity** | 四向牵引、教学关卡、BFS 可解性 | [页面案例](https://ly99LLL.github.io/#pocket-gravity) · [在线试玩](https://ly99LLL.github.io/games/pocket-gravity/) |
| **满单！ FULL CART** | 订单目标、合成操作与难度节奏 | [页面案例](https://ly99LLL.github.io/#full-cart) · [在线试玩](https://ly99LLL.github.io/games/full-cart/) |
| **拆布 UNRAVEL** | 一笔路线、逐针反馈与穿叠信息 | [页面图文](https://ly99LLL.github.io/#unravel)；**无试玩入口** |

![口袋引力 H5 原型截图](assets/pocket-gravity.webp)

此目录是可以直接放到 **GitHub Pages 仓库根目录** 的纯静态站点。首页为 `index.html`；`games/pocket-gravity/` 与 `games/full-cart/` 是本地 H5 原型的可玩静态发行包；`assets/` 是从原型实际运行中取得的作品截图。《拆布 UNRAVEL》仅展示截图与设计说明，未放试玩入口。

## 本地检查

在本目录启动静态服务器：

```powershell
python -m http.server 8765
```

然后打开 `http://127.0.0.1:8765/`，依次检查首页、两款游戏的「开始试玩」、三张可点击放大的截图，以及窄屏排版。关卡数、求解器/回归记录与玩家体验不应混为一谈：页面明确注明 BFS、固定种子模拟、自动化检查无法替代真人试玩。

## 发布到 GitHub Pages

目标仓库推荐命名为 `ly99LLL.github.io`（**必须**以实际 GitHub 账号为准），此时站点地址为 `https://ly99LLL.github.io/`，试玩地址分别为 `https://ly99LLL.github.io/games/pocket-gravity/` 和 `https://ly99LLL.github.io/games/full-cart/`。

1. 用本机自己的 GitHub 账号授权 GitHub CLI：`gh auth login`；**不要**将个人访问令牌贴给他人或写入项目。
2. 进入本目录，运行 `git init -b main`、`git add .`、`git commit -m "feat: 发布游戏策划作品集与可玩原型"`。
3. 运行 `gh repo create ly99LLL.github.io --public --source . --remote origin --push`（若仓库已存在，则配置其远端并推送 `main`）。
4. 在 GitHub 仓库 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch / main / (root)** 并保存。待部署完成后，用上述三个 HTTPS 地址分别打开验证，不要以本地测试代替线上验收。

如果使用其他仓库名称，例如 `game-portfolio`，页面仍可用：相对链接会从 `https://ly99LLL.github.io/game-portfolio/` 解析；但简历里的作品集地址也必须一起改成该 URL。

## 发布前核对

- [ ] 页面中的 `xxx` 已替换为真实姓名，且允许公开；联系信息未提供，因此当前只展示 GitHub 主页。
- [ ] 浏览器打开首页与两款试玩，无 404、空白图或控制台资源错误。
- [ ] 《拆布》仅有图片说明，没有试玩链接。
- [ ] 原型及截图不包含账户密钥、他人个人信息、付费授权素材或不可公开的比赛文档。
- [ ] 两版简历中的作品集 URL 与实际公开地址一致；未确认的个人职责/比赛奖项不要写为既成事实。

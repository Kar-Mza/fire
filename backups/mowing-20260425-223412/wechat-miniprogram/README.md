# 微信小程序迁移草案

这是当前 HTML 原型的微信小程序骨架版，不是完整 1:1 游戏移植。

## 怎么用

1. 用微信开发者工具新建一个小程序项目。
2. 把本目录作为 `miniprogramRoot` 对应内容导入。
3. 把 `assets/ui/` 保持在项目可访问路径下。
4. 先跑 `pages/index/index`，确认登录/大厅/战斗/结算四个状态能切换。

## 当前已转成的内容

- 登录页
- 大厅页
- 战斗页壳子
- 结算页
- 顶部 HUD
- 左侧弹药舱
- 底部 4 图标商店
- 摇杆占位
- 游客 / 用户账号切换
- 本地存档
- 基础埋点
- 地图等级选择与门槛检查
- 大厅卡片式布局
- 素材方向板与元素板（见 `assets/marketing/`）

## 还缺什么

详细清单见 [docs/wechat-trial-checklist.md](/Users/kar/Documents/Codex/2026-04-21-show-me-what-can-you-do/docs/wechat-trial-checklist.md)。

## 投放前建议

- 先做成可稳定运行的 MVP，再上投放。
- 如果主要是“实时动作 + 大量特效”，长期更建议考虑微信小游戏而不是普通小程序。

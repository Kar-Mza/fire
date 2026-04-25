# 腾讯小游戏规范与当前项目风险说明

## 参考的官方入口
- 微信小游戏开发文档：
  [https://developers.weixin.qq.com/minigame/dev/](https://developers.weixin.qq.com/minigame/dev/)
- 微信小程序开发文档：
  [https://developers.weixin.qq.com/miniprogram/dev/framework/](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- 微信小程序平台运营规范：
  [https://developers.weixin.qq.com/miniprogram/product/](https://developers.weixin.qq.com/miniprogram/product/)
- 微信小程序设计相关入口：
  [https://developers.weixin.qq.com/miniprogram/design/](https://developers.weixin.qq.com/miniprogram/design/)

## 设计与投放时应遵守的重点
- 不要使用未获授权的游戏名称、角色、美术、音乐、剧情和地图。
- 不要在图标、启动图、登录图、结算图里使用会让人误解为官方授权或第三方认证的标识。
- 不要出现诱导分享、诱导关注、诱导下载、诱导跳转的文案和流程。
- 不要虚构平台背书、评级、证书、奖项、合作方或支付能力。
- 不要收集与游戏功能无关的个人信息；账号体系应尽量走微信官方登录链路。
- 不要把普通小程序包装成别的品类规避审核；如果按“小游戏”发布，就按小游戏规范准备素材和类目。
- 素材文案要真实，不要写出实际并不存在的功能、奖励或玩法。

## 当前项目里已经处理的点
- 已把可见标题里的“重装机兵：霓虹废土”改成原创名称“废土霓虹战车”。

## 当前仍需注意的风险
- 项目创意源头来自《重装机兵》。
  说明：
  只要继续沿用原作名称、角色、怪物、剧情、专有名词、经典地图结构或高辨识度美术，就有版权和审核风险。
- 当前生成的营销方向图里带有类似“16+ 适龄提示”的徽记。
  说明：
  这类标识如果不是平台正式要求、也不是你已获得的正式评级素材，提交审核或投放时不应直接使用，避免构成误导。
- 当前还有“风格参考《霓虹深渊·无限》”的创作背景。
  说明：
  参考风格可以，但不能做成高相似 UI、图标、构图、按钮样式和宣传语，避免构成近似抄袭或混淆。
- 已移除“测试档案 ID”手动输入逻辑，但仍未接入微信官方登录链路。
  说明：
  正式上线仍需改成 `wx.login` + 服务端 `openid/unionid` 映射，不建议以设备游客档作为最终账号方案。

## 我给你的执行建议
- 对外统一使用原创名称、原创世界观、原创敌人和原创装备命名。
- 下一版营销图移除任何疑似官方评级、认证、审批、平台背书图标。
- 登录和账号系统改为 `wx.login` + 服务端 `openid/unionid` 映射。
- 审核素材里只展示当前版本真实可玩的界面与真实功能。

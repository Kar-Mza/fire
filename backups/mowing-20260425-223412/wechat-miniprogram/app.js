const { loadAccount, loadSave, pushAnalytics } = require("./utils/storage");

App({
  globalData: {
    account: null,
    profile: null,
    sessionId: null,
  },

  onLaunch() {
    const logs = wx.getStorageSync("logs") || [];
    logs.unshift(Date.now());
    wx.setStorageSync("logs", logs);

    const account = loadAccount();
    this.globalData.account = account;
    this.globalData.profile = loadSave(account, null);
    this.globalData.sessionId = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

    pushAnalytics({
      event: "session_start",
      accountMode: account.mode,
      accountId: account.id,
      source: "app_launch",
    });
  },
});

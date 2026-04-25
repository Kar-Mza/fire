const ACCOUNT_KEY = "wdwt.account";
const ANALYTICS_KEY = "wdwt.analytics";
const SAVE_PREFIX = "wdwt.save.";

function randomId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getDeviceId() {
  let deviceId = wx.getStorageSync("wdwt.device_id");
  if (!deviceId) {
    deviceId = randomId("device");
    wx.setStorageSync("wdwt.device_id", deviceId);
  }
  return deviceId;
}

function getDefaultAccount() {
  const deviceId = getDeviceId();
  return {
    mode: "guest",
    id: deviceId,
    label: "游客模式（设备绑定）",
    createdAt: Date.now(),
  };
}

function loadAccount() {
  const stored = wx.getStorageSync(ACCOUNT_KEY);
  if (stored && stored.id) return stored;
  const account = getDefaultAccount();
  wx.setStorageSync(ACCOUNT_KEY, account);
  return account;
}

function saveAccount(account) {
  wx.setStorageSync(ACCOUNT_KEY, account);
  return account;
}

function getSaveKey(account) {
  return `${SAVE_PREFIX}${account.mode}.${account.id}`;
}

function loadSave(account, fallback) {
  return wx.getStorageSync(getSaveKey(account)) || fallback;
}

function saveSave(account, data) {
  wx.setStorageSync(getSaveKey(account), data);
  return data;
}

function loadAnalytics() {
  return wx.getStorageSync(ANALYTICS_KEY) || [];
}

function saveAnalytics(events) {
  wx.setStorageSync(ANALYTICS_KEY, events);
}

function pushAnalytics(event) {
  const events = loadAnalytics();
  events.unshift({
    ...event,
    id: randomId("evt"),
    ts: Date.now(),
  });
  saveAnalytics(events.slice(0, 400));
}

module.exports = {
  clamp,
  getDeviceId,
  loadAccount,
  saveAccount,
  loadSave,
  saveSave,
  pushAnalytics,
  randomId,
};

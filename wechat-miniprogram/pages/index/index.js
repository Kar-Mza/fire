const balance = require("../../utils/balance");
const {
  clamp,
  loadAccount,
  loadSave,
  saveSave,
  pushAnalytics,
} = require("../../utils/storage");

function createShells(count) {
  return Array.from({ length: count }, () => ({ empty: false }));
}

function createDefaultProfile(account) {
  return {
    accountMode: account.mode,
    accountId: account.id,
    accountLabel: account.label,
    playerLevel: 1,
    playerExp: 0,
    playerExpNeed: 86,
    hpMax: balance.player.hp,
    hpCurrent: balance.player.hp,
    armorRate: 0.05,
    gold: balance.economy.goldStart,
    warehouseGold: 0,
    inventoryCapacity: 10,
    inventoryUsed: 0,
    mapId: balance.maps[0].id,
    mapLevel: 1,
    mainAmmo: balance.mainWeapon.magCapacity,
    mainAmmoMax: balance.mainWeapon.magCapacity,
    reloadProgress: 0,
    reloading: false,
    killCount: 0,
    surviveSec: 0,
    weaponStats: {
      mainLevel: 1,
      subLevel: 1,
      aiLevel: 1,
      chassisLevel: 1,
      engineLevel: 1,
      armorLevel: 1,
    },
    equipmentSlots: {
      main: null,
      sub: null,
      ai: null,
      engine: null,
      chassis: null,
      armor: null,
    },
    inventory: [],
  };
}

function randomOfferCost(level) {
  const spread = balance.shop.randomCostMax - balance.shop.randomCostMin;
  return balance.shop.randomCostMin + Math.floor(level * (spread / 10 + 2));
}

Page({
  data: {
    screen: "login",
    showHelp: false,
    accountMode: "guest",
    accountId: "",
    accountLabel: "游客模式（设备绑定）",
    mapCards: balance.maps,
    selectedMapId: balance.maps[0].id,
    selectedMapLevel: 1,
    mapGateText: "地图等级 1，允许进入战车等级差值 ≤ 5 的地图。",
    mapHintText: "",
    hpPercent: 100,
    xpPercent: 0,
    reloadPercent: 0,
    ammoText: "主炮弹药 16/16 | 每发填装成本 8 金币",
    leftAmmoText: "16/16 | 每发 8 金币",
    metaText: "时间 0.0s | 战车Lv.1 | 金币 60 | 生命 190/190",
    settlementText: "这里展示本局生存时间、击杀数、金币与仓储资金。",
    shells: createShells(balance.mainWeapon.magCapacity),
    joystickX: 0,
    joystickY: 0,
    inventoryCapacity: 10,
    inventoryUsed: 0,
    inventorySummary: "背包 0/10",
    warehouseGold: 0,
    battleHint: "战斗界面未开始。",
    accountHint: "当前演示版默认绑定设备账号，正式上线建议接入微信授权登录。",
    loadoutText: "主炮 / 副炮 / AI / 底盘 / 发动机 / 装甲 均可在大厅整备。",
  },

  onLoad() {
    this.app = getApp();
    this.canvasCtx = null;
    this.account = loadAccount();
    this.profile = loadSave(this.account, null) || createDefaultProfile(this.account);
    this.syncFromProfile();
    this.track("screen_open", { screen: "login" });
  },

  onReady() {
    this.canvasCtx = wx.createCanvasContext("battleCanvas", this);
    this.drawBattlePlaceholder();
  },

  onShow() {
    this.drawBattlePlaceholder();
  },

  syncFromProfile() {
    const profile = this.profile;
    const map = balance.maps.find((item) => item.id === profile.mapId) || balance.maps[0];
    const mapGap = profile.mapLevel - profile.playerLevel;
    const hpPercent = Math.round((profile.hpCurrent / profile.hpMax) * 100);
    const xpPercent = Math.min(100, Math.round((profile.playerExp / profile.playerExpNeed) * 100));
    const reloadPercent = profile.reloading ? Math.round(profile.reloadProgress * 100) : 0;
    const mapHintText = mapGap <= 5
      ? `当前地图：${map.name} | 可进入`
      : `当前地图：${map.name} | 地图等级超出限制`;

    this.setData({
      accountMode: profile.accountMode,
      accountId: profile.accountId,
      accountLabel: profile.accountLabel,
      selectedMapId: profile.mapId,
      selectedMapLevel: profile.mapLevel,
      mapGateText: `地图等级 ${profile.mapLevel}，允许选择战车等级差值 ≤ 5 的地图。`,
      mapHintText,
      hpPercent,
      xpPercent,
      reloadPercent,
      ammoText: `主炮弹药 ${profile.mainAmmo}/${profile.mainAmmoMax} | 每发填装成本 ${this.getReloadCost()} 金币`,
      leftAmmoText: `${profile.mainAmmo}/${profile.mainAmmoMax} | 每发 ${this.getReloadCost()} 金币`,
      metaText: `时间 ${profile.surviveSec.toFixed(1)}s | 战车Lv.${profile.playerLevel} | 金币 ${profile.gold} | 生命 ${profile.hpCurrent}/${profile.hpMax}`,
      shells: createShells(profile.mainAmmoMax).map((shell, index) => ({ empty: index >= profile.mainAmmo })),
      inventoryCapacity: profile.inventoryCapacity,
      inventoryUsed: profile.inventoryUsed,
      inventorySummary: `背包 ${profile.inventoryUsed}/${profile.inventoryCapacity}`,
      warehouseGold: profile.warehouseGold,
      battleHint: `账号：${profile.accountLabel}，当前档位已保存。`,
      settlementText: `战车Lv.${profile.playerLevel} / 击杀 ${profile.killCount} / 仓储资金 ${profile.warehouseGold}`,
    });
  },

  persistProfile(extra = {}) {
    this.profile = {
      ...this.profile,
      ...extra,
    };
    saveSave(this.account, this.profile);
    if (this.app && this.app.globalData) {
      this.app.globalData.profile = this.profile;
    }
    this.syncFromProfile();
  },

  track(event, params = {}) {
    pushAnalytics({
      event,
      accountMode: this.account.mode,
      accountId: this.account.id,
      screen: this.data.screen,
      ...params,
    });
  },

  getReloadCost() {
    const level = this.profile?.weaponStats?.mainLevel || 1;
    return Math.round(balance.mainWeapon.shellCostBase * (1 + (level - 1) * 0.13));
  },

  drawBattlePlaceholder() {
    if (!this.canvasCtx) return;
    const sys = wx.getSystemInfoSync();
    const w = sys.windowWidth - 20;
    const h = Math.floor(sys.windowHeight * 0.62);
    const ctx = this.canvasCtx;
    ctx.clearRect(0, 0, w, h);
    ctx.setFillStyle("#090e17");
    ctx.fillRect(0, 0, w, h);
    ctx.setStrokeStyle("rgba(120, 170, 255, 0.12)");
    for (let x = 0; x < w; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.setFillStyle("rgba(114, 216, 255, 0.12)");
    ctx.fillRect(w * 0.42, h * 0.44, 90, 48);
    ctx.setFillStyle("#dff5ff");
    ctx.setFontSize(13);
    ctx.fillText("战车", w * 0.44, h * 0.47);
    ctx.fillText("战场态势", 16, 22);
    ctx.draw();
  },

  goLogin() {
    this.setData({ screen: "login" });
    this.track("screen_open", { screen: "login" });
  },

  goLobby() {
    this.setData({ screen: "lobby" });
    this.track("screen_open", { screen: "lobby" });
  },

  goBattle() {
    const mapGap = this.profile.mapLevel - this.profile.playerLevel;
    if (mapGap > 5) {
      wx.showToast({ title: "地图等级过高", icon: "none" });
      return;
    }
    this.setData({ screen: "battle" });
    this.track("session_start", {
      mapId: this.profile.mapId,
      mapLevel: this.profile.mapLevel,
    });
    this.drawBattlePlaceholder();
  },

  goSettlement() {
    this.setData({ screen: "settlement" });
    this.track("session_end", {
      survivalSec: this.profile.surviveSec,
      enemiesKilled: this.profile.killCount,
      goldEnd: this.profile.gold,
    });
  },

  selectMap(e) {
    const mapId = e.currentTarget.dataset.id;
    const map = balance.maps.find((item) => item.id === mapId);
    if (!map) return;
    const nextLevel = clamp(Number(this.data.selectedMapLevel) || 1, map.minLevel, 100);
    this.persistProfile({ mapId, mapLevel: nextLevel });
    wx.showToast({ title: `已选择 ${map.name}`, icon: "none" });
    this.track("map_select", { mapId, mapLevel: nextLevel });
  },

  onMapLevelChange(e) {
    const level = clamp(Number(e.detail.value) || 1, 1, 100);
    const map = balance.maps.find((item) => item.id === this.profile.mapId) || balance.maps[0];
    const finalLevel = Math.max(level, map.minLevel);
    this.persistProfile({ mapLevel: finalLevel });
    this.track("map_level_change", { mapId: map.id, mapLevel: finalLevel });
  },

  buyHull() {
    this.applyShopPurchase("hull");
  },

  buyArmor() {
    this.applyShopPurchase("armor");
  },

  buyRepair() {
    this.applyShopPurchase("repair");
  },

  buyRandom() {
    this.applyShopPurchase("random");
  },

  applyShopPurchase(kind) {
    const level = this.profile.weaponStats.mainLevel;
    const costs = {
      hull: balance.shop.hullCostBase + level * 18,
      armor: balance.shop.armorCostBase + level * 22,
      repair: balance.shop.repairCost,
      random: randomOfferCost(level),
    };
    const cost = costs[kind];
    if (this.profile.gold < cost) {
      wx.showToast({ title: "金币不足", icon: "none" });
      this.track("shop_purchase_fail", { itemKey: kind, failReason: "gold" });
      return;
    }
    const next = { ...this.profile, gold: this.profile.gold - cost };
    if (kind === "hull") {
      next.hpMax += 34;
      next.hpCurrent = Math.min(next.hpMax, next.hpCurrent + 34);
    } else if (kind === "armor") {
      next.armorRate = Math.min(0.6, next.armorRate + 0.055);
    } else if (kind === "repair") {
      next.hpCurrent = Math.min(next.hpMax, Math.round(next.hpMax * 0.3 + next.hpCurrent));
    } else if (kind === "random") {
      next.playerExp += 12;
    }
    this.persistProfile(next);
    wx.showToast({ title: "购买成功", icon: "success" });
    this.track("shop_purchase", { itemKey: kind, itemCost: cost });
  },

  openShopHelp() {
    this.setData({ showHelp: true });
  },

  closeShopHelp() {
    this.setData({ showHelp: false });
  },

  noop() {},

  joystickStart(e) {
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    this._joystickBase = { x: touch.clientX, y: touch.clientY };
    this.setData({ joystickX: 0, joystickY: 0 });
  },

  joystickMove(e) {
    const touch = e.touches && e.touches[0];
    if (!touch || !this._joystickBase) return;
    const dx = clamp(touch.clientX - this._joystickBase.x, -34, 34);
    const dy = clamp(touch.clientY - this._joystickBase.y, -34, 34);
    this.setData({ joystickX: dx, joystickY: dy });
  },

  joystickEnd() {
    this._joystickBase = null;
    this.setData({ joystickX: 0, joystickY: 0 });
  },
});

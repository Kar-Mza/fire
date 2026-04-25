const balance = {
  player: {
    hp: 190,
    speed: 225,
    pickupBase: 26,
  },
  mainWeapon: {
    intervalSec: 2,
    damage: 95,
    magCapacity: 16,
    reloadTimeSec: 3.5,
    shellCostBase: 8,
  },
  subWeapon: {
    intervalSec: 0.5,
    damageRatioToEnemyHp: 0.2,
    rangePx: 150,
  },
  enemy: {
    hpBase: 38,
    speedInitialMultiplier: 0.8,
  },
  economy: {
    goldStart: 60,
    goldDropMin: 5,
    goldDropMax: 10,
    xpDropMin: 3.2,
    xpDropMax: 5.4,
  },
  shop: {
    hullCostBase: 45,
    armorCostBase: 58,
    repairCost: 30,
    randomCostMin: 68,
    randomCostMax: 80,
  },
  maps: [
    { id: "wasteland", name: "荒漠裂谷", minLevel: 1, bg: "废土沙海" },
    { id: "canal", name: "霓虹运河", minLevel: 12, bg: "潮湿霓虹" },
    { id: "metro", name: "废轨都市", minLevel: 24, bg: "立体废城" },
  ],
};

module.exports = balance;

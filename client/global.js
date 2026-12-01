const _0x20cfd9 = _0xc0dd;
(function (_0x4cd244, _0x1be611) {
  const _0x4ceaaf = _0xc0dd,
    _0x2e51ca = _0x4cd244();
  while (!![]) {
    try {
      const _0x15ecac =
        -parseInt(_0x4ceaaf(0x7f)) / 0x1 +
        parseInt(_0x4ceaaf(0xd9)) / 0x2 +
        (-parseInt(_0x4ceaaf(0xea)) / 0x3) * (parseInt(_0x4ceaaf(0x78)) / 0x4) +
        (-parseInt(_0x4ceaaf(0xa8)) / 0x5) *
          (-parseInt(_0x4ceaaf(0x8d)) / 0x6) +
        (-parseInt(_0x4ceaaf(0xb2)) / 0x7) * (parseInt(_0x4ceaaf(0xc7)) / 0x8) +
        (-parseInt(_0x4ceaaf(0x90)) / 0x9) *
          (-parseInt(_0x4ceaaf(0x9d)) / 0xa) +
        parseInt(_0x4ceaaf(0x77)) / 0xb;
      if (_0x15ecac === _0x1be611) break;
      else _0x2e51ca["push"](_0x2e51ca["shift"]());
    } catch (_0x2196a4) {
      _0x2e51ca["push"](_0x2e51ca["shift"]());
    }
  }
})(_0xcd13, 0x1a6e0);
import { util } from "./util.js";
const missingno = {
  index: -0x1,
  name: _0x20cfd9(0xe7),
  x: 0x0,
  y: 0x0,
  color: _0x20cfd9(0xfd),
  strokeWidth: 0x1,
  upgradeColor: null,
  glow: { radius: null, color: null, alpha: 0x1, recursion: 0x1 },
  borderless: ![],
  drawFill: !![],
  shape: _0x20cfd9(0xd7),
  imageInterpolation: "bilinear",
  size: 0xc,
  realSize: 0xc,
  facing: 0x0,
  position: { axis: 0x2, middle: { x: 0x0, y: 0x0 } },
  statnames: {
    body_damage: _0x20cfd9(0xeb),
    max_health: _0x20cfd9(0xeb),
    bullet_speed: "???",
    bullet_health: _0x20cfd9(0xeb),
    bullet_pen: _0x20cfd9(0xeb),
    bullet_damage: _0x20cfd9(0xeb),
    reload: _0x20cfd9(0xeb),
    move_speed: _0x20cfd9(0xeb),
    shield_regen: _0x20cfd9(0xeb),
    shield_cap: _0x20cfd9(0xeb),
  },
  rerootUpgradeTree: _0x20cfd9(0xcf),
  className: _0x20cfd9(0xe7),
  upgrades: [],
  guns: [],
  turrets: [],
  props: [],
};
function Clickable() {
  const _0x3d1666 = {
    bFtZn: function (_0x567462, _0x3cf0d1) {
      return _0x567462 * _0x3cf0d1;
    },
    zbbRE: function (_0x3e2ce4, _0x57e5cf) {
      return _0x3e2ce4 * _0x57e5cf;
    },
    dLOhv: function (_0x2f502b, _0x15a377) {
      return _0x2f502b - _0x15a377;
    },
    QaHLh: function (_0x5e28a8, _0x5d1b65) {
      return _0x5e28a8 <= _0x5d1b65;
    },
  };
  let _0x2adf52 = { x: 0x0, y: 0x0, w: 0x0, h: 0x0 },
    _0x58ac69 = ![];
  return {
    set: (_0x2e57eb, _0x433c88, _0x1ff136, _0x1c99f9) => {
      const _0x45a44d = _0xc0dd,
        _0x22c4ea = _0x45a44d(0xe0)[_0x45a44d(0x105)]("|");
      let _0x1c847f = 0x0;
      while (!![]) {
        switch (_0x22c4ea[_0x1c847f++]) {
          case "0":
            _0x2adf52["x"] = _0x3d1666[_0x45a44d(0xf1)](
              _0x2e57eb,
              global[_0x45a44d(0x10c)],
            );
            continue;
          case "1":
            _0x2adf52["h"] = _0x1c99f9 * global[_0x45a44d(0x10c)];
            continue;
          case "2":
            _0x2adf52["y"] = _0x3d1666["zbbRE"](
              _0x433c88,
              global[_0x45a44d(0x10c)],
            );
            continue;
          case "3":
            _0x58ac69 = !![];
            continue;
          case "4":
            _0x2adf52["w"] = _0x1ff136 * global[_0x45a44d(0x10c)];
            continue;
        }
        break;
      }
    },
    check: (_0x359d97) => {
      const _0xdcd533 = _0xc0dd;
      let _0x41cc9a = Math[_0xdcd533(0xf8)](
          _0x3d1666["dLOhv"](_0x359d97["x"], _0x2adf52["x"]),
        ),
        _0x3cf28a = Math[_0xdcd533(0xf8)](_0x359d97["y"] - _0x2adf52["y"]);
      return (
        _0x58ac69 &&
        _0x41cc9a >= 0x0 &&
        _0x3cf28a >= 0x0 &&
        _0x3d1666["QaHLh"](_0x41cc9a, _0x2adf52["w"]) &&
        _0x3cf28a <= _0x2adf52["h"]
      );
    },
    hide: () => {
      _0x58ac69 = ![];
    },
  };
}
function _0xc0dd(_0x1f0b84, _0x24c93f) {
  _0x1f0b84 = _0x1f0b84 - 0x6b;
  const _0xcd13ed = _0xcd13();
  let _0xc0dd8c = _0xcd13ed[_0x1f0b84];
  if (_0xc0dd["xfbLZb"] === undefined) {
    var _0x33c902 = function (_0x5859c6) {
      const _0x1c5c73 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0xedca31 = "",
        _0x1fde13 = "";
      for (
        let _0x3230ee = 0x0, _0x3c7e64, _0x22928f, _0x4375f7 = 0x0;
        (_0x22928f = _0x5859c6["charAt"](_0x4375f7++));
        ~_0x22928f &&
        ((_0x3c7e64 =
          _0x3230ee % 0x4 ? _0x3c7e64 * 0x40 + _0x22928f : _0x22928f),
        _0x3230ee++ % 0x4)
          ? (_0xedca31 += String["fromCharCode"](
              0xff & (_0x3c7e64 >> ((-0x2 * _0x3230ee) & 0x6)),
            ))
          : 0x0
      ) {
        _0x22928f = _0x1c5c73["indexOf"](_0x22928f);
      }
      for (
        let _0x1c7da5 = 0x0, _0x3e390d = _0xedca31["length"];
        _0x1c7da5 < _0x3e390d;
        _0x1c7da5++
      ) {
        _0x1fde13 +=
          "%" +
          ("00" + _0xedca31["charCodeAt"](_0x1c7da5)["toString"](0x10))[
            "slice"
          ](-0x2);
      }
      return decodeURIComponent(_0x1fde13);
    };
    ((_0xc0dd["jwQWKz"] = _0x33c902),
      (_0xc0dd["KyBmtn"] = {}),
      (_0xc0dd["xfbLZb"] = !![]));
  }
  const _0xf42b54 = _0xcd13ed[0x0];
  _0xc0dd["jLIwJZ"] !== _0xf42b54 &&
    ((_0xc0dd["KyBmtn"] = {}), (_0xc0dd["jLIwJZ"] = _0xf42b54));
  const _0x207dfd = _0xc0dd["KyBmtn"][_0x1f0b84];
  return (
    _0x207dfd === undefined
      ? ((_0xc0dd8c = _0xc0dd["jwQWKz"](_0xc0dd8c)),
        (_0xc0dd["KyBmtn"][_0x1f0b84] = _0xc0dd8c))
      : (_0xc0dd8c = _0x207dfd),
    _0xc0dd8c
  );
}
let Region = (_0x1da2bd) => {
    const _0xccd00a = _0x20cfd9,
      _0x186ed2 = {
        HTDRv: _0xccd00a(0xc0),
        Xzfzh: function (_0x5b9e7f) {
          return _0x5b9e7f();
        },
      };
    let _0x2d9800 = [];
    for (let _0x46f784 = 0x0; _0x46f784 < _0x1da2bd; _0x46f784++) {
      _0x2d9800["push"](_0x186ed2[_0xccd00a(0x81)](Clickable));
    }
    return {
      place: (_0xdf8ab3, ..._0x3900d8) => {
        const _0x5352c9 = _0xccd00a;
        if (_0xdf8ab3 >= _0x2d9800[_0x5352c9(0x109)]) {
          (console[_0x5352c9(0xa9)](_0xdf8ab3),
            console[_0x5352c9(0xa9)](_0x2d9800));
          throw new Error(_0x186ed2["HTDRv"]);
        }
        _0x2d9800[_0xdf8ab3][_0x5352c9(0xa3)](..._0x3900d8);
      },
      hide: () => {
        for (let _0x4912d0 of _0x2d9800) _0x4912d0["hide"]();
      },
      check: (_0x56b0e6) =>
        _0x2d9800[_0xccd00a(0x97)]((_0x38f287) =>
          _0x38f287[_0xccd00a(0x9f)](_0x56b0e6),
        ),
    };
  },
  gameDraw;
const global = {
  KEY_AUTO_FIRE: _0x20cfd9(0x76),
  KEY_AUTO_ALT: "KeyX",
  KEY_AUTO_SPIN: "KeyC",
  KEY_SPIN_LOCK: _0x20cfd9(0xf7),
  KEY_OVERRIDE: _0x20cfd9(0xd4),
  KEY_LEVEL_UP: "KeyN",
  KEY_ABILITY: "KeyF",
  KEY_REVERSE_TANK: _0x20cfd9(0x79),
  KEY_REVERSE_MOUSE: _0x20cfd9(0xa7),
  KEY_SCREENSHOT: _0x20cfd9(0xee),
  KEY_SKILL_MAX: "KeyM",
  KEY_CLASS_TREE: _0x20cfd9(0xf0),
  KEY_RECORD: _0x20cfd9(0xcd),
  KEY_PING: _0x20cfd9(0x103),
  KEY_UP: "KeyW",
  KEY_LEFT: _0x20cfd9(0x10f),
  KEY_DOWN: _0x20cfd9(0xe4),
  KEY_RIGHT: _0x20cfd9(0xe1),
  KEY_UPGRADE_1: _0x20cfd9(0xb1),
  KEY_UPGRADE_2: _0x20cfd9(0xc9),
  KEY_UPGRADE_3: "KeyI",
  KEY_UPGRADE_4: "KeyH",
  KEY_UPGRADE_5: _0x20cfd9(0xef),
  KEY_UPGRADE_6: _0x20cfd9(0x92),
  KEY_SKILL_1: _0x20cfd9(0x84),
  KEY_SKILL_2: "Digit2",
  KEY_SKILL_3: _0x20cfd9(0xac),
  KEY_SKILL_5: _0x20cfd9(0x73),
  KEY_SKILL_6: _0x20cfd9(0xca),
  KEY_SKILL_7: _0x20cfd9(0x91),
  KEY_SKILL_8: "Digit7",
  KEY_SKILL_9: _0x20cfd9(0xd6),
  KEY_SKILL_4: "Digit9",
  KEY_SKILL_10: _0x20cfd9(0x89),
  KEY_MOUSE_0: _0x20cfd9(0xda),
  KEY_MOUSE_2: _0x20cfd9(0xaf),
  KEY_SUICIDE: _0x20cfd9(0xec),
  KEY_SPECIAL: _0x20cfd9(0xc8),
  KEY_SPECIAL_HELP: "Slash",
  KEY_SPECIAL_HELP_ALT: "F1",
  KEY_SPECIAL_PRESET_1: _0x20cfd9(0x84),
  KEY_SPECIAL_PRESET_2: _0x20cfd9(0x8f),
  KEY_SPECIAL_PRESET_3: _0x20cfd9(0xac),
  KEY_SPECIAL_BASIC: _0x20cfd9(0xee),
  KEY_SPECIAL_TELEPORT: _0x20cfd9(0x76),
  KEY_SPECIAL_KILL: _0x20cfd9(0x92),
  KEY_SPECIAL_WHIRLPOOL: _0x20cfd9(0xa6),
  KEY_SPECIAL_DRAG: "KeyD",
  KEY_SPECIAL_COLOR: _0x20cfd9(0x10b),
  KEY_SPECIAL_WALL: _0x20cfd9(0xf5),
  KEY_SPECIAL_WALL_TYPE: "KeyZ",
  KEY_SPECIAL_VANISH: _0x20cfd9(0x79),
  KEY_SPECIAL_INVINCIBLE: _0x20cfd9(0xd5),
  KEY_SPECIAL_TEAM: _0x20cfd9(0xf0),
  KEY_SPECIAL_TEAM_INVITE: _0x20cfd9(0xb1),
  KEY_SPECIAL_HEAL: "KeyH",
  KEY_SPECIAL_SKILL: _0x20cfd9(0xe4),
  KEY_SPECIAL_SKILL_RESET: "KeyR",
  KEY_SPECIAL_SKILL_CLEAR: _0x20cfd9(0x10b),
  KEY_SPECIAL_SKILL_MAX: _0x20cfd9(0xc4),
  KEY_SPECIAL_SKILL_REMOVE: _0x20cfd9(0xe1),
  KEY_SPECIAL_SKILL_ADD: "KeyF",
  KEY_SPECIAL_SKILL_CAP_REMOVE: _0x20cfd9(0xf7),
  KEY_SPECIAL_SKILL_CAP_ADD: "KeyH",
  KEY_SPECIAL_DATA: _0x20cfd9(0xf7),
  KEY_SPECIAL_LEVEL_UP: "KeyN",
  KEY_SPECIAL_POLICE: "KeyP",
  KEY_SPECIAL_BLAST: _0x20cfd9(0xa7),
  KEY_SPECIAL_ATTRIBUTE: _0x20cfd9(0x10f),
  KEY_SPECIAL_ATTRIBUTE_MINIMAP_TEAM: _0x20cfd9(0xf0),
  KEY_SPECIAL_ATTRIBUTE_MINIMAP_HIDE: "KeyM",
  KEY_SPECIAL_ATTRIBUTE_LEADERBOARD: _0x20cfd9(0x103),
  KEY_SPECIAL_ATTRIBUTE_RELOAD: _0x20cfd9(0x10b),
  KEY_SPECIAL_ATTRIBUTE_RECOIL: _0x20cfd9(0xd4),
  KEY_SPECIAL_ATTRIBUTE_ARENA_EDGE: _0x20cfd9(0xec),
  KEY_SPECIAL_ATTRIBUTE_WALL: _0x20cfd9(0xa6),
  KEY_SPECIAL_ATTRIBUTE_SCORE: _0x20cfd9(0x92),
  KEY_SPECIAL_BAN: _0x20cfd9(0xec),
  KEY_SPECIAL_ZOOM_OUT: "Minus",
  KEY_SPECIAL_ZOOM_IN: _0x20cfd9(0xb7),
  KEY_SPECIAL_ZOOM_CLEAR: "Digit0",
  KEY_SPECIAL_SMALLER: _0x20cfd9(0xce),
  KEY_SPECIAL_BIGGER: _0x20cfd9(0x7b),
  KEY_SPECIAL_PROMOTE: _0x20cfd9(0x95),
  KEY_SPECIAL_DEMOTE: _0x20cfd9(0xbf),
  KEY_ABILITIES: [_0x20cfd9(0xd1), _0x20cfd9(0x7a)],
  showTree: ![],
  scrollX: 0x0,
  realScrollX: 0x0,
  screenWidth: window["innerWidth"],
  screenHeight: window[_0x20cfd9(0xed)],
  gameWidth: 0x0,
  gameHeight: 0x0,
  xoffset: -0x0,
  yoffset: -0x0,
  gameLoading: ![],
  gameStart: ![],
  gameConnecting: ![],
  gameUpdate: ![],
  disconnected: ![],
  autoSpin: ![],
  syncingWithTank: ![],
  respawnTimeout: ![],
  showDebug: ![],
  died: ![],
  kicked: ![],
  continuity: ![],
  glCanvas: null,
  showChat: 0x0,
  generateTankTree: ![],
  specialPressed: ![],
  specialKeysPressed: [],
  backgroundColor: _0x20cfd9(0x110),
  lineColor: "#000000",
  nameColor: "#FFFFFF",
  message: "",
  player: {},
  messages: [],
  mockups: [],
  classTreeView: _0x20cfd9(0xf4),
  missingno: [missingno],
  roomSetup: [],
  entities: [],
  cached: {},
  updateTimes: 0x0,
  pullUpgradeMenu: ![],
  pullSkillBar: ![],
  clickables: {
    stat: Region(0xa),
    upgrade: Region(0x64),
    clicked: ![],
    hover: Region(0x1),
    skipUpgrades: Region(0x1),
    mobileButtons: Region(0x14),
    exitGame: Region(0x1),
    deathRespawn: Region(0x1),
    reconnect: Region(0x1),
    classTreeZoomOut: Region(0x2),
    classTreeZoomIn: Region(0x2),
    classTreeClose: Region(0x1),
    classTreeViewToggle: Region(0x1),
    dailyTankUpgrade: Clickable(),
    dailyTankAd: Clickable(),
    dailyTankCloseAd: Clickable(),
    optionsMenu: {
      switchButton: Region(0x2),
      toggleBoxes: Region(0x64),
      HoverBoxes: Region(0x64),
      optionBoxes: Region(0x32),
      mainMenuIdle: Clickable(),
    },
  },
  dailyTankAd: {
    render: undefined,
    closeable: ![],
    renderUI: ![],
    readyToRender: ![],
    isVideo: ![],
    width: 0x4b4,
    height: 0x29e,
    exit: () => {
      const _0x3b38be = _0x20cfd9,
        _0x35acc2 = _0x3b38be(0xad)[_0x3b38be(0x105)]("|");
      let _0x4d715a = 0x0;
      while (!![]) {
        switch (_0x35acc2[_0x4d715a++]) {
          case "0":
            global[_0x3b38be(0x8a)][_0x3b38be(0xbb)] = ![];
            continue;
          case "1":
            continue;
          case "2":
            try {
              global[_0x3b38be(0x8a)][_0x3b38be(0x82)][_0x3b38be(0x100)]();
            } catch {}
            continue;
          case "3":
            global[_0x3b38be(0x8a)][_0x3b38be(0xc6)] =
              global[_0x3b38be(0x8a)][_0x3b38be(0x88)];
            continue;
          case "4":
            global[_0x3b38be(0x8a)][_0x3b38be(0x82)] = undefined;
            continue;
          case "5":
            global["dailyTankAd"][_0x3b38be(0xa2)] =
              global["dailyTankAd"]["orginWidth"];
            continue;
          case "6":
            global[_0x3b38be(0x8a)][_0x3b38be(0x7d)] = ![];
            continue;
          case "7":
            global[_0x3b38be(0x8a)][_0x3b38be(0x80)] = undefined;
            continue;
          case "8":
            global[_0x3b38be(0x8a)]["closeable"] = ![];
            continue;
          case "9":
            global[_0x3b38be(0x8a)][_0x3b38be(0xd2)] = undefined;
            continue;
        }
        break;
      }
    },
  },
  statHover: ![],
  upgradeHover: ![],
  statMaxing: ![],
  metrics: {
    latency: [],
    lag: 0x0,
    rendertime: 0x0,
    rendertimes: 0x1,
    rendertime_color: _0x20cfd9(0xe2),
    updatetime: 0x0,
    lastlag: 0x0,
    lastrender: 0x0,
    rendergap: 0x0,
    lastuplink: 0x0,
    mspt: 0x0,
  },
  advanced: {
    arenaShape: _0x20cfd9(0x7c),
    roundArena: ![],
    blackout: { active: ![], color: _0x20cfd9(0xe3) },
  },
  bandwidth: { currentHa: 0x0, currentFa: 0x0, finalHa: 0x0, finalFa: 0x0 },
  mobileStatus: {
    enableCrosshair: ![],
    showCrosshair: ![],
    useBigJoysticks: ![],
    showJoysticks: ![],
  },
  GUIStatus: {
    renderGUI: ![],
    renderLeaderboard: ![],
    renderUpgrades: ![],
    renderMinimap: ![],
    renderhealth: ![],
    renderPlayerNames: ![],
    renderPlayerScores: ![],
    renderPlayerBars: ![],
    renderPlayerKillbar: ![],
    renderIngameOptions: ![],
    minimapReducedInfo: ![],
    fullHDMode: ![],
  },
  serverStats: {
    players: "?",
    mspt: "?",
    mspt_color: "not\x20found",
    lag_color: _0x20cfd9(0xe2),
    serverGamemodeName: _0x20cfd9(0xdd),
  },
  renderingInfo: { entities: 0x0, turretEntities: 0x0, entitiesWithName: 0x0 },
  lerp: (_0x101241, _0x59c782, _0x2c084f) => {
    const _0x5ca239 = _0x20cfd9,
      _0x345ca4 = {
        ToWjA: function (_0x1196da, _0x1f82ee) {
          return _0x1196da >= _0x1f82ee;
        },
        RbadP: function (_0x4b0887, _0x3ac262) {
          return _0x4b0887 * _0x3ac262;
        },
      };
    return (
      (_0x101241 = (_0x2c084f - _0x101241) / (_0x59c782 - _0x101241)),
      _0x345ca4[_0x5ca239(0xb0)](0x0, _0x101241)
        ? 0x0
        : 0x1 <= _0x101241
          ? 0x1
          : _0x345ca4["RbadP"](_0x101241 * _0x101241, 0x3 - 0x2 * _0x101241)
    );
  },
  refreshMonitorColoring: (_0x1cc7a1) => {
    const _0x54c6f2 = _0x20cfd9;
    ((gameDraw = _0x1cc7a1),
      (global["serverStats"][_0x54c6f2(0xe8)] =
        gameDraw[_0x54c6f2(0xd0)][_0x54c6f2(0xa5)]),
      (global[_0x54c6f2(0xc5)]["lag_color"] =
        gameDraw[_0x54c6f2(0xd0)][_0x54c6f2(0xa5)]),
      (global[_0x54c6f2(0xa0)][_0x54c6f2(0x6b)] = gameDraw["color"]["white"]));
  },
  mouse: { x: 0x0, y: 0x0 },
  target: { x: 0x0, y: 0x0 },
  reverseTank: 0x1,
  fps: 0x3c,
  serverStart: 0x0,
  screenSize: Math[_0x20cfd9(0x8b)](
    0x780,
    Math["max"](window[_0x20cfd9(0xa4)], 0x500),
  ),
  vscreenSize: 0x780,
  vscreenSizey: 0x438,
  timezoneLocation: new Date()["getTimezoneOffset"]() / -0x3c,
  ratio: window[_0x20cfd9(0x108)],
  mockupLoading: { then: (_0x143d89) => _0x143d89() },
  treeScale: 0x1,
  chats: {},
  drawEntity: ![],
  initPlayer: () => {
    const _0x51bc35 = _0x20cfd9,
      _0x5b75eb = {
        VwItw: function (_0x1442ab, _0x42b0b2) {
          return _0x1442ab(_0x42b0b2);
        },
        kZvFS: _0x51bc35(0xde),
        ytkmx: "Keybinds",
        oZiCh: function (_0x4cbb5b, _0x443480) {
          return _0x4cbb5b / _0x443480;
        },
      };
    global[_0x51bc35(0xe6)] = {
      switchMenu_button: util[_0x51bc35(0xba)](
        0x0,
        0x2,
        0x3,
        0.08,
        0.025,
        !![],
      ),
      optionsButtonProgress: util[_0x51bc35(0xba)](
        0x0,
        0x2,
        0.1,
        0.08,
        0.025,
        !![],
      ),
      mainMenu: util[_0x51bc35(0xba)](-0x1f4, 0x2, 0x3, 0.08, 0.025, !![]),
      mainMenuHeight: util[_0x51bc35(0xba)](0x302, 0x2, 0x3, 0.08, 0.025, !![]),
      isOpened: ![],
      tabClickables: _0x5b75eb[_0x51bc35(0x111)](Region, 0xa),
      themeClickables: Region(0x64),
      activeTab: 0x0,
      tabs: [
        [_0x5b75eb["kZvFS"], 0x2bc],
        ["Theme", 0x262],
        [_0x5b75eb["ytkmx"], 0x2da],
      ],
      tabSlideAnim: util[_0x51bc35(0xba)](0x0, 0.3, 1.5, 0.03, 0.025, !![]),
      sliderMoving: ![],
      currentOptionMenu: ![],
    };
    let _0x6239ac = {
      id: -0x1,
      x: global[_0x51bc35(0xff)] / 0x2,
      y: _0x5b75eb["oZiCh"](global[_0x51bc35(0xbc)], 0x2),
      vx: 0x0,
      vy: 0x0,
      lastvx: 0x0,
      lastvy: 0x0,
      cx: { x: 0x0, animX: 0x0 },
      cy: { y: 0x0, animY: 0x0 },
      renderx: 0x0,
      rendery: 0x0,
      lastx: global[_0x51bc35(0x10e)]["x"],
      lasty: global[_0x51bc35(0x10e)]["y"],
      isScoping: ![],
      screenx: 0x0,
      screeny: 0x0,
      renderv: 0x7d0,
      animv: new util["animBar"](),
      slip: 0x0,
      view: 0x1,
      target: global["canvas"][_0x51bc35(0x99)],
      animX: new util["animBar"](),
      animY: new util[_0x51bc35(0xbe)](),
      roomAnim: {
        x: new util[_0x51bc35(0xbe)](),
        y: new util[_0x51bc35(0xbe)](),
      },
      name: "",
      lastUpdate: 0x0,
      time: 0x0,
      screenWidth: global[_0x51bc35(0xff)],
      screenHeight: global[_0x51bc35(0xbc)],
      nameColor: "#ffffff",
    };
    return (
      _0x6239ac[_0x51bc35(0x6e)][_0x51bc35(0xcc)](_0x6239ac[_0x51bc35(0x72)]),
      _0x6239ac
    );
  },
  tankTree: (_0x3a51ea) => {
    const _0x4d7270 = _0x20cfd9,
      _0x312546 = { qyMwW: "exit" };
    if (_0x3a51ea === _0x4d7270(0xb4)) {
      if (global[_0x4d7270(0xb5)]) return;
      ((global[_0x4d7270(0xdf)] = !![]),
        (global[_0x4d7270(0x106)] = !![]),
        (global[_0x4d7270(0x85)] = !![]),
        global[_0x4d7270(0xbd)][_0x4d7270(0x83)]("T"));
    } else
      _0x3a51ea === _0x312546[_0x4d7270(0x8e)] &&
        ((global[_0x4d7270(0xdf)] = ![]),
        (global[_0x4d7270(0x75)] = ![]),
        (global["pullUpgradeMenu"] = ![]),
        (global[_0x4d7270(0x85)] = ![]),
        (global["targetTreeScale"] = global[_0x4d7270(0xf9)] = 0x1),
        (global[_0x4d7270(0x6f)] =
          global[_0x4d7270(0x6c)] =
          global[_0x4d7270(0xdc)] =
          global[_0x4d7270(0x10d)] =
            -0x1),
        (global[_0x4d7270(0xc2)] = global[_0x4d7270(0x94)] = 0x0),
        (global[_0x4d7270(0xae)]["isDragging"] = ![]),
        (global["classTreeDrag"][_0x4d7270(0xfc)] = { x: 0x0, y: 0x0 }),
        (global["searchQuery"] = ""),
        (global[_0x4d7270(0x101)] = ![]),
        (global["canvas"]["tankTreeProps"][_0x4d7270(0xe5)] = ![]));
  },
  exit: () => {
    const _0x10a4d2 = _0x20cfd9,
      _0x310fd7 = {
        sEUCR: _0x10a4d2(0xb9),
        miblz: _0x10a4d2(0x102),
        yrZMh: _0x10a4d2(0x9e),
        UOgLC: function (_0x27dff9, _0x11036a) {
          return _0x27dff9(_0x11036a);
        },
        wZffi: function (_0x4c088a, _0x3760cb) {
          return _0x4c088a(_0x3760cb);
        },
        PpvfG: function (_0x41dd7d, _0x35558a, _0x5a0bb1) {
          return _0x41dd7d(_0x35558a, _0x5a0bb1);
        },
      };
    ((document["getElementById"](_0x310fd7["miblz"])[_0x10a4d2(0xf6)][
      _0x10a4d2(0xf2)
    ] = _0x10a4d2(0x74)),
      (document[_0x10a4d2(0x9a)]("startMenuWrapper")[_0x10a4d2(0xf6)][
        _0x10a4d2(0xf2)
      ] = _0x310fd7[_0x10a4d2(0xc1)]),
      _0x310fd7["UOgLC"](
        clearInterval,
        global[_0x10a4d2(0xbd)][_0x10a4d2(0xfa)],
      ),
      _0x310fd7[_0x10a4d2(0x10a)](clearInterval, global[_0x10a4d2(0xaa)]),
      (global[_0x10a4d2(0xbd)][_0x10a4d2(0xb4)] = ![]),
      global[_0x10a4d2(0xbd)] && global[_0x10a4d2(0xbd)][_0x10a4d2(0x7e)](),
      (global[_0x10a4d2(0xb3)] = ![]),
      (global[_0x10a4d2(0x104)] = ![]),
      (global["gameUpdate"] = ![]),
      (global["died"] = ![]),
      (global[_0x10a4d2(0xd3)] = ![]),
      (global["entities"] = []),
      (global["roomSetup"] = []),
      (global["messages"] = []),
      (global[_0x10a4d2(0xa0)][_0x10a4d2(0xb8)] = []),
      (global["chats"] = {}),
      (global[_0x10a4d2(0xa0)][_0x10a4d2(0xfe)] = 0x0),
      (global[_0x10a4d2(0xa0)][_0x10a4d2(0xa1)] = 0x1),
      (global[_0x10a4d2(0xe9)] = 0x0),
      (global[_0x10a4d2(0xa0)][_0x10a4d2(0x93)] = 0x0),
      (global[_0x10a4d2(0xab)] = ![]),
      (global[_0x10a4d2(0x71)] = 0x0),
      (global[_0x10a4d2(0x86)] = 0x0),
      (global["canvas"][_0x10a4d2(0x8c)] = ![]),
      (global[_0x10a4d2(0xb6)] = []),
      global["mobile"] && document[_0x10a4d2(0x9b)](),
      global[_0x10a4d2(0x96)](),
      global[_0x10a4d2(0xcb)](),
      global[_0x10a4d2(0xc3)](!![]),
      (global["player"] = global["initPlayer"]()),
      _0x310fd7["PpvfG"](
        setTimeout,
        () => {
          const _0xad8cde = _0x10a4d2;
          document[_0xad8cde(0x9a)](_0x310fd7[_0xad8cde(0x9c)])[
            _0xad8cde(0xf6)
          ]["top"] = _0xad8cde(0x107);
        },
        0xa,
      ));
  },
  reconnect: () => {
    const _0x1e0e26 = _0x20cfd9,
      _0x5bd694 = { wEkrz: _0x1e0e26(0xd8) },
      _0x2935cf = _0x5bd694[_0x1e0e26(0xfb)][_0x1e0e26(0x105)]("|");
    let _0x243bc9 = 0x0;
    while (!![]) {
      switch (_0x2935cf[_0x243bc9++]) {
        case "0":
          global[_0x1e0e26(0x96)]();
          continue;
        case "1":
          global[_0x1e0e26(0xcb)]();
          continue;
        case "2":
          global["secondaryLoop"] = ![];
          continue;
        case "3":
          global["canvas"][_0x1e0e26(0x8c)] = ![];
          continue;
        case "4":
          global[_0x1e0e26(0x10e)] = global[_0x1e0e26(0xdb)]();
          continue;
        case "5":
          global[_0x1e0e26(0xb3)] = ![];
          continue;
        case "6":
          global[_0x1e0e26(0x104)] = ![];
          continue;
        case "7":
          global[_0x1e0e26(0xa0)]["rendertime"] = 0x0;
          continue;
        case "8":
          global[_0x1e0e26(0xa0)][_0x1e0e26(0xb8)] = [];
          continue;
        case "9":
          global[_0x1e0e26(0xc3)](!![]);
          continue;
        case "10":
          global["roomSetup"] = [];
          continue;
        case "11":
          global[_0x1e0e26(0x87)] = [];
          continue;
        case "12":
          global["message"] = "";
          continue;
        case "13":
          global[_0x1e0e26(0x6d)]();
          continue;
        case "14":
          global[_0x1e0e26(0x98)] = [];
          continue;
        case "15":
          clearInterval(global[_0x1e0e26(0xaa)]);
          continue;
        case "16":
          global[_0x1e0e26(0xf3)] = {};
          continue;
        case "17":
          global[_0x1e0e26(0xe9)] = 0x0;
          continue;
        case "18":
          global[_0x1e0e26(0xb6)] = [];
          continue;
        case "19":
          global["disconnected"] = ![];
          continue;
        case "20":
          global[_0x1e0e26(0xa0)][_0x1e0e26(0xa1)] = 0x1;
          continue;
        case "21":
          global[_0x1e0e26(0xa0)][_0x1e0e26(0x93)] = 0x0;
          continue;
        case "22":
          global[_0x1e0e26(0x70)] = !![];
          continue;
        case "23":
          global["gameUpdate"] = ![];
          continue;
        case "24":
          global[_0x1e0e26(0xb5)] = ![];
          continue;
      }
      break;
    }
  },
};
function _0xcd13() {
  const _0xa9894d = [
    "Aw5UzxjxAwr0Aa",
    "D2HPDgu",
    "s2v5vW",
    "s2v5qG",
    "nu5Pv01szq",
    "Bg9N",
    "C29JA2v0tw90Aw9Uq3LJBgu",
    "C2vJB25Kyxj5tg9VCa",
    "rgLNAxqZ",
    "mNWXFdb8nNW4FdL8n3W1Fdn8na",
    "y2XHC3nuCMvLrhjHzW",
    "u2HPzNrmzwz0",
    "vg9xAKe",
    "s2v5wq",
    "n1vSExnSuW",
    "z2fTzuXVywrPBMC",
    "B3bLBG",
    "zgLLza",
    "Bw9JA3vWCW",
    "rxf1ywW",
    "Bgf0zw5JEq",
    "C3rHCNrnzw51v3jHChbLCG",
    "u21VB3rOyMfY",
    "CMvUzgvYvuK",
    "C2nYzwvUsgvPz2H0",
    "C29JA2v0",
    "yw5PBujHCG",
    "uxvVDgu",
    "vhj5Aw5NihrVihjLzMvYzw5JzsbHignSAwnRywjSzsbVDxrZAwrLigeGCMvNAw9Uiq",
    "ExjAtwG",
    "C2nYB2XSvMvSB2nPDhLz",
    "y2XLyxjvCgDYywrLCW",
    "s2v5tq",
    "C2vYDMvYu3rHDhm",
    "AgvPz2H0",
    "ody5nZC2zuXTthPm",
    "qMfJA3f1B3rL",
    "s2v5vq",
    "rgLNAxq1",
    "CMvZzxrtB2nRzxq",
    "ywrK",
    "s2v5wG",
    "q29TBwe",
    "yMfZAwm",
    "y29SB3i",
    "s0vzx1nqrunjquXFqvruuKLcvvrf",
    "DMLKzw9cyxi",
    "zgLZy29UBMvJDgvK",
    "s2v5uG",
    "s2v5sq",
    "rgLNAxq4",
    "Aw1Hz2u9l21PC3nPBMDUBY5WBMC",
    "nhW1Fdz8mJn8mJr8mtL8mJj8mtj8mtf8mtb8mtr8ohWXnNW3FdiWFde3FdiXFdj8mtH8m3WXnxWWFdL8mxWXmW",
    "mtC4odq0ENrZAu5n",
    "u3bHy2u",
    "Aw5PDfbSyxLLCG",
    "zML4zwrty3jVBgXy",
    "vw5RBM93BG",
    "t3b0Aw9UCW",
    "C2HVD1rYzwu",
    "mhWYFdr8mxWZ",
    "s2v5ra",
    "BM90igzVDw5K",
    "iZaWmdaWma",
    "s2v5uW",
    "zw5HyMXLza",
    "B3b0Aw9UC01LBNvFqw5PBq",
    "twLZC2LUz05VlG",
    "BxnWDf9JB2XVCG",
    "DgLTzq",
    "mtj4rgPoDha",
    "pZ8/",
    "s2v5tW",
    "Aw5UzxjizwLNAhq",
    "s2v5uq",
    "s2v5sG",
    "s2v5va",
    "yKz0wM4",
    "zgLZCgXHEq",
    "y2HHDhm",
    "D2vHCg9U",
    "s2v5wa",
    "C3r5Bgu",
    "s2v5rW",
    "CM91BMq",
    "DhjLzvnJywXL",
    "y29TBwfUzen5y2XL",
    "D0vRCNO",
    "Bw9Tzw50Dw0",
    "BwLYCM9YidaGmsaWihrYDwu",
    "CMvUzgvYDgLTzq",
    "C2nYzwvUv2LKDgG",
    "Cgf1C2u",
    "C2vHCMnOqMfYqwn0AxzL",
    "z2fTzufYzwfxCMfWCgvY",
    "s2v5ta",
    "z2fTzvn0yxj0",
    "C3bSAxq",
    "ChvSBfvWz3jHzgvnzw51",
    "mhb4",
    "zgv2AwnLugL4zwXsyxrPBW",
    "BgvUz3rO",
    "D1PMzMK",
    "s2v5qW",
    "CMf0Aw8",
    "zML4zwrty3jVBgXz",
    "CgXHEwvY",
    "s2v5qq",
    "i2yYzMjMzG",
    "vNDjDhC",
    "CMvUzgvYDgLTzv9JB2XVCG",
    "C2nYB2XSwq",
    "C3rHCNrhyw1L",
    "yw5PBxy",
    "C2nYB2XSwa",
    "z2fTzunVBM5Ly3rPBMC",
    "z2fTzvDPzhrO",
    "CMvUzgvYDG",
    "rgLNAxq0",
    "BM9Uzq",
    "CMvUzgvYvgfUA1rYzwu",
    "s2v5rq",
    "mJmWmta1n3nQv3jLDq",
    "mtaXmta4EvrRtw9f",
    "s2v5vG",
    "s0vzx1nqrunjquXFu0TjteW",
    "ugvYAw9K",
    "CMvJDa",
    "CMvHzhLuB1jLBMrLCG",
    "y2XVC2u",
    "mtu3nZeZDeLwEhj3",
    "y2XVC2vIDg5bBMLT",
    "whPMEMG",
    "CMvUzgvY",
    "DgfSAW",
    "rgLNAxqX",
    "ChvSBfnRAwXSqMfY",
    "z2fTzuHLAwDODa",
    "zw50AxrPzxm",
    "B3jNAw5izwLNAhq",
    "rgLNAxqW",
    "zgfPBhLuyw5Rqwq",
    "BwLU",
    "Bw91C2vnB3zLza",
    "nZm1nJy2AwvjvvLv",
    "CxLnD1C",
    "rgLNAxqY",
    "nZeXowLvB2DHuG",
    "rgLNAxq2",
    "s2v5sW",
    "BgfN",
    "C2nYB2XSvMvSB2nPDhLy",
    "u2vTAwnVBg9U",
    "CMvZzxruyxjNzxq",
    "zMLUzeLUzgv4",
    "BwvZC2fNzxm",
    "DgfYz2v0",
    "z2v0rwXLBwvUDej5swq",
    "zxHPDez1BgXZy3jLzw4",
    "C0vvq1i",
    "nJKWz0P1r1Pu",
    "z3jPza",
    "y2HLy2S",
    "Bwv0CMLJCW",
    "CMvUzgvYDgLTzxm",
    "D2LKDgG",
    "C2v0",
  ];
  _0xcd13 = function () {
    return _0xa9894d;
  };
  return _0xcd13();
}
export { global };

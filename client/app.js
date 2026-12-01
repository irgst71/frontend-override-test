import { util } from "./util.js";
import { global } from "./global.js";
import { config } from "./config.js";
import { Canvas } from "./canvas.js";
import { color as _0x328721 } from "./color.js";
import { gameDraw } from "./gameDraw.js";
import { keybinderHandler } from "./keybindsHandler.js";
import * as _0x75bf6 from "./socketinit.js";
(async function (_0x244bdd, _0xbb69eb, _0x2f50a4, _0x4770d7, _0x25bea6, _0x1ee804, _0x57f7a4, _0x5915e5) {
  const _0xc6ca02 = {
    ovtin: function (_0x1c3d46, _0x11c0b6) {
      return _0x1c3d46(_0x11c0b6);
    },
    IIXpg: function (_0x599391, _0x292543) {
      return _0x599391 === _0x292543;
    },
    VsXtE: function (_0x44b99e, _0xd74579) {
      return _0x44b99e < _0xd74579;
    },
    IFBEq: function (_0x3bcbbb, _0x54b727, _0x5c1078) {
      return _0x3bcbbb(_0x54b727, _0x5c1078);
    },
    NZKDy: "Older Changelogs",
    bQFUS: function (_0x4e7208, _0x1d33df) {
      return _0x4e7208 * _0x1d33df;
    },
    ELDsm: "stat",
    ZBizU: "menuTabs",
    JPzxs: "center",
    nwekR: "span",
    bcdka: "menuTab",
    fUhPN: "\xA0\xA0\xA0",
    bJcVg: "0|1|4|2|5|3",
    fuYZd: "text",
    HOBMO: "underline",
    AIold: "Dismiss",
    nihOq: "click",
    DKafz: "block",
    WeDjc: "none",
    RmLpN: "game_highscore",
    RkGCt: function (_0xe0b18b, _0x1099ab) {
      return _0xe0b18b * _0x1099ab;
    },
    BKWsL: "/api/login",
    GVXFE: "POST",
    WTpTV: "application/json",
    KbqDp: "game_username",
    jdrCX: "optName",
    PtpDo: "Network error connecting to server.",
    GmJfn: "/api/register",
    KHYbl: "Registration failed.",
    qaayI: "playerKeyInput",
    LNlvP: "coloredHealthbars",
    BuhGz: "smoothCamera",
    GhjPD: "optColors",
    sopUi: "optPointy",
    xlFqn: "optCurvyTraps",
    wrjzG: "optNoGrid",
    UzaSq: "separatedHealthbars",
    wFIqU: "optRenderMinimap",
    RVZZO: "optRenderPlayerBars",
    gzroU: "optUiScale",
    KUMYc: "optIncognitoMode",
    MzjMK: "amorex",
    LVAsE: "optBorders",
    qScpG: "normal",
    yEtMs: "loadedForFirstTime",
    NECGJ: "20|18|26|4|9|6|12|8|1|23|7|14|13|16|10|2|22|27|24|11|15|0|5|25|3|17|19|21",
    FDZzO: "optFancy",
    cdzDX: "optRenderUpgrades",
    PRZzc: "optRenderHealth",
    TQIeM: "optRenderNames",
    ltBAz: "optRenderScores",
    aMCDz: "showJoystick",
    aDiPl: "autoLevelUp",
    bJCaP: "optRenderGui",
    iCZgF: "optInterpolation",
    aqwLs: "uiScaleSettings",
    QmbKE: "mobile",
    DZzga: "true",
    pQrHn: function (_0x3613ba) {
      return _0x3613ba();
    },
    DpuKl: "controlSettings",
    iYxXg: "resetControls",
    zUWle: "keybinds",
    iqOFw: "sandboxControlSettings",
    qvKyY: "resetSandboxControls",
    rfcuk: "sandboxkeybinds",
    BxUiD: "sandboxSkillControlSettings",
    CAemz: "resetSandboxSkillControls",
    APKqh: "resetSandboxAttributeControls",
    oLtfA: "sandboxattributekeybinds",
    ULTCz: function (_0x1e1722, _0x45dd27) {
      return _0x1e1722 > _0x45dd27;
    },
    xpfaX: "account-modal",
    DXRmb: "display-highscore",
    OVeMw: "resize",
    svjLp: "rotate(-45deg)",
    ywIKr: "optionsButtonVisual",
    Ofoam: "sliderHolder",
    lmOBd: function (_0x36d454, _0x57fad2) {
      return _0x36d454 !== _0x57fad2;
    },
    RxjEu: "tabAppearance",
    FgYzw: "tabOptions",
    SbgFf: "tabAbout",
    mxiBy: "active",
    evujN: "controlsMenuTabs",
    viyjV: "tabGameplay",
    hgUQN: function (_0x550d05, _0x6e5b13) {
      return _0x550d05 < _0x6e5b13;
    },
    ekGIL: "sandboxControlsMenuTabs",
    exqnz: "startMenuSlidingTrigger",
    eYWxP: "controlSettingsScollbar",
    DCZLc: "shadowScroll",
    wGaTt: "slided",
    velKH: "slider",
    OcSuP: "2|3|0|1|5|4",
    QXMBp: ".slider",
    kMVST: ".startMenu",
    HQPko: ".mainWrapper",
    zlRRu: "0px",
    WlsJj: "calc(100% - 20px)",
    IPHyk: "calc(100%)",
    LENfX: "calc(100% - 30px)",
    WKNoz: "calc(100% - 280px)",
    YkYhG: function (_0xdb6077, _0x535420, _0x17ff10) {
      return _0xdb6077(_0x535420, _0x17ff10);
    },
    aryZB: "calc(100% - 170px)",
    uuCvP: ".startMenuHolder.changelogHolder",
    DjsqE: function (_0x2dbc17, _0x3f4098, _0xf521ef) {
      return _0x2dbc17(_0x3f4098, _0xf521ef);
    },
    nxrYS: "#patchNotes",
    gXgKe: ".serverSelector",
    ASHYe: "unlimitedMenuHeight",
    abkWa: "mainWrapper",
    cnYNJ: "padding",
    wlmdP: function (_0x304a83, _0x300c59, _0x1cdd7e) {
      return _0x304a83(_0x300c59, _0x1cdd7e);
    },
    gtvPY: function (_0x37e859, _0x2d874a) {
      return _0x37e859 !== _0x2d874a;
    },
    WFKGQ: "Custom - Unable to pull name or author.",
    PeelN: "optCustom",
    OVRTV: "custom",
    dMAoz: "input",
    MlXyo: function (_0x2245d3, _0x25ae80) {
      return _0x2245d3 + _0x25ae80;
    },
    tLlan: function (_0xafc554, _0x3d6e40) {
      return _0xafc554 / _0x3d6e40;
    },
    MNgdm: function (_0x3df562, _0x569f60) {
      return _0x3df562 + _0x569f60;
    },
    nJNpI: function (_0x50bcf2, _0x3d7aed) {
      return _0x50bcf2 * _0x3d7aed;
    },
    vthoV: function (_0x1e0f86, _0x3528b6) {
      return _0x1e0f86 > _0x3528b6;
    },
    DmMlG: function (_0x3df407, _0x4c1c1f) {
      return _0x3df407 - _0x4c1c1f;
    },
    RkOTX: function (_0xb4214e, _0x17fdfa) {
      return _0xb4214e * _0x17fdfa;
    },
    OhOBE: function (_0x1c4ce2, _0x4ea565) {
      return _0x1c4ce2 * _0x4ea565;
    },
    VNyvp: function (_0x55af0f, _0xa446c1) {
      return _0x55af0f * _0xa446c1;
    },
    eFgVT: "rgba(255,255,255,0.01)",
    PxNSw: "destination-out",
    BpVHN: "rgba(0,0,0,0.15)",
    eSssy: "3|0|1|2|4",
    ofXFB: function (_0x122737, _0x486f4c) {
      return _0x122737 * _0x486f4c;
    },
    qsXQI: function (_0x22df61, _0x3aefb0) {
      return _0x22df61 + _0x3aefb0;
    },
    FxoXP: function (_0x1e8d90) {
      return _0x1e8d90();
    },
    XiDUo: function (_0x368c48, _0x1174ad) {
      return _0x368c48 * _0x1174ad;
    },
    YpuAk: function (_0x1adcb0, _0xee993e) {
      return _0x1adcb0 > _0xee993e;
    },
    rHotD: function (_0x56f1a9, _0x3fd524) {
      return _0x56f1a9 - _0x3fd524;
    },
    ZIrZA: "164,14,14 230,80,0 230,119,0 47,127,51 23,78,166 123,31,163",
    mdUYB: function (_0x5db90e, _0x1a0768) {
      return _0x5db90e * _0x1a0768;
    },
    iAjGw: function (_0x306739, _0x4f591a) {
      return _0x306739 - _0x4f591a;
    },
    igLdZ: function (_0x44a91e, _0x485ba7) {
      return _0x44a91e / _0x485ba7;
    },
    oilpl: function (_0x26b310, _0x3434dc) {
      return _0x26b310 - _0x3434dc;
    },
    RCroQ: function (_0x48f7b, _0x1b8599) {
      return _0x48f7b > _0x1b8599;
    },
    QfFCy: "canvas",
    fVAEJ: "en-US",
    ofksW: function (_0x18b72c, _0x148685) {
      return _0x18b72c === _0x148685;
    },
    QEmIe: function (_0x15a878, _0x1a4dbc) {
      return _0x15a878 * _0x1a4dbc;
    },
    WLWLb: function (_0xd18df0, _0x1aefa0) {
      return _0xd18df0 < _0x1aefa0;
    },
    aOlHZ: function (_0x1c4948) {
      return _0x1c4948();
    },
    uridU: function (_0x1f5583, _0x291161) {
      return _0x1f5583 / _0x291161;
    },
    cFxmC: "4|1|2|5|6|3|0",
    CaeMi: function (_0x481242, _0x44e6f8) {
      return _0x481242 + _0x44e6f8;
    },
    BwySq: function (_0x3172c8, _0x4f223d, _0x358c21, _0x412295) {
      return _0x3172c8(_0x4f223d, _0x358c21, _0x412295);
    },
    PAlof: function (_0x492c6b, _0x3ac167, _0x2d6e18) {
      return _0x492c6b(_0x3ac167, _0x2d6e18);
    },
    GBcZp: function (_0x443143, _0x48cd58) {
      return _0x443143 - _0x48cd58;
    },
    RbsMM: function (_0x10f06e, _0xc086af) {
      return _0x10f06e * _0xc086af;
    },
    GhHnh: function (_0xcfe9ec, _0x20265e) {
      return _0xcfe9ec + _0x20265e;
    },
    GAsXq: function (_0x4b9ee6, _0x2484c8) {
      return _0x4b9ee6 / _0x2484c8;
    },
    vTjJy: function (_0x4291e8, _0x567f8b) {
      return _0x4291e8 / _0x567f8b;
    },
    MmBjP: function (_0x5254cc, _0x6b3aa8) {
      return _0x5254cc / _0x6b3aa8;
    },
    XeoPl: function (_0x5c08b9, _0x5b4bde) {
      return _0x5c08b9 + _0x5b4bde;
    },
    XeZbb: function (_0x2098b5, _0x424ee3) {
      return _0x2098b5 / _0x424ee3;
    },
    XZIse: function (_0x3d291f, _0x3f3c85) {
      return _0x3d291f + _0x3f3c85;
    },
    DMQLj: function (_0x15ec8a, _0xba2d1) {
      return _0x15ec8a / _0xba2d1;
    },
    MNxIr: function (_0x205767, _0x56b109) {
      return _0x205767 == _0x56b109;
    },
    moJZV: "Unknown Theme",
    hYyGX: function (_0x381b62, _0x3edc2b) {
      return _0x381b62 + _0x3edc2b;
    },
    GwXqe: function (_0x2fd2a9, _0x307fe) {
      return _0x2fd2a9 / _0x307fe;
    },
    kaFkJ: function (_0x4c497b, _0x4da9a1) {
      return _0x4c497b * _0x4da9a1;
    },
    JaiKf: function (_0x50e982, _0x5ff818) {
      return _0x50e982 * _0x5ff818;
    },
    dvRRk: function (_0x83db, _0x12fe27) {
      return _0x83db * _0x12fe27;
    },
    cGjpR: function (_0xc1d073, _0x251acd) {
      return _0xc1d073 << _0x251acd;
    },
    ZThdB: function (_0x1c9ae4, _0x267aeb) {
      return _0x1c9ae4 !== _0x267aeb;
    },
    VmHir: "#b58efd",
    dLVvu: "Unnamed Theme",
    LyjEq: "string",
    qzqyu: "An error has accoured while reading your theme, it may be corrupted or outdated.",
    FpRvP: function (_0x4d1198, _0x403ba1) {
      return _0x4d1198(_0x403ba1);
    },
    DETUj: "fan-made",
    svSnB: "Fan-made",
    eFSxf: "Fan-Made",
    jdTum: "(Fan-Made)",
    iOWue: function (_0x3a7b3d) {
      return _0x3a7b3d();
    },
    DbpJn: "changelogTabs",
    JggCU: "poll",
    zTeZj: "T00:00:00Z",
    JNaJw: "long",
    xDqIK: "numeric",
    bWGYc: "UTC",
    YlXCx: " - ",
    brSCK: function (_0xe1cd96, _0x118bbf) {
      return _0xe1cd96 + _0x118bbf;
    },
    ustDi: "optLerpAnim",
    OEzzS: "optCenterMinimap",
    tbkqN: "optPredictive",
    IrMHV: "optHexaGrid",
    zuDoz: "optColoredNest",
    mvrmr: "optOptimizeMode",
    bczEy: "optRenderKillbar",
    InyUo: "optReducedInfo",
    PRtMO: "optFullHD",
    YeqTY: "optOldUiStyle",
    eiGnl: "desktop",
    LCave: "auto",
    XuHfK: "optLowResolution",
    TIPOz: "optMobile",
    GNenQ: "optRenderLeaderboard",
    mLxOP: "showCrosshair",
    VLpUp: "optAllowIngameOptions",
    mRpiJ: function (_0x463b79) {
      return _0x463b79();
    },
    EPgZa: "startMenuWrapper",
    NRZce: "gameCanvas",
    eQwHD: function (_0x1248fb, _0x153ca8) {
      return _0x1248fb * _0x153ca8;
    },
    FrMIT: function (_0x278431, _0x1586ee) {
      return _0x278431 / _0x1586ee;
    },
    BiVOm: function (_0x1a64a5, _0x164e84) {
      return _0x1a64a5 - _0x164e84;
    },
    qXYjV: function (_0x5dbc98, _0x2058ca) {
      return _0x5dbc98 / _0x2058ca;
    },
    YSMYK: function (_0x190ac0, _0x17fe0d) {
      return _0x190ac0 * _0x17fe0d;
    },
    Lhrxg: function (_0x43b731, _0x20726a) {
      return _0x43b731 * _0x20726a;
    },
    xSnEW: function (_0x5694bc, _0x2c86d7) {
      return _0x5694bc * _0x2c86d7;
    },
    jUppy: function (_0x4606e0, _0x5a1f6f) {
      return _0x4606e0 - _0x5a1f6f;
    },
    peXNj: function (_0x4bb6cb) {
      return _0x4bb6cb();
    },
    QXrtn: function (_0x4eeb7c, _0x5162b5) {
      return _0x4eeb7c + _0x5162b5;
    },
    DznKT: function (_0x443c7f, _0x4c560f) {
      return _0x443c7f * _0x4c560f;
    },
    GGLbh: function (_0x37052e, _0x2ecfd3) {
      return _0x37052e / _0x2ecfd3;
    },
    ehWGY: function (_0xd24a21, _0x2d8501) {
      return _0xd24a21 * _0x2d8501;
    },
    ifvHF: function (_0x260db9, _0x1d573a) {
      return _0x260db9 * _0x1d573a;
    },
    CpTMR: function (_0x425d, _0x23f978) {
      return _0x425d >= _0x23f978;
    },
    XutRL: function (_0x6648d, _0x446204, _0x1b58d8, _0x1b3d6d, _0x4f3090, _0x34e51d, _0x3d4999) {
      return _0x6648d(_0x446204, _0x1b58d8, _0x1b3d6d, _0x4f3090, _0x34e51d, _0x3d4999);
    },
    oKQmd: "number",
    oSdkr: function (_0x520892, _0x570317) {
      return _0x520892 + _0x570317;
    },
    ZjJZL: function (_0x2fe420, _0x13d38f) {
      return _0x2fe420 + _0x13d38f;
    },
    HbQwz: "Alt",
    ZlHyB: "Meta",
    LeSjg: function (_0x27b85e, _0x3a4656) {
      return _0x27b85e === _0x3a4656;
    },
    PIqLU: "object",
    aDisZ: function (_0x3225e8, _0x233c76) {
      return _0x3225e8(_0x233c76);
    },
    SWAXD: "undefined",
    vFhyf: function (_0x2791fd, _0x5687ec) {
      return _0x2791fd <= _0x5687ec;
    },
    jKDzY: "Digit",
    lrlaf: "Numpad",
    Ghfmo: function (_0x208013, _0x561388) {
      return _0x208013(_0x561388);
    },
    epXKF: function (_0x3b18f5, _0x227189) {
      return _0x3b18f5(_0x227189);
    },
    tzVHH: function (_0x105e1a, _0x29d6d8) {
      return _0x105e1a % _0x29d6d8;
    },
    qDLrB: function (_0x4b2586, _0x23f210) {
      return _0x4b2586 / _0x23f210;
    },
    oQfQx: function (_0x117314, _0x44bd9d) {
      return _0x117314(_0x44bd9d);
    },
    OuwkG: function (_0x486ca4, _0x124857, _0x28ee0b, _0x3faaf7, _0x4cdf19, _0x3e97d3) {
      return _0x486ca4(_0x124857, _0x28ee0b, _0x3faaf7, _0x4cdf19, _0x3e97d3);
    },
    TkYfP: function (_0x2ea697, _0x2b3039) {
      return _0x2ea697(_0x2b3039);
    },
    rApZI: function (_0x312b9f, _0x2f496b) {
      return _0x312b9f + _0x2f496b;
    },
    dnQAR: "bold ",
    Mamso: function (_0x30465b, _0x27223e) {
      return _0x30465b * _0x27223e;
    },
    SpaGn: "round",
    LIIzA: function (_0x4f2f49, _0x56e0c3) {
      return _0x4f2f49 - _0x56e0c3;
    },
    dcCfj: function (_0x4d8b48, _0x576f65) {
      return _0x4d8b48 < _0x576f65;
    },
    tXHFy: function (_0x2b2130, _0xff0f29) {
      return _0x2b2130 === _0xff0f29;
    },
    jwGQu: function (_0x2863ce, _0x183e8e) {
      return _0x2863ce + _0x183e8e;
    },
    VmKiE: function (_0x4362c1, _0x50a583) {
      return _0x4362c1 / _0x50a583;
    },
    YXfkn: function (_0x36c123, _0x128447) {
      return _0x36c123 / _0x128447;
    },
    fvEZb: function (_0x50a8ae, _0x5d0975) {
      return _0x50a8ae / _0x5d0975;
    },
    kgrrk: function (_0x5ca7d8, _0x275043) {
      return _0x5ca7d8 / _0x275043;
    },
    KJcsX: function (_0xd0e6b8, _0x4ad984) {
      return _0xd0e6b8 + _0x4ad984;
    },
    VQFAW: function (_0xf6e158, _0x4c2fcb) {
      return _0xf6e158 / _0x4c2fcb;
    },
    BkYyD: function (_0x54903a, _0x2390e3) {
      return _0x54903a == _0x2390e3;
    },
    TvzME: function (_0x131114, _0xce70fd) {
      return _0x131114 - _0xce70fd;
    },
    pqAVU: function (_0x2ecea3, _0x3b65b9) {
      return _0x2ecea3 * _0x3b65b9;
    },
    yxevx: function (_0x1f18d9, _0x3d10a3) {
      return _0x1f18d9 * _0x3d10a3;
    },
    dHAZs: function (_0x3c0210, _0x41317c) {
      return _0x3c0210 * _0x41317c;
    },
    oEwwT: function (_0x2e3fd9, _0x231a7f) {
      return _0x2e3fd9 * _0x231a7f;
    },
    rZozU: function (_0x245316, _0x4fb07a) {
      return _0x245316 * _0x4fb07a;
    },
    uIFPJ: function (_0xf92439, _0x315b2b) {
      return _0xf92439 == _0x315b2b;
    },
    HcgNp: "rect",
    HzuVR: function (_0x3044c6, _0x449a63) {
      return _0x3044c6 === _0x449a63;
    },
    XSbHk: function (_0x199f5e, _0x114cb5) {
      return _0x199f5e * _0x114cb5;
    },
    xuPfJ: function (_0x147e11, _0x3a9413) {
      return _0x147e11 * _0x3a9413;
    },
    ALziI: function (_0x17e573, _0xdc0b7) {
      return _0x17e573 * _0xdc0b7;
    },
    YueFf: function (_0x52009a, _0x26a6fb, _0x46fa61, _0x334d07, _0x44f556, _0x5edcac, _0xa17854, _0x587d09) {
      return _0x52009a(_0x26a6fb, _0x46fa61, _0x334d07, _0x44f556, _0x5edcac, _0xa17854, _0x587d09);
    },
    SvASp: function (_0x37ee1e, _0x183041) {
      return _0x37ee1e + _0x183041;
    },
    DuTKZ: function (_0x1844dc, _0x3aeb2e) {
      return _0x1844dc - _0x3aeb2e;
    },
    zGDaz: function (_0x5714c9, _0x433a85) {
      return _0x5714c9 * _0x433a85;
    },
    BehGR: function (_0x4971de, _0x5ea03b) {
      return _0x4971de * _0x5ea03b;
    },
    GFuTH: function (_0x396ca0, _0x43b0ae) {
      return _0x396ca0 * _0x43b0ae;
    },
    DMCer: function (_0x3b6201, _0x18d271) {
      return _0x3b6201 * _0x18d271;
    },
    unChd: function (_0x2f1e14, _0x361eb2) {
      return _0x2f1e14 + _0x361eb2;
    },
    HRBLR: function (_0x51a4e3, _0x5a7960) {
      return _0x51a4e3 * _0x5a7960;
    },
    UtpqC: function (_0x519327, _0x45b4e1) {
      return _0x519327 * _0x45b4e1;
    },
    cpCZa: function (_0x761d9c, _0x8c00ec) {
      return _0x761d9c * _0x8c00ec;
    },
    Doywy: function (_0x49d7e5, _0x21e5a1) {
      return _0x49d7e5 - _0x21e5a1;
    },
    wXEHh: function (_0x5bdf96, _0x3153a3) {
      return _0x5bdf96 * _0x3153a3;
    },
    IICFG: function (_0x50474c, _0x20af3c, _0x4add80) {
      return _0x50474c(_0x20af3c, _0x4add80);
    },
    IMwJc: function (_0x474b7b, _0x3d5d26, _0x82197f) {
      return _0x474b7b(_0x3d5d26, _0x82197f);
    },
    JGOZN: function (_0x4d4778, _0x3782a0) {
      return _0x4d4778 + _0x3782a0;
    },
    QjuTK: function (_0x350420, _0x3e66fd) {
      return _0x350420 - _0x3e66fd;
    },
    Crgsm: function (_0x5a7d72, _0xf50c63) {
      return _0x5a7d72 < _0xf50c63;
    },
    LzCvS: function (_0x45e013, _0x286fab) {
      return _0x45e013 * _0x286fab;
    },
    dmyvo: " 0 1 0 false",
    WEqbD: function (_0x3310e7, _0x2843c2) {
      return _0x3310e7 + _0x2843c2;
    },
    bYkoS: "image=/",
    yrvmE: "image=./",
    HWYBR: "image=https",
    frQCo: "img/missingno.png",
    HBnym: function (_0x1e1ef7, _0x1ae343) {
      return _0x1e1ef7 * _0x1ae343;
    },
    peTYo: "3d=",
    JuOOZ: function (_0xdb0f26, _0x47501c) {
      return _0xdb0f26 / _0x47501c;
    },
    aNwFd: function (_0x134cc6, _0x5ef91e) {
      return _0x134cc6 < _0x5ef91e;
    },
    SQupg: function (_0x4ff62c, _0x2bdcc3) {
      return _0x4ff62c(_0x2bdcc3);
    },
    IkDkn: function (_0x167a83, _0x2c28b4) {
      return _0x167a83 + _0x2c28b4;
    },
    dHzpm: function (_0xdd3bab, _0x1d3759) {
      return _0xdd3bab * _0x1d3759;
    },
    ugYys: function (_0x481e7b, _0x31868a) {
      return _0x481e7b != _0x31868a;
    },
    AJQTT: function (_0x99091f, _0x199fe1) {
      return _0x99091f + _0x199fe1;
    },
    pUjXM: "4D Shape cannot be rendered. Vertexes count: ",
    iVVCe: function (_0x426316, _0x54a8c5) {
      return _0x426316 < _0x54a8c5;
    },
    MZDrZ: function (_0x20be50, _0xaf61bb) {
      return _0x20be50 + _0xaf61bb;
    },
    cOdST: function (_0x676f2c, _0x37f30b) {
      return _0x676f2c(_0x37f30b);
    },
    YWEIo: function (_0x40de62, _0x38ad3a) {
      return _0x40de62 < _0x38ad3a;
    },
    Vhveg: function (_0x574321, _0x1eb37d) {
      return _0x574321 * _0x1eb37d;
    },
    QttzF: function (_0x1676b6, _0x3fe65e) {
      return _0x1676b6 + _0x3fe65e;
    },
    aQjUz: function (_0x2a870f, _0x33013e) {
      return _0x2a870f * _0x33013e;
    },
    kfgad: function (_0xd71fa6, _0x54d2cf) {
      return _0xd71fa6 * _0x54d2cf;
    },
    ZxQUy: function (_0x220a4c, _0x1c32ae) {
      return _0x220a4c % _0x1c32ae;
    },
    IojTB: function (_0x301263, _0x143a4e) {
      return _0x301263 * _0x143a4e;
    },
    CeHAD: function (_0x59d153, _0x2c1730) {
      return _0x59d153 > _0x2c1730;
    },
    acjQf: "miter",
    AVAUS: function (_0x48b54d, _0x50fa4a) {
      return _0x48b54d * _0x50fa4a;
    },
    BrFqK: function (_0x1358bb, _0x51aa87) {
      return _0x1358bb * _0x51aa87;
    },
    Mvtwj: function (_0x46f2de, _0x2d1ee6) {
      return _0x46f2de / _0x2d1ee6;
    },
    nMZUB: function (_0x1a3a53, _0x4e527d) {
      return _0x1a3a53 ** _0x4e527d;
    },
    GBKUn: function (_0x5e68aa, _0x5b4d6c) {
      return _0x5e68aa * _0x5b4d6c;
    },
    AXhqC: function (_0x187549, _0xee2920) {
      return _0x187549 / _0xee2920;
    },
    tTcBs: function (_0x595f34, _0x27fd8c) {
      return _0x595f34 + _0x27fd8c;
    },
    BcUWz: function (_0xfaadfa, _0x52b763) {
      return _0xfaadfa + _0x52b763;
    },
    XBfzK: function (_0x1cb551, _0x18c3b2) {
      return _0x1cb551 * _0x18c3b2;
    },
    nmYTR: function (_0x10ed2a, _0x21632b) {
      return _0x10ed2a * _0x21632b;
    },
    FKxQL: function (_0x315b01, _0x52b85a) {
      return _0x315b01 < _0x52b85a;
    },
    tZcFK: function (_0x235c19, _0x4a2fe5) {
      return _0x235c19 * _0x4a2fe5;
    },
    rdMRW: function (_0x5c0dd1, _0x530bf0) {
      return _0x5c0dd1 * _0x530bf0;
    },
    GckUi: function (_0xe76655, _0x1c68c1) {
      return _0xe76655 * _0x1c68c1;
    },
    rhHKe: function (_0x553983, _0x5684bb) {
      return _0x553983 * _0x5684bb;
    },
    ABvVs: function (_0x2fe7e8) {
      return _0x2fe7e8();
    },
    idmav: "Uh oh, 'CanvasRenderingContext2D' has gotten an error! Error: ",
    doKwl: function (_0x4afe10, _0x54293a) {
      return _0x4afe10 * _0x54293a;
    },
    EscPq: function (_0x24261e, _0x41c68c) {
      return _0x24261e + _0x41c68c;
    },
    arYQq: function (_0x509f9d, _0x358319) {
      return _0x509f9d - _0x358319;
    },
    tsUYl: function (_0x164b2d, _0x404001) {
      return _0x164b2d + _0x404001;
    },
    bKKcl: function (_0x5cd6c4, _0x53f213) {
      return _0x5cd6c4 * _0x53f213;
    },
    bbtbj: function (_0x8ead08, _0x22fdd1) {
      return _0x8ead08 + _0x22fdd1;
    },
    QanDv: function (_0x9bc50f, _0x1225fc) {
      return _0x9bc50f * _0x1225fc;
    },
    sipIn: function (_0x2f127e, _0xecec92) {
      return _0x2f127e === _0xecec92;
    },
    ZLenR: function (_0x2d61e0, _0x3a3178) {
      return _0x2d61e0 * _0x3a3178;
    },
    qxmGe: function (_0x4b5d0c, _0x3fd548) {
      return _0x4b5d0c * _0x3fd548;
    },
    hFUrj: function (_0x390984, _0x36116f) {
      return _0x390984 !== _0x36116f;
    },
    ZrPbL: function (_0x5cb190, _0x2868ff) {
      return _0x5cb190 * _0x2868ff;
    },
    MtqEi: function (_0x5b2d87, _0x3585b8) {
      return _0x5b2d87 < _0x3585b8;
    },
    ApJwM: function (_0x291917, _0x2a38c6) {
      return _0x291917 - _0x2a38c6;
    },
    EPAeX: function (_0x3e988b, _0x226d96) {
      return _0x3e988b / _0x226d96;
    },
    zkuNM: function (_0x2968c5, _0xbd6f80) {
      return _0x2968c5 - _0xbd6f80;
    },
    AZbEV: function (_0x1d28f0, _0x33f71c) {
      return _0x1d28f0 * _0x33f71c;
    },
    JvrAc: function (_0x8e6c18, _0x172ad6) {
      return _0x8e6c18 === _0x172ad6;
    },
    oqTSG: function (_0x5f1c34, _0x157f78, _0x4baa72, _0x5bcb22, _0x327d78, _0x17ec85, _0x437aab, _0x5c335f, _0x26a780, _0x46c45e, _0x28a554, _0x25f5ce, _0xb2fc3f, _0x3232f4) {
      return _0x5f1c34(_0x157f78, _0x4baa72, _0x5bcb22, _0x327d78, _0x17ec85, _0x437aab, _0x5c335f, _0x26a780, _0x46c45e, _0x28a554, _0x25f5ce, _0xb2fc3f, _0x3232f4);
    },
    NKeog: function (_0x2cd3df, _0x350d9b) {
      return _0x2cd3df * _0x350d9b;
    },
    ghSOz: function (_0x49ad54, _0x2ee54f) {
      return _0x49ad54 * _0x2ee54f;
    },
    YgIIX: function (_0x1bfdaf, _0x6dbc97) {
      return _0x1bfdaf / _0x6dbc97;
    },
    DbBHp: function (_0x19c450, _0x53416b) {
      return _0x19c450 * _0x53416b;
    },
    JvwIb: function (_0x3ee0b5, _0x62a4ae, _0x3b0e85, _0x1f1780, _0xa42cc2, _0x27165d, _0x566420, _0x544213, _0x16eb65, _0x4f8fa6, _0x2e5896, _0xcc09b5, _0x546f10) {
      return _0x3ee0b5(_0x62a4ae, _0x3b0e85, _0x1f1780, _0xa42cc2, _0x27165d, _0x566420, _0x544213, _0x16eb65, _0x4f8fa6, _0x2e5896, _0xcc09b5, _0x546f10);
    },
    hjfBT: function (_0x46ece0, _0x1b0e26) {
      return _0x46ece0 * _0x1b0e26;
    },
    cViAM: function (_0x369124, _0x36f479) {
      return _0x369124 + _0x36f479;
    },
    whHRj: function (_0x41e0f6, _0x4d1381) {
      return _0x41e0f6 * _0x4d1381;
    },
    hASSi: function (_0x3b7cef, _0x565ac2) {
      return _0x3b7cef > _0x565ac2;
    },
    gWEsg: function (_0x435b70, _0x32426b) {
      return _0x435b70 < _0x32426b;
    },
    GukAH: function (_0x4b4685, _0xe4d00c, _0x4f181a, _0x20434b, _0x129dcd, _0x5cc785, _0x18dc73, _0x3ae90a, _0x4e3965, _0x4a7482, _0x3208e2) {
      return _0x4b4685(_0xe4d00c, _0x4f181a, _0x20434b, _0x129dcd, _0x5cc785, _0x18dc73, _0x3ae90a, _0x4e3965, _0x4a7482, _0x3208e2);
    },
    xBwnR: function (_0x272b8e, _0x1bc09d, _0x264575, _0x2537ac, _0x4cebe2, _0x1491db, _0x397601, _0x67bcd8, _0x2e35de, _0x24893c) {
      return _0x272b8e(_0x1bc09d, _0x264575, _0x2537ac, _0x4cebe2, _0x1491db, _0x397601, _0x67bcd8, _0x2e35de, _0x24893c);
    },
    ouocH: function (_0xe4aca0, _0x54d523) {
      return _0xe4aca0 + _0x54d523;
    },
    digJN: function (_0x449fc5, _0xd1630d) {
      return _0x449fc5 * _0xd1630d;
    },
    BxCtP: function (_0x4c8381, _0x289158) {
      return _0x4c8381 === _0x289158;
    },
    jlZRz: function (_0x38c037, _0xdc5b44) {
      return _0x38c037 + _0xdc5b44;
    },
    GEJtj: function (_0x8de142, _0x698100) {
      return _0x8de142 * _0x698100;
    },
    vgIgX: function (_0x25085e, _0x2f0168) {
      return _0x25085e !== _0x2f0168;
    },
    lUtqT: function (_0x2a3fb1, _0x31f8b3) {
      return _0x2a3fb1 > _0x31f8b3;
    },
    cMquw: "2|3|0|1|4",
    pPpgH: function (_0x8773ea, _0x4b25d9) {
      return _0x8773ea - _0x4b25d9;
    },
    udVZy: function (_0x41f60f, _0x3e9072) {
      return _0x41f60f - _0x3e9072;
    },
    SPIDx: function (_0x59e003, _0x40ad7b) {
      return _0x59e003 - _0x40ad7b;
    },
    IEOpp: function (_0x4dbc1d, _0x13171a) {
      return _0x4dbc1d + _0x13171a;
    },
    FZBzo: function (_0x17021d, _0x4a2a88) {
      return _0x17021d > _0x4a2a88;
    },
    mWnPH: function (_0x294cc4, _0x62256b) {
      return _0x294cc4 >= _0x62256b;
    },
    SLOPM: function (_0x56fda7, _0x403d5c, _0x3cb13b) {
      return _0x56fda7(_0x403d5c, _0x3cb13b);
    },
    wghgK: function (_0x28d430, _0x1ec0da) {
      return _0x28d430 | _0x1ec0da;
    },
    sLwEb: function (_0x6faff4, _0x183827) {
      return _0x6faff4 * _0x183827;
    },
    DsHsI: function (_0x5c8458, _0x3f4524) {
      return _0x5c8458 & _0x3f4524;
    },
    XwujR: function (_0x272364, _0x1de9f4) {
      return _0x272364 + _0x1de9f4;
    },
    YbeLM: function (_0x3e36a1, _0x3729d1, _0x117e98) {
      return _0x3e36a1(_0x3729d1, _0x117e98);
    },
    EXnLn: function (_0x109a67, _0x11a3c0) {
      return _0x109a67 == _0x11a3c0;
    },
    aHFCD: function (_0x53043d, _0x12a5e4) {
      return _0x53043d * _0x12a5e4;
    },
    aRYlU: function (_0x44cc29, _0x3a9115) {
      return _0x44cc29 + _0x3a9115;
    },
    srwzK: function (_0x45c639, _0x28b313) {
      return _0x45c639 + _0x28b313;
    },
    AwWYf: function (_0x4f3992, _0x3d34e7) {
      return _0x4f3992 + _0x3d34e7;
    },
    RGUDA: function (_0x2c85f0, _0x2acf07) {
      return _0x2c85f0 + _0x2acf07;
    },
    mCRRJ: function (_0x702367, _0x4b81b5) {
      return _0x702367 + _0x4b81b5;
    },
    rAVzA: function (_0xc1f4f8, _0x11da8a) {
      return _0xc1f4f8 + _0x11da8a;
    },
    uMAAN: function (_0x437bbc, _0x88d9d2) {
      return _0x437bbc(_0x88d9d2);
    },
    DfUFq: function (_0x313f7b, _0x20eb4d) {
      return _0x313f7b(_0x20eb4d);
    },
    zaQKo: "#1d1d1d",
    cVfQs: function (_0x37cc4a, _0x48c729, _0x5001ee, _0x2786b0, _0x197112, _0x49cd09, _0x2153c8, _0x510776) {
      return _0x37cc4a(_0x48c729, _0x5001ee, _0x2786b0, _0x197112, _0x49cd09, _0x2153c8, _0x510776);
    },
    sVRRO: function (_0x2290be, _0xce6831) {
      return _0x2290be + _0xce6831;
    },
    BiDcA: function (_0x111180, _0x4069d8) {
      return _0x111180 * _0x4069d8;
    },
    jLrWs: function (_0x377c7d, _0x47f666) {
      return _0x377c7d / _0x47f666;
    },
    IiPks: function (_0x26e49c, _0x30c753) {
      return _0x26e49c - _0x30c753;
    },
    lqJeB: function (_0x145299, _0x25d398) {
      return _0x145299 + _0x25d398;
    },
    mZRJF: "right",
    eLHyy: function (_0x3295d3, _0x5685ee) {
      return _0x3295d3 < _0x5685ee;
    },
    GyENh: function (_0x4b1efb, _0x54a31) {
      return _0x4b1efb * _0x54a31;
    },
    tWVgm: function (_0x32ccdc, _0xd145b3) {
      return _0x32ccdc / _0xd145b3;
    },
    Kpftx: function (_0x222f71, _0x50cfee) {
      return _0x222f71 + _0x50cfee;
    },
    JdFAj: function (_0x22cee5, _0x5729b6) {
      return _0x22cee5 + _0x5729b6;
    },
    fHgJk: function (_0x48918e, _0x176f2f) {
      return _0x48918e * _0x176f2f;
    },
    UVXvp: function (_0x1fef6e, _0x109ca1, _0x937774, _0x3baf9) {
      return _0x1fef6e(_0x109ca1, _0x937774, _0x3baf9);
    },
    wTGFs: function (_0x4ff2f6, _0x407ecb, _0x40690c, _0xb0f62b) {
      return _0x4ff2f6(_0x407ecb, _0x40690c, _0xb0f62b);
    },
    XkJzQ: function (_0x465699, _0x14baa1) {
      return _0x465699 + _0x14baa1;
    },
    FBCNw: function (_0x9d62ad, _0xb94341) {
      return _0x9d62ad - _0xb94341;
    },
    XOQlN: function (_0x465759, _0x3f8161) {
      return _0x465759 / _0x3f8161;
    },
    YdqQF: function (_0x1a5754, _0x536b9b) {
      return _0x1a5754 * _0x536b9b;
    },
    iligK: function (_0x403eb1, _0x572438) {
      return _0x403eb1 / _0x572438;
    },
    rvoZI: function (_0x34bbbf, _0x49b2fb) {
      return _0x34bbbf / _0x49b2fb;
    },
    YwdyL: function (_0xc0a5a8, _0x2fe8dd) {
      return _0xc0a5a8 * _0x2fe8dd;
    },
    qfXPQ: function (_0x2785d6, _0x3d953e) {
      return _0x2785d6 - _0x3d953e;
    },
    etawD: function (_0x393f20, _0x532650) {
      return _0x393f20 / _0x532650;
    },
    VSLqj: function (_0x24c507, _0x1fbede) {
      return _0x24c507 * _0x1fbede;
    },
    mMEsB: function (_0x556774, _0x497afc) {
      return _0x556774 - _0x497afc;
    },
    lAAtF: function (_0xf3884, _0x430786) {
      return _0xf3884 - _0x430786;
    },
    iyJwZ: function (_0x265111, _0x5b5ffe) {
      return _0x265111 * _0x5b5ffe;
    },
    kehAa: function (_0x45a154, _0x65503e) {
      return _0x45a154 / _0x65503e;
    },
    USKFr: function (_0x15b6e8, _0x59adb8) {
      return _0x15b6e8 + _0x59adb8;
    },
    snoiV: function (_0x1f4d23, _0x3a34cd) {
      return _0x1f4d23 * _0x3a34cd;
    },
    bBcvs: function (_0x33071b, _0x5adbad) {
      return _0x33071b * _0x5adbad;
    },
    lftXD: function (_0x28747e, _0x35c6c7) {
      return _0x28747e * _0x35c6c7;
    },
    yGfzF: function (_0x3df8aa, _0x236a38) {
      return _0x3df8aa % _0x236a38;
    },
    gofYz: function (_0xc81dcd, _0x135343) {
      return _0xc81dcd < _0x135343;
    },
    FLXzm: function (_0x40f80b, _0xc9a1e6) {
      return _0x40f80b - _0xc9a1e6;
    },
    mBCwE: function (_0xabfaee, _0x78af61) {
      return _0xabfaee / _0x78af61;
    },
    MQEGw: function (_0x3cd34e, _0x253171, _0x2b26e3, _0x181454) {
      return _0x3cd34e(_0x253171, _0x2b26e3, _0x181454);
    },
    cvJOp: function (_0x3f4363, _0x23eada) {
      return _0x3f4363 / _0x23eada;
    },
    CGumc: function (_0xdc397, _0x2de591) {
      return _0xdc397 - _0x2de591;
    },
    NuzTH: function (_0x115870, _0x5caaa7) {
      return _0x115870 - _0x5caaa7;
    },
    QjCmu: function (_0x4b4aab, _0x80aa55) {
      return _0x4b4aab / _0x80aa55;
    },
    xOHDg: function (_0x6ddee, _0x5e4187) {
      return _0x6ddee < _0x5e4187;
    },
    npwTm: function (_0x59a394, _0x154858) {
      return _0x59a394 !== _0x154858;
    },
    rvipE: function (_0xe7f4c4, _0x55fc89) {
      return _0xe7f4c4 < _0x55fc89;
    },
    jdwBc: function (_0x84f8b4) {
      return _0x84f8b4();
    },
    mydsM: function (_0x3e7236, _0x144f42) {
      return _0x3e7236 !== _0x144f42;
    },
    JqUqd: function (_0x5c5805, _0x21973) {
      return _0x5c5805 === _0x21973;
    },
    oPLeA: function (_0x710ba7, _0x2476cd) {
      return _0x710ba7 * _0x2476cd;
    },
    aDzYO: function (_0x275235, _0x37c615, _0x3d2d27, _0x16e234, _0x31eaf6, _0x274fb0, _0x5cf5d6, _0x211315, _0x5bd5f4, _0x578c67, _0x547d3c, _0x34d0c7, _0x47982b, _0x303359, _0x25f9f8) {
      return _0x275235(_0x37c615, _0x3d2d27, _0x16e234, _0x31eaf6, _0x274fb0, _0x5cf5d6, _0x211315, _0x5bd5f4, _0x578c67, _0x547d3c, _0x34d0c7, _0x47982b, _0x303359, _0x25f9f8);
    },
    RzAMz: function (_0x1bc659, _0x4922a8) {
      return _0x1bc659 === _0x4922a8;
    },
    QWIzB: function (_0x1ea1bd, _0x54fdf5, _0x47beb4, _0x489c30, _0x50d1bb, _0x40e43c) {
      return _0x1ea1bd(_0x54fdf5, _0x47beb4, _0x489c30, _0x50d1bb, _0x40e43c);
    },
    TBjtn: function (_0x89810, _0x3fea8c) {
      return _0x89810 - _0x3fea8c;
    },
    LKzdk: function (_0x1254cb, _0x4dbddc) {
      return _0x1254cb - _0x4dbddc;
    },
    ckHJI: function (_0x26e896, _0x16d061) {
      return _0x26e896 * _0x16d061;
    },
    uKrNi: function (_0x10293b, _0x3ea497) {
      return _0x10293b + _0x3ea497;
    },
    RBlqy: function (_0x578e66, _0x42a2e5) {
      return _0x578e66 + _0x42a2e5;
    },
    AuYXf: function (_0x4fc8cb, _0x4375a7) {
      return _0x4fc8cb * _0x4375a7;
    },
    xlCGd: function (_0x29b34d, _0x39f419) {
      return _0x29b34d / _0x39f419;
    },
    iqrjf: function (_0x5d0cda, _0x2b087d) {
      return _0x5d0cda * _0x2b087d;
    },
    LmnYy: function (_0x564ec3, _0x747ffe) {
      return _0x564ec3 < _0x747ffe;
    },
    lyWQQ: function (_0x385cc4, _0x26c1f6) {
      return _0x385cc4 * _0x26c1f6;
    },
    SrqUY: function (_0x37fdf1, _0xe58a90) {
      return _0x37fdf1 / _0xe58a90;
    },
    fqFqo: function (_0x55244d, _0x324e08) {
      return _0x55244d < _0x324e08;
    },
    QudYe: function (_0x139784, _0x3edb91) {
      return _0x139784 * _0x3edb91;
    },
    Xauzx: function (_0x1e3610, _0x1765d1) {
      return _0x1e3610 * _0x1765d1;
    },
    JFPzk: function (_0x2d3d49, _0x2e8d3c) {
      return _0x2d3d49 + _0x2e8d3c;
    },
    fCDXm: function (_0x58a9bf, _0x260a0a) {
      return _0x58a9bf + _0x260a0a;
    },
    SwdJI: function (_0x482d28, _0xf252fb) {
      return _0x482d28 + _0xf252fb;
    },
    AOuPZ: function (_0x11ecdc, _0x3f3aff) {
      return _0x11ecdc + _0x3f3aff;
    },
    yNGFP: function (_0x3429d5, _0x252c14) {
      return _0x3429d5 * _0x252c14;
    },
    UUCou: function (_0x54b16e, _0x13214f) {
      return _0x54b16e / _0x13214f;
    },
    nAlvo: function (_0x4f0667, _0x135234) {
      return _0x4f0667 + _0x135234;
    },
    frcnf: function (_0x259b44, _0x479bef) {
      return _0x259b44 + _0x479bef;
    },
    SQzrm: "destination-in",
    xXXaa: function (_0x415b4d, _0x1f41c6) {
      return _0x415b4d(_0x1f41c6);
    },
    RcmVM: "basic",
    FVXuy: function (_0x318358, _0x156d06) {
      return _0x318358 === _0x156d06;
    },
    XqpJu: function (_0x43a8dd, _0x54cea7) {
      return _0x43a8dd(_0x54cea7);
    },
    UYQTl: "exit",
    kBxmL: function (_0x54dc2f, _0x291060) {
      return _0x54dc2f != _0x291060;
    },
    lPaUd: "basicB",
    nNJre: "basicW",
    vhbmv: function (_0xb3ec42, _0x273583) {
      return _0xb3ec42 / _0x273583;
    },
    GgiQI: function (_0x5f52a4, _0x5ab2c1) {
      return _0x5f52a4 / _0x5ab2c1;
    },
    aUQRU: function (_0xcca61a, _0x37c747) {
      return _0xcca61a - _0x37c747;
    },
    ZDIkH: function (_0x4533c3, _0x42daf2) {
      return _0x4533c3 * _0x42daf2;
    },
    eZuWa: function (_0x4b875b, _0x4b8855) {
      return _0x4b875b * _0x4b8855;
    },
    hJwkP: function (_0xf154c, _0xd12573) {
      return _0xf154c * _0xd12573;
    },
    QCxzU: function (_0x1e1c9e, _0x4f7d32) {
      return _0x1e1c9e * _0x4f7d32;
    },
    bSqSO: function (_0xa8b388, _0x26283d) {
      return _0xa8b388 - _0x26283d;
    },
    GxDBY: function (_0x2963da, _0x2b1f4f) {
      return _0x2963da + _0x2b1f4f;
    },
    LOMSa: function (_0x2a694e, _0x56ab0b) {
      return _0x2a694e + _0x56ab0b;
    },
    qrqDd: function (_0x5122ad, _0x1cd467) {
      return _0x5122ad + _0x1cd467;
    },
    HpHHp: function (_0x8ca357, _0x588a10) {
      return _0x8ca357 * _0x588a10;
    },
    CtFST: function (_0x353680, _0x15a330) {
      return _0x353680 + _0x15a330;
    },
    MGpsC: function (_0x367588, _0x98b1ad) {
      return _0x367588 + _0x98b1ad;
    },
    sNxwR: function (_0x42ac64, _0x5b2467) {
      return _0x42ac64 * _0x5b2467;
    },
    oSHgS: function (_0x182247, _0x233562) {
      return _0x182247 * _0x233562;
    },
    Dkgpv: function (_0x14bf28, _0x9008f2) {
      return _0x14bf28 < _0x9008f2;
    },
    yDqFx: function (_0x4fa2e0, _0xa96c1) {
      return _0x4fa2e0 - _0xa96c1;
    },
    ptqNK: function (_0x2361f5, _0x138872) {
      return _0x2361f5 < _0x138872;
    },
    KISBp: function (_0x155112, _0xb34388) {
      return _0x155112 + _0xb34388;
    },
    lIbSK: function (_0x31b6ec, _0x98cb37) {
      return _0x31b6ec / _0x98cb37;
    },
    VigAa: function (_0x257b33, _0x45887b, _0x20a9da, _0x111cb5, _0x2943bf, _0x56c69a, _0x599dcb) {
      return _0x257b33(_0x45887b, _0x20a9da, _0x111cb5, _0x2943bf, _0x56c69a, _0x599dcb);
    },
    RjxJt: function (_0xdeab09, _0x29dc81) {
      return _0xdeab09 / _0x29dc81;
    },
    ByrPr: "classTreeClose",
    hMAcr: function (_0x2becce, _0x21b3c8) {
      return _0x2becce / _0x21b3c8;
    },
    JzCDi: function (_0x188ed8, _0x2a1114) {
      return _0x188ed8 - _0x2a1114;
    },
    xWMyR: function (_0x44c16c, _0x48b231, _0x45eac8, _0x11165d, _0x3eaa64, _0x4d55e1, _0x1ac357, _0x16ec3f, _0x163fd0, _0x3a464a, _0x110722, _0x672e4c, _0x2a22d4, _0x5694c2, _0x281b8e, _0x8ccbb7) {
      return _0x44c16c(_0x48b231, _0x45eac8, _0x11165d, _0x3eaa64, _0x4d55e1, _0x1ac357, _0x16ec3f, _0x163fd0, _0x3a464a, _0x110722, _0x672e4c, _0x2a22d4, _0x5694c2, _0x281b8e, _0x8ccbb7);
    },
    DmsAq: "classTreeZoomIn",
    EWicL: function (_0x175f42, _0xb3d916) {
      return _0x175f42 / _0xb3d916;
    },
    EihTL: "classTreeZoomOut",
    QyRvu: function (_0x2acd09, _0x1977f0) {
      return _0x2acd09 * _0x1977f0;
    },
    EOTkn: function (_0x17bd00, _0x2ebca9) {
      return _0x17bd00 + _0x2ebca9;
    },
    GwCdR: "rgba(20, 20, 20, 0.85)",
    pvotr: "Type to search...",
    zpOWr: "Search tanks...",
    UKVAO: function (_0xae9df9, _0x284683) {
      return _0xae9df9 < _0x284683;
    },
    jMxPe: function (_0x295e22, _0x2ffc88) {
      return _0x295e22 + _0x2ffc88;
    },
    LpCJo: function (_0x3005df, _0xb25b57) {
      return _0x3005df / _0xb25b57;
    },
    ooRnS: "left",
    Mplgy: function (_0x52fc17, _0x57103d) {
      return _0x52fc17 - _0x57103d;
    },
    eoDQz: function (_0x44aef4, _0x3f2f64) {
      return _0x44aef4 === _0x3f2f64;
    },
    bMQgB: "body",
    MmVLV: "Weapon Upgrades ",
    QQade: "Body Upgrades",
    uzVsQ: function (_0x44f046, _0x1cd1aa) {
      return _0x44f046 > _0x1cd1aa;
    },
    XTgfn: function (_0x1d0541, _0x28a9cc) {
      return _0x1d0541 !== _0x28a9cc;
    },
    mipzf: "No tanks found",
    BcWqk: function (_0x481bd8, _0xc95707) {
      return _0x481bd8 > _0xc95707;
    },
    stGBO: function (_0x360f47, _0x1f5acc) {
      return _0x360f47 < _0x1f5acc;
    },
    bkMpT: function (_0x148041, _0x1abb3b) {
      return _0x148041 + _0x1abb3b;
    },
    MttBe: function (_0x5f117e, _0x511439) {
      return _0x5f117e * _0x511439;
    },
    cynyK: function (_0x30d397, _0x4eda96) {
      return _0x30d397 >= _0x4eda96;
    },
    FonGz: function (_0x514cd7, _0x3f78b2) {
      return _0x514cd7 + _0x3f78b2;
    },
    pacGF: function (_0x50aec0, _0x310463) {
      return _0x50aec0 + _0x310463;
    },
    DhmNp: function (_0x3043ea, _0x10fdcc) {
      return _0x3043ea - _0x10fdcc;
    },
    JjzfX: function (_0x518999, _0x1fcc36) {
      return _0x518999 + _0x1fcc36;
    },
    WoeAE: function (_0x2cc613, _0x4ae184) {
      return _0x2cc613 - _0x4ae184;
    },
    QtPRy: function (_0x38d98a, _0x9e9e0c) {
      return _0x38d98a / _0x9e9e0c;
    },
    UBmkY: function (_0x2c54c3, _0x5ab9a5) {
      return _0x2c54c3 + _0x5ab9a5;
    },
    xvIaG: function (_0x30a13b, _0x2983a0) {
      return _0x30a13b + _0x2983a0;
    },
    gDFTt: function (_0x2c23ef, _0x3fca3f) {
      return _0x2c23ef + _0x3fca3f;
    },
    PkPAW: function (_0x3fdc33, _0x55ff0c, _0x4dc6ae, _0x50bd8c, _0x21a8a3, _0xf21275, _0x14dc40, _0x9aa38c, _0x4aa409, _0x77aa2b) {
      return _0x3fdc33(_0x55ff0c, _0x4dc6ae, _0x50bd8c, _0x21a8a3, _0xf21275, _0x14dc40, _0x9aa38c, _0x4aa409, _0x77aa2b);
    },
    dMMHO: function (_0x4262b1, _0x42e9be) {
      return _0x4262b1 - _0x42e9be;
    },
    LoOad: function (_0x5092bb, _0x173d3b) {
      return _0x5092bb * _0x173d3b;
    },
    gdbvB: function (_0x222187, _0x3cab4e) {
      return _0x222187 === _0x3cab4e;
    },
    CsvVI: function (_0x135386, _0x382a2) {
      return _0x135386 * _0x382a2;
    },
    eqwrb: function (_0x49be96, _0x43e0c0) {
      return _0x49be96 === _0x43e0c0;
    },
    smMOY: function (_0x1b14f5, _0x223a86) {
      return _0x1b14f5 * _0x223a86;
    },
    MnVKP: function (_0x36ed44, _0x515857) {
      return _0x36ed44 / _0x515857;
    },
    sZtel: function (_0x39eb5a, _0x148307) {
      return _0x39eb5a / _0x148307;
    },
    HJALy: function (_0xe6c90a, _0x1dac4f) {
      return _0xe6c90a - _0x1dac4f;
    },
    EZEjp: function (_0x2978fd, _0x100061) {
      return _0x2978fd / _0x100061;
    },
    ZtAXX: function (_0x1ed6cf, _0x1d88a5, _0x402f8b) {
      return _0x1ed6cf(_0x1d88a5, _0x402f8b);
    },
    ydMVy: function (_0x91f0ea, _0x4a0d5b) {
      return _0x91f0ea * _0x4a0d5b;
    },
    DrzpI: function (_0x2c7b67, _0x46ce0d) {
      return _0x2c7b67 * _0x46ce0d;
    },
    mWRVQ: function (_0x3a7302, _0x149085) {
      return _0x3a7302 * _0x149085;
    },
    DHMyG: function (_0x21960b, _0x44d334) {
      return _0x21960b <= _0x44d334;
    },
    ncVQv: function (_0x51a1d3, _0x2c0d8f) {
      return _0x51a1d3 * _0x2c0d8f;
    },
    aWsde: function (_0x12b8de, _0x32fdb0, _0x47ec06, _0x399f0c, _0x34c504, _0x168773, _0x118942) {
      return _0x12b8de(_0x32fdb0, _0x47ec06, _0x399f0c, _0x34c504, _0x168773, _0x118942);
    },
    qaYoC: function (_0x10a317, _0x42dcc6) {
      return _0x10a317 * _0x42dcc6;
    },
    rrBkf: function (_0x4caaa7, _0x6d2b9b, _0x28abc3, _0x264145, _0x206b9b, _0x14378e, _0x5b6518, _0x40476a, _0x20e025, _0x3ca2b6, _0x1825e6) {
      return _0x4caaa7(_0x6d2b9b, _0x28abc3, _0x264145, _0x206b9b, _0x14378e, _0x5b6518, _0x40476a, _0x20e025, _0x3ca2b6, _0x1825e6);
    },
    dawAV: function (_0x729b53, _0xcc672e) {
      return _0x729b53 * _0xcc672e;
    },
    fNzDP: function (_0x1ae868, _0x382c34) {
      return _0x1ae868 * _0x382c34;
    },
    TEEWp: function (_0x29911a, _0x233cb6) {
      return _0x29911a * _0x233cb6;
    },
    fWgXi: function (_0x5a7847, _0x61dc5a) {
      return _0x5a7847 * _0x61dc5a;
    },
    wjtHl: function (_0x2ee26a, _0x5dbeca) {
      return _0x2ee26a + _0x5dbeca;
    },
    GgsjS: function (_0x6a75dc, _0x2090fb, _0x1bae05, _0x2be9fe, _0xa3f2bc, _0x594acc, _0x4e6f53) {
      return _0x6a75dc(_0x2090fb, _0x1bae05, _0x2be9fe, _0xa3f2bc, _0x594acc, _0x4e6f53);
    },
    kXNUi: function (_0x2a2c84, _0x458248) {
      return _0x2a2c84 + _0x458248;
    },
    jgwxQ: function (_0x16e239, _0x464870) {
      return _0x16e239 + _0x464870;
    },
    LpNhD: function (_0x5a50c2, _0x3425d0, _0x255f97, _0x47e539, _0x2d3a8c, _0x443234, _0x54291a) {
      return _0x5a50c2(_0x3425d0, _0x255f97, _0x47e539, _0x2d3a8c, _0x443234, _0x54291a);
    },
    ZViZN: function (_0x16bffc, _0x52db3e) {
      return _0x16bffc + _0x52db3e;
    },
    bVJLF: function (_0x96cd05, _0x1e1241) {
      return _0x96cd05 - _0x1e1241;
    },
    bTWWM: function (_0x5b1787, _0x331316) {
      return _0x5b1787 * _0x331316;
    },
    lYTeO: function (_0x2b2163, _0xdab442) {
      return _0x2b2163 + _0xdab442;
    },
    aNftF: function (_0xd8db09, _0x3de0d7) {
      return _0xd8db09 + _0x3de0d7;
    },
    pDMPx: function (_0x51cb79, _0x50d574) {
      return _0x51cb79 + _0x50d574;
    },
    obRBI: function (_0x37b661, _0x347f20) {
      return _0x37b661 / _0x347f20;
    },
    wDHMu: function (_0x152381, _0x40e2a4) {
      return _0x152381 * _0x40e2a4;
    },
    DOLGW: function (_0x3b56b7, _0x4972ff) {
      return _0x3b56b7(_0x4972ff);
    },
    JYegE: "#ffd166",
    bSUAk: function (_0x32e346, _0x5a23a4) {
      return _0x32e346 + _0x5a23a4;
    },
    yMVqi: function (_0x438bdb, _0x50f28d) {
      return _0x438bdb + _0x50f28d;
    },
    iKJTJ: function (_0x46131a, _0x1972b4, _0x163ca7, _0x31cb28, _0x537c1d, _0x417637, _0x479863, _0x25d10e, _0x36b5de, _0x39f46f, _0x41b758) {
      return _0x46131a(_0x1972b4, _0x163ca7, _0x31cb28, _0x537c1d, _0x417637, _0x479863, _0x25d10e, _0x36b5de, _0x39f46f, _0x41b758);
    },
    PmfHh: function (_0x18d8a1, _0x506f6c) {
      return _0x18d8a1 === _0x506f6c;
    },
    ZBnDB: function (_0x4fc842, _0x444a96) {
      return _0x4fc842 - _0x444a96;
    },
    TynlS: function (_0x4eb184, _0x219513) {
      return _0x4eb184 * _0x219513;
    },
    ZrYjG: function (_0x5ba1fd, _0x3f64a8) {
      return _0x5ba1fd + _0x3f64a8;
    },
    qOAgC: function (_0x58739d, _0xdcd438) {
      return _0x58739d * _0xdcd438;
    },
    dhomw: function (_0x8fbd72, _0x533297) {
      return _0x8fbd72 * _0x533297;
    },
    lJkDe: function (_0x953825, _0x39405b) {
      return _0x953825 - _0x39405b;
    },
    xTrLc: function (_0x486423, _0x156852) {
      return _0x486423 < _0x156852;
    },
    nAEkV: function (_0x46d43e, _0x3da4f9) {
      return _0x46d43e - _0x3da4f9;
    },
    ZwOuw: function (_0x49f092, _0x2b7267) {
      return _0x49f092 > _0x2b7267;
    },
    VRNdF: function (_0x92b1d9, _0x279767) {
      return _0x92b1d9 / _0x279767;
    },
    xHmgc: function (_0x5c7372, _0x1a974b) {
      return _0x5c7372 + _0x1a974b;
    },
    hKJJk: function (_0x394c9b, _0x1fb597) {
      return _0x394c9b + _0x1fb597;
    },
    njhgn: function (_0x10c4f2, _0x64e6f9, _0x4ff075, _0x2ca6ff, _0x34a35f, _0x25689f) {
      return _0x10c4f2(_0x64e6f9, _0x4ff075, _0x2ca6ff, _0x34a35f, _0x25689f);
    },
    taluy: function (_0x5445b9, _0x19e808) {
      return _0x5445b9 + _0x19e808;
    },
    cjsME: function (_0x2c23c5, _0x465ae5) {
      return _0x2c23c5 - _0x465ae5;
    },
    AnLIP: function (_0x51e715, _0x82cf05) {
      return _0x51e715 / _0x82cf05;
    },
    ykdwJ: function (_0x447927, _0x3a0d30) {
      return _0x447927 * _0x3a0d30;
    },
    HmZRn: function (_0x5f2a21, _0x277f13) {
      return _0x5f2a21 * _0x277f13;
    },
    VuWsz: function (_0xf7d838, _0x3cc5e0) {
      return _0xf7d838(_0x3cc5e0);
    },
    ogwQc: function (_0xa3b0ac, _0x3d56dc, _0x3a61be, _0x18b184, _0x5a515e) {
      return _0xa3b0ac(_0x3d56dc, _0x3a61be, _0x18b184, _0x5a515e);
    },
    PCuDB: function (_0x34f301, _0x1dc257) {
      return _0x34f301 * _0x1dc257;
    },
    SAhFz: function (_0x38f096, _0x4097b5) {
      return _0x38f096(_0x4097b5);
    },
    UUYNO: function (_0x314d76, _0x1e5d80) {
      return _0x314d76 - _0x1e5d80;
    },
    NtGQj: function (_0x4bbfb2, _0x247288) {
      return _0x4bbfb2 + _0x247288;
    },
    SKRQb: function (_0x350a9b, _0x5093f4) {
      return _0x350a9b - _0x5093f4;
    },
    VKfSl: function (_0x591d3c, _0x1c592f) {
      return _0x591d3c(_0x1c592f);
    },
    yzKfW: function (_0x15d726, _0x26b3b6) {
      return _0x15d726 !== _0x26b3b6;
    },
    blytV: function (_0x5555e0, _0x1605bf, _0x149ba7, _0x7f92a5, _0x1f18af, _0x564dc7, _0x22a19b, _0x15534b) {
      return _0x5555e0(_0x1605bf, _0x149ba7, _0x7f92a5, _0x1f18af, _0x564dc7, _0x22a19b, _0x15534b);
    },
    semTD: function (_0xa7e8ff, _0x5cf8e6) {
      return _0xa7e8ff / _0x5cf8e6;
    },
    yiZzx: function (_0x232f74, _0x321362) {
      return _0x232f74 - _0x321362;
    },
    YavEE: function (_0x141aad, _0x48bb05) {
      return _0x141aad + _0x48bb05;
    },
    GtdYG: function (_0x14b609, _0x1608bb) {
      return _0x14b609 * _0x1608bb;
    },
    UrrOh: function (_0x13954c, _0x3bdccb) {
      return _0x13954c - _0x3bdccb;
    },
    myhOo: function (_0x251218, _0xbdaff7) {
      return _0x251218 !== _0xbdaff7;
    },
    ANMdB: function (_0x42ef9b, _0x2e6134) {
      return _0x42ef9b + _0x2e6134;
    },
    CdDrf: function (_0x14d313, _0x414097) {
      return _0x14d313 - _0x414097;
    },
    USdhm: function (_0x2bd6dc, _0x377951) {
      return _0x2bd6dc / _0x377951;
    },
    xbGXu: function (_0x40922b, _0x3e9ef9) {
      return _0x40922b - _0x3e9ef9;
    },
    zyktR: function (_0x485f1c, _0x270772, _0x494a4a, _0x5289cf, _0x5c3e01, _0x46952d) {
      return _0x485f1c(_0x270772, _0x494a4a, _0x5289cf, _0x5c3e01, _0x46952d);
    },
    bBhji: function (_0x5da27e, _0x4446aa) {
      return _0x5da27e - _0x4446aa;
    },
    gQegl: function (_0x19faf9, _0x5329d3) {
      return _0x19faf9 + _0x5329d3;
    },
    ZIELm: function (_0x3f4d7d, _0x32101f, _0xfd743e, _0x526262, _0x2ceeb0, _0x2ea31d) {
      return _0x3f4d7d(_0x32101f, _0xfd743e, _0x526262, _0x2ceeb0, _0x2ea31d);
    },
    ErnwD: function (_0x26ac11, _0x56f0e1, _0x1af297, _0x7b254d, _0x8a5745, _0x35ea8) {
      return _0x26ac11(_0x56f0e1, _0x1af297, _0x7b254d, _0x8a5745, _0x35ea8);
    },
    zilTi: function (_0x537526, _0x13740e) {
      return _0x537526 - _0x13740e;
    },
    TUpBa: function (_0x5ab92e, _0x517da6) {
      return _0x5ab92e + _0x517da6;
    },
    FTbti: function (_0x1ac477, _0x3d6085) {
      return _0x1ac477 - _0x3d6085;
    },
    FRzzq: function (_0x3b04d0, _0x4d2515) {
      return _0x3b04d0 / _0x4d2515;
    },
    TxCly: function (_0x59c6cf, _0x592b6b) {
      return _0x59c6cf + _0x592b6b;
    },
    KVzMy: function (_0x4f5fc2, _0x31cee8) {
      return _0x4f5fc2 * _0x31cee8;
    },
    LZmTx: function (_0x5813a9, _0x392a40) {
      return _0x5813a9 * _0x392a40;
    },
    XLyIR: function (_0x5b2790, _0x3cb282) {
      return _0x5b2790 / _0x3cb282;
    },
    wLfDI: function (_0x379821, _0x5b587d) {
      return _0x379821 + _0x5b587d;
    },
    uMLYN: function (_0x1a1a4e, _0x53ca67) {
      return _0x1a1a4e + _0x53ca67;
    },
    ggiOZ: "Kills: ",
    CSyJD: function (_0x2fc140, _0x308e9c) {
      return _0x2fc140 - _0x308e9c;
    },
    KJamP: function (_0x327042, _0xf0db5d) {
      return _0x327042 - _0xf0db5d;
    },
    hBhZD: function (_0x23bcd6, _0x202db6) {
      return _0x23bcd6 - _0x202db6;
    },
    HQYBB: function (_0x3c6adf, _0x5b249a) {
      return _0x3c6adf + _0x5b249a;
    },
    mvpek: function (_0x567a69, _0x38eb37) {
      return _0x567a69 + _0x38eb37;
    },
    fGHzV: function (_0x509a46, _0x588256) {
      return _0x509a46 / _0x588256;
    },
    DJLLQ: function (_0x46f5ec, _0x55b953) {
      return _0x46f5ec - _0x55b953;
    },
    IIjZg: function (_0x39ad1a, _0x491b1b) {
      return _0x39ad1a + _0x491b1b;
    },
    fGTMv: function (_0x31516e, _0x117f08) {
      return _0x31516e / _0x117f08;
    },
    HdquC: function (_0x16e721, _0x4dec1f) {
      return _0x16e721 * _0x4dec1f;
    },
    VrCsA: function (_0x9980c6, _0x3987d1) {
      return _0x9980c6 / _0x3987d1;
    },
    OHYCp: function (_0x558e9a, _0x143b76) {
      return _0x558e9a - _0x143b76;
    },
    WkBSi: function (_0x2dfb8f, _0x244af0) {
      return _0x2dfb8f * _0x244af0;
    },
    coLWR: function (_0x3c1df2, _0x46e78f) {
      return _0x3c1df2 / _0x46e78f;
    },
    oPsav: function (_0x3e45ca, _0x1dcf9e) {
      return _0x3e45ca - _0x1dcf9e;
    },
    zLVgR: function (_0x611fae, _0x537ec3) {
      return _0x611fae - _0x537ec3;
    },
    BirQx: function (_0x1e00ac, _0x1ef0fe) {
      return _0x1e00ac + _0x1ef0fe;
    },
    uvksy: function (_0x53ea75, _0x5a4f2b) {
      return _0x53ea75 + _0x5a4f2b;
    },
    NFzZr: function (_0x4eac0f, _0x4d25c3) {
      return _0x4eac0f / _0x4d25c3;
    },
    zjuKG: "#ffffff",
    ncocY: function (_0xbcc8a4, _0x461c11) {
      return _0xbcc8a4 < _0x461c11;
    },
    jWNus: function (_0x285662, _0x2dae6f) {
      return _0x285662 > _0x2dae6f;
    },
    BZvFU: function (_0x2cd285, _0x17f469) {
      return _0x2cd285 !== _0x17f469;
    },
    mypkK: function (_0x2c5aa2, _0xee665) {
      return _0x2c5aa2 - _0xee665;
    },
    NKfmd: function (_0x49663a, _0x559199) {
      return _0x49663a / _0x559199;
    },
    IygHV: function (_0x487a55, _0x16007b) {
      return _0x487a55 * _0x16007b;
    },
    jfaNs: function (_0x455c19, _0xa2b2f7) {
      return _0x455c19 + _0xa2b2f7;
    },
    lmKEF: function (_0x4d357f, _0x1bed66) {
      return _0x4d357f / _0x1bed66;
    },
    BjdFY: function (_0x409736, _0xff3c6e) {
      return _0x409736 + _0xff3c6e;
    },
    hiuco: function (_0xab085, _0x1a53cc) {
      return _0xab085 + _0x1a53cc;
    },
    RQTNG: function (_0x2619f6, _0x5702f2) {
      return _0x2619f6 + _0x5702f2;
    },
    HnvoA: function (_0x460ac6, _0x2206bd) {
      return _0x460ac6 / _0x2206bd;
    },
    EAaKg: function (_0x5ee450, _0x2da371) {
      return _0x5ee450 / _0x2da371;
    },
    ByttB: function (_0x28d703, _0x4bfce6) {
      return _0x28d703 / _0x4bfce6;
    },
    WmPRN: function (_0x22f11a, _0x569745) {
      return _0x22f11a - _0x569745;
    },
    fJjhf: function (_0x7af203, _0x57c2bb) {
      return _0x7af203 * _0x57c2bb;
    },
    LnfVT: function (_0x201ea3, _0x1159f3) {
      return _0x201ea3 / _0x1159f3;
    },
    YSTwQ: function (_0x327cc9, _0x4275e0) {
      return _0x327cc9 / _0x4275e0;
    },
    dfLkb: function (_0x37850a, _0x5a72e1) {
      return _0x37850a * _0x5a72e1;
    },
    EHOgK: "border",
    lbjcs: function (_0x55c922, _0x4c2c78, _0x5b4bd8, _0x39bc14, _0x4955a0) {
      return _0x55c922(_0x4c2c78, _0x5b4bd8, _0x39bc14, _0x4955a0);
    },
    HtUYx: "pureBlack",
    vJGbU: function (_0x5db359, _0x48ba69) {
      return _0x5db359 + _0x48ba69;
    },
    PCsup: function (_0x43f22, _0x3c604b) {
      return _0x43f22 + _0x3c604b;
    },
    ESJvR: function (_0x517bbb, _0x41b579) {
      return _0x517bbb / _0x41b579;
    },
    LCJtP: function (_0x422335, _0x52e9ef) {
      return _0x422335 + _0x52e9ef;
    },
    LvUWj: function (_0x114562, _0x5776d5) {
      return _0x114562 / _0x5776d5;
    },
    NQLNq: function (_0x1f097c, _0x4c861a, _0x516d41, _0x837a21, _0x43918d) {
      return _0x1f097c(_0x4c861a, _0x516d41, _0x837a21, _0x43918d);
    },
    JzioN: function (_0x14a862, _0x4519fb) {
      return _0x14a862 * _0x4519fb;
    },
    JhMve: function (_0x16b6b1, _0x46a91c) {
      return _0x16b6b1 !== _0x46a91c;
    },
    oBcvm: function (_0x3766e9, _0x486429) {
      return _0x3766e9 / _0x486429;
    },
    dPYqf: "Amorex",
    AOzMY: function (_0x5851ef, _0x5d9032) {
      return _0x5851ef / _0x5d9032;
    },
    Cnjgm: function (_0x5fd87a, _0x4820ff, _0x4a9018) {
      return _0x5fd87a(_0x4820ff, _0x4a9018);
    },
    cvaZu: function (_0x13cdf6, _0x4d8897) {
      return _0x13cdf6 + _0x4d8897;
    },
    hwqAX: function (_0x40c41f, _0x4791ac) {
      return _0x40c41f * _0x4791ac;
    },
    smILc: function (_0x5eda06, _0xa2e8a9, _0x1d9ea0) {
      return _0x5eda06(_0xa2e8a9, _0x1d9ea0);
    },
    aJQZM: function (_0x576bcf, _0x204acf) {
      return _0x576bcf > _0x204acf;
    },
    CgIIs: function (_0x234935, _0x1443f4) {
      return _0x234935 / _0x1443f4;
    },
    snaZy: function (_0x385df5, _0x2cfb14) {
      return _0x385df5 - _0x2cfb14;
    },
    jcJPi: function (_0x6dc079, _0x10b651) {
      return _0x6dc079 - _0x10b651;
    },
    WbqCI: function (_0x37c7d9, _0x2acdf8) {
      return _0x37c7d9 * _0x2acdf8;
    },
    ehDiF: function (_0x13bd93, _0x3634f5) {
      return _0x13bd93 + _0x3634f5;
    },
    CPZim: function (_0x5a4033, _0x48ed2f, _0x4fb8de, _0x3d60cf, _0x2c52f9, _0xf075f2, _0x5e817d) {
      return _0x5a4033(_0x48ed2f, _0x4fb8de, _0x3d60cf, _0x2c52f9, _0xf075f2, _0x5e817d);
    },
    FVkyt: function (_0x33d8b0, _0x19224e) {
      return _0x33d8b0 == _0x19224e;
    },
    jdJwK: function (_0x5ad7e6, _0x2d094e) {
      return _0x5ad7e6 - _0x2d094e;
    },
    yUCgA: function (_0x24b56a, _0x38c300) {
      return _0x24b56a - _0x38c300;
    },
    nGswf: function (_0x1bc114, _0xb11cf7, _0x48b5d5, _0x2a15db, _0x393b7e, _0x5f7472, _0x352f5c) {
      return _0x1bc114(_0xb11cf7, _0x48b5d5, _0x2a15db, _0x393b7e, _0x5f7472, _0x352f5c);
    },
    tToSL: " Mb/s",
    XAFrZ: function (_0x21d08f, _0x4cb760) {
      return _0x21d08f / _0x4cb760;
    },
    yFnbb: function (_0x53872b, _0x1bdcbc) {
      return _0x53872b + _0x1bdcbc;
    },
    fASPL: function (_0x1592a8, _0x5dd56e) {
      return _0x1592a8 - _0x5dd56e;
    },
    FMsXQ: function (_0x360b17, _0x4e8efc, _0x532f7e, _0x80a992, _0x3af899, _0x4ac2dd, _0x28be5d) {
      return _0x360b17(_0x4e8efc, _0x532f7e, _0x80a992, _0x3af899, _0x4ac2dd, _0x28be5d);
    },
    yzmgV: " ticks/s",
    nBVJc: function (_0x1059b7, _0x4ca3e1) {
      return _0x1059b7 + _0x4ca3e1;
    },
    WHCWo: function (_0x242f43, _0xdd950f) {
      return _0x242f43 + _0xdd950f;
    },
    QlCyT: function (_0x2844b2, _0x5b4fd4) {
      return _0x2844b2 + _0x5b4fd4;
    },
    mkUJL: " ms  ",
    uiKOw: function (_0x2f8433, _0x15521f) {
      return _0x2f8433 - _0x15521f;
    },
    tCjyE: function (_0x33db2f, _0x20aa34) {
      return _0x33db2f - _0x20aa34;
    },
    wkCxa: function (_0x3729bb, _0x3d4847) {
      return _0x3729bb - _0x3d4847;
    },
    Kovon: function (_0xaa85ce, _0x20747f) {
      return _0xaa85ce * _0x20747f;
    },
    OHUnp: function (_0x20c5df, _0x56ca67) {
      return _0x20c5df == _0x56ca67;
    },
    NHxSU: function (_0x207c40, _0x2cb636) {
      return _0x207c40 + _0x2cb636;
    },
    lwrTS: function (_0x587cf3, _0x491a79) {
      return _0x587cf3 - _0x491a79;
    },
    DnKki: function (_0x549447, _0x3eb506) {
      return _0x549447 * _0x3eb506;
    },
    JFwEg: function (_0x2c013d, _0x17a365, _0x344d76, _0x263857, _0x502631, _0x1f9560, _0x5d84b0) {
      return _0x2c013d(_0x17a365, _0x344d76, _0x263857, _0x502631, _0x1f9560, _0x5d84b0);
    },
    kQxOV: function (_0x357bd3, _0x551af3) {
      return _0x357bd3 - _0x551af3;
    },
    XsHaK: function (_0x1977e5, _0x2ed3e9) {
      return _0x1977e5 - _0x2ed3e9;
    },
    GqYLl: function (_0x5941d3, _0x35764a) {
      return _0x5941d3 * _0x35764a;
    },
    GWPZZ: function (_0x32c80a, _0x5f01fa) {
      return _0x32c80a - _0x5f01fa;
    },
    dsXuA: function (_0x21aa51, _0x543c86) {
      return _0x21aa51 + _0x543c86;
    },
    Wwiru: function (_0x42cc9f, _0x266e0a) {
      return _0x42cc9f > _0x266e0a;
    },
    hRkEt: function (_0x329cb2, _0x25af95) {
      return _0x329cb2 + _0x25af95;
    },
    roWTZ: function (_0x39601b, _0x247f61) {
      return _0x39601b > _0x247f61;
    },
    CEetW: function (_0x59ac77, _0x843c00) {
      return _0x59ac77 * _0x843c00;
    },
    FDUeA: function (_0x2521ba, _0x1c7984) {
      return _0x2521ba * _0x1c7984;
    },
    Hwrmj: function (_0x54af62, _0x502b22) {
      return _0x54af62 + _0x502b22;
    },
    CZiGh: function (_0x1fdf8a, _0x208f8a) {
      return _0x1fdf8a - _0x208f8a;
    },
    KVuEX: function (_0x3716f4, _0x20a946) {
      return _0x3716f4 - _0x20a946;
    },
    TGoAd: function (_0xcb7527, _0x4a370d) {
      return _0xcb7527 + _0x4a370d;
    },
    XKmeh: function (_0x2d186b, _0xa2cb22) {
      return _0x2d186b / _0xa2cb22;
    },
    LAATX: function (_0x50603c, _0x5873c0) {
      return _0x50603c !== _0x5873c0;
    },
    WnTYj: function (_0x55be15, _0x3647a7) {
      return _0x55be15 !== _0x3647a7;
    },
    GLLRt: function (_0x134ba8, _0x4add6c) {
      return _0x134ba8 > _0x4add6c;
    },
    rJmIt: function (_0x95d30f, _0x534363) {
      return _0x95d30f / _0x534363;
    },
    JaarX: function (_0x57f401, _0x117818) {
      return _0x57f401 + _0x117818;
    },
    mrbCH: function (_0x5d47f3, _0x4cdb74) {
      return _0x5d47f3 * _0x4cdb74;
    },
    QUPeh: function (_0x279abe, _0x232513) {
      return _0x279abe + _0x232513;
    },
    anqQs: function (_0x39e5bb, _0x359a91) {
      return _0x39e5bb + _0x359a91;
    },
    sOgKw: function (_0x4ccff2, _0x6e01bd) {
      return _0x4ccff2 + _0x6e01bd;
    },
    VTCHT: function (_0x166c9b, _0x3ccbeb) {
      return _0x166c9b + _0x3ccbeb;
    },
    PUquf: function (_0x170c7b, _0x411206) {
      return _0x170c7b - _0x411206;
    },
    IyZxL: function (_0x5102ad, _0x40b996) {
      return _0x5102ad + _0x40b996;
    },
    TmFlI: function (_0x17d709, _0x163a4c) {
      return _0x17d709 + _0x163a4c;
    },
    IHhAl: function (_0x211bca, _0x4c2023) {
      return _0x211bca / _0x4c2023;
    },
    cGxfa: function (_0x1b2a6d, _0x10ea7f) {
      return _0x1b2a6d / _0x10ea7f;
    },
    VVNCo: function (_0x2c998a, _0x1b0476) {
      return _0x2c998a + _0x1b0476;
    },
    NoExf: function (_0x5cceaa, _0x287939) {
      return _0x5cceaa + _0x287939;
    },
    dqZKD: function (_0x2d923a, _0x4a3992) {
      return _0x2d923a * _0x4a3992;
    },
    TxhHG: function (_0x2ff026, _0x1fc10a) {
      return _0x2ff026 * _0x1fc10a;
    },
    ZHEaq: function (_0x2d57c4, _0x60ac12) {
      return _0x2d57c4 / _0x60ac12;
    },
    AXjmZ: function (_0x40fac6, _0x68a5b2) {
      return _0x40fac6 * _0x68a5b2;
    },
    dMhXi: function (_0x3d2089, _0x1c3f0d) {
      return _0x3d2089 * _0x1c3f0d;
    },
    rFaUK: function (_0x155097, _0x34e755) {
      return _0x155097 / _0x34e755;
    },
    zUfPG: function (_0x16012a, _0x3ed184) {
      return _0x16012a * _0x3ed184;
    },
    JqgYJ: function (_0x4e4692, _0x1007ea) {
      return _0x4e4692 / _0x1007ea;
    },
    jDfpe: function (_0x13ecb8, _0x306f6f) {
      return _0x13ecb8 * _0x306f6f;
    },
    Clpvy: function (_0x1879db, _0x5ee7e4) {
      return _0x1879db + _0x5ee7e4;
    },
    ONbHX: function (_0x134aef, _0x6eed12) {
      return _0x134aef < _0x6eed12;
    },
    yNlka: function (_0x504d6f, _0x6ed7d2) {
      return _0x504d6f == _0x6ed7d2;
    },
    ztshG: function (_0x161554, _0x47dcad) {
      return _0x161554 != _0x47dcad;
    },
    atyXt: function (_0x502613, _0xed5cc) {
      return _0x502613 > _0xed5cc;
    },
    BjGmY: function (_0x3d4f09, _0x53128e) {
      return _0x3d4f09 + _0x53128e;
    },
    ICelI: function (_0xe14f37, _0x169eed) {
      return _0xe14f37 + _0x169eed;
    },
    mbDca: function (_0x2849dc, _0x2b6b87) {
      return _0x2849dc + _0x2b6b87;
    },
    MVHuX: function (_0x3a2b6c, _0x292ec0) {
      return _0x3a2b6c * _0x292ec0;
    },
    jFFvu: function (_0x21a3f7, _0x459cac) {
      return _0x21a3f7 * _0x459cac;
    },
    hDuqh: "Close",
    RtZri: function (_0x5446cd, _0x54d135) {
      return _0x5446cd + _0x54d135;
    },
    dXPfp: function (_0x43e5c2, _0x1dbbdc) {
      return _0x43e5c2 - _0x1dbbdc;
    },
    jmzBU: "skipUpgrades",
    VfQUO: "36 0 1 0 false",
    tODZC: function (_0xf0598b, _0x155b78) {
      return _0xf0598b + _0x155b78;
    },
    xNMTH: function (_0x5c4faf, _0x4803b3) {
      return _0x5c4faf + _0x4803b3;
    },
    enEwA: function (_0x541532, _0x4d3743) {
      return _0x541532 + _0x4d3743;
    },
    lChSK: function (_0x161265, _0x1b84af) {
      return _0x161265 + _0x1b84af;
    },
    ALAgH: function (_0x5016e8, _0x12d0da) {
      return _0x5016e8 + _0x12d0da;
    },
    iKbRs: function (_0x1e96cf, _0x3946f9) {
      return _0x1e96cf * _0x3946f9;
    },
    pOfQB: function (_0x1b8b6d, _0x1f3f9c) {
      return _0x1b8b6d * _0x1f3f9c;
    },
    axkgz: function (_0x43ccf2, _0x7efe87) {
      return _0x43ccf2 + _0x7efe87;
    },
    EdmCv: function (_0xe013a4, _0x33a5dc) {
      return _0xe013a4 < _0x33a5dc;
    },
    EccuT: function (_0x1dd67b, _0xa82979, _0x5a9cd6) {
      return _0x1dd67b(_0xa82979, _0x5a9cd6);
    },
    Ipghl: function (_0x138cb7, _0x479f2c) {
      return _0x138cb7 * _0x479f2c;
    },
    Poqbd: function (_0x5b1d6d, _0xafce9a) {
      return _0x5b1d6d / _0xafce9a;
    },
    KohrM: function (_0x33a0ad, _0x19c964, _0x3168bc, _0x540ef6, _0x4388e1, _0x8d27e) {
      return _0x33a0ad(_0x19c964, _0x3168bc, _0x540ef6, _0x4388e1, _0x8d27e);
    },
    BleQH: function (_0x3af50c, _0xc8b344) {
      return _0x3af50c * _0xc8b344;
    },
    LZcSv: function (_0x2f8e0f, _0x2b7063) {
      return _0x2f8e0f * _0x2b7063;
    },
    wYqVV: function (_0x3d48c4, _0x19ce27) {
      return _0x3d48c4 + _0x19ce27;
    },
    ksSev: function (_0x26a7dd, _0x1f94ff) {
      return _0x26a7dd / _0x1f94ff;
    },
    EpIau: function (_0x38794b, _0x4dc0bd) {
      return _0x38794b * _0x4dc0bd;
    },
    NNbZb: function (_0x4f2039, _0x20764a, _0x35fcc8, _0x2e6770, _0x45fec9, _0x41766c) {
      return _0x4f2039(_0x20764a, _0x35fcc8, _0x2e6770, _0x45fec9, _0x41766c);
    },
    GMPmr: function (_0x3d5dc3, _0x2ddfb2) {
      return _0x3d5dc3 / _0x2ddfb2;
    },
    QXyVI: function (_0x15cb20, _0x19fb40) {
      return _0x15cb20 + _0x19fb40;
    },
    APctv: function (_0x4a422c, _0x216c78) {
      return _0x4a422c + _0x216c78;
    },
    gczxy: function (_0x3525e0, _0x2c790e) {
      return _0x3525e0 * _0x2c790e;
    },
    QDnRd: function (_0x5d42f4, _0x29ac8b) {
      return _0x5d42f4 * _0x29ac8b;
    },
    dZXFZ: function (_0x357dbe, _0x5cef58) {
      return _0x357dbe / _0x5cef58;
    },
    aNWHk: function (_0x4bfa2d, _0x189f22) {
      return _0x4bfa2d * _0x189f22;
    },
    rglbS: function (_0x1f8de6, _0x30d195) {
      return _0x1f8de6 * _0x30d195;
    },
    zvolu: function (_0x1f52bf, _0x30b43d) {
      return _0x1f52bf * _0x30b43d;
    },
    VGnnh: function (_0x382457, _0x42531a) {
      return _0x382457 / _0x42531a;
    },
    qqoff: function (_0x4d8f37, _0x16786a) {
      return _0x4d8f37 + _0x16786a;
    },
    hLaZQ: function (_0x57cbf2, _0x2f6f61) {
      return _0x57cbf2 / _0x2f6f61;
    },
    GepeT: function (_0x4eae8a, _0x2ba4ff) {
      return _0x4eae8a + _0x2ba4ff;
    },
    CVcSM: function (_0x41ff4c) {
      return _0x41ff4c();
    },
    daYvg: function (_0x1974b9, _0x1cec4f) {
      return _0x1974b9 + _0x1cec4f;
    },
    oQyTR: function (_0xaf80f3, _0x94d723) {
      return _0xaf80f3 * _0x94d723;
    },
    LWaFD: function (_0x25e73a, _0x112844) {
      return _0x25e73a * _0x112844;
    },
    UABrZ: function (_0x45d19e, _0x10e523) {
      return _0x45d19e * _0x10e523;
    },
    xhimi: function (_0x5b55e8, _0x231ba0) {
      return _0x5b55e8 + _0x231ba0;
    },
    ozCCn: function (_0x1c90e0, _0x15d324) {
      return _0x1c90e0 / _0x15d324;
    },
    IQyrB: function (_0x2009f8, _0x46643f) {
      return _0x2009f8 + _0x46643f;
    },
    orqum: function (_0x5ed239, _0x1fb3ba) {
      return _0x5ed239 / _0x1fb3ba;
    },
    fqwah: function (_0x4c21c2, _0x3ae792) {
      return _0x4c21c2 / _0x3ae792;
    },
    vCJvF: "Manual",
    lRxgV: "Exit Full",
    VKqzY: "Self-Destruct",
    xjAzI: "Autospin",
    mHCyz: "Level Up",
    bcovM: "Action",
    GjfAy: function (_0x31b83f, _0x3465c8, _0x46e78d, _0xec63fc, _0x40d6b9, _0x5ef51a, _0x487591) {
      return _0x31b83f(_0x3465c8, _0x46e78d, _0xec63fc, _0x40d6b9, _0x5ef51a, _0x487591);
    },
    QBiff: function (_0x1e93c6, _0x57460b) {
      return _0x1e93c6 * _0x57460b;
    },
    RwScO: function (_0x4debbe, _0x171a6f) {
      return _0x4debbe - _0x171a6f;
    },
    mfnPT: function (_0x15fd22, _0x18dff1) {
      return _0x15fd22 / _0x18dff1;
    },
    suCfi: function (_0x216d5, _0x131120, _0x144276, _0x4b20a6, _0x4c0f32) {
      return _0x216d5(_0x131120, _0x144276, _0x4b20a6, _0x4c0f32);
    },
    yyOKp: function (_0x58b6f1, _0x2f2c68) {
      return _0x58b6f1 * _0x2f2c68;
    },
    qGPjK: function (_0x200362, _0x310568, _0x36baa9, _0x3cb226, _0x1995dc) {
      return _0x200362(_0x310568, _0x36baa9, _0x3cb226, _0x1995dc);
    },
    NBnea: function (_0x5684fd, _0x1c6bf5) {
      return _0x5684fd / _0x1c6bf5;
    },
    qtYyL: function (_0x2e17c1, _0x527b4e) {
      return _0x2e17c1 / _0x527b4e;
    },
    TxZRT: function (_0x3ffa87, _0x3857f9) {
      return _0x3ffa87 / _0x3857f9;
    },
    rqPPM: function (_0x4b2f4b, _0x3ed928) {
      return _0x4b2f4b / _0x3ed928;
    },
    XvroE: function (_0x154667, _0x6b030c) {
      return _0x154667 * _0x6b030c;
    },
    fNEBs: function (_0x393aaf, _0x35e84e) {
      return _0x393aaf + _0x35e84e;
    },
    hgcrb: function (_0x21cb47, _0x4cffb5) {
      return _0x21cb47 * _0x4cffb5;
    },
    RXwsX: function (_0x124692, _0x21a941) {
      return _0x124692 - _0x21a941;
    },
    vmBAN: function (_0x59aa8b, _0x261736) {
      return _0x59aa8b / _0x261736;
    },
    mXdXX: function (_0x3a5126, _0xa23318) {
      return _0x3a5126 / _0xa23318;
    },
    XeRgP: function (_0x22ff6a, _0x16ffe7, _0x20a2a0, _0x3536a7, _0xe86ce0, _0x1eb37a, _0x3dfcaf) {
      return _0x22ff6a(_0x16ffe7, _0x20a2a0, _0x3536a7, _0xe86ce0, _0x1eb37a, _0x3dfcaf);
    },
    MZkuv: function (_0x4e2536, _0x565ee0) {
      return _0x4e2536 / _0x565ee0;
    },
    WLZFZ: function (_0x5622b7, _0x16b6fc) {
      return _0x5622b7 + _0x16b6fc;
    },
    pxdEY: function (_0x216a90, _0x2b6e3e) {
      return _0x216a90 + _0x2b6e3e;
    },
    MGiVE: function (_0x7e52ab, _0x569592) {
      return _0x7e52ab + _0x569592;
    },
    bWcDJ: function (_0x2e083d, _0x2b760d) {
      return _0x2e083d / _0x2b760d;
    },
    vurLD: function (_0x3ff494, _0x363ae8) {
      return _0x3ff494 + _0x363ae8;
    },
    YTGyd: function (_0x1fc98f, _0x4ca48e) {
      return _0x1fc98f * _0x4ca48e;
    },
    UrCJz: function (_0x439ceb, _0xb8400c) {
      return _0x439ceb * _0xb8400c;
    },
    uIneT: function (_0x43363d, _0x1172a8) {
      return _0x43363d + _0x1172a8;
    },
    oICKZ: function (_0x39b2b2, _0x6bddd0) {
      return _0x39b2b2 + _0x6bddd0;
    },
    AlDxh: function (_0x2e2410, _0x2a8a60) {
      return _0x2e2410 === _0x2a8a60;
    },
    iVbdC: function (_0x3c342f, _0xae9909) {
      return _0x3c342f >= _0xae9909;
    },
    BlZtL: function (_0x4127a4, _0x544e12) {
      return _0x4127a4 * _0x544e12;
    },
    rTDzk: function (_0x3b278b, _0x3b4bf7) {
      return _0x3b278b + _0x3b4bf7;
    },
    YqTgZ: function (_0x8d8171, _0x3f7c31) {
      return _0x8d8171 * _0x3f7c31;
    },
    GztkH: function (_0x4e1aaa, _0x2a2e12) {
      return _0x4e1aaa * _0x2a2e12;
    },
    CkpHE: function (_0xf3d47e, _0x528ef1) {
      return _0xf3d47e + _0x528ef1;
    },
    wBAtW: function (_0x510024, _0x128919) {
      return _0x510024 + _0x128919;
    },
    JAWXN: function (_0x9f3c2d, _0x272454) {
      return _0x9f3c2d - _0x272454;
    },
    ZbKbH: function (_0x5bb2c9, _0x2f20f9) {
      return _0x5bb2c9 + _0x2f20f9;
    },
    WmYRM: function (_0x5bcc40, _0x25bb03) {
      return _0x5bcc40 + _0x25bb03;
    },
    EDJDz: function (_0x2b4405, _0xdc0506) {
      return _0x2b4405 * _0xdc0506;
    },
    wXmgj: function (_0x2fd3d7, _0x169c7a) {
      return _0x2fd3d7 + _0x169c7a;
    },
    UEHvL: function (_0x163d7f, _0x559c19) {
      return _0x163d7f * _0x559c19;
    },
    yeJIn: function (_0x3c1d83, _0xffc4aa) {
      return _0x3c1d83 - _0xffc4aa;
    },
    owdRc: function (_0x455cf8, _0x428e02) {
      return _0x455cf8 * _0x428e02;
    },
    MiiFd: function (_0x591d2a, _0x1a7adf) {
      return _0x591d2a < _0x1a7adf;
    },
    KHGVz: function (_0x4d5871, _0xa1d7d9, _0x4f3504, _0x1f7297, _0x3fe29a) {
      return _0x4d5871(_0xa1d7d9, _0x4f3504, _0x1f7297, _0x3fe29a);
    },
    NDGox: function (_0x401fc7, _0x279f8a) {
      return _0x401fc7 - _0x279f8a;
    },
    ktppu: function (_0x423370, _0x3af282) {
      return _0x423370 + _0x3af282;
    },
    pLaGF: function (_0x8d80b2, _0x684d5d) {
      return _0x8d80b2 + _0x684d5d;
    },
    FDQcq: function (_0x305c3e, _0x1499c3) {
      return _0x305c3e - _0x1499c3;
    },
    WLGNa: function (_0x1ecba4, _0x726fbe, _0x3a3960, _0x17b592, _0x32a59a, _0x40e530, _0x107819, _0x425a87, _0x449ff2, _0x533bed, _0x5ec279, _0x57ff66, _0x250b19, _0x4ac0c6, _0x2c85b8, _0xed1622) {
      return _0x1ecba4(_0x726fbe, _0x3a3960, _0x17b592, _0x32a59a, _0x40e530, _0x107819, _0x425a87, _0x449ff2, _0x533bed, _0x5ec279, _0x57ff66, _0x250b19, _0x4ac0c6, _0x2c85b8, _0xed1622);
    },
    ybPza: "dailyTankCloseAd",
    IwRIj: function (_0x3448bc, _0x3fe15c) {
      return _0x3448bc / _0x3fe15c;
    },
    hyize: function (_0x26c110, _0x43d3da, _0x2b5690, _0x20fb64, _0x56e3f1, _0x275db8, _0x48771c, _0xd9bbec, _0x5c319a, _0x444723) {
      return _0x26c110(_0x43d3da, _0x2b5690, _0x20fb64, _0x56e3f1, _0x275db8, _0x48771c, _0xd9bbec, _0x5c319a, _0x444723);
    },
    UupTt: function (_0x1b7e34, _0x572a9e) {
      return _0x1b7e34 / _0x572a9e;
    },
    ncJaR: function (_0x14769, _0x3bc966) {
      return _0x14769 + _0x3bc966;
    },
    fdYIH: "#828282",
    NZrCx: function (_0x1cb97d, _0x5e150f) {
      return _0x1cb97d + _0x5e150f;
    },
    XKmAS: function (_0x8e57b, _0xc842ef) {
      return _0x8e57b / _0xc842ef;
    },
    eVtlL: function (_0x1c3f90, _0x9b9966) {
      return _0x1c3f90 * _0x9b9966;
    },
    ypxaY: function (_0x3c4414, _0x395b95) {
      return _0x3c4414 + _0x395b95;
    },
    fTNOW: function (_0x1e2f60, _0x3630c9) {
      return _0x1e2f60 === _0x3630c9;
    },
    LZOpQ: function (_0x25e665, _0xec1952) {
      return _0x25e665 < _0xec1952;
    },
    gqKzE: "🌶️",
    eUScQ: "Try getting a kill next time!",
    OwsZl: " and ",
    KzWZV: "☠️ killed by",
    BFcKJ: "Your journey has ended",
    foETf: function (_0x476300, _0x5678a4) {
      return _0x476300 / _0x5678a4;
    },
    iHtSn: function (_0x2f16f3, _0x17abd6) {
      return _0x2f16f3 - _0x17abd6;
    },
    YgOjE: function (_0x5ba51b, _0x455a0b) {
      return _0x5ba51b / _0x455a0b;
    },
    PiqXu: function (_0x335ba2, _0x5db2be) {
      return _0x335ba2 - _0x5db2be;
    },
    dsjdT: function (_0x3e627d, _0x3569da) {
      return _0x3e627d / _0x3569da;
    },
    yeSQp: function (_0x3d5c37, _0x1ad8cc) {
      return _0x3d5c37 * _0x1ad8cc;
    },
    ONcko: function (_0x3a7e23, _0x2b611b) {
      return _0x3a7e23 + _0x2b611b;
    },
    FcgIA: function (_0x3b8e8c, _0x4011cb, _0x18d653, _0xa86d5) {
      return _0x3b8e8c(_0x4011cb, _0x18d653, _0xa86d5);
    },
    KetPQ: function (_0x1ca793, _0x44454a, _0x451e11, _0x5e5aaa, _0x249b14, _0x261f0b, _0x297072, _0x164a91, _0x16cd22, _0x12d19f, _0x37d9f3, _0x38eeea) {
      return _0x1ca793(_0x44454a, _0x451e11, _0x5e5aaa, _0x249b14, _0x261f0b, _0x297072, _0x164a91, _0x16cd22, _0x12d19f, _0x37d9f3, _0x38eeea);
    },
    feyHY: function (_0x1cef6c, _0x4e79d1) {
      return _0x1cef6c - _0x4e79d1;
    },
    dNYEv: function (_0x4efa35, _0x4af186) {
      return _0x4efa35 - _0x4af186;
    },
    tOjgL: function (_0x5a97ed, _0x19ed87) {
      return _0x5a97ed / _0x19ed87;
    },
    IXFGH: function (_0x382a73, _0x237df8, _0x1134d1, _0x35a39e, _0x4762e3, _0x3d47af, _0x5d0a66) {
      return _0x382a73(_0x237df8, _0x1134d1, _0x35a39e, _0x4762e3, _0x3d47af, _0x5d0a66);
    },
    xxBDK: function (_0x2a442, _0x254016) {
      return _0x2a442 + _0x254016;
    },
    zLhRX: "Level ",
    YHuWP: function (_0x477cb1, _0x36c019) {
      return _0x477cb1 - _0x36c019;
    },
    VaYkQ: function (_0x3a4bb6, _0x3fbd68) {
      return _0x3a4bb6 - _0x3fbd68;
    },
    QrDcs: function (_0x2fe4d2, _0x5d781c, _0x3e20b0, _0x40bd1e, _0x14c576, _0x14a554, _0x5d3702) {
      return _0x2fe4d2(_0x5d781c, _0x3e20b0, _0x40bd1e, _0x14c576, _0x14a554, _0x5d3702);
    },
    JoFIn: function (_0x3e0240, _0x32c04a) {
      return _0x3e0240 + _0x32c04a;
    },
    kHnWF: function (_0x5f44b8, _0x2b0832, _0x16b164, _0xf7f4a3, _0x47a115, _0x240268) {
      return _0x5f44b8(_0x2b0832, _0x16b164, _0xf7f4a3, _0x47a115, _0x240268);
    },
    QuCZj: "Your Score: ",
    XMwoS: function (_0x3787ae, _0x1f2e86) {
      return _0x3787ae + _0x1f2e86;
    },
    Wbmcm: "'s Score: ",
    vDTSa: function (_0x45af50, _0x10da13, _0x472f0c, _0x478daf, _0x583be1, _0x3cff9b) {
      return _0x45af50(_0x10da13, _0x472f0c, _0x478daf, _0x583be1, _0x3cff9b);
    },
    INLMO: function (_0xefaf31, _0x135910) {
      return _0xefaf31 + _0x135910;
    },
    rKIOJ: "🦆 The server was alive for ",
    QcYUo: " for the run",
    OmurM: function (_0x4c7a88, _0x357b29) {
      return _0x4c7a88 + _0x357b29;
    },
    FCExV: function (_0x4b4662, _0x483d87) {
      return _0x4b4662 + _0x483d87;
    },
    TQWMf: "(you may respawn in ",
    jdhBI: "(tap to respawn)",
    xsNbb: function (_0xaf1666, _0x12b7a4) {
      return _0xaf1666 - _0x12b7a4;
    },
    CmwUo: "Back",
    ISCNW: function (_0x14db64, _0x327cdc) {
      return _0x14db64 / _0x327cdc;
    },
    YKRws: function (_0x1f18c2, _0x10a9c0) {
      return _0x1f18c2 / _0x10a9c0;
    },
    pqaBB: "deathRespawn",
    XSsSy: function (_0x594f47, _0x30e296) {
      return _0x594f47 / _0x30e296;
    },
    oUEfZ: function (_0x22867c, _0x6cb0e7, _0x1f3703, _0x4bda2a, _0x29090a, _0x5ed82e, _0x2f09d0, _0x46ccf5, _0x324c80, _0x298593, _0x37d6d8, _0x447d56, _0x38c3df, _0x5208b8, _0x567640, _0x3b88fa) {
      return _0x22867c(_0x6cb0e7, _0x1f3703, _0x4bda2a, _0x29090a, _0x5ed82e, _0x2f09d0, _0x46ccf5, _0x324c80, _0x298593, _0x37d6d8, _0x447d56, _0x38c3df, _0x5208b8, _0x567640, _0x3b88fa);
    },
    FZdPf: "exitGame",
    ZjjHZ: function (_0x382077, _0x413830) {
      return _0x382077 * _0x413830;
    },
    DgWvQ: function (_0x574843, _0x23c168) {
      return _0x574843 * _0x23c168;
    },
    mLcMk: function (_0x49b3fa, _0x5c8f10) {
      return _0x49b3fa * _0x5c8f10;
    },
    ImojB: function (_0x1dbaab, _0x3056c6) {
      return _0x1dbaab * _0x3056c6;
    },
    Zzvpz: function (_0x1269ff, _0x39c06d) {
      return _0x1269ff > _0x39c06d;
    },
    xmfOg: function (_0x2e3a80, _0x37ff4c) {
      return _0x2e3a80 == _0x37ff4c;
    },
    fcfpZ: function (_0x37b15d, _0x2a38c5) {
      return _0x37b15d === _0x2a38c5;
    },
    wedyz: function (_0x6eb150, _0x439b13) {
      return _0x6eb150 + _0x439b13;
    },
    MZVVA: function (_0x105c28, _0x37b77a) {
      return _0x105c28 - _0x37b77a;
    },
    bTVbO: function (_0x235e8a) {
      return _0x235e8a();
    },
    oCQFh: function (_0x42549e, _0x572b95, _0x3de541, _0x1bcf11, _0x321b75, _0x3c4204) {
      return _0x42549e(_0x572b95, _0x3de541, _0x1bcf11, _0x321b75, _0x3c4204);
    },
    mdhbr: function (_0x3e6244, _0x212236) {
      return _0x3e6244 / _0x212236;
    },
    uLGrj: function (_0x50170d, _0x19623e, _0x59dffb) {
      return _0x50170d(_0x19623e, _0x59dffb);
    },
    lmZEb: function (_0x4a7d8f, _0x4e62c9, _0x1c150e) {
      return _0x4a7d8f(_0x4e62c9, _0x1c150e);
    },
    EbtFN: function (_0x468fcd, _0x4ad09c, _0x3ba63e) {
      return _0x468fcd(_0x4ad09c, _0x3ba63e);
    },
    gDUJU: function (_0x5a462b, _0x574654) {
      return _0x5a462b(_0x574654);
    },
    wLjfV: "7|3|5|8|2|10|6|9|0|1|4",
    xALlh: function (_0x2470fd, _0x5e03d0) {
      return _0x2470fd + _0x5e03d0;
    },
    vMlxr: function (_0x4067c1, _0x2dfe0c) {
      return _0x4067c1 + _0x2dfe0c;
    },
    gSmUN: function (_0x4c84fb, _0x4056cb) {
      return _0x4c84fb - _0x4056cb;
    },
    MWneb: function (_0x2790e9, _0x5015f5) {
      return _0x2790e9 + _0x5015f5;
    },
    gAFzL: function (_0x5161b1, _0xe7b164) {
      return _0x5161b1 + _0xe7b164;
    },
    CJEUa: function (_0x51e5eb, _0xda398c) {
      return _0x51e5eb - _0xda398c;
    },
    HmNJb: function (_0x1835e2, _0x364a76) {
      return _0x1835e2 / _0x364a76;
    },
    LcXfR: function (_0x2c6fa8, _0x431ca5) {
      return _0x2c6fa8 * _0x431ca5;
    },
    kflfm: function (_0x720561, _0x149d04) {
      return _0x720561 * _0x149d04;
    },
    FtZGD: "rgba(30, 30, 30, 0.40)",
    hamGS: function (_0x5769dd, _0x1f962a) {
      return _0x5769dd === _0x1f962a;
    },
    pzmkY: function (_0x3e721b, _0x1ab7f7) {
      return _0x3e721b - _0x1ab7f7;
    },
    FKQqv: function (_0x52f215) {
      return _0x52f215();
    },
    DcxHP: function (_0x2d1541, _0x4fea8b, _0x169fd9, _0x4ec81c, _0x53db43, _0x1ae732, _0x3ce5bb) {
      return _0x2d1541(_0x4fea8b, _0x169fd9, _0x4ec81c, _0x53db43, _0x1ae732, _0x3ce5bb);
    },
    sFXXt: function (_0x2f635d, _0x29d352) {
      return _0x2f635d + _0x29d352;
    },
    Tumqy: function (_0x416556, _0x2d1f75) {
      return _0x416556 * _0x2d1f75;
    },
    zPmsc: function (_0x1099c3, _0x10f07e) {
      return _0x1099c3 * _0x10f07e;
    },
    owIEz: function (_0x90572a, _0x3c955c) {
      return _0x90572a + _0x3c955c;
    },
    wxmkQ: function (_0x5842af, _0x2de8b7) {
      return _0x5842af + _0x2de8b7;
    },
    WKqmv: function (_0x227505, _0x555737) {
      return _0x227505 - _0x555737;
    },
    nMTGh: function (_0x64fbf6, _0x572028) {
      return _0x64fbf6 > _0x572028;
    },
    pAuLj: "Options",
    IiBtX: function (_0x3f00b0, _0x34f706) {
      return _0x3f00b0 + _0x34f706;
    },
    XESPf: function (_0x3c38b5, _0x123918) {
      return _0x3c38b5 * _0x123918;
    },
    iKgIR: function (_0x4fbfdb, _0x46e137) {
      return _0x4fbfdb - _0x46e137;
    },
    PQfRW: function (_0x468421, _0x1a8492) {
      return _0x468421 + _0x1a8492;
    },
    YuLOH: function (_0x39cfe8, _0x56f287) {
      return _0x39cfe8 + _0x56f287;
    },
    bbtKC: function (_0x3eeeee, _0xd5b0af) {
      return _0x3eeeee < _0xd5b0af;
    },
    SVZuu: function (_0x11895f, _0x4efb46) {
      return _0x11895f + _0x4efb46;
    },
    nSyhK: function (_0x157c34, _0x4d2648) {
      return _0x157c34 + _0x4d2648;
    },
    QGLgt: function (_0x473b9c, _0xf1b72f) {
      return _0x473b9c > _0xf1b72f;
    },
    qtnLi: function (_0x289667, _0x147c5f) {
      return _0x289667 === _0x147c5f;
    },
    BAWrS: "wheel",
    PqSnO: function (_0x44c3fd, _0x5643cc, _0x1e833e, _0x290c11, _0x2a7c84) {
      return _0x44c3fd(_0x5643cc, _0x1e833e, _0x290c11, _0x2a7c84);
    },
    JHwBd: function (_0x43b32d, _0x1cefe4) {
      return _0x43b32d / _0x1cefe4;
    },
    AcxAf: function (_0x4e0e15, _0x455c9b) {
      return _0x4e0e15 - _0x455c9b;
    },
    bBwoK: function (_0x5619e7, _0x52e368, _0x1d27c2, _0x54b9c7, _0xebc783, _0x279774, _0x4d307a) {
      return _0x5619e7(_0x52e368, _0x1d27c2, _0x54b9c7, _0xebc783, _0x279774, _0x4d307a);
    },
    laNAs: function (_0x10a9a6, _0x2e7545) {
      return _0x10a9a6 - _0x2e7545;
    },
    fCKps: function (_0x275eed, _0x35d955) {
      return _0x275eed + _0x35d955;
    },
    lLrWI: function (_0x354f59, _0x3cf8d7) {
      return _0x354f59 + _0x3cf8d7;
    },
    OBoto: function (_0x29d7bb, _0x79f51c) {
      return _0x29d7bb * _0x79f51c;
    },
    KHFIt: function (_0x4e8da1, _0x2b38ff) {
      return _0x4e8da1 * _0x2b38ff;
    },
    YAsQB: function (_0xbba2ea, _0x5467bd, _0x432f64, _0x5b7a13, _0x5c0d89, _0x138fb8) {
      return _0xbba2ea(_0x5467bd, _0x432f64, _0x5b7a13, _0x5c0d89, _0x138fb8);
    },
    hhdrR: function (_0x101300, _0x393d16) {
      return _0x101300 + _0x393d16;
    },
    aneYg: function (_0x2e9f40, _0x1f405f) {
      return _0x2e9f40 - _0x1f405f;
    },
    pnNEH: function (_0x33c8e0, _0x5110a7) {
      return _0x33c8e0 - _0x5110a7;
    },
    nOfcP: function (_0x15ccf4, _0x44a8db) {
      return _0x15ccf4 - _0x44a8db;
    },
    SnZWd: function (_0x28aa92, _0x503c93) {
      return _0x28aa92 - _0x503c93;
    },
    AlFHn: function (_0x4eb282, _0x1e9787) {
      return _0x4eb282 - _0x1e9787;
    },
    FYNnd: "UI Elements",
    rDCdp: function (_0x1cb7a9, _0x17632b) {
      return _0x1cb7a9 / _0x17632b;
    },
    trltj: function (_0x32d0f5, _0x32a623) {
      return _0x32d0f5 + _0x32a623;
    },
    tQVJN: "Extra",
    vpvvi: function (_0x4b0d89, _0x32feb9) {
      return _0x4b0d89 + _0x32feb9;
    },
    gpHmd: "checkbox",
    fhmHj: "Player Scores",
    RTtbl: "appearance",
    PZUnh: "Background Grid",
    oEVoN: "Sharp Traps",
    HrgIF: "Sharpen the corners of traps.",
    xNHOt: "optSharpEdges",
    HUfPh: "Sharp Polygons",
    zNjAT: "Make the health and shield bar(s) of entities match their body color.",
    USoEs: "Choose the thickness of the border of entities.",
    NoLVM: "borderChunk",
    QAmdr: "Show health bars.",
    rrfxS: "Separate Shield Bar",
    DGPtf: "Separate the shield bar from the health bar.",
    YQkeV: "Curvy Traps",
    teFcG: function (_0x25490c, _0x3bb2bc) {
      return _0x25490c + _0x3bb2bc;
    },
    CosYv: "optTankSkins",
    WAsVE: "Tank Skins",
    srBvd: "Note: Skins will be in grayscale if the low WebGL driver is selected.",
    cvZuc: "optSecretOptions",
    UgZbh: "Secret Options",
    KvSNM: "Unlock the secret options tab.\n",
    szQyM: "Note: Some of these options are hidden for a reason. They can cause glitches, and may get removed at any time.",
    TWYgn: "Kill Bar",
    gQfQN: "Toggle the visibility of the kill bar, which shows the number of kills, assists, and boss kills.",
    gMABx: "Leaderboard",
    JGmZT: "Toggle the visibility of the leaderboard.",
    Kxlaq: "Minimap",
    USLhn: "Toggle the visibility of the minimap.",
    wPNOb: "option",
    BBreL: "Configure the size of the user interface.",
    XTEnD: "Smooth Camera",
    hUNke: "extra",
    uTuNo: "Auto-Level Up",
    kAAMV: "Automatically level you up to level 45 upon joining the game.",
    MLnlV: "Fading Animation",
    rHDdn: "Incognito Mode",
    jUFLT: "Low Resolution",
    XggJE: "Lower the game's resolution.\n",
    zDMaC: "May help to improve the frame rate.",
    GLXPk: "perf",
    cyzIO: function (_0x1d60b3, _0x545923) {
      return _0x1d60b3 + _0x545923;
    },
    QcuXW: function (_0x375180, _0x1ed0aa) {
      return _0x375180 === _0x1ed0aa;
    },
    NZchH: function (_0x36a237, _0x44a785) {
      return _0x36a237 * _0x44a785;
    },
    zacLA: function (_0x306cd7, _0x2d33eb) {
      return _0x306cd7 - _0x2d33eb;
    },
    zGYKY: function (_0xe80688, _0x311e72, _0x49a822, _0x3e82b6, _0x5d703e, _0x14cc28, _0x414f4a) {
      return _0xe80688(_0x311e72, _0x49a822, _0x3e82b6, _0x5d703e, _0x14cc28, _0x414f4a);
    },
    FRmdY: function (_0x5420fe, _0x1dd28f) {
      return _0x5420fe + _0x1dd28f;
    },
    kcfqT: function (_0x232e98, _0x19d2bb) {
      return _0x232e98 + _0x19d2bb;
    },
    GNldx: function (_0x4ba429, _0x53a721) {
      return _0x4ba429 - _0x53a721;
    },
    brytn: function (_0x78f9b3, _0x41e3f3) {
      return _0x78f9b3 - _0x41e3f3;
    },
    rodXi: function (_0x927f95, _0x44a4d9) {
      return _0x927f95 === _0x44a4d9;
    },
    hJEtI: "slidingBar",
    wdtMe: function (_0x3ab8e6, _0x21b723) {
      return _0x3ab8e6 - _0x21b723;
    },
    XyPbX: function (_0x5e7457, _0x18cc58, _0xe742ee, _0x471cd0, _0x2e0b0f) {
      return _0x5e7457(_0x18cc58, _0xe742ee, _0x471cd0, _0x2e0b0f);
    },
    kwBYy: function (_0x254e74, _0x1e58bb) {
      return _0x254e74 + _0x1e58bb;
    },
    phNOI: function (_0x454683, _0x5f2507, _0x37d8cf, _0x2b86b0, _0x3ed046) {
      return _0x454683(_0x5f2507, _0x37d8cf, _0x2b86b0, _0x3ed046);
    },
    EmiHv: function (_0x8217ae, _0x2951ab) {
      return _0x8217ae + _0x2951ab;
    },
    fixeR: function (_0x21cfd9, _0x1be8c4, _0x4682a2, _0x1ba9be, _0x1ef15e, _0x3de1dd) {
      return _0x21cfd9(_0x1be8c4, _0x4682a2, _0x1ba9be, _0x1ef15e, _0x3de1dd);
    },
    OyHfZ: function (_0x1825b1, _0x249bce, _0x5d30a8, _0x5ea6e3, _0x41f19d, _0x5d3225, _0x466d70, _0x4930c0, _0x4a7d16, _0x433a41) {
      return _0x1825b1(_0x249bce, _0x5d30a8, _0x5ea6e3, _0x41f19d, _0x5d3225, _0x466d70, _0x4930c0, _0x4a7d16, _0x433a41);
    },
    bgapX: function (_0x291168, _0x3f8c52) {
      return _0x291168 * _0x3f8c52;
    },
    TnYjW: function (_0x151044, _0x4880c8, _0x559e44) {
      return _0x151044(_0x4880c8, _0x559e44);
    },
    wUrfw: function (_0x54f31b, _0x5639cb) {
      return _0x54f31b * _0x5639cb;
    },
    jhQwV: function (_0x20ae56, _0x411ced) {
      return _0x20ae56 * _0x411ced;
    },
    xQTLg: function (_0x1a14d0, _0xb1f23) {
      return _0x1a14d0 + _0xb1f23;
    },
    RKAvw: function (_0xdbd5db, _0x173877) {
      return _0xdbd5db !== _0x173877;
    },
    dVDkh: function (_0x491f00, _0x2915ef) {
      return _0x491f00 === _0x2915ef;
    },
    fjfFQ: function (_0x368e85, _0x33de42) {
      return _0x368e85 === _0x33de42;
    },
    EnhJk: "5|6|4|0|3|2|1",
    LjQXc: function (_0x2bb4b5, _0x3c4a15) {
      return _0x2bb4b5 / _0x3c4a15;
    },
    cZSot: function (_0x517232, _0x220eb7) {
      return _0x517232 + _0x220eb7;
    },
    GycHd: function (_0x2000f2, _0x66466b) {
      return _0x2000f2 + _0x66466b;
    },
    urlvK: function (_0x31134c, _0x2d73c1) {
      return _0x31134c + _0x2d73c1;
    },
    vcQbI: "top",
    bwdcw: function (_0x546755, _0x495b12) {
      return _0x546755 * _0x495b12;
    },
    FQfuf: function (_0x191ba8, _0x172d7a) {
      return _0x191ba8 + _0x172d7a;
    },
    QgvWu: function (_0x3af35f, _0x53b0c0) {
      return _0x3af35f * _0x53b0c0;
    },
    xfhYZ: function (_0x3737a7, _0x5cc324) {
      return _0x3737a7 * _0x5cc324;
    },
    NKhiO: function (_0x20454f, _0x428971) {
      return _0x20454f * _0x428971;
    },
    aKbJq: function (_0x449cb0, _0x3922b5, _0x589625, _0x58e1e9, _0x1a6c9e, _0x5a0425, _0x25231c, _0x5a8bb0, _0x32c8c3, _0x358a7e) {
      return _0x449cb0(_0x3922b5, _0x589625, _0x58e1e9, _0x1a6c9e, _0x5a0425, _0x25231c, _0x5a8bb0, _0x32c8c3, _0x358a7e);
    },
    XwDcZ: function (_0x619d9f, _0x5e340c) {
      return _0x619d9f + _0x5e340c;
    },
    LDpuG: function (_0x525ec2, _0x29695c) {
      return _0x525ec2 * _0x29695c;
    },
    KeCwx: function (_0x4d65be, _0x2bdfb2) {
      return _0x4d65be + _0x2bdfb2;
    },
    aAziG: function (_0x415b61, _0x20ce13) {
      return _0x415b61 + _0x20ce13;
    },
    gXmgl: "bold 20px Ubuntu",
    WVvkL: "Theme",
    snvsb: function (_0x4bdaf1, _0xd7d85a) {
      return _0x4bdaf1 + _0xd7d85a;
    },
    aPUzU: function (_0x3f5bce, _0x1d3d39, _0x5d34a8, _0x515ae2, _0xfae742, _0x1e8d1c, _0x15e395) {
      return _0x3f5bce(_0x1d3d39, _0x5d34a8, _0x515ae2, _0xfae742, _0x1e8d1c, _0x15e395);
    },
    obCcY: "Coming soon™",
    BzTfy: function (_0x5036a2, _0x2073d9) {
      return _0x5036a2 + _0x2073d9;
    },
    TvxxV: function (_0x11733f, _0x469194, _0x536d7b, _0x18e1f1, _0x213f12, _0x45e972, _0x282824) {
      return _0x11733f(_0x469194, _0x536d7b, _0x18e1f1, _0x213f12, _0x45e972, _0x282824);
    },
    jdwgK: function (_0x2a266a, _0x7df880) {
      return _0x2a266a + _0x7df880;
    },
    HsUWB: function (_0x6bbce, _0x3b43cb) {
      return _0x6bbce * _0x3b43cb;
    },
    fQMlw: function (_0x266147, _0x262464, _0x3df77a, _0x47e898, _0x5c43d9) {
      return _0x266147(_0x262464, _0x3df77a, _0x47e898, _0x5c43d9);
    },
    gocfl: function (_0x3cb561, _0x38e827) {
      return _0x3cb561 === _0x38e827;
    },
    JZRqd: "#000",
    Nwzav: "#fff",
    MXhxC: function (_0x31bd41, _0x41a6ce) {
      return _0x31bd41 + _0x41a6ce;
    },
    yxtNs: function (_0x3bc7ac, _0x29de72) {
      return _0x3bc7ac + _0x29de72;
    },
    uxkte: function (_0x15374f, _0x5be4c1) {
      return _0x15374f + _0x5be4c1;
    },
    DFNqq: function (_0x3c36db, _0x3dbd5e) {
      return _0x3c36db / _0x3dbd5e;
    },
    cMVuB: function (_0x54bcbb, _0x5a15b8, _0x536323, _0x42fce5, _0x23dac8, _0x5de772, _0x3d1d90) {
      return _0x54bcbb(_0x5a15b8, _0x536323, _0x42fce5, _0x23dac8, _0x5de772, _0x3d1d90);
    },
    ygRiv: function (_0x3a8f38, _0x272c0c) {
      return _0x3a8f38 / _0x272c0c;
    },
    eWMfD: function (_0x55f5f9, _0x448c64) {
      return _0x55f5f9 / _0x448c64;
    },
    nJXDp: function (_0x3bfdad, _0x4991ef) {
      return _0x3bfdad / _0x4991ef;
    },
    HudGo: "Disconnected",
    WRcMo: function (_0x502eb5, _0x57b4a0, _0x56559f, _0x575870, _0x814e07, _0x1df896, _0x3e8c98, _0x2302e1, _0x4d7aba, _0x38f2c0, _0x230879, _0x50ff1e, _0x2c7fdd, _0x19436c, _0xb032b4, _0x575b39) {
      return _0x502eb5(_0x57b4a0, _0x56559f, _0x575870, _0x814e07, _0x1df896, _0x3e8c98, _0x2302e1, _0x4d7aba, _0x38f2c0, _0x230879, _0x50ff1e, _0x2c7fdd, _0x19436c, _0xb032b4, _0x575b39);
    },
    LveyP: function (_0x5b6f70, _0x5293e4) {
      return _0x5b6f70 / _0x5293e4;
    },
    erjjx: function (_0x280378, _0x45649e) {
      return _0x280378 / _0x45649e;
    },
    DFuzk: function (_0x3e2e1f, _0xfcaf15, _0x8c1751, _0x2192af) {
      return _0x3e2e1f(_0xfcaf15, _0x8c1751, _0x2192af);
    },
    ThUwo: function (_0x5be50d, _0x23f64b, _0x5199f1, _0x342125, _0x3ee934, _0x4b332d, _0x4394fa) {
      return _0x5be50d(_0x23f64b, _0x5199f1, _0x342125, _0x3ee934, _0x4b332d, _0x4394fa);
    },
    auxnZ: function (_0x2a7298, _0x4c9586) {
      return _0x2a7298 + _0x4c9586;
    },
    tFEBT: function (_0x5b9820, _0x42fdc) {
      return _0x5b9820 / _0x42fdc;
    },
    QSCmC: function (_0x5a3d37, _0x500f2f) {
      return _0x5a3d37 / _0x500f2f;
    },
    iVCIx: "Client error detected!",
    jmVNb: "If this is because of an entity, try to move away from it.",
    tPonU: "gameAreaWrapper",
    HNuBB: function (_0xcdde37, _0x4feb90) {
      return _0xcdde37 + _0x4feb90;
    },
    HohVm: function (_0x1ce8e8, _0x43f7ea) {
      return _0x1ce8e8 * _0x43f7ea;
    },
    Cmgtq: function (_0x4d00d6) {
      return _0x4d00d6();
    },
    qxdzK: function (_0x590842, _0x416cef) {
      return _0x590842(_0x416cef);
    },
    BosQO: function (_0x4432c9, _0x30533c) {
      return _0x4432c9 > _0x30533c;
    },
    lFQsy: function (_0x1d0e20, _0x12ac34) {
      return _0x1d0e20 - _0x12ac34;
    },
    dHCxQ: function (_0xe759ab, _0x459b10) {
      return _0xe759ab - _0x459b10;
    },
    Tydqm: function (_0x45fa04, _0x184f72, _0x369b39) {
      return _0x45fa04(_0x184f72, _0x369b39);
    },
    piROv: function (_0x477639) {
      return _0x477639();
    },
    wCbBL: function (_0x289f06, _0x2f713a) {
      return _0x289f06(_0x2f713a);
    },
    vxYQc: function (_0x2695d9) {
      return _0x2695d9();
    },
    BYecp: function (_0x3b4cba) {
      return _0x3b4cba();
    },
    QCSbC: function (_0x50ece7, _0x443206) {
      return _0x50ece7 - _0x443206;
    },
    RWPHd: "CHANGELOG.md",
    pFtyn: function (_0x2152d9, _0x24f80b) {
      return _0x2152d9 * _0x24f80b;
    },
    FweFP: "not-mobile",
    rUiRE: "84.5%",
    sjFnq: function (_0x5e3ad4) {
      return _0x5e3ad4();
    },
    NroAX: function (_0x3093b0) {
      return _0x3093b0();
    },
    WYNSY: "gameCanvas-background",
    zQjPz: function (_0xd7d901, _0x28e207, _0x5e2dc2, _0x1d50f9) {
      return _0xd7d901(_0x28e207, _0x5e2dc2, _0x1d50f9);
    },
    tLWDm: function (_0x5a89a1) {
      return _0x5a89a1();
    },
    SQrIz: function (_0x32080c, _0x32f6e5) {
      return _0x32080c * _0x32f6e5;
    },
    PaIBn: function (_0xdda29, _0x5de743) {
      return _0xdda29 / _0x5de743;
    },
    nziSE: function (_0x1ea025, _0x56c8df) {
      return _0x1ea025 / _0x56c8df;
    },
    wGIqH: "bold"
  };
  let {
    socketInit: _0x50a8d9,
    resync: _0x382ef0,
    gui: _0x4ede5a,
    leaderboard: _0x597f1d,
    minimap: _0x394d47,
    moveCompensation: _0x1f0d06,
    lag: _0x2c685e,
    getNow: _0x29eafe
  } = _0x57f7a4;
  _0xc6ca02.IICFG(fetch, _0xc6ca02.RWPHd, {
    cache: "no-cache"
  }).then(_0x3bbe9b => _0x3bbe9b[_0x51e512(1148)]()).then(_0x14a6db => {
    let _0x100782 = [];
    var _0x47a404 = [];
    for (let _0x32de66 of _0x14a6db[_0x3ded1b(1860)]("\n")) {
      if (_0x32de66[_0x3ded1b(1878)] !== 0) {
        _0x14a6db = _0x32de66[_0x3ded1b(1187)](0);
        if (_0xc6ca02[_0x3ded1b(2156)]("#", _0x14a6db)) {
          _0x100782[_0x3ded1b(1798)](_0x47a404);
          _0x47a404 = [_0x32de66[_0x3ded1b(1545)](1).trim()];
        } else if (_0x14a6db === "-") {
          _0x47a404.push(_0x32de66.slice(1).trim());
        } else {
          _0x47a404[_0x47a404[_0x3ded1b(1878)] - 1] += " " + _0x32de66[_0x3ded1b(2196)]();
        }
      }
    }
    _0x100782.push(_0x47a404);
    for (_0x47a404 = 0; _0xc6ca02[_0x3ded1b(1315)](_0x47a404, _0x100782.length);) {
      if (_0xc6ca02[_0x3ded1b(2207)](_0x2ca059, _0x100782[_0x47a404], 15724800000)) {
        _0x47a404++;
        continue;
      }
      _0x100782 = _0x100782[_0x3ded1b(1545)](_0x47a404);
      let _0x4f62db = _0xc6ca02[_0x3ded1b(1686)](_0x2ca059, [_0xc6ca02[_0x3ded1b(1351)], _0x3ded1b(1458)]);
      [_0x47a404] = _0x4f62db[_0x3ded1b(1015)](_0x3ded1b(1172));
      _0x47a404[_0x3ded1b(1879)]("click", () => {
        _0x4f62db.remove();
        for (let _0x6cfdbd of _0x100782) {
          _0xc6ca02[_0x40c0cc(1686)](_0x2ca059, _0x6cfdbd);
        }
      });
      break;
    }
  });
  _0xbb69eb.clearUpgrades = (_0x4d7f43 = false) => {
    if (_0x4d7f43) {
      _0x4ede5a[_0xa6b9d4(525)] = [];
    } else {
      _0xbb69eb[_0xa6b9d4(981)] = true;
      let _0x50d976 = // TOLOOK
      setInterval(() => {
        if (_0xc6ca02.VsXtE(_0x2d0fde.get(), _0xc6ca02.bQFUS(-_0xbb69eb.columnCount, 3) * 0.9999)) {
          _0xbb69eb.pullUpgradeMenu = false;
          _0x4ede5a.upgrades = [];
          _0xc6ca02.ovtin(clearInterval, _0x50d976);
        }
      }, 20);
    }
  };
  let _0x3efd84 = {};
  let _0x315c17 = 0;
  _0xbb69eb.canUpgrade = false;
  _0xbb69eb.canSkill = false;
  _0xbb69eb.showTree = false;
  _0xbb69eb.message = "";
  _0xbb69eb.time = 0;
  _0xbb69eb.guntime = 0;
  var _0x12d591 = 0;
  var _0x4cb2e8 = 0;
  var _0x46d3f5 = 0;
  var _0x509561 = 0;
  let _0x23ba92 = _0xbb69eb.tips[Math.floor(_0xc6ca02.NZchH(Math.random(), _0xbb69eb.tips.length))];
  _0xbb69eb.tips = _0x23ba92[Math.floor(_0xc6ca02.pFtyn(Math.random(), _0x23ba92.length))];
  _0xbb69eb.mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);
  if (_0xbb69eb.mobile) {
    document.body.classList.add(_0xc6ca02.QmbKE);
  }
  if (!_0xbb69eb.mobile) {
    document.body.classList.add(_0xc6ca02.FweFP);
  }
  if (_0xbb69eb.mobile) {
    document.getElementById("tabAppearance").style.height = "84.5%";
    document.getElementById(_0xc6ca02.FgYzw).style.height = _0xc6ca02.rUiRE;
    document.getElementById(_0xc6ca02.SbgFf).style.height = _0xc6ca02.rUiRE;
  }
  ;
  window.onload = async () => {
    const _0x427a51 = {
      qewBw: function (_0x53223a, _0x74a712) {
        return _0xc6ca02.RkGCt(_0x53223a, _0x74a712);
      },
      sYrnp: "auth-pass",
      aWQvF: function (_0x11103c, _0x4f41d2) {
        return _0x11103c(_0x4f41d2);
      },
      flYtd: "Please enter username and password.",
      QKGxH: _0xc6ca02.BKWsL,
      sKoEJ: _0xc6ca02.GVXFE,
      eRKGR: _0xc6ca02.WTpTV,
      pFYFe: _0xc6ca02.KbqDp,
      pcGof: _0xc6ca02.RmLpN,
      xiQSW: _0xc6ca02.WeDjc,
      VmiKJ: _0xc6ca02.DKafz,
      ZRgop: _0xc6ca02.jdrCX,
      GWRKz: _0xc6ca02.PtpDo,
      NjgRF: _0xc6ca02.GmJfn,
      NLJdJ: "Registration successful! You can now log in.",
      rXXah: function (_0x20e624, _0x785224) {
        return _0xc6ca02.ovtin(_0x20e624, _0x785224);
      },
      UUKwn: _0xc6ca02.KHYbl,
      JRxsi: "Enter"
    };
    _0xbb69eb.serverMap = {};
    _0xbb69eb.servers = [];
    _0xbb69eb.loadServerSelector(false, "Loading...");
    fetch("/getServers.json").then(_0x44e531 => _0x44e531[_0x42065b(1478)]()).then(_0x4b023f => {
      _0xbb69eb.servers = _0x4b023f;
      _0xbb69eb.loadServerSelector(_0x4b023f);
    }).catch(_0x3e9ba2 => {
      console.error(_0x3e9ba2);
    });
    _0x244bdd.retrieveFromLocalStorage("optName");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.qaayI);
    _0x244bdd.retrieveFromLocalStorage("optSharpEdges");
    _0x244bdd.retrieveFromLocalStorage("optSlowerFOV");
    _0x244bdd.retrieveFromLocalStorage("optPredictive");
    _0x244bdd.retrieveFromLocalStorage("optFancy");
    _0x244bdd.retrieveFromLocalStorage("optLowResolution");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.LNlvP);
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.BuhGz);
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.GhjPD);
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.sopUi);
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.xlFqn);
    _0x244bdd.retrieveFromLocalStorage("optInterpolation");
    _0x244bdd.retrieveFromLocalStorage("optLerpAnim");
    _0x244bdd.retrieveFromLocalStorage("optOptimizeMode");
    _0x244bdd.retrieveFromLocalStorage("optBorders");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.wrjzG);
    _0x244bdd.retrieveFromLocalStorage("optColoredNest");
    _0x244bdd.retrieveFromLocalStorage("optRenderKillbar");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.UzaSq);
    _0x244bdd.retrieveFromLocalStorage("autoLevelUp");
    _0x244bdd.retrieveFromLocalStorage("optMobile");
    _0x244bdd.retrieveFromLocalStorage("optRenderGui");
    _0x244bdd.retrieveFromLocalStorage("optRenderLeaderboard");
    _0x244bdd.retrieveFromLocalStorage("optRenderUpgrades");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.wFIqU);
    _0x244bdd.retrieveFromLocalStorage("optRenderNames");
    _0x244bdd.retrieveFromLocalStorage("optRenderHealth");
    _0x244bdd.retrieveFromLocalStorage("optRenderScores");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.RVZZO);
    _0x244bdd.retrieveFromLocalStorage("optReducedInfo");
    _0x244bdd.retrieveFromLocalStorage("showCrosshair");
    _0x244bdd.retrieveFromLocalStorage("showJoystick");
    _0x244bdd.retrieveFromLocalStorage("optFullHD");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.gzroU);
    _0x244bdd.retrieveFromLocalStorage("optAllowIngameOptions");
    _0x244bdd.retrieveFromLocalStorage("optOldUiStyle");
    _0x244bdd.retrieveFromLocalStorage(_0xc6ca02.KUMYc);
    const _0x477aec = document.getElementById("optColors");
    if (_0x477aec && _0x477aec.value === "") {
      const _0x14fd62 = window[_0x42065b(493)] && window[_0x42065b(493)]("(prefers-color-scheme: dark)")[_0x42065b(1958)];
      _0x477aec[_0x42065b(1760)] = _0x14fd62 ? _0x42065b(671) : _0xc6ca02[_0x42065b(892)];
    }
    if (document.getElementById(_0xc6ca02.LVAsE).value === "") {
      document.getElementById("optBorders").value = _0xc6ca02.qScpG;
    }
    if (document.getElementById("optMobile").value === "") {
      document.getElementById("optMobile").value = "mobile";
    }
    if (!localStorage.getItem(_0xc6ca02.yEtMs)) {
      const _0x3aa75c = _0xc6ca02[_0x42065b(2243)].split("|");
      let _0x47d543 = 0;
      while (true) {
        switch (_0x3aa75c[_0x47d543++]) {
          case "0":
            _0x244bdd[_0x42065b(1108)]("showCrosshair");
            continue;
          case "1":
            document[_0x42065b(1764)](_0xc6ca02[_0x42065b(1739)])[_0x42065b(1624)] = true;
            continue;
          case "2":
            _0x244bdd[_0x42065b(1108)](_0xc6ca02[_0x42065b(2077)]);
            continue;
          case "3":
            _0x244bdd[_0x42065b(1108)](_0x42065b(2176));
            continue;
          case "4":
            document[_0x42065b(1764)](_0xc6ca02[_0x42065b(1074)]).checked = true;
            continue;
          case "5":
            _0x244bdd[_0x42065b(1108)](_0x42065b(2142));
            continue;
          case "6":
            document[_0x42065b(1764)](_0xc6ca02[_0x42065b(1402)]).checked = true;
            continue;
          case "7":
            document.getElementById(_0xc6ca02.FDZzO)[_0x42065b(1624)] = true;
            continue;
          case "8":
            document[_0x42065b(1764)](_0x42065b(2095)).checked = true;
            continue;
          case "9":
            document[_0x42065b(1764)](_0xc6ca02.TQIeM)[_0x42065b(1624)] = true;
            continue;
          case "10":
            _0x244bdd.submitToLocalStorage(_0x42065b(602));
            continue;
          case "11":
            _0x244bdd[_0x42065b(1108)](_0xc6ca02[_0x42065b(728)]);
            continue;
          case "12":
            document[_0x42065b(1764)](_0x42065b(1979))[_0x42065b(1624)] = true;
            continue;
          case "13":
            if (_0xbb69eb[_0x42065b(819)]) {
              document.getElementById(_0x42065b(447)).checked = true;
              document[_0x42065b(1764)](_0xc6ca02[_0x42065b(508)])[_0x42065b(1624)] = true;
            }
            continue;
          case "14":
            document[_0x42065b(1764)]("autoLevelUp")[_0x42065b(1624)] = true;
            continue;
          case "15":
            _0x244bdd.submitToLocalStorage(_0xc6ca02[_0x42065b(810)]);
            continue;
          case "16":
            _0x244bdd[_0x42065b(1108)](_0x42065b(2137));
            continue;
          case "17":
            _0x244bdd[_0x42065b(1108)](_0xc6ca02[_0x42065b(2151)]);
            continue;
          case "18":
            document[_0x42065b(1764)](_0x42065b(602))[_0x42065b(1624)] = true;
            continue;
          case "19":
            localStorage[_0x42065b(1649)](_0xc6ca02[_0x42065b(1555)], "true");
            continue;
          case "20":
            document[_0x42065b(1764)](_0xc6ca02.bJCaP)[_0x42065b(1624)] = true;
            continue;
          case "21":
            localStorage[_0x42065b(1649)]("uiScaleSettings", null);
            continue;
          case "22":
            _0x244bdd[_0x42065b(1108)]("optRenderMinimap");
            continue;
          case "23":
            document[_0x42065b(1764)](_0xc6ca02.iCZgF)[_0x42065b(1624)] = true;
            continue;
          case "24":
            _0x244bdd[_0x42065b(1108)](_0x42065b(1633));
            continue;
          case "25":
            _0x244bdd[_0x42065b(1108)](_0x42065b(962));
            continue;
          case "26":
            document[_0x42065b(1764)](_0xc6ca02[_0x42065b(2077)])[_0x42065b(1624)] = true;
            continue;
          case "27":
            _0x244bdd.submitToLocalStorage(_0xc6ca02[_0x42065b(644)]);
            continue;
        }
        break;
      }
    }
    if (!localStorage.getItem(_0xc6ca02.aqwLs) || document.getElementById("optUiScale").value === "") {
      document.getElementById(_0xc6ca02.gzroU).value = _0xbb69eb.mobile ? _0xc6ca02.QmbKE : "normal";
      _0x244bdd.submitToLocalStorage(_0xc6ca02.gzroU);
      localStorage.setItem("uiScaleSettings", _0xc6ca02.DZzga);
    }
    _0xc6ca02.pQrHn(_0x5506c9);
    _0x5915e5.initalize(_0xc6ca02.DpuKl, _0xc6ca02.iYxXg, _0xc6ca02.zUWle);
    _0x5915e5.initalize(_0xc6ca02.iqOFw, _0xc6ca02.qvKyY, _0xc6ca02.rfcuk);
    _0x5915e5.initalize(_0xc6ca02.BxUiD, _0xc6ca02.CAemz, "sandboxskillkeybinds");
    _0x5915e5.initalize("sandboxAttributeControlSettings", _0xc6ca02.APKqh, _0xc6ca02.oLtfA);
    _0xbb69eb.createTabMenu = (_0x1f30b7, _0x58c7e9, _0x5909d2 = false) => {
      let _0x4e1e8b = ["warning", "critical", "discord", _0xc6ca02.ELDsm, "achieve"];
      if (_0x4e1e8b.includes(_0x58c7e9)) {
        let _0x25b6b7 = document[_0x1edf38(1764)](_0xc6ca02[_0x1edf38(2373)]);
        _0x25b6b7[_0x1edf38(429)][_0x1edf38(564)] = _0xc6ca02[_0x1edf38(2232)];
        let _0x19a6eb = document.createElement(_0xc6ca02.nwekR);
        _0x19a6eb[_0x1edf38(2396)][_0x1edf38(1085)](_0xc6ca02[_0x1edf38(2300)]);
        _0x19a6eb[_0x1edf38(2396)][_0x1edf38(1085)](_0x58c7e9);
        _0x19a6eb[_0x1edf38(1344)](document[_0x1edf38(2030)](`${_0x1f30b7}${_0x5909d2 ? _0xc6ca02.fUhPN : ""}`));
        if (_0x5909d2) {
          const _0x2b3dd7 = _0xc6ca02[_0x1edf38(737)][_0x1edf38(1860)]("|");
          let _0x15c0c3 = 0;
          while (true) {
            switch (_0x2b3dd7[_0x15c0c3++]) {
              case "0":
                _0x1f30b7 = document[_0x1edf38(1559)](_0xc6ca02.fuYZd);
                continue;
              case "1":
                _0x1f30b7.style[_0x1edf38(786)] = _0xc6ca02.HOBMO;
                continue;
              case "2":
                _0x1f30b7[_0x1edf38(1344)](document[_0x1edf38(2030)](_0xc6ca02[_0x1edf38(1937)]));
                continue;
              case "3":
                _0x19a6eb.appendChild(_0x1f30b7);
                continue;
              case "4":
                _0x1f30b7[_0x1edf38(2311)] = _0x1edf38(1971);
                continue;
              case "5":
                _0x1f30b7[_0x1edf38(1879)](_0xc6ca02.nihOq, () => _0x19a6eb[_0x1edf38(1685)]());
                continue;
            }
            break;
          }
        }
        _0x25b6b7[_0x1edf38(1344)](_0x19a6eb);
        return _0x19a6eb;
      } else {
        throw new Error(_0x1edf38(1228));
      }
    };
    try {
      _0xc6ca02[_0x42065b(1686)](fetch, "/version")[_0x42065b(956)](_0x4230fa => _0x4230fa[_0x42065b(1478)]())[_0x42065b(956)](_0x5a3290 => {
        _0xbb69eb.version = _0x5a3290.ver;
        if (_0x5a3290.dev_build) {
          _0xbb69eb.dev_build = true;
          _0xbb69eb.createTabMenu(`Amorex ${_0xbb69eb.version} (dev build)`, "warning", true);
        }
        let _0x5d0802 = localStorage.getItem("playerKeyInputValue");
        (async function () {
          let _0x3d0a3b = await fetch(`/api/getAddonAuthors?token=${_0x5d0802}`);
          let _0x158a70 = await _0x3d0a3b.json().catch(() => false);
        })();
      });
    } catch {}
    ;
    if (_0xbb69eb.mobile && _0xc6ca02.ULTCz(window.innerHeight, _0xc6ca02.RkGCt(1.1, window.innerWidth))) {
      let _0x4110d0 = _0xbb69eb[_0x42065b(1704)](_0x42065b(1070), _0x42065b(1113), true);
      window[_0x42065b(1879)]("orientationchange", () => {
        if (!(window.innerHeight > _0x427a51.qewBw(1.1, window.innerWidth))) {
          _0x4110d0.remove();
        }
      });
    }
    ;
    const _0x1a467a = document.getElementById("account-btn");
    const _0x5ada48 = document.getElementById(_0xc6ca02.xpfaX);
    const _0x3fa3fe = document.getElementById("close-modal-btn");
    const _0xfd9085 = document.getElementById("logged-out-view");
    const _0x3b5fa9 = document.getElementById("logged-in-view");
    const _0x33e04c = document.getElementById("display-username");
    const _0x135c82 = document.getElementById(_0xc6ca02.DXRmb);
    if (_0x1a467a && _0x5ada48) {
      _0x1a467a[_0x42065b(1879)](_0xc6ca02[_0x42065b(755)], () => {
        _0x5ada48.style.display = _0x5ada48.style.display === _0xc6ca02.DKafz ? _0xc6ca02.WeDjc : _0xc6ca02.DKafz;
      });
      _0x3fa3fe[_0x42065b(1879)](_0x42065b(961), () => {
        _0x5ada48.style.display = _0xc6ca02.WeDjc;
      });
      const _0x12cddb = localStorage[_0x42065b(919)](_0xc6ca02[_0x42065b(593)]);
      const _0x55b833 = localStorage[_0x42065b(919)](_0xc6ca02.RmLpN) || 0;
      if (_0x12cddb) {
        _0xfd9085[_0x42065b(429)][_0x42065b(1016)] = _0xc6ca02.WeDjc;
        _0x3b5fa9[_0x42065b(429)][_0x42065b(1016)] = _0xc6ca02[_0x42065b(1930)];
        _0x33e04c[_0x42065b(1443)] = _0x12cddb;
        _0x135c82[_0x42065b(1443)] = _0x55b833;
        const _0x10f565 = document[_0x42065b(1764)](_0xc6ca02[_0x42065b(917)]);
        if (_0x10f565 && !_0x10f565[_0x42065b(1760)]) {
          _0x10f565.value = _0x12cddb;
        }
      }
      document[_0x42065b(1764)](_0x42065b(2221))[_0x42065b(1879)](_0xc6ca02[_0x42065b(755)], async () => {
        const _0x541c72 = document.getElementById("auth-user").value.trim();
        const _0x22ad04 = document.getElementById(_0x427a51.sYrnp).value.trim();
        if (!_0x541c72 || !_0x22ad04) {
          _0x427a51.aWQvF(alert, _0x427a51[_0x58db9c(1041)]);
          return;
        }
        try {
          const _0xd5b790 = await fetch(_0x427a51.QKGxH, {
            method: _0x427a51[_0x58db9c(1807)],
            headers: {
              "Content-Type": _0x427a51.eRKGR
            },
            body: JSON[_0x58db9c(1009)]({
              username: _0x541c72,
              password: _0x22ad04
            })
          })[_0x58db9c(956)](_0x3e203e => _0x3e203e[_0x58db9c(1478)]());
          if (_0xd5b790[_0x58db9c(1366)]) {
            localStorage[_0x58db9c(1649)](_0x427a51[_0x58db9c(743)], _0xd5b790[_0x58db9c(664)]);
            localStorage.setItem(_0x427a51[_0x58db9c(898)], _0xd5b790[_0x58db9c(1713)]);
            _0x33e04c[_0x58db9c(1443)] = _0xd5b790.username;
            _0x135c82[_0x58db9c(1443)] = _0xd5b790.high_score;
            _0xfd9085[_0x58db9c(429)][_0x58db9c(1016)] = _0x427a51[_0x58db9c(467)];
            _0x3b5fa9[_0x58db9c(429)][_0x58db9c(1016)] = _0x427a51[_0x58db9c(1804)];
            const _0x2b99b7 = document[_0x58db9c(1764)](_0x427a51[_0x58db9c(1367)]);
            if (_0x2b99b7) {
              _0x2b99b7[_0x58db9c(1760)] = _0xd5b790[_0x58db9c(664)];
            }
            _0x5ada48[_0x58db9c(429)][_0x58db9c(1016)] = _0x58db9c(530);
          } else {
            alert(_0xd5b790[_0x58db9c(1507)] || _0x58db9c(1983));
          }
        } catch (_0x50f15b) {
          alert(_0x427a51.GWRKz);
        }
      });
      document.getElementById(_0x42065b(630))[_0x42065b(1879)](_0xc6ca02[_0x42065b(755)], async () => {
        const _0x163717 = document.getElementById("auth-user").value.trim();
        const _0x3c3d9a = document.getElementById(_0x427a51.sYrnp).value.trim();
        if (!_0x163717 || !_0x3c3d9a) {
          alert(_0x427a51[_0x4742c3(1041)]);
          return;
        }
        try {
          const _0x3903d2 = await fetch(_0x427a51.NjgRF, {
            method: _0x427a51[_0x4742c3(1807)],
            headers: {
              "Content-Type": _0x427a51[_0x4742c3(1627)]
            },
            body: JSON[_0x4742c3(1009)]({
              username: _0x163717,
              password: _0x3c3d9a
            })
          })[_0x4742c3(956)](_0x27709a => _0x27709a[_0x4742c3(1478)]());
          if (_0x3903d2.success) {
            alert(_0x427a51[_0x4742c3(2317)]);
          } else {
            _0x427a51[_0x4742c3(1098)](alert, _0x3903d2[_0x4742c3(1507)] || _0x427a51.UUKwn);
          }
        } catch (_0x2b9928) {
          alert("Network error connecting to server.");
        }
      });
      document[_0x42065b(1764)]("logout-btn")[_0x42065b(1879)](_0x42065b(961), () => {
        localStorage.removeItem("game_username");
        localStorage.removeItem(_0xc6ca02.RmLpN);
        _0x3b5fa9.style.display = "none";
        _0xfd9085.style.display = "block";
        document.getElementById("auth-user").value = "";
        document.getElementById("auth-pass").value = "";
      });
    }
    document.getElementById("startButton").onclick = () => _0x2e6077();
    document.onkeydown = _0x5ebaee => {
      if (!_0xbb69eb.gameStart && !_0x5ebaee.shiftKey && !_0x5ebaee.ctrlKey && !_0x5ebaee.altKey) {
        _0x5915e5[_0x5abd8f(1825)](_0x5ebaee);
        let _0x30c7cd = _0x5ebaee.code;
        if (_0x30c7cd === _0x427a51[_0x5abd8f(542)]) {
          _0x2e6077();
        }
      }
    };
    window.addEventListener(_0xc6ca02.OVeMw, _0x2a33f1);
    _0x2a33f1();
  };
  function _0x241e37() {
    const _0x3923c3 = {
      QtRvs: _0xc6ca02.svjLp,
      iBFKv: "slided",
      hLrQo: "slided2"
    };
    let _0x5cb593 = false;
    let _0x27fbd3 = document.getElementById("startMenuSlidingTrigger");
    let _0x1d5d6c = document.getElementById("optionArrow");
    let _0x26c6da = document.getElementById(_0xc6ca02.ywIKr);
    let _0x44ed9c = document.getElementsByClassName(_0xc6ca02.Ofoam)[0];
    let _0x338a35 = document.getElementsByClassName("slider");
    let _0x4b016c = () => {
      _0x1d5d6c.style.transform = _0x1d5d6c.style.webkitTransform = _0x5cb593 ? "translate(2px, -2px) rotate(45deg)" : _0x3923c3.QtRvs;
      _0x26c6da.innerText = _0x5cb593 ? "Close" : "Options";
      if (_0x5cb593) {
        _0x44ed9c.classList.add(_0xbb69eb.uncappedMenu ? "slided2" : _0x3923c3.iBFKv);
      } else {
        _0x44ed9c.classList.remove(_0xbb69eb.uncappedMenu ? _0x3923c3.hLrQo : _0x3923c3.iBFKv);
      }
      _0x338a35[2].style.opacity = 1;
      _0x338a35[0].style.opacity = 1;
      _0x1d5d6c.style.opacity = 1;
    };
    _0x27fbd3.onclick = () => {
      _0x5cb593 = !_0x5cb593;
      _0xbb69eb.optionsMenuToggle = _0x5cb593;
      _0x4b016c();
    };
    return () => {
      if (!_0x5cb593) {
        _0x5cb593 = true;
        _0x4b016c();
      }
    };
  }
  ;
  function _0x4b5f29() {
    const _0x432007 = {
      PFDaz: function (_0x418293, _0x408d2f) {
        return _0xc6ca02.lmOBd(_0x418293, _0x408d2f);
      },
      Pswtb: _0xc6ca02.DKafz
    };
    let _0x1034f9 = document.getElementById("optionMenuTabs");
    let _0x5a9b2a = [document.getElementById(_0xc6ca02.RxjEu), document.getElementById(_0xc6ca02.FgYzw), document.getElementById("tabControls"), document.getElementById(_0xc6ca02.SbgFf)];
    for (let _0x101564 = 1; _0xc6ca02[_0x2ce237(1315)](_0x101564, _0x5a9b2a[_0x2ce237(1878)]); _0x101564++) {
      _0x5a9b2a[_0x101564][_0x2ce237(429)].display = _0xc6ca02[_0x2ce237(758)];
    }
    let _0x490985 = 0;
    for (let _0x116635 = 0; _0x116635 < _0x1034f9[_0x2ce237(1838)].length; _0x116635++) {
      _0x1034f9[_0x2ce237(1838)][_0x116635][_0x2ce237(1879)]("click", () => {
        if (_0x432007.PFDaz(_0x490985, _0x116635)) {
          _0x1034f9.children[_0x490985].classList.remove("active");
          _0x1034f9.children[_0x116635].classList.add("active");
          _0x5a9b2a[_0x490985].style.display = "none";
          _0x5a9b2a[_0x116635].style.display = _0x432007.Pswtb;
          _0x490985 = _0x116635;
        }
      });
    }
  }
  function _0x339090() {
    const _0x2f75f9 = {
      nRkgA: function (_0x2919a6, _0x3f117a) {
        return _0x2919a6 !== _0x3f117a;
      },
      cHDzn: _0xc6ca02.mxiBy,
      UfKaD: _0xc6ca02.WeDjc
    };
    let _0x299772 = document.getElementById(_0xc6ca02.evujN);
    let _0x3bea08 = [document.getElementById(_0xc6ca02.viyjV), document.getElementById("tabSandbox")];
    for (let _0x2a535c = 1; _0x2a535c < _0x3bea08[_0x5ab7e8(1878)]; _0x2a535c++) {
      _0x3bea08[_0x2a535c][_0x5ab7e8(429)][_0x5ab7e8(1016)] = _0xc6ca02[_0x5ab7e8(758)];
    }
    let _0x4a9943 = 0;
    for (let _0x591ec8 = 0; _0xc6ca02[_0x5ab7e8(817)](_0x591ec8, _0x299772[_0x5ab7e8(1838)][_0x5ab7e8(1878)]); _0x591ec8++) {
      _0x299772[_0x5ab7e8(1838)][_0x591ec8][_0x5ab7e8(1879)](_0xc6ca02[_0x5ab7e8(755)], () => {
        if (_0x2f75f9.nRkgA(_0x4a9943, _0x591ec8)) {
          _0x299772.children[_0x4a9943].classList.remove("active");
          _0x299772.children[_0x591ec8].classList.add(_0x2f75f9.cHDzn);
          _0x3bea08[_0x4a9943].style.display = _0x2f75f9.UfKaD;
          _0x3bea08[_0x591ec8].style.display = "block";
          _0x4a9943 = _0x591ec8;
        }
      });
    }
  }
  function _0x8c9af5() {
    const _0x1f365f = {
      TElNa: _0xc6ca02.mxiBy
    };
    let _0x40a90c = document.getElementById(_0xc6ca02.ekGIL);
    let _0x52b8ec = [document.getElementById("tabSandboxMain"), document.getElementById("tabSandboxSkill"), document.getElementById("tabSandboxAttribute")];
    for (let _0x245460 = 1; _0x245460 < _0x52b8ec.length; _0x245460++) {
      _0x52b8ec[_0x245460].style[_0xba58cd(1016)] = _0xba58cd(530);
    }
    let _0x5eb68e = 0;
    for (let _0x440bc9 = 0; _0x440bc9 < _0x40a90c[_0xba58cd(1838)][_0xba58cd(1878)]; _0x440bc9++) {
      _0x40a90c[_0xba58cd(1838)][_0x440bc9].addEventListener(_0xba58cd(961), () => {
        if (_0x5eb68e !== _0x440bc9) {
          _0x40a90c.children[_0x5eb68e].classList.remove(_0x1f365f.TElNa);
          _0x40a90c.children[_0x440bc9].classList.add(_0x1f365f.TElNa);
          _0x52b8ec[_0x5eb68e].style.display = "none";
          _0x52b8ec[_0x440bc9].style.display = "block";
          _0x5eb68e = _0x440bc9;
        }
      });
    }
  }
  function _0x33f827() {
    let _0x5d2737 = window.getComputedStyle(document.getElementsByClassName("mainWrapper")[0]).getPropertyValue("height").toString();
    let _0x42fb57 = window.getComputedStyle(document.getElementsByClassName(_0xc6ca02.abkWa)[0]).getPropertyValue(_0xc6ca02.cnYNJ).toString();
    let _0x1435ce = window.getComputedStyle(document.getElementsByClassName("startMenu")[0]).getPropertyValue("height").toString();
    _0x244bdd.retrieveFromLocalStorage("unlimitedMenuHeight");
    let _0x676455 = document.getElementById("unlimitedMenuHeight");
    let _0x59a502 = false;
    let _0x141825 = 780;
    let _0x39e9d4 = () => {
      let _0x1be83f = (_0x52abf0, _0x5469ee) => _0x52abf0[_0x203211(429)][_0x203211(1918)] = _0x52abf0[_0x203211(429)][_0x203211(648)] = _0x5469ee;
      if (_0x676455.checked) {
        document[_0x203211(1764)](_0x203211(1146)).style[_0x203211(1016)] = _0x203211(530);
        if (_0x59a502) {
          document.getElementById(_0xc6ca02[_0x203211(927)])[_0x203211(429)].display = _0xc6ca02[_0x203211(1930)];
          document[_0x203211(1764)](_0x203211(2377))[_0x203211(2396)][_0x203211(1685)](_0x203211(2279));
          document[_0x203211(1764)](_0xc6ca02[_0x203211(1806)])[_0x203211(2396)][_0x203211(1685)](_0xc6ca02.DCZLc);
          if (_0xbb69eb[_0x203211(1854)]) {
            document[_0x203211(1015)]("sliderHolder")[0][_0x203211(2396)][_0x203211(1685)](_0xc6ca02.wGaTt);
            document.getElementsByClassName(_0x203211(1575))[0][_0x203211(2396)][_0x203211(1085)](_0x203211(1485));
          } else {
            document.getElementsByClassName(_0xc6ca02.velKH)[2][_0x203211(429)].opacity = 0;
          }
        } else {
          const _0x4266c1 = _0xc6ca02[_0x203211(794)][_0x203211(1860)]("|");
          let _0x337eab = 0;
          while (true) {
            switch (_0x4266c1[_0x337eab++]) {
              case "0":
                document[_0x203211(1015)](_0xc6ca02[_0x203211(1086)])[0][_0x203211(2396)][_0x203211(1685)](_0xc6ca02[_0x203211(1623)]);
                continue;
              case "1":
                document[_0x203211(1015)](_0xc6ca02[_0x203211(1086)])[0][_0x203211(2396)][_0x203211(1685)](_0x203211(1485));
                continue;
              case "2":
                document[_0x203211(1764)](_0x203211(2377))[_0x203211(2396)].add(_0xc6ca02[_0x203211(2384)]);
                continue;
              case "3":
                document[_0x203211(1764)](_0x203211(2264))[_0x203211(2396)][_0x203211(1085)]("shadowScroll");
                continue;
              case "4":
                document[_0x203211(1015)](_0xc6ca02[_0x203211(1591)])[0].style[_0x203211(486)] = 1;
                continue;
              case "5":
                document[_0x203211(1015)](_0xc6ca02.velKH)[2][_0x203211(429)][_0x203211(486)] = 1;
                continue;
            }
            break;
          }
        }
        for (let _0x550ba0 of [".serverSelector", _0xc6ca02.QXMBp, ".sliderHolder", _0x203211(558), ".startMenuHolder.changelogHolder", _0xc6ca02.kMVST, _0x203211(2382), "#startMenuWrapper", _0x203211(1335)]) {
          let _0x5a8771;
          if (_0x550ba0[_0x203211(1997)]("#")) {
            _0x5a8771 = document[_0x203211(1764)](_0x550ba0.substring(_0x550ba0[_0x203211(1878)], 1));
          }
          if (_0x550ba0[_0x203211(1997)](".")) {
            _0x5a8771 = document[_0x203211(1015)](_0x550ba0[_0x203211(1969)](_0x550ba0[_0x203211(1878)], 1))[0];
          }
          switch (_0x550ba0) {
            case _0xc6ca02.HQPko:
              _0x5a8771[_0x203211(429)][_0x203211(801)] = _0xc6ca02[_0x203211(1886)];
              _0xc6ca02.IFBEq(_0x1be83f, _0x5a8771, _0x203211(1788));
              break;
            case _0x203211(1813):
              _0x1be83f(_0x5a8771, _0x203211(2242));
              break;
            case _0x203211(558):
              _0x5a8771 = document.getElementsByClassName(_0x203211(503))[1];
              _0x1be83f(_0x5a8771, _0xc6ca02.WlsJj);
              break;
            case _0xc6ca02[_0x203211(768)]:
              _0x1be83f(_0x5a8771, _0xc6ca02[_0x203211(1235)]);
              break;
            case ".slider":
              _0x5a8771 = document[_0x203211(1015)](_0xc6ca02.velKH)[0];
              if (_0x59a502) {
                _0x1be83f(_0x5a8771, _0xc6ca02[_0x203211(2354)]);
              } else {
                _0xc6ca02[_0x203211(2207)](_0x1be83f, _0x5a8771, _0xc6ca02.WKNoz);
              }
              break;
            case _0x203211(1384):
              _0xc6ca02[_0x203211(2021)](_0x1be83f, _0x5a8771, _0x203211(2259));
              break;
            case _0x203211(1455):
              if (_0x59a502) {
                _0xc6ca02[_0x203211(2207)](_0x1be83f, _0x5a8771, _0xc6ca02.aryZB);
              } else {
                _0x1be83f(_0x5a8771, _0x203211(1812));
              }
              break;
            case _0xc6ca02[_0x203211(445)]:
              _0x5a8771 = document[_0x203211(1015)](_0x203211(1474))[0];
              _0xc6ca02.DjsqE(_0x1be83f, _0x5a8771, _0xc6ca02.WlsJj);
              break;
            case _0xc6ca02.nxrYS:
              _0x1be83f(_0x5a8771, "calc(100% - 39px)");
              break;
          }
        }
      } else {
        document[_0x203211(1764)](_0x203211(1146))[_0x203211(429)][_0x203211(1016)] = _0xc6ca02[_0x203211(1930)];
        if (_0x59a502) {
          document[_0x203211(1764)](_0xc6ca02[_0x203211(2365)])[_0x203211(2396)][_0x203211(1085)](_0x203211(2279));
          document[_0x203211(1764)]("controlSettingsScollbar")[_0x203211(2396)].add(_0xc6ca02[_0x203211(2384)]);
        }
        for (let _0x510d79 of [_0xc6ca02[_0x203211(440)], _0x203211(1149), _0x203211(1384), _0x203211(1243), ".startMenu", _0x203211(2382), "#startMenuWrapper", _0xc6ca02.nxrYS]) {
          let _0x2e3255;
          if (_0x510d79[_0x203211(1997)]("#")) {
            _0x2e3255 = document[_0x203211(1764)](_0x510d79[_0x203211(1969)](_0x510d79[_0x203211(1878)], 1));
          }
          if (_0x510d79[_0x203211(1997)](".")) {
            _0x2e3255 = document[_0x203211(1015)](_0x510d79[_0x203211(1969)](_0x510d79[_0x203211(1878)], 1))[0];
          }
          switch (_0x510d79) {
            case ".mainWrapper":
              _0x2e3255.style.padding = _0x42fb57;
              _0x2e3255.style[_0x203211(648)] = _0x5d2737;
              break;
            case _0x203211(2387):
              _0xc6ca02[_0x203211(2207)](_0x1be83f, _0x2e3255, _0x1435ce);
              break;
            case _0xc6ca02.QXMBp:
              _0x2e3255 = document[_0x203211(1015)](_0xc6ca02.velKH)[0];
              _0x2e3255[_0x203211(429)] = "";
              break;
            case _0x203211(1384):
              _0x2e3255[_0x203211(429)] = "";
              _0x2e3255[_0x203211(2396)][_0x203211(1685)](_0x203211(1485));
              if (_0xbb69eb[_0x203211(1854)]) {
                _0x2e3255[_0x203211(2396)][_0x203211(1085)](_0xc6ca02.wGaTt);
              }
              break;
            case ".serverSelector":
              _0x2e3255[_0x203211(429)] = "";
              if (_0xbb69eb[_0x203211(668)]) {
                _0x2e3255.style[_0x203211(648)] = _0xbb69eb.fixedServerSelectorHeight;
              }
              break;
            case _0xc6ca02[_0x203211(1882)]:
              _0x2e3255.style = "";
              break;
          }
        }
      }
      _0x244bdd.submitToLocalStorage(_0xc6ca02.ASHYe);
      _0xbb69eb.uncappedMenu = _0x676455.checked;
    };
    _0x676455.onclick = () => _0x39e9d4();
    if (_0x676455.checked) {
      _0xc6ca02[_0x102987(1188)](_0x39e9d4);
    }
    _0xc6ca02.wlmdP(setInterval, () => {
      if (_0x676455.checked) {
        if (window[_0x55c23c(1435)] < _0x141825 && !_0x59a502) {
          _0x59a502 = true;
          _0x39e9d4();
        } else if (window[_0x55c23c(1435)] > _0x141825 && _0x59a502) {
          _0x59a502 = false;
          _0x39e9d4();
        }
      }
    }, 25);
  }
  function _0x3b9ad6() {
    const _0x37fc5c = {
      DxdUK: function (_0xc00e6e, _0x22cdde) {
        return _0xc6ca02.gtvPY(_0xc00e6e, _0x22cdde);
      },
      HlaYk: _0xc6ca02.WFKGQ
    };
    _0x244bdd.retrieveFromLocalStorage("optCustom");
    let _0x1d7e15 = document.getElementById(_0xc6ca02.PeelN);
    let _0x3793e3;
    for (let _0x2b45b7 of document[_0x2f8d33(1764)](_0x2f8d33(1629))[_0x2f8d33(1838)]) {
      if (_0x2b45b7[_0x2f8d33(1760)] === _0xc6ca02[_0x2f8d33(2216)]) {
        _0x3793e3 = _0x2b45b7;
      }
    }
    let {
      name: _0x28a242,
      author: _0x330215
    } = _0x221db0(_0x1d7e15);
    if (_0x28a242 !== null && _0x330215 !== null) {
      _0x3793e3[_0x2f8d33(1443)] = _0x2f8d33(2011)[_0x2f8d33(1780)](_0x28a242, " ").concat(_0x330215);
    }
    _0x1d7e15.addEventListener(_0xc6ca02.dMAoz, () => {
      let {
        name: _0x4e35df,
        author: _0x319df0
      } = _0x221db0(_0x1d7e15);
      if (_0x37fc5c.DxdUK(_0x4e35df, null) && _0x37fc5c.DxdUK(_0x319df0, null)) {
        _0x3793e3[_0xcb02d6(1443)] = _0xcb02d6(2011).concat(_0x4e35df, " ").concat(_0x319df0);
      } else {
        _0x3793e3[_0xcb02d6(1443)] = _0x37fc5c[_0xcb02d6(509)];
      }
    });
  }
  function _0x222828() {
    const _0x508b9a = {
      rcdbf: _0xc6ca02.ZIrZA,
      OWsGc: function (_0x4c6177, _0x1c8dcd) {
        return _0xc6ca02.mdUYB(_0x4c6177, _0x1c8dcd);
      }
    };
    let _0x5970f8 = new Date();
    let _0x514701 = _0xbb69eb.mobile ? 0 : Math.max(0, _0xc6ca02.iAjGw(1, _0xc6ca02.igLdZ(Math.abs(_0xc6ca02.oilpl(_0x5970f8.getTime(), new Date(_0xc6ca02.oilpl(_0x5970f8.getFullYear(), _0xc6ca02.RCroQ(6, _0x5970f8.getMonth()) ? 1 : 0), 11, 25))), 2073600000)));
    if (_0x514701) {
      let _0xe908fc = document[_0xbcce48(1559)](_0xc6ca02.QfFCy);
      _0xe908fc[_0xbcce48(429)][_0xbcce48(1537)] = _0xbcce48(2371);
      _0xe908fc[_0xbcce48(429)][_0xbcce48(581)] = "0";
      document[_0xbcce48(1237)][_0xbcce48(1634)](_0xe908fc, document[_0xbcce48(1237)][_0xbcce48(776)]);
      let _0x25aaba = _0xe908fc[_0xbcce48(2017)]("2d");
      let _0x4ee347 = [];
      let _0x507eb9 = () => {
        if (_0xe908fc.width !== window.innerWidth) {
          _0xe908fc.width = window.innerWidth;
        }
        if (_0xc6ca02.gtvPY(_0xe908fc.height, window.innerHeight)) {
          _0xe908fc.height = window.innerHeight;
        }
        _0x25aaba.clearRect(0, 0, _0xe908fc.width, _0xe908fc.height);
        _0x25aaba.fillStyle = "#ffffff";
        for (let _0x5256c2 of _0x4ee347) {
          _0x5256c2.x += _0xc6ca02.MlXyo(_0xc6ca02[_0x773d35(2223)](5, _0x5256c2[_0x773d35(1268)]), Math[_0x773d35(1118)]());
          _0x5256c2.y += _0xc6ca02.MNgdm(12.5 / _0x5256c2[_0x773d35(1268)], Math[_0x773d35(1118)]());
          let _0x3f4d95 = _0xc6ca02[_0x773d35(1680)](2, Math.min(0.4, 1 - _0x5256c2.y / _0xe908fc[_0x773d35(648)]));
          if (_0xc6ca02[_0x773d35(817)](0, _0x3f4d95)) {
            _0x25aaba[_0x773d35(790)] = _0x3f4d95;
            _0x25aaba.beginPath();
            _0x25aaba[_0x773d35(1257)](_0x5256c2.x, _0x5256c2.y, _0x5256c2[_0x773d35(1268)], 0, _0xc6ca02[_0x773d35(1915)](2, Math.PI));
            _0x25aaba[_0x773d35(1792)]();
          } else {
            _0x5256c2[_0x773d35(1943)] = true;
          }
        }
        if (_0xc6ca02.vthoV(_0xe908fc.width * 0.001 * _0x514701, Math.random())) {
          _0x4ee347.push({
            x: _0xe908fc.width * _0xc6ca02.DmMlG(_0xc6ca02.RkOTX(1.5, Math.random()), 0.5),
            y: _0xc6ca02.DmMlG(-50, _0xc6ca02.OhOBE(100, Math.random())),
            speed: 2 + _0xc6ca02.RkGCt(_0xc6ca02.VNyvp(Math.random(), Math.random()), 7)
          });
        }
        if (_0xbb69eb.gameStart) {
          _0xe908fc[_0x773d35(1685)]();
        } else {
          _0xc6ca02.ovtin(requestAnimationFrame, _0x507eb9);
        }
      };
      // TOLOOK
      setInterval(() => {
        _0x4ee347 = _0x4ee347.filter(_0x19d72e => !_0x19d72e.vanished);
      }, 2000);
      _0x507eb9();
    }
    let _0x1b1d37 = _0xc6ca02.fVAEJ === navigator.language && _0xbb69eb.timezoneLocation >= -7 && _0xbb69eb.timezoneLocation <= -4;
    let _0x25e9e4 = _0x5970f8.getMonth() === 6 && _0x5970f8.getDate() === 4;
    let _0x11de36 = _0xc6ca02.IIXpg(11, _0x5970f8.getMonth()) && _0xc6ca02.IIXpg(31, _0x5970f8.getDate()) || _0xc6ca02.ofksW(0, _0x5970f8.getMonth()) && _0x5970f8.getDate() <= 3;
    if (!_0xbb69eb.mobile && (_0x25e9e4 && _0x1b1d37 || _0x11de36)) {
      let _0x3264f1 = document[_0xbcce48(1559)]("canvas");
      _0x3264f1[_0xbcce48(429)][_0xbcce48(1537)] = _0xbcce48(2371);
      _0x3264f1[_0xbcce48(429)].top = "0";
      document[_0xbcce48(1237)][_0xbcce48(1634)](_0x3264f1, document[_0xbcce48(1237)].firstChild);
      let _0x32812 = _0x3264f1[_0xbcce48(2017)]("2d");
      let _0x2bf16e = () => {
        let _0x489296 = _0x508b9a.rcdbf.split(" ");
        return _0x489296[Math.floor(_0x508b9a.OWsGc(Math.random(), _0x489296.length))];
      };
      let _0x4e6bf3 = [];
      let _0x236759 = () => {
        if (_0x3264f1.width !== window.innerWidth || _0x3264f1.height !== window.innerHeight) {
          _0x3264f1[_0x163b21(2205)] = window[_0x163b21(1110)];
          _0x3264f1[_0x163b21(648)] = window[_0x163b21(1435)];
          _0x4e6bf3 = [];
          _0x32812[_0x163b21(1249)](0, 0, _0x3264f1[_0x163b21(2205)], _0x3264f1[_0x163b21(648)]);
          _0x32812.fillStyle = _0xc6ca02[_0x163b21(1922)];
          _0x32812[_0x163b21(454)](0, 0, _0x3264f1[_0x163b21(2205)], _0x3264f1[_0x163b21(648)]);
          _0x32812[_0x163b21(1741)] = 2.5;
          _0x32812[_0x163b21(2227)] = "round";
        }
        _0x32812.globalCompositeOperation = _0xc6ca02.PxNSw;
        _0x32812.fillStyle = _0xc6ca02.BpVHN;
        _0x32812.fillRect(0, 0, _0x3264f1.width, _0x3264f1.height);
        _0x32812.globalCompositeOperation = "lighter";
        for (var _0x14dea8 of _0x4e6bf3) {
          var _0x1e9ae8 = _0x14dea8.x;
          var _0x56b6bf = _0x14dea8.y;
          _0x14dea8.H += 0.2;
          _0x14dea8.x += _0x14dea8.M;
          _0x14dea8.y += _0x14dea8.H;
          _0x14dea8.H *= 0.99;
          _0x14dea8.M *= 0.99;
          _0x14dea8.time--;
          var _0x1d5bbe = _0xc6ca02[_0x163b21(817)](0, _0x14dea8.time) ? _0x14dea8.Oa ? 1 : _0x14dea8[_0x163b21(1940)] >= 10 ? 1 : _0x14dea8[_0x163b21(1940)] / 10 : 0;
          if (_0x1d5bbe > 0) {
            const _0x2b5b0e = _0xc6ca02[_0x163b21(1272)][_0x163b21(1860)]("|");
            let _0x56389a = 0;
            while (true) {
              switch (_0x2b5b0e[_0x56389a++]) {
                case "0":
                  _0x32812[_0x163b21(612)]();
                  continue;
                case "1":
                  _0x32812[_0x163b21(1368)](_0x1e9ae8, _0x56b6bf);
                  continue;
                case "2":
                  _0x32812[_0x163b21(994)](_0x14dea8.x, _0x14dea8.y);
                  continue;
                case "3":
                  _0x32812[_0x163b21(2195)] = _0x163b21(1722)[_0x163b21(1780)](_0x14dea8[_0x163b21(562)], ",")[_0x163b21(1780)](_0x1d5bbe, ")");
                  continue;
                case "4":
                  _0x32812[_0x163b21(651)]();
                  continue;
              }
              break;
            }
          } else {
            if (_0x14dea8.Oa && !_0x14dea8[_0x163b21(1943)]) {
              _0x1e9ae8 = Math[_0x163b21(662)](_0xc6ca02[_0x163b21(584)](5, Math[_0x163b21(1118)]())) + 30;
              _0x56b6bf = Math[_0x163b21(1118)]() * 0.5 + 3;
              _0x1d5bbe = _0xc6ca02.qsXQI(25, _0xc6ca02[_0x163b21(583)](5, Math.random()));
              for (var _0x525e37 = 0; _0x525e37 < 2; _0x525e37++) {
                let _0x20b8f9 = _0xc6ca02[_0x163b21(2097)](_0x2bf16e);
                for (let _0x13f5e4 = 0; _0xc6ca02[_0x163b21(817)](_0x13f5e4, _0x1e9ae8); _0x13f5e4++) {
                  let _0x4782a0 = _0xc6ca02[_0x163b21(2305)](_0xc6ca02[_0x163b21(1828)](_0xc6ca02[_0x163b21(2223)](_0x13f5e4 + Math[_0x163b21(1118)](), _0x1e9ae8), Math.PI), 2);
                  let _0x2c7be7 = _0x56b6bf + Math[_0x163b21(1118)]() * 0.5;
                  _0x4e6bf3[_0x163b21(1798)]({
                    color: _0x20b8f9,
                    x: _0x14dea8.x,
                    y: _0x14dea8.y,
                    M: Math[_0x163b21(1647)](_0x4782a0) * _0x2c7be7,
                    H: -0.8 + _0xc6ca02.RkGCt(Math.sin(_0x4782a0), _0x2c7be7),
                    time: _0x1d5bbe + _0xc6ca02[_0x163b21(1915)](2, Math[_0x163b21(1118)]()),
                    Oa: false,
                    vanished: false
                  });
                }
              }
            }
            _0x14dea8[_0x163b21(1943)] = true;
          }
        }
        if (_0xc6ca02.YpuAk(_0x3264f1.width * 0.00003, Math.random())) {
          _0x14dea8 = _0x3264f1.width * Math.random();
          _0x1e9ae8 = _0xc6ca02.rHotD(_0x3264f1.height, 10);
          _0x56b6bf = _0xc6ca02.VNyvp(4, Math.random()) - 2;
          _0x1d5bbe = _0xc6ca02.DmMlG(Math.random() * 5, 15);
          _0x525e37 = _0xc6ca02.MNgdm(30, Math.random() * 10);
          _0x4e6bf3.push({
            color: _0xc6ca02.pQrHn(_0x2bf16e),
            x: _0x14dea8,
            y: _0x1e9ae8,
            M: _0x56b6bf,
            H: _0x1d5bbe,
            time: _0x525e37,
            Oa: true,
            vanished: false
          });
        }
        if (_0xbb69eb.gameStart) {
          a[_0x163b21(1685)]();
        } else {
          requestAnimationFrame(_0x236759);
        }
      };
      // TOLOOK
      setInterval(() => {
        _0x4e6bf3 = _0x4e6bf3.filter(_0x40b9f0 => !_0x40b9f0[_0x127e5e(1943)]);
      }, 2000);
      _0x236759();
    }
  }
  _0xc6ca02.ABvVs(_0x241e37);
  _0x4b5f29();
  _0xc6ca02.vxYQc(_0x339090);
  _0xc6ca02.vxYQc(_0x8c9af5);
  _0xc6ca02.sjFnq(_0x3b9ad6);
  _0x222828();
  _0xc6ca02.NroAX(_0x33f827);
  function _0x2a33f1() {
    let _0x5d9b4b = window.devicePixelRatio;
    if (_0x2f50a4.graphical.lowResolution) {
      _0x5d9b4b *= 0.8;
    }
    _0xbb69eb.screenWidth = _0xbb69eb.vscreenSize = _0xc6ca02.QEmIe(window.innerWidth, _0x5d9b4b);
    _0xbb69eb.screenHeight = _0xbb69eb.vscreenSizey = _0xc6ca02.RkOTX(window.innerHeight, _0x5d9b4b);
    _0x537415.resize(_0xbb69eb.screenWidth, _0xbb69eb.screenHeight);
    _0xbb69eb.ratio = _0x5d9b4b;
    _0xbb69eb.screenSize = Math.min(1920, Math.max(window.innerWidth, 1280));
  }
  window.resizeEvent = _0x2a33f1;
  _0xbb69eb.canvas = new _0x4770d7();
  var _0x537415 = _0xbb69eb.canvas.cv;
  var _0x2db969 = [document.getElementById(_0xc6ca02.WYNSY).getContext("2d"), document.getElementById("gameCanvas-gameplay").getContext("2d"), document.getElementById("gameCanvas-gui").getContext("2d")];
  var _0x35477a = document.createElement("canvas");
  var _0x3b9e8e = _0x35477a.getContext("2d");
  _0x3b9e8e.imageSmoothingEnabled = false;
  function _0xba6c4(_0x109eff, _0x319945, _0x189031 = 3, _0x421f67 = 0.025, _0x38004d = false) {
    const _0x3a18da = {
      VKTUf: function (_0x4aa9dd, _0xed459) {
        return _0xc6ca02.lmOBd(_0x4aa9dd, _0xed459);
      },
      yLqhj: function (_0x5dc169, _0x5eb03b) {
        return _0xc6ca02.WLWLb(_0x5dc169, _0x5eb03b);
      }
    };
    let _0x49ddd5 = Date.now();
    let _0x15e356 = _0x109eff;
    let _0x1e79e2 = _0x109eff;
    return {
      set: _0xf333c7 => {
        if (_0x3a18da.VKTUf(_0x109eff, _0xf333c7)) {
          _0x1e79e2 = _0x15e356;
          _0x109eff = _0xf333c7;
          _0x49ddd5 = Date.now();
        }
      },
      get: (_0x15204a = false) => {
        _0x15e356 = _0x244bdd.lerp(_0x15e356, _0x109eff, _0x421f67, _0x38004d);
        if (_0x3a18da.yLqhj(Math.abs(_0x109eff - _0x15e356), 0.1) && _0x15204a) {
          _0x15e356 = _0x109eff;
        }
        return _0x15e356;
      },
      force: _0x4a4217 => {
        _0x15e356 = _0x109eff = _0x4a4217;
      }
    };
  }
  ;
  function _0x46b9c9(_0xb9dc9, _0xa4a27e, _0x11a844 = 3) {
    const _0x456101 = {
      MELvN: function (_0x333370, _0x215033) {
        return _0x333370 !== _0x215033;
      },
      moXyF: function (_0x3824cf) {
        return _0xc6ca02.aOlHZ(_0x3824cf);
      },
      Xshlt: function (_0x5c3e2b, _0x21cd62) {
        return _0xc6ca02.uridU(_0x5c3e2b, _0x21cd62);
      },
      zBSxP: function (_0x36f912, _0x21374c) {
        return _0x36f912 >= _0x21374c;
      },
      SEFlh: function (_0x1f3a98, _0x3a0bc0) {
        return _0x1f3a98 + _0x3a0bc0;
      }
    };
    let _0x10b49f = _0xb9dc9;
    let _0x2cd56a = _0xa4a27e;
    let _0x3f9102 = _0x11a844;
    let _0x5df443 = Date.now();
    let _0xb756d3;
    let _0x100f50 = _0xb756d3 = _0xb9dc9;
    let _0x5af8d3 = _0x18c4c4 => {
      if (_0x456101.MELvN(_0x10b49f, _0x18c4c4)) {
        _0x100f50 = _0x456101.moXyF(_0x5a0e25);
        _0x10b49f = _0x18c4c4;
        _0x5df443 = Date.now();
      }
    };
    let _0x5a0e25 = () => {
      let _0x439262 = _0x456101.Xshlt(Date.now() - _0x5df443, 1000);
      return _0xb756d3 = _0x456101.zBSxP(_0x439262, _0x2cd56a) ? _0x10b49f : _0x456101.SEFlh(_0x100f50, (_0x10b49f - _0x100f50) * Math.pow(_0x439262 / _0x2cd56a, 1 / _0x3f9102));
    };
    return {
      set: _0x3b2e6d => _0x5af8d3(_0x3b2e6d),
      get: () => _0x5a0e25(),
      force: _0x10f1dd => {
        _0xb756d3 = _0x10b49f = _0x10f1dd;
      }
    };
  }
  ;
  _0xbb69eb.player = _0xbb69eb.initPlayer();
  function _0x3da929() {
    const _0x27a7e2 = _0xc6ca02.cFxmC.split("|");
    let _0x39fa23 = 0;
    while (true) {
      switch (_0x27a7e2[_0x39fa23++]) {
        case "0":
          return _0xbb69eb.target;
        case "1":
          _0xbb69eb[_0x3a169f(1306)].x = _0xbb69eb[_0x3a169f(450)].x - _0xc6ca02[_0x3a169f(655)](_0xbb69eb[_0x3a169f(1632)][_0x3a169f(1720)] / _0xbb69eb.screenWidth * _0xbb69eb[_0x3a169f(2126)][_0x3a169f(2205)], _0xbb69eb[_0x3a169f(2126)][_0x3a169f(2205)] / 2);
          continue;
        case "2":
          _0xbb69eb.target.y = _0xbb69eb[_0x3a169f(450)].y - _0xc6ca02[_0x3a169f(1603)](_0xc6ca02[_0x3a169f(2065)](_0xbb69eb[_0x3a169f(1632)][_0x3a169f(1317)], _0xbb69eb[_0x3a169f(836)]) * _0xbb69eb[_0x3a169f(2126)][_0x3a169f(648)], _0xc6ca02.uridU(_0xbb69eb[_0x3a169f(2126)][_0x3a169f(648)], 2));
          continue;
        case "3":
          _0xbb69eb[_0x3a169f(1306)].y *= _0xbb69eb[_0x3a169f(836)] / _0xbb69eb[_0x3a169f(2126)][_0x3a169f(648)];
          continue;
        case "4":
          if (!_0xbb69eb[_0x3a169f(2126)][_0x3a169f(1397)]) {
            return;
          }
          continue;
        case "5":
          if (_0xbb69eb[_0x3a169f(2126)][_0x3a169f(1910)]) {
            _0xbb69eb[_0x3a169f(1117)] = -1;
          } else {
            _0xbb69eb[_0x3a169f(1117)] = 1;
          }
          continue;
        case "6":
          _0xbb69eb[_0x3a169f(1306)].x *= _0xc6ca02.igLdZ(_0xbb69eb[_0x3a169f(834)], _0xbb69eb[_0x3a169f(2126)][_0x3a169f(2205)]);
          continue;
      }
      break;
    }
  }
  ;
  let _0x414130 = () => Math[_0x51e512(964)](_0xbb69eb.vscreenSize, 16 / 9 * _0xbb69eb[_0x51e512(915)]) / _0xbb69eb.player.renderv;
  let _0x5b3682 = (_0x3225f0, _0x4282bd, _0x3522fd = true) => {
    let _0x1d577a = _0x4282bd.index.split("-");
    let _0x14e7f5 = _0xbb69eb.mockups[parseInt(_0x1d577a[0])] ?? _0xbb69eb.missingno[0];
    switch (_0x3522fd) {
      case true:
        if (!_0xc6ca02[_0x4e58b6(714)](_0x2cc98c, _0x4282bd[_0x4e58b6(1948)].x - _0xbb69eb[_0x4e58b6(1632)].loc.x, _0x4282bd[_0x4e58b6(1948)].y - _0xbb69eb.player[_0x4e58b6(1644)].y, _0x4282bd[_0x4e58b6(2153)])) {
          _0x3225f0 *= _0xc6ca02[_0x4e58b6(2021)](_0x341dbd, _0xc6ca02[_0x4e58b6(797)](_0x4282bd.render.x, _0xbb69eb[_0x4e58b6(1632)].loc.x), _0x4282bd[_0x4e58b6(2153)]);
        }
        _0x3225f0 *= _0xc6ca02[_0x4e58b6(512)](_0x4d9345, _0xc6ca02[_0x4e58b6(1142)](_0x4282bd[_0x4e58b6(1948)].y, _0xbb69eb[_0x4e58b6(1632)][_0x4e58b6(1644)].y), _0x4282bd.size);
        break;
      case false:
        let _0x36b447 = _0x4282bd[_0x4e58b6(2153)];
        _0x36b447 *= _0x14e7f5.position[_0x4e58b6(2144)];
        let _0x4c5235 = _0x36b447[_0x4e58b6(1173)](0);
        _0x3225f0 *= _0xc6ca02[_0x4e58b6(714)](_0x2cc98c, _0xc6ca02[_0x4e58b6(797)](_0x4282bd[_0x4e58b6(1948)].x, _0xbb69eb[_0x4e58b6(1632)].loc.x), _0x4282bd[_0x4e58b6(1948)].y - _0xbb69eb.player[_0x4e58b6(1644)].y, _0xc6ca02.ovtin(parseInt, _0x4c5235));
        break;
    }
    return _0x3225f0;
  };
  let _0x2cc98c = (_0x101f62, _0x21f4fb, _0x3809a8) => {
    _0x3809a8 += 6;
    let _0xe1fde3 = _0xc6ca02.RkGCt(2, _0x414130());
    return _0xc6ca02.vthoV(_0xc6ca02.MNgdm(_0x101f62, _0x3809a8) * _0xe1fde3, -_0xbb69eb.vscreenSize) && _0xc6ca02.hgUQN(_0xc6ca02.RbsMM(_0x101f62 - _0x3809a8, _0xe1fde3), _0xbb69eb.vscreenSize) && (_0x21f4fb + _0x3809a8) * _0xe1fde3 > -_0xbb69eb.vscreenSizey && (_0x21f4fb - _0x3809a8) * _0xe1fde3 < _0xbb69eb.vscreenSizey;
  };
  let _0x341dbd = (_0x4c57ec, _0x3530e0) => {
    _0x3530e0 += 6;
    let _0x1a9ed8 = _0x414130() * 2;
    return Math.max(0, Math.min(1, _0xc6ca02.GhHnh(2, _0xc6ca02.GAsXq(-_0x4c57ec + _0xc6ca02.vTjJy(_0xbb69eb.vscreenSize, _0x1a9ed8), _0x3530e0)), _0xc6ca02.qsXQI(2, _0xc6ca02.MmBjP(_0xc6ca02.XeoPl(_0x4c57ec, _0xc6ca02.XeZbb(_0xbb69eb.vscreenSize, _0x1a9ed8)), _0x3530e0))));
  };
  let _0x4d9345 = (_0x1184da, _0x59e89d) => {
    _0x59e89d += 6;
    let _0x3d7fc8 = _0x414130() * 2;
    return Math.max(0, Math.min(1, _0xc6ca02.XZIse(2, _0xc6ca02.MlXyo(_0x1184da, _0xc6ca02.DMQLj(_0xbb69eb.vscreenSizey, _0x3d7fc8)) / _0x59e89d), _0xc6ca02.XZIse(2, (-_0x1184da + _0xbb69eb.vscreenSizey / _0x3d7fc8) / _0x59e89d)));
  };
  function _0x24419f(_0x25b6ed, _0x1ff2e0 = true) {
    try {
      var _0xaa9c53 = _0x25b6ed[_0x448fe5(1159)](/\s+/g, "");
      if (_0xaa9c53[_0x448fe5(1878)] % 4 == 2) {
        _0xaa9c53 += "==";
      } else if (_0xc6ca02[_0x448fe5(1653)](3, _0xaa9c53[_0x448fe5(1878)] % 4)) {
        _0xaa9c53 += "=";
      }
      let _0x238fd9 = _0xc6ca02[_0x448fe5(1686)](atob, _0xaa9c53);
      let _0x1964bc = _0xc6ca02[_0x448fe5(934)];
      let _0x5f2cb0 = "";
      let _0x1e1e19 = _0x238fd9[_0x448fe5(1361)]("\0");
      if (_0x1e1e19 === -1) {
        return null;
      }
      _0x1964bc = _0x238fd9[_0x448fe5(1545)](0, _0x1e1e19) || _0x1964bc;
      _0x238fd9 = _0x238fd9[_0x448fe5(1545)](_0xc6ca02.MNgdm(_0x1e1e19, 1));
      _0x1e1e19 = _0x238fd9.indexOf("\0");
      if (_0xc6ca02.IIXpg(_0x1e1e19, -1)) {
        return null;
      }
      _0x5f2cb0 = _0x238fd9[_0x448fe5(1545)](0, _0x1e1e19) || _0x5f2cb0;
      _0x238fd9 = _0x238fd9[_0x448fe5(1545)](_0xc6ca02[_0x448fe5(1723)](_0x1e1e19, 1));
      let _0x5f5a5e = _0xc6ca02[_0x448fe5(1578)](_0x238fd9[_0x448fe5(469)](0), 255);
      _0x238fd9 = _0x238fd9[_0x448fe5(1545)](1);
      let _0x200128 = Math[_0x448fe5(662)](_0x238fd9.length / 3);
      if (_0xc6ca02[_0x448fe5(817)](_0x200128, 2)) {
        return null;
      }
      let _0x374054 = [];
      for (let _0x22e473 = 0; _0xc6ca02[_0x448fe5(1315)](_0x22e473, _0x200128); _0x22e473++) {
        let _0x2dcdf7 = _0x238fd9.charCodeAt(_0xc6ca02[_0x448fe5(808)](_0x22e473, 3));
        let _0x43b39a = _0x238fd9[_0x448fe5(469)](_0xc6ca02[_0x448fe5(2296)](_0x22e473, 3) + 1);
        let _0x38c834 = _0x238fd9[_0x448fe5(469)](_0xc6ca02[_0x448fe5(820)](_0x22e473, 3) + 2);
        let _0x268f04 = _0xc6ca02[_0x448fe5(1561)](_0x2dcdf7, 16) | _0x43b39a << 8 | _0x38c834;
        _0x374054[_0x448fe5(1798)]("#" + _0x268f04[_0x448fe5(2304)](16).padStart(6, "0"));
      }
      let _0x185e83 = {
        teal: _0x374054[0],
        lgreen: _0x374054[1],
        orange: _0x374054[2],
        yellow: _0x374054[3],
        aqua: _0x374054[4],
        pink: _0x374054[5],
        vlgrey: _0x374054[6],
        lgrey: _0x374054[7],
        guiwhite: _0x374054[8],
        black: _0x374054[9],
        blue: _0x374054[10],
        green: _0x374054[11],
        red: _0x374054[12],
        gold: _0x374054[13],
        purple: _0x374054[14],
        magenta: _0x374054[15],
        grey: _0x374054[16],
        dgrey: _0x374054[17],
        white: _0x374054[18],
        guiblack: _0x374054[19],
        paletteSize: _0x200128,
        border: _0x5f5a5e
      };
      return {
        name: _0x1964bc,
        author: _0x5f2cb0,
        content: _0x185e83
      };
    } catch {}
    try {
      let _0x2aa0af = JSON[_0x448fe5(685)](_0x25b6ed);
      if (_0xc6ca02[_0x448fe5(1504)](typeof _0x2aa0af, _0x448fe5(1185))) {
        return null;
      }
      let {
        name = _0xc6ca02[_0x448fe5(934)],
        author = "",
        content: _0x3cb5c7
      } = _0x2aa0af;
      for (let _0x4f5e89 of [_0x3cb5c7[_0x448fe5(554)], _0x3cb5c7[_0x448fe5(1529)], _0x3cb5c7.orange, _0x3cb5c7.yellow, _0x3cb5c7[_0x448fe5(643)], _0x3cb5c7[_0x448fe5(1011)], _0x3cb5c7[_0x448fe5(984)], _0x3cb5c7[_0x448fe5(1008)], _0x3cb5c7[_0x448fe5(2218)], _0x3cb5c7[_0x448fe5(2252)], _0x3cb5c7[_0x448fe5(724)], _0x3cb5c7[_0x448fe5(1702)], _0x3cb5c7[_0x448fe5(1935)], _0x3cb5c7[_0x448fe5(709)], _0x3cb5c7[_0x448fe5(2029)], _0x3cb5c7[_0x448fe5(1251)], _0x3cb5c7[_0x448fe5(438)], _0x3cb5c7[_0x448fe5(916)], _0x3cb5c7[_0x448fe5(1709)], _0x3cb5c7.white, _0x3cb5c7[_0x448fe5(2174)]]) {
        if (!/^#[0-9a-fA-F]{6}$/[_0x448fe5(1227)](_0x4f5e89)) {
          if (!_0x3cb5c7.aqua) {
            alert(_0x448fe5(505));
            _0x3cb5c7.aqua = _0x3cb5c7.teal;
          } else if (!_0x3cb5c7.lavender) {
            _0xc6ca02.ovtin(alert, _0x448fe5(747));
            _0x3cb5c7[_0x448fe5(1011)] = _0xc6ca02.VmHir;
          } else if (_0x1ff2e0) {
            throw new Error(_0x448fe5(2213));
          } else {
            return {
              name: _0x448fe5(914),
              author: "?",
              content: null
            };
          }
        }
        ;
      }
      return {
        name: typeof name === "string" && name || _0xc6ca02[_0x448fe5(773)],
        author: _0xc6ca02[_0x448fe5(2156)](typeof author, _0xc6ca02[_0x448fe5(890)]) && author || "",
        content: _0x3cb5c7
      };
    } catch (_0x35fe87) {
      if (_0x1ff2e0) {
        alert(_0xc6ca02[_0x448fe5(2188)]);
      }
    }
    return {
      name: "Unknown Theme",
      author: "?",
      content: null
    };
  }
  function _0x221db0(_0x229e01) {
    if (_0x229e01.value !== "") {
      let {
        name: _0x648173,
        author: _0x3c125c,
        content: _0xab5f2e
      } = _0xc6ca02[_0x396e6a(1003)](_0x24419f, _0x229e01.value);
      if (_0xab5f2e !== null) {
        let _0x4cde2f = _0x648173;
        let _0x25a508 = _0x3c125c === "" ? "" : _0x3c125c === _0xc6ca02[_0x396e6a(1461)] || _0xc6ca02[_0x396e6a(2156)](_0x3c125c, _0xc6ca02[_0x396e6a(2266)]) || _0x3c125c === _0xc6ca02[_0x396e6a(2180)] ? _0xc6ca02[_0x396e6a(874)] : _0x396e6a(2102).concat(_0x3c125c, ")");
        return {
          name: _0x4cde2f,
          author: _0x25a508
        };
      }
    } else {
      return {
        name: null,
        author: null
      };
    }
  }
  function _0x2ca059(_0x4823e9, _0x5434ee = null) {
    const _0x2d8050 = {
      usvVs: "active",
      BAncf: _0xc6ca02.DbpJn,
      lhBvM: "patchNotes"
    };
    let _0x5224e1 = (() => {
      const _0x1535dd = {
        DGcdA: _0x2d8050.usvVs
      };
      let _0x1acce8 = document.getElementById(_0x2d8050.BAncf);
      let _0xf22430 = _0x1acce8.firstElementChild;
      let _0x314ab2 = document.getElementById(_0x2d8050.lhBvM);
      let _0x19d011 = {};
      for (let _0x7317bc = 0; _0x7317bc < _0x1acce8[_0x18c0d6(1838)][_0x18c0d6(1878)]; _0x7317bc++) {
        let _0x5b778c = _0x1acce8[_0x18c0d6(1838)][_0x7317bc];
        let _0x491d3c = _0x5b778c.dataset[_0x18c0d6(1821)];
        _0x19d011[_0x491d3c] = () => {
          if (_0x5b778c !== _0xf22430) {
            var _0x270e56 = _0xf22430.dataset[_0x201b3f(1821)];
            _0xf22430[_0x201b3f(2396)][_0x201b3f(1685)](_0x1535dd.DGcdA);
            _0x5b778c[_0x201b3f(2396)].add(_0x1535dd[_0x201b3f(1566)]);
            _0x314ab2[_0x201b3f(2396)][_0x201b3f(1685)](_0x270e56);
            _0x314ab2[_0x201b3f(2396)][_0x201b3f(1085)](_0x491d3c);
            _0xf22430 = _0x5b778c;
          }
        };
        _0x5b778c[_0x18c0d6(1879)](_0x18c0d6(961), _0x19d011[_0x491d3c]);
      }
      return _0x19d011;
    })();
    var _0x1e3951 = document.getElementById("patchNotes");
    var _0x2751f9 = _0x4823e9[0];
    if (_0x2751f9) {
      let _0x26d11b = 0;
      _0x2751f9 = _0x2751f9[_0x1416bf(2390)](/^([A-Za-z ]+[A-Za-z])\s*\[([0-9\-]+)\]\s*(.+)?$/) || [_0x2751f9, _0x2751f9, null];
      var _0x7d4bd6 = _0x2751f9[1] ? {
        Announcement: _0x1416bf(926),
        Version: _0x1416bf(926),
        Balance: _0x1416bf(660),
        "Balance Update": _0x1416bf(647),
        "Balance Update Details": _0x1416bf(660),
        Event: _0x1416bf(1322),
        "Event Poll": _0xc6ca02.JggCU,
        Gamemode: _0x1416bf(1322),
        "Gamemode Poll": _0x1416bf(546),
        Patch: _0x1416bf(902),
        Poll: _0xc6ca02[_0x1416bf(921)],
        Update: _0x1416bf(1290)
      }[_0x2751f9[1]] : null;
      var _0x523554 = document[_0x1416bf(1559)]("div");
      if (_0x7d4bd6) {
        _0x523554.classList[_0x1416bf(1085)](_0x7d4bd6);
      }
      var _0xed9a8e = document.createElement("b");
      var _0x4a4d89 = [_0x2751f9[1]];
      if (_0x2751f9[2]) {
        var _0x776906 = _0xc6ca02.GhHnh(+new Date(_0xc6ca02[_0x1416bf(655)](_0x2751f9[2], _0xc6ca02[_0x1416bf(1791)])), 25200000);
        if (_0x776906 > Date[_0x1416bf(2071)]()) {
          return true;
        }
        if (_0x5434ee != null && _0xc6ca02[_0x1416bf(1119)](_0x776906, _0x5434ee) < Date.now()) {
          return false;
        }
        _0x4a4d89[_0x1416bf(1798)](new Date(_0x776906)[_0x1416bf(1023)]("default", {
          year: _0x1416bf(2049),
          month: _0xc6ca02[_0x1416bf(2363)],
          day: _0xc6ca02.xDqIK,
          timeZone: _0xc6ca02[_0x1416bf(1944)]
        }));
      }
      if (_0x2751f9[1]) {
        _0x26d11b = 1;
      }
      if (_0x2751f9[3]) {
        _0x4a4d89[_0x1416bf(1798)](_0x2751f9[3]);
      }
      _0xed9a8e.innerHTML = _0x4a4d89[_0x1416bf(1155)](_0xc6ca02[_0x1416bf(1974)]);
      _0x523554[_0x1416bf(1344)](_0xed9a8e);
      let _0x9f5a23 = document.createElement("ul");
      let _0x15ca7a;
      for (let _0x443e3f of _0x4823e9[_0x1416bf(1545)](_0x26d11b)) {
        _0x15ca7a = document[_0x1416bf(1559)]("li");
        _0x15ca7a.innerHTML = _0x443e3f;
        _0x9f5a23[_0x1416bf(1344)](_0x15ca7a);
      }
      _0x15ca7a = _0x9f5a23[_0x1416bf(1643)]("a");
      for (_0x5434ee = 0; _0x5434ee < _0x15ca7a[_0x1416bf(1878)]; _0x5434ee++) {
        let _0x262412 = _0x15ca7a[_0x5434ee];
        if (!_0x262412[_0x1416bf(2311)]) {
          continue;
        }
        let _0x3fa9b9 = _0x262412[_0x1416bf(2311)][_0x1416bf(2323)]("#");
        if (_0x3fa9b9 !== -1) {
          _0x3fa9b9 = _0x262412[_0x1416bf(2311)].slice(_0xc6ca02[_0x1416bf(501)](_0x3fa9b9, 1));
          if (_0x1416bf(1022) === _0x3fa9b9) {
            _0x7d4bd6[_0x5434ee][_0x1416bf(1879)](_0xc6ca02[_0x1416bf(755)], _0x1ded3c => {
              _0x1ded3c.preventDefault();
              _0xc6ca02.iOWue(tc);
            });
          } else if (_0x5224e1[_0x3fa9b9]) {
            _0x7d4bd6[_0x5434ee][_0x1416bf(1879)](_0xc6ca02[_0x1416bf(755)], _0x4a9f40 => {
              _0x4a9f40.preventDefault();
              _0x5224e1[_0x3fa9b9]();
            });
          }
        }
      }
      _0x523554[_0x1416bf(1344)](_0x9f5a23);
      if (_0x5434ee) {
        _0x523554[_0x1416bf(1344)](document[_0x1416bf(1559)]("hr"));
      }
      _0x1e3951[_0x1416bf(1344)](_0x523554);
      return _0x523554;
    } else {
      return true;
    }
  }
  function _0x5506c9() {
    _0x2f50a4.graphical.fancyAnimations = document.getElementById("optFancy").checked;
    _0x2f50a4.graphical.interpolation = document.getElementById("optInterpolation").checked;
    _0x2f50a4.graphical.lerpAnimations = document.getElementById(_0xc6ca02.ustDi).checked;
    _0x2f50a4.graphical.smoothcamera = document.getElementById("smoothCamera").checked;
    _0x2f50a4.graphical.pointy = document.getElementById(_0xc6ca02.sopUi).checked;
    _0x2f50a4.graphical.curvyTraps = document.getElementById(_0xc6ca02.xlFqn).checked;
    _0x2f50a4.game.autoLevelUp = document.getElementById("autoLevelUp").checked;
    _0x2f50a4.game.centeredMinimap = document.getElementById(_0xc6ca02.OEzzS)?.checked ?? false;
    _0x2f50a4.lag.unresponsive = document.getElementById(_0xc6ca02.tbkqN).checked;
    _0x2f50a4.graphical.sharpEdges = document.getElementById("optSharpEdges").checked;
    _0x2f50a4.graphical.coloredHealthbars = document.getElementById(_0xc6ca02.LNlvP).checked;
    _0x2f50a4.graphical.separatedHealthbars = document.getElementById("separatedHealthbars").checked;
    _0x2f50a4.graphical.lowResolution = document.getElementById("optLowResolution").checked;
    _0x2f50a4.graphical.showGrid = !document.getElementById("optNoGrid").checked;
    _0x2f50a4.graphical.hexaGrid = document.getElementById(_0xc6ca02.IrMHV)?.checked ?? false;
    _0x2f50a4.graphical.coloredNest = document.getElementById(_0xc6ca02.zuDoz).checked;
    _0x2f50a4.graphical.slowerFOV = document.getElementById("optSlowerFOV").checked;
    _0x2f50a4.graphical.optimizeMode = document.getElementById(_0xc6ca02.mvrmr).checked;
    _0xbb69eb.GUIStatus.renderGUI = document.getElementById("optRenderGui").checked;
    _0xbb69eb.GUIStatus.renderLeaderboard = document.getElementById("optRenderLeaderboard").checked;
    _0xbb69eb.GUIStatus.renderUpgrades = document.getElementById(_0xc6ca02.cdzDX).checked;
    _0xbb69eb.GUIStatus.renderMinimap = document.getElementById("optRenderMinimap").checked;
    _0xbb69eb.GUIStatus.renderPlayerNames = document.getElementById(_0xc6ca02.TQIeM).checked;
    _0xbb69eb.GUIStatus.renderPlayerScores = document.getElementById(_0xc6ca02.ltBAz).checked;
    _0xbb69eb.GUIStatus.renderPlayerBars = document.getElementById("optRenderPlayerBars").checked;
    _0xbb69eb.GUIStatus.renderPlayerKillbar = document.getElementById(_0xc6ca02.bczEy).checked;
    _0xbb69eb.GUIStatus.renderhealth = document.getElementById("optRenderHealth").checked;
    _0xbb69eb.GUIStatus.minimapReducedInfo = document.getElementById(_0xc6ca02.InyUo).checked;
    _0xbb69eb.GUIStatus.fullHDMode = document.getElementById(_0xc6ca02.PRtMO).checked;
    _0xbb69eb.GUIStatus.renderIngameOptions = document.getElementById("optAllowIngameOptions").checked;
    _0xbb69eb.mobileStatus.enableCrosshair = document.getElementById("showCrosshair").checked;
    _0xbb69eb.mobileStatus.showJoysticks = document.getElementById("showJoystick").checked;
    _0x2f50a4.graphical.oldUIStyle = document.getElementById(_0xc6ca02.YeqTY).checked;
    _0x2f50a4.game.incognitoMode = document.getElementById("optIncognitoMode").checked;
    switch (document.getElementById(_0xc6ca02.LVAsE).value) {
      case _0xc6ca02[_0x26240d(958)]:
        _0x2f50a4.graphical[_0x26240d(1403)] = _0x2f50a4[_0x26240d(1827)][_0x26240d(679)] = false;
        break;
      case _0x26240d(671):
        _0x2f50a4[_0x26240d(1827)][_0x26240d(1403)] = true;
        _0x2f50a4[_0x26240d(1827)][_0x26240d(679)] = false;
        break;
      case "glass":
        _0x2f50a4[_0x26240d(1827)][_0x26240d(1403)] = false;
        _0x2f50a4.graphical[_0x26240d(679)] = true;
        break;
      case _0x26240d(679):
        _0x2f50a4[_0x26240d(1827)][_0x26240d(1403)] = _0x2f50a4[_0x26240d(1827)].neon = true;
        break;
    }
    switch (document.getElementById("optMobile").value) {
      case _0xc6ca02[_0x26240d(996)]:
        _0xbb69eb.mobile = false;
        break;
      case _0x26240d(1279):
        _0xbb69eb[_0x26240d(2327)][_0x26240d(2040)] = true;
        break;
    }
    _0xbb69eb.autoScale = false;
    switch (document.getElementById(_0xc6ca02.gzroU).value) {
      case _0xc6ca02[_0x26240d(681)]:
        _0xbb69eb.autoScale = true;
        break;
      case "small":
        _0xbb69eb.UIscale = 2560;
        break;
      case _0x26240d(2013):
        _0xbb69eb.UIscale = 1920;
        break;
      case _0x26240d(1441):
        _0xbb69eb[_0x26240d(2192)] = 1536;
        break;
      case _0xc6ca02[_0x26240d(1058)]:
        _0xbb69eb[_0x26240d(2192)] = 1400;
        break;
    }
    _0x244bdd.submitToLocalStorage(_0xc6ca02.GhjPD);
    let _0x148965 = document.getElementById(_0xc6ca02.GhjPD).value;
    _0x25bea6 = _0x328721[_0x148965 === "" ? "normal" : _0x148965];
    if (_0x148965 == _0xc6ca02.OVRTV) {
      let _0x2818ad = document[_0x26240d(1764)](_0xc6ca02.PeelN).value;
      _0x25bea6 = _0x24419f(_0x2818ad)[_0x26240d(611)];
      _0x244bdd[_0x26240d(1108)](_0xc6ca02.PeelN);
    }
    _0x1ee804.color = _0x25bea6;
    _0x1ee804.colorCache = {};
    _0xbb69eb.refreshMonitorColoring(_0x1ee804);
  }
  function _0x2e6077() {
    if (_0xbb69eb.gameLoading) {
      return;
    }
    _0xbb69eb.gameLoading = true;
    if (_0xbb69eb.mobile) {
      var _0x51e878 = document.body;
      if (_0x51e878.requestFullscreen) {
        _0x51e878[_0x46a378(1613)]();
      } else if (_0x51e878[_0x46a378(2246)]) {
        _0x51e878[_0x46a378(2246)]();
      } else if (_0x51e878[_0x46a378(446)]) {
        _0x51e878[_0x46a378(446)]();
      } else if (_0x51e878[_0x46a378(1145)]) {
        _0x51e878[_0x46a378(1145)]();
      }
    }
    _0x244bdd.submitToLocalStorage("optFancy");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.XuHfK);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.BuhGz);
    _0x244bdd.submitToLocalStorage("optBorders");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.sopUi);
    _0x244bdd.submitToLocalStorage("optCurvyTraps");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.iCZgF);
    _0x244bdd.submitToLocalStorage("optLerpAnim");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.mvrmr);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.OEzzS);
    _0x244bdd.submitToLocalStorage("autoLevelUp");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.TIPOz);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.tbkqN);
    _0x244bdd.submitToLocalStorage("optSharpEdges");
    _0x244bdd.submitToLocalStorage("optSlowerFOV");
    _0x244bdd.submitToLocalStorage("optRenderKillbar");
    _0x244bdd.submitToLocalStorage("coloredHealthbars");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.UzaSq);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.zuDoz);
    _0x244bdd.submitToLocalStorage("optNoGrid");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.IrMHV);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.bJCaP);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.GNenQ);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.cdzDX);
    _0x244bdd.submitToLocalStorage("optRenderMinimap");
    _0x244bdd.submitToLocalStorage("optRenderNames");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.PRZzc);
    _0x244bdd.submitToLocalStorage("optRenderScores");
    _0x244bdd.submitToLocalStorage("optRenderPlayerBars");
    _0x244bdd.submitToLocalStorage("optReducedInfo");
    _0x244bdd.submitToLocalStorage(_0xc6ca02.mLxOP);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.aMCDz);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.PRtMO);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.gzroU);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.VLpUp);
    _0x244bdd.submitToLocalStorage(_0xc6ca02.YeqTY);
    _0x244bdd.submitToLocalStorage("optIncognitoMode");
    _0xc6ca02.mRpiJ(_0x5506c9);
    _0xbb69eb.optionsCheckboxes = undefined;
    let _0x4cd964 = document.getElementById(_0xc6ca02.jdrCX);
    let _0x39605c = document.getElementById("playerKeyInput");
    let _0xe571e4 = document.getElementById("autoLevelUp").checked;
    _0xbb69eb.autolvlUp = _0xe571e4;
    _0x244bdd.submitToLocalStorage("optName");
    _0x244bdd.submitToLocalStorage("playerKeyInput");
    _0xbb69eb.playerName = _0xbb69eb.player.name = _0x4cd964.value;
    _0xbb69eb.playerKey = _0x39605c.value.replace(/(<([^>]+)>)/gi, "").substring(0, 64);
    _0xbb69eb.screenWidth = window.innerWidth;
    _0xbb69eb.screenHeight = window.innerHeight;
    document.getElementById(_0xc6ca02.EPgZa).style.top = "-700px";
    // TOLOOK
    setTimeout(() => {
      document.getElementById("startMenuWrapper").style.display = "none";
    }, 1000);
    _0xbb69eb.gameConnecting = true;
    _0xbb69eb.socket = _0xc6ca02.pQrHn(_0x50a8d9);
    _0xbb69eb.canvas.socket = _0xbb69eb.socket;
    _0xbb69eb.socketMotionCycle = _0xc6ca02.YkYhG(setInterval, () => _0x1f0d06.iterate(_0xbb69eb.socket[_0x46a378(1927)][_0x46a378(1466)]()), 20);
    if (!_0xbb69eb.playerTotalInterval) {
      _0xbb69eb[_0x46a378(1524)] = // TOLOOK
      setInterval(() => _0x244bdd.pullTotalPlayers(), 20000);
    }
    if (!_0xbb69eb.canvas.initalized) {
      _0xbb69eb.canvas[_0x46a378(2120)]();
    }
    document.getElementById("gameAreaWrapper").style.display = "block";
    document.getElementById(_0xc6ca02.NRZce).focus();
    window.onbeforeunload = () => _0xbb69eb.gameStart && !_0xbb69eb[_0x46a378(1512)] && !_0xbb69eb.disconnected ? true : null;
    if (!_0xbb69eb.clientStarted) {
      _0xc6ca02.aOlHZ(_0x2889d2);
    }
  }
  _0xbb69eb.startGame = () => _0x2e6077();
  function _0x2889d2() {
    _0x56f62a();
    _0xbb69eb.clientStarted = true;
  }
  window.requestAnimFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame || (_0x470375 => // TOLOOK
  setTimeout(_0x470375, 1000 / 60));
  window.cancelAnimFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame;
  const _0x1269e8 = _0xba6c4(0, 2, 0.1, 0.08, 0.025, true);
  const _0x2d0fde = _0xba6c4(0, 2, 3, 0.08, 0.025, true);
  const _0x21804d = _0xba6c4(0, 2, 3, 0.08, 0.025, true);
  const _0x2d7970 = _0xc6ca02.zQjPz(_0x46b9c9, 0, 0.3, 1.5);
  const _0x34cf7a = _0xba6c4(0, 2, 0.1, 0.07, 0.025, true);
  function _0x42a184() {
    var _0x5e12a2 = [];
    return (_0x5b9a79, _0xc48d58, _0x3dc511, _0xd123ac, _0xfc0c26, _0x514b0a) => {
      _0x5e12a2.push(_0x5b9a79);
      while (_0x5e12a2[_0x56ea30(1878)] > _0xd123ac) {
        _0x5e12a2.splice(0, 1);
      }
      let _0x4d5d57 = Math.min(..._0x5e12a2);
      let _0x48753f = Math.max(..._0x5e12a2);
      let _0x476353 = _0x48753f - _0x4d5d57;
      if (_0x48753f > 0 && _0xc6ca02.WLWLb(_0x4d5d57, 0)) {
        _0xf1e94e(_0xc48d58, _0xc48d58 + _0xd123ac, _0xc6ca02.hYyGX(_0x3dc511, _0xc6ca02.GAsXq(_0xc6ca02.eQwHD(_0xfc0c26, _0x48753f), _0x476353)), 2, _0x25bea6.guiwhite);
      }
      _0x2db969[2].beginPath();
      let _0x312894 = -1;
      for (let _0x130d29 of _0x5e12a2) {
        if (!++_0x312894) {
          _0x2db969[2][_0x56ea30(1368)](_0xc48d58, _0x3dc511 + _0xc6ca02[_0x56ea30(460)](_0xfc0c26 * _0xc6ca02[_0x56ea30(1184)](_0x48753f, _0x130d29), _0x476353));
        } else {
          _0x2db969[2][_0x56ea30(994)](_0xc6ca02[_0x56ea30(1119)](_0xc48d58, _0x312894), _0x3dc511 + _0xc6ca02[_0x56ea30(1386)](_0xc6ca02[_0x56ea30(2375)](_0xfc0c26, _0x48753f - _0x130d29), _0x476353));
        }
      }
      _0x2db969[2].lineWidth = 1;
      _0x2db969[2].strokeStyle = _0x514b0a;
      _0x2db969[2].stroke();
    };
  }
  function _0x1b1580(_0x3a55ce, _0x5a3158, _0x214230, _0x540477, _0x52273b, _0x5a4c4f) {
    let _0x2b4ed8 = Math.cos((1 + _0x5a4c4f) * Math.PI);
    return (_0xc6ca02.Lhrxg((1 + _0x5a4c4f) * _0x214230 + _0x3a55ce, _0x2b4ed8 + 1) + _0xc6ca02.RbsMM(_0xc6ca02.GhHnh(_0xc6ca02.xSnEW(-_0x5a4c4f, _0x540477), _0x5a3158), _0xc6ca02.BiVOm(1, _0x2b4ed8))) * 0.5;
  }
  function _0x4f902a(_0x160255, _0x16655a, _0x2c748a, _0x4628ba, _0x2cf253, _0x47e93f) {
    return _0x16655a + (_0x16655a - _0x160255) * _0x47e93f;
  }
  let _0x1e42c8 = function (_0x57a85d, _0x2af304) {
    return (_0x57a85d % _0x2af304 + _0x2af304) % _0x2af304;
  };
  function _0x1cd41b(_0x6eaadf, _0x1c3ef8) {
    let _0x1e972f = _0xc6ca02.jUppy(_0x1c3ef8, _0x6eaadf);
    return _0xc6ca02.oilpl(_0xc6ca02.DjsqE(_0x1e42c8, _0x1e972f + Math.PI, Math.PI * 2), Math.PI);
  }
  const _0x9388bb = () => {
    const _0x54111b = {
      KMkhJ: function (_0x1516ac, _0x4f98c0) {
        return _0x1516ac !== _0x4f98c0;
      },
      UKjnx: _0xc6ca02.oKQmd,
      VkAwR: function (_0x3ee65e, _0x37a9e6) {
        return _0x3ee65e || _0x37a9e6;
      },
      ejDlG: function (_0x5e7c75, _0x27c9ce) {
        return _0xc6ca02.oSdkr(_0x5e7c75, _0x27c9ce);
      },
      kzGBW: function (_0x11aa2a, _0x3b3124) {
        return _0x11aa2a * _0x3b3124;
      },
      lMorc: function (_0x2b0596, _0xca00d) {
        return _0xc6ca02.ZjJZL(_0x2b0596, _0xca00d);
      }
    };
    let _0x39da29 = 0;
    let _0x3e8529 = 0;
    let _0x9fb946 = 0;
    return {
      set: (_0x268425 = _0xbb69eb[_0x576710(1632)][_0x576710(1940)], _0x212c04 = _0xbb69eb[_0x576710(770)].rendergap || 66.66) => {
        _0x39da29 = Math.max(_0xc6ca02.BiVOm(_0xc6ca02.peXNj(_0x29eafe) - _0x268425, 75), -_0x212c04);
        if (_0xc6ca02.ULTCz(_0x39da29, 150) && _0x39da29 < 1000) {
          _0x39da29 = 150;
        }
        if (_0xc6ca02.YpuAk(_0x39da29, 1000)) {
          _0x39da29 = _0xc6ca02.QXrtn(_0xc6ca02.DznKT(1000000, Math.sin(_0xc6ca02.GGLbh(_0x39da29, 1000) - 1)) / _0x39da29, 1000);
        }
        _0x3e8529 = _0x39da29 / _0x212c04;
        _0x9fb946 = _0xc6ca02.GGLbh(_0xc6ca02.ehWGY(_0xc6ca02.ifvHF(15, _0x2f50a4.roomSpeed || 1), _0x39da29), 1000);
      },
      predict: (_0x12ed1a, _0x12091d, _0xd4bc95, _0x51aa0d) => {
        if (!_0x12ed1a || !_0x12091d) {
          return _0x12ed1a || {
            x: 0,
            y: 0
          };
        }
        if (_0xc6ca02.CpTMR(_0x39da29, 0)) {
          return _0xc6ca02.XutRL(_0x4f902a, _0x12ed1a, _0x12091d, _0xd4bc95 || {
            x: 0,
            y: 0
          }, _0x51aa0d || {
            x: 0,
            y: 0
          }, _0x9fb946, _0x3e8529);
        } else {
          return _0x1b1580(_0x12ed1a, _0x12091d, _0xd4bc95 || {
            x: 0,
            y: 0
          }, _0x51aa0d || {
            x: 0,
            y: 0
          }, _0x9fb946, _0x3e8529);
        }
      },
      predictFacing: (_0x319701, _0x2592a4) => {
        if (_0x54111b.KMkhJ(typeof _0x319701, "number") || _0x54111b.KMkhJ(typeof _0x2592a4, _0x54111b.UKjnx)) {
          return _0x54111b[_0x1f908f(2254)](_0x319701, 0);
        }
        return _0x54111b.ejDlG(_0x319701, _0x54111b.kzGBW(_0x54111b.lMorc(1, _0x3e8529), _0x1cd41b(_0x319701, _0x2592a4)));
      },
      getPrediction: () => {
        return _0x39da29;
      }
    };
  };
  const _0x30978b = _0xc6ca02.Cmgtq(_0x42a184);
  const _0x1821a3 = _0xc6ca02.tLWDm(_0x42a184);
  const _0x4a8294 = _0x42a184();
  let _0x2a90da = [];
  for (let _0x1b54da = 1; _0x1b54da <= 256; _0x1b54da++) {
    _0x2a90da[_0x51e512(1798)](_0xc6ca02[_0x51e512(1007)](_0xc6ca02[_0x51e512(2055)](_0xc6ca02[_0x51e512(435)](_0x1b54da, 2), 0.01), _0xc6ca02.PaIBn(Math[_0x51e512(489)](_0xc6ca02.fCKps(_0xc6ca02[_0x51e512(1845)](_0x1b54da, 9) * 4, 1)), 1.513)));
  }
  const _0x44a1af = _0x1d2ff0 => _0x2a90da[_0x1d2ff0];
  function _0x42379b(_0x7ad72b) {
    if (_0x7ad72b.startsWith(_0xc6ca02.HbQwz)) {
      return "⎇";
    }
    if (_0x7ad72b.startsWith("Control")) {
      return "⎈";
    }
    if (_0x7ad72b.startsWith(_0xc6ca02.ZlHyB)) {
      return "⌘";
    }
    if (_0x7ad72b.startsWith("Shift")) {
      return "⇧";
    }
    if (_0x7ad72b.endsWith("Backslash")) {
      return "\\";
    }
    if (_0x7ad72b.endsWith("Equal")) {
      return "=";
    }
    const _0x319340 = {
      ArrowDown: "↓",
      ArrowLeft: "←",
      ArrowRight: "→",
      ArrowUp: "↑",
      Backquote: "`",
      Backspace: "⌫",
      BracketLeft: "[",
      BracketRight: "]",
      CapsLock: "⇪",
      Comma: ",",
      Delete: "⌦",
      End: "⇲",
      Enter: "↵",
      Escape: "⎋",
      Home: "⇱",
      Insert: "⎀",
      Minus: "-",
      NumLock: "⇭",
      NumpadAdd: "+",
      NumpadDecimal: ".",
      NumpadDivide: "/",
      NumpadEnter: "⌅",
      NumpadMultiply: "*",
      NumpadSubtract: "-",
      PageDown: "⇟",
      PageUp: "⇞",
      Pause: "⎊",
      Period: ".",
      PrintScreen: "⎙",
      Quote: "'",
      ScrollLock: "⤓",
      Semicolon: ";",
      Slash: "/",
      Space: "␣",
      Tab: "↹"
    };
    return _0x319340[_0x7ad72b];
  }
  ;
  function _0xcb58d3(_0x47d74e) {
    if (!_0x47d74e && _0x47d74e !== 0) {
      return null;
    }
    if (_0xc6ca02.LeSjg(typeof _0x47d74e, _0xc6ca02.PIqLU)) {
      _0x47d74e = _0x47d74e.index ?? _0x47d74e.class ?? _0x47d74e.className;
    }
    return _0xbb69eb.mockups.find(_0x41095a => _0x41095a && (_0x41095a[_0x2ae209(978)] === _0x47d74e || _0x41095a.className === _0x47d74e || _0x41095a.index == parseInt(_0x47d74e)));
  }
  function _0x3507bf(_0x50845e, _0x23994d = new Set()) {
    let _0x823797 = _0xc6ca02.aDisZ(_0xcb58d3, _0x50845e);
    if (!_0x823797 || !_0x823797.upgrades || !_0x823797.upgrades.length) {
      return 1.4;
    }
    if (_0x23994d.has(_0x823797.index)) {
      return 1.4;
    }
    _0x23994d.add(_0x823797.index);
    let _0x3147e1 = 0;
    for (let _0x501b8b of _0x823797[_0x2fd0d3(525)]) {
      _0x3147e1 += _0x3507bf(_0x501b8b, _0x23994d);
    }
    return Math.max(1.4, _0x3147e1);
  }
  function _0x5a4e7b(_0x1ae138) {
    const _0x5068be = _0xbb69eb[_0x1ae138];
    if (_0x5068be == -1 || _0xc6ca02.MNxIr(_0x5068be, undefined) || _0xc6ca02.IIXpg(_0x5068be.toLowerCase(), _0xc6ca02.SWAXD) || _0xc6ca02.LeSjg(_0x5068be.toLowerCase(), "unidentified")) {
      return null;
    }
    if (_0x5068be.startsWith("F") && _0xc6ca02.vFhyf(_0x5068be.length, 3)) {
      return _0x5068be;
    }
    if (_0x5068be.startsWith("Key") && _0x5068be.length === 4) {
      if (_0x2f50a4[_0xe69388(1827)][_0xe69388(1168)]) {
        return _0x5068be[3][_0xe69388(1934)]();
      } else {
        return _0x5068be[3];
      }
    }
    if (_0x5068be.startsWith(_0xc6ca02.jKDzY) && _0x5068be.length === 6) {
      return _0x5068be[5];
    }
    if (_0x5068be.startsWith(_0xc6ca02.lrlaf) && _0x5068be.length === 7) {
      return _0x5068be[6];
    }
    return _0xc6ca02.Ghfmo(_0x42379b, _0x5068be);
  }
  ;
  let _0x18d514;
  let _0x2a82e3;
  let _0x274e0f;
  let _0x3ca9f4 = (_0x35cb41, _0x4a9058, _0x365795, _0x27142d, _0x217283 = 1) => {
    let _0x21c103 = _0xc6ca02.epXKF(_0xcb58d3, _0x27142d.index ?? _0x27142d);
    if (!_0x21c103) {
      return {
        width: 1,
        height: 1.8
      };
    }
    let _0x447e8d = _0x21c103.index;
    _0x18d514.push({
      x: _0x35cb41,
      y: _0x4a9058,
      colorIndex: _0x365795,
      index: _0x447e8d,
      className: _0x21c103.className
    });
    if (!_0x21c103.upgrades || !_0x21c103.upgrades.length) {
      return {
        width: 1,
        height: 1.8
      };
    }
    let _0xf37f78 = _0x21c103.upgrades;
    let _0x483160 = _0xf37f78.length;
    let _0x8aab97 = 0;
    let _0xe263fc = _0xf37f78.map(_0x453448 => {
      let _0x33df4d = _0xc6ca02.Ghfmo(_0x3507bf, _0x453448);
      _0x8aab97 += _0x33df4d;
      return _0x33df4d;
    });
    let _0xadf450 = _0x4a9058 - _0x8aab97 / 2;
    let _0x43232e = 1;
    for (let _0x2e604e = 0; _0xc6ca02.hgUQN(_0x2e604e, _0x483160); _0x2e604e++) {
      let _0x292059 = _0xf37f78[_0x2e604e];
      let _0x331c87 = _0xcb58d3(_0x292059);
      if (!_0x331c87) {
        continue;
      }
      let _0x57b9db = _0xe263fc[_0x2e604e];
      let _0x4022b2 = _0x217283;
      if (_0x35cb41 === 0) {
        _0x4022b2 = _0xc6ca02[_0x63309a(1942)](_0x2e604e, 2) === 0 ? 1 : -1;
      }
      let _0x12841e = _0x292059[_0x63309a(1217)] || (_0x27142d[_0x63309a(1217)] ? _0x27142d[_0x63309a(1217)] + 1 : 1);
      let _0xfe1b87 = Math.max(1, _0xc6ca02[_0x63309a(1803)](_0x12841e, _0x27142d[_0x63309a(1217)] || 0));
      let _0x59a42a = _0xfe1b87 * 3.2 * _0x4022b2;
      let _0x40a67e = _0xc6ca02.CaeMi(_0x35cb41, _0x59a42a);
      let _0x2c823a = _0xadf450 + _0xc6ca02.qDLrB(_0x57b9db, 2);
      _0x2a82e3[_0x63309a(1798)]([{
        x: _0x35cb41,
        y: _0x4a9058
      }, {
        x: _0x40a67e,
        y: _0x2c823a
      }]);
      let _0x3f3d1c = _0x3ca9f4(_0x40a67e, _0x2c823a, _0x292059[_0x63309a(1782)] ?? _0x2e604e, {
        index: _0x331c87[_0x63309a(978)],
        tier: _0x12841e
      }, _0x4022b2);
      if (_0xc6ca02[_0x63309a(2125)](_0x3f3d1c.width, _0x43232e)) {
        _0x43232e = _0x3f3d1c.width;
      }
      _0xadf450 += _0x57b9db;
    }
    return {
      width: _0xc6ca02.CaeMi(1, _0x43232e),
      height: _0x8aab97
    };
  };
  function _0x3b8103(_0x25d311) {
    _0x18d514 = [];
    _0x2a82e3 = [];
    _0x274e0f = {
      width: 0,
      height: 0
    };
    if (!Array.isArray(_0x25d311)) {
      _0x25d311 = [_0x25d311];
    }
    let _0x3c8589 = 0;
    let _0x55ac7e = 0;
    let _0x321a03 = 0;
    let _0x2ae7b9 = 0;
    for (let _0x9d2414 of _0x25d311) {
      if (_0xc6ca02[_0x447d38(2156)](_0x9d2414, undefined) || _0x9d2414 === -1) {
        continue;
      }
      let _0x382ec1 = _0xc6ca02[_0x447d38(1281)](_0xcb58d3, _0x9d2414);
      if (!_0x382ec1) {
        continue;
      }
      _0xc6ca02[_0x447d38(680)](_0x3ca9f4, 0, 0, 0, {
        index: _0x382ec1.index,
        tier: 0
      }, 1);
    }
    if (_0x18d514.length > 0) {
      for (let _0x36945c of _0x18d514) {
        _0x3c8589 = Math[_0x447d38(456)](_0x3c8589, _0x36945c.x);
        _0x55ac7e = Math[_0x447d38(964)](_0x55ac7e, _0x36945c.x);
        _0x321a03 = Math.min(_0x321a03, _0x36945c.y);
        _0x2ae7b9 = Math[_0x447d38(964)](_0x2ae7b9, _0x36945c.y);
      }
    }
    _0x274e0f.width = Math.max(2, _0x55ac7e - _0x3c8589);
    _0x274e0f.height = Math.max(2, _0xc6ca02.rHotD(_0x2ae7b9, _0x321a03));
    _0xbb69eb.renderTankTree = true;
  }
  function _0x3602db(_0x79d5c6, _0x4727e9, _0x166717) {
    _0x166717.fillStyle = _0x79d5c6;
    _0x166717.globalAlpha = _0x4727e9;
    _0x166717.fillRect(0, 0, _0xbb69eb.screenWidth, _0xbb69eb.screenHeight);
    _0x166717.globalAlpha = 1;
  }
  const _0x4b5037 = _0xc6ca02.wGIqH;
  function _0x491179(_0x43008d, _0x4dfb83, _0x5001c4 = false) {
    _0x4dfb83 += _0x2f50a4.graphical.fontSizeBoost;
    _0x2db969[2].font = _0xc6ca02.QXrtn(_0x4b5037 + " " + _0x4dfb83, "px Ubuntu");
    let _0x311d56 = _0x2db969[2].measureText(_0xc6ca02.TkYfP(_0x23d5c1, _0x43008d).reduce((_0x22f581, _0x373829, _0x185dc8) => _0x185dc8 & 1 ? _0x22f581 : _0x22f581 + _0x373829, ""));
    if (_0x5001c4) {
      return {
        width: _0x311d56.width,
        height: _0x4dfb83
      };
    } else {
      return _0x311d56.width;
    }
  }
  function _0x23d5c1(_0x3458eb) {
    let _0x36f6e3 = _0x3458eb.split("§");
    let _0x5b7d53 = [];
    if (!(_0x36f6e3.length & 1)) {
      _0x36f6e3.unshift("");
    }
    while (_0x36f6e3.length) {
      let _0x5c13cf = _0x36f6e3[_0x579ec4(2309)]();
      if (!_0x36f6e3[_0x579ec4(1878)]) {
        _0x5b7d53[_0x579ec4(1798)](_0x5c13cf);
      } else if (_0x36f6e3[1]) {
        _0x5b7d53[_0x579ec4(1798)](_0x5c13cf, _0x36f6e3[_0x579ec4(2309)]());
      } else {
        _0x36f6e3[_0x579ec4(2309)]();
        _0x5b7d53.push(_0xc6ca02[_0x579ec4(2117)](_0xc6ca02[_0x579ec4(1365)](_0x5c13cf, "§"), _0x36f6e3.shift()), _0x36f6e3[_0x579ec4(2309)]());
      }
    }
    return _0x5b7d53;
  }
  function _0x2e9c18(_0x535dd7, _0x47fbdf, _0x3e5a58, _0x32eb43, _0xb2c4cc, _0x11a38f = _0x51e512(675), _0x1ed53b = false, _0x48e005 = 1, _0x883067 = true, _0x5a30be = _0x2db969[2]) {
    _0x32eb43 += _0x2f50a4.graphical.fontSizeBoost;
    let _0x192638 = _0xc6ca02.uridU(_0x32eb43, 5);
    let _0x17d27c = 1;
    let _0x21c972 = _0x23d5c1(_0x535dd7);
    let _0x3eaa28 = _0x21c972.reduce((_0x901cec, _0x40614f, _0x55dabe) => _0x55dabe & 1 ? _0x901cec : _0x901cec + _0x40614f, "");
    if (_0x17d27c !== 1) {
      _0x32eb43 *= _0x17d27c;
    }
    _0x5a30be.font = _0xc6ca02.XeoPl(_0xc6ca02.dnQAR, _0x32eb43) + "px Ubuntu";
    let _0x241344 = _0x192638;
    let _0x4171cb = (_0x32eb43 + _0x192638 * 2) / 2;
    let _0x12e60e = 0;
    switch (_0x11a38f) {
      case _0xc6ca02[_0x55df7a(2232)]:
        _0x12e60e = 0.5;
        break;
      case "right":
        _0x12e60e = 1;
    }
    if (_0x12e60e) {
      _0x241344 -= _0xc6ca02.Mamso(_0x5a30be.measureText(_0x3eaa28).width, _0x12e60e);
    }
    let _0x59a074 = typeof _0x883067 === _0xc6ca02.oKQmd ? _0x883067 : _0x2f50a4.graphical.fontStrokeRatio;
    _0x5a30be.lineWidth = (_0x32eb43 + 1) / _0x59a074;
    _0x5a30be.textAlign = "left";
    _0x5a30be.textBaseline = "middle";
    _0x5a30be.strokeStyle = _0x25bea6.black;
    _0x5a30be.fillStyle = _0xb2c4cc;
    _0x5a30be.save();
    _0x5a30be.lineCap = _0xc6ca02.SpaGn;
    _0x5a30be.lineJoin = "round";
    if (_0xc6ca02.ZThdB(_0x17d27c, 1)) {
      _0x5a30be.scale(1 / _0x17d27c, _0xc6ca02.vTjJy(1, _0x17d27c));
    }
    _0x241344 += _0xc6ca02.LIIzA(_0xc6ca02.XiDUo(_0x47fbdf, _0x17d27c), _0x32eb43 / 4);
    _0x4171cb += _0x3e5a58 * _0x17d27c - _0xc6ca02.DznKT(_0x4171cb, _0x1ed53b ? 1.05 : 1.5);
    if (_0x883067) {
      _0x5a30be.strokeText(_0x3eaa28, _0x241344, _0x4171cb);
    }
    for (let _0x24bc32 = 0; _0xc6ca02[_0x55df7a(479)](_0x24bc32, _0x21c972.length); _0x24bc32++) {
      let _0xa1342a = _0x21c972[_0x24bc32];
      if (_0x24bc32 & 1) {
        if (_0xc6ca02[_0x55df7a(953)](_0xa1342a, _0x55df7a(1668))) {
          _0x5a30be.fillStyle = _0xb2c4cc;
        } else {
          _0xa1342a = _0x1ee804[_0x55df7a(1414)](_0xa1342a) ?? _0xa1342a;
        }
        _0x5a30be[_0x55df7a(816)] = _0xa1342a;
      } else {
        if (_0x24bc32) {
          _0x241344 += _0x5a30be[_0x55df7a(1539)](_0xc6ca02[_0x55df7a(1569)](_0x21c972[_0xc6ca02[_0x55df7a(1528)](_0x24bc32, 2)], _0xa1342a)).width - _0x5a30be[_0x55df7a(1539)](_0xa1342a)[_0x55df7a(2205)];
        }
        _0x5a30be[_0x55df7a(1325)](_0xa1342a, _0x241344, _0x4171cb);
      }
    }
    _0x5a30be.restore();
  }
  function _0x5bee0e(_0x453189, _0x5715b4) {
    _0xbb69eb.screenWidth /= _0x453189;
    _0xbb69eb.screenHeight /= _0x453189;
    _0x2db969[0].scale(_0x453189, _0x453189);
    _0x2db969[1].scale(_0x453189, _0x453189);
    _0x2db969[2].scale(_0x453189, _0x453189);
    if (!_0x5715b4) {
      ratio *= _0x453189;
    }
  }
  ;
  function _0x4466c1(_0x4a1624, _0x4d249e, _0x46f00e, _0x5a673a, _0x48eade = false) {
    switch (_0x48eade) {
      case true:
        _0x2db969[2][_0x1e8db0(652)](_0x4a1624, _0x4d249e, _0x46f00e, _0x5a673a);
        break;
      case false:
        _0x2db969[2][_0x1e8db0(454)](_0x4a1624, _0x4d249e, _0x46f00e, _0x5a673a);
        break;
    }
  }
  function _0x326964(_0x550687, _0x43e607, _0xb73451, _0x498a2a = false) {
    _0x2db969[2].beginPath();
    _0x2db969[2].arc(_0x550687, _0x43e607, _0xb73451, 0, _0xc6ca02.kaFkJ(Math.PI, 2));
    if (_0x498a2a) {
      _0x2db969[2].stroke();
    } else {
      _0x2db969[2].fill();
    }
  }
  function _0x3545f6(_0x57f1e0, _0x2f962d, _0x5a3862, _0x1ad852) {
    _0x2db969[2].beginPath();
    _0x2db969[2].lineTo(Math.round(_0x57f1e0) + 0.5, Math.round(_0x2f962d) + 0.5);
    _0x2db969[2].lineTo(_0xc6ca02.XeoPl(Math.round(_0x5a3862), 0.5), _0xc6ca02.jwGQu(Math.round(_0x1ad852), 0.5));
    _0x2db969[2].closePath();
    _0x2db969[2].stroke();
  }
  function _0xf1e94e(_0x2faf7f, _0x54b7e2, _0x18050b, _0x150716, _0x4b5258, _0x207dd9 = _0x2db969[2]) {
    _0x207dd9.beginPath();
    _0x207dd9.lineCap = "round";
    _0x207dd9.lineWidth = _0x150716;
    if (_0x4b5258) {
      _0x207dd9.strokeStyle = _0x4b5258;
    }
    _0x207dd9.moveTo(_0x2faf7f, _0x18050b);
    _0x207dd9.lineTo(_0x54b7e2, _0x18050b);
    _0x207dd9.stroke();
  }
  function _0x4492a0(_0x2d57a5, _0x5c3c94, _0x179f58, _0xd3decc, _0x2f2269) {
    _0x2db969[2].lineWidth = 2.5;
    _0x2db969[2].strokeStyle = _0xd3decc;
    _0x2db969[2].beginPath();
    _0x2db969[2].moveTo(_0x2d57a5, _0x5c3c94);
    _0x2db969[2].lineTo(_0x2d57a5 + _0x179f58, _0x5c3c94);
    _0x2db969[2].arc(_0xc6ca02.CaeMi(_0x2d57a5, _0x179f58), _0xc6ca02.hYyGX(_0x5c3c94, _0xc6ca02.VmKiE(_0x2f2269, 2)), _0xc6ca02.YXfkn(_0x2f2269, 2), _0xc6ca02.fvEZb(-Math.PI, 2), _0xc6ca02.kgrrk(Math.PI, 2));
    _0x2db969[2].lineTo(_0x2d57a5, _0xc6ca02.KJcsX(_0x5c3c94, _0x2f2269));
    _0x2db969[2].arc(_0x2d57a5, _0x5c3c94 + _0xc6ca02.XeZbb(_0x2f2269, 2), _0xc6ca02.fvEZb(_0x2f2269, 2), _0xc6ca02.tLlan(Math.PI, 2), _0xc6ca02.VQFAW(-Math.PI, 2));
    _0x2db969[2].stroke();
  }
  function _0x1c4076(_0xfe3c4, _0xd6b78a, _0x499054, _0x52d108, _0x48d8a4, _0x1adce3) {
    _0x2db969[2].beginPath();
    _0x2db969[2].roundRect(_0xfe3c4 - _0xc6ca02.XeZbb(_0x52d108, 2), _0x499054 - _0x52d108 / 2, _0xd6b78a - _0xfe3c4 + _0x52d108, _0xc6ca02.MNgdm(_0x1adce3, _0x52d108), [_0x52d108 / 2]);
    _0x2db969[2].fillStyle = _0x48d8a4;
    _0x2db969[2].fill();
  }
  function _0x3f982f(_0x71e9e2, _0x3db05e, _0x8ed24e, _0x15ce1a, _0x5c4cf7, _0x5776b1 = _0x51e512(609), _0x3a09f5, _0x1d8779, _0x198582, _0xaf8059, _0x42b2d1, _0x100ee1 = false, _0x500e6e, _0x3bb5eb, _0x5378da) {
    if (_0xc6ca02.BkYyD(_0x8ed24e, true)) {
      _0x8ed24e = _0xc6ca02[_0x11102b(2061)](_0x491179, _0x3a09f5, _0x15ce1a);
    }
    if (_0x100ee1) {
      switch (_0x5378da) {
        case false:
          _0xbb69eb.clickables[_0x500e6e][_0x11102b(1078)](_0xc6ca02[_0x11102b(1075)](_0x71e9e2, _0x8ed24e / 2) * _0x3bb5eb, _0xc6ca02[_0x11102b(2122)](_0x3db05e, _0x3bb5eb), _0xc6ca02[_0x11102b(1621)](_0x8ed24e, _0x3bb5eb), _0xc6ca02[_0x11102b(2179)](_0x15ce1a, _0x3bb5eb));
          break;
        default:
          _0xbb69eb[_0x11102b(1323)][_0x500e6e][_0x11102b(621)](_0x5378da, _0xc6ca02[_0x11102b(430)](_0x71e9e2 - _0x8ed24e / 2, _0x3bb5eb), _0xc6ca02[_0x11102b(1977)](_0x3db05e, _0x3bb5eb), _0xc6ca02.Lhrxg(_0x8ed24e, _0x3bb5eb), _0xc6ca02[_0x11102b(678)](_0x15ce1a, _0x3bb5eb));
          break;
      }
    }
    let _0x4bdf28 = false;
    if (_0x100ee1) {
      _0x4bdf28 = _0xbb69eb[_0x11102b(1323)][_0x500e6e][_0x11102b(1109)]({
        x: _0xbb69eb[_0x11102b(450)].x,
        y: _0xbb69eb[_0x11102b(450)].y
      });
    }
    let _0x2e116d = _0xc6ca02.rHotD(_0x71e9e2, _0x8ed24e / 2);
    let _0x112cd2 = _0x3db05e;
    let _0x506676 = 6;
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha = _0x5c4cf7 * 0.8;
    _0x2db969[2].fillStyle = _0x198582 ? _0x198582 : _0x25bea6.grey;
    if (_0xc6ca02.uIFPJ(_0x5776b1, _0xc6ca02.HcgNp)) {
      _0x2db969[2].beginPath();
      if (_0x2db969[2][_0x11102b(936)]) {
        _0x2db969[2][_0x11102b(936)](_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a, _0x506676);
      } else {
        _0x2db969[2][_0x11102b(609)](_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a);
      }
      _0x2db969[2].fill();
    } else if (_0xc6ca02[_0x11102b(1549)](_0x5776b1, _0x11102b(2220))) {
      _0xf1e94e(_0x2e116d, _0xc6ca02[_0x11102b(501)](_0x71e9e2, _0x8ed24e / 2), _0xc6ca02.brSCK(_0x112cd2, _0x15ce1a / 2), _0x15ce1a, _0x2db969[2][_0x11102b(816)]);
    }
    if (_0x100ee1 && _0xc6ca02.lmOBd(_0x5378da, false) && _0x4bdf28 == _0x5378da || _0xc6ca02.HzuVR(_0x4bdf28, true)) {
      _0x2db969[2].globalAlpha = _0xbb69eb.clickables.clicked ? _0xc6ca02.mdUYB(0.35, _0x5c4cf7) : _0xc6ca02.bQFUS(0.25, _0x5c4cf7);
      _0x2db969[2].fillStyle = _0xbb69eb.clickables.clicked ? _0x25bea6.black : _0x25bea6.guiwhite;
      if (_0x5776b1 == "rect") {
        _0x2db969[2].beginPath();
        if (_0x2db969[2].roundRect) {
          _0x2db969[2].roundRect(_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a, _0x506676);
        } else {
          _0x2db969[2].rect(_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a);
        }
        _0x2db969[2].fill();
      }
    }
    _0x2db969[2].globalAlpha = _0x5c4cf7 * 0.25;
    _0x2db969[2].fillStyle = _0xaf8059 ? _0xaf8059 : _0x25bea6.black;
    if (_0x5776b1 == _0xc6ca02.HcgNp) {
      _0x2db969[2].beginPath();
      if (_0x2db969[2].roundRect) {
        _0x2db969[2].roundRect(_0x2e116d, _0x112cd2 + _0xc6ca02.XSbHk(_0x15ce1a, 0.5), _0x8ed24e, _0x15ce1a * 0.5, [0, 0, _0x506676, _0x506676]);
      } else {
        _0x2db969[2].rect(_0x2e116d, _0x112cd2 + _0x15ce1a * 0.6, _0x8ed24e, _0xc6ca02.xuPfJ(_0x15ce1a, 0.4));
      }
      _0x2db969[2].fill();
    }
    _0x2db969[2].restore();
    _0x2db969[2].globalAlpha = _0xc6ca02.ALziI(1, _0x5c4cf7);
    _0x2db969[2].strokeStyle = _0x42b2d1 ? _0x42b2d1 : _0x25bea6.black;
    _0x2db969[2].lineWidth = 2.75;
    if (_0xc6ca02.uIFPJ(_0x5776b1, _0xc6ca02.HcgNp)) {
      _0x2db969[2].beginPath();
      if (_0x2db969[2].roundRect) {
        _0x2db969[2].roundRect(_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a, _0x506676);
      } else {
        _0x2db969[2].rect(_0x2e116d, _0x112cd2, _0x8ed24e, _0x15ce1a);
      }
      _0x2db969[2].stroke();
    }
    if (_0x3a09f5) {
      _0xc6ca02.YueFf(_0x2e9c18, _0x3a09f5, _0x71e9e2, _0x112cd2 + _0x15ce1a * 0.5, _0x1d8779 ? _0x1d8779 : _0x15ce1a * 0.55, _0x25bea6.guiwhite, _0xc6ca02.JPzxs, true);
    }
  }
  const _0x3e6e39 = (() => {
    const _0x204df6 = {
      TDKuq: function (_0x36412b, _0x3da573) {
        return _0xc6ca02.udVZy(_0x36412b, _0x3da573);
      },
      ridRH: function (_0x36e5d5, _0x87c531) {
        return _0xc6ca02.oEwwT(_0x36e5d5, _0x87c531);
      },
      KhgSz: function (_0x3a5c28, _0x4d9936) {
        return _0xc6ca02.DmMlG(_0x3a5c28, _0x4d9936);
      },
      WIJar: function (_0x3f23ce, _0x3dc9ba) {
        return _0xc6ca02.SPIDx(_0x3f23ce, _0x3dc9ba);
      },
      SKDqm: function (_0x10b320, _0x329176) {
        return _0xc6ca02.IEOpp(_0x10b320, _0x329176);
      },
      TIDKv: function (_0x53e40d, _0x52d4d3) {
        return _0x53e40d + _0x52d4d3;
      },
      UFGjf: function (_0x1df874, _0x5a29e4) {
        return _0x1df874 * _0x5a29e4;
      },
      aGmDZ: function (_0x496f7c, _0x2ff8ff) {
        return _0xc6ca02.hgUQN(_0x496f7c, _0x2ff8ff);
      },
      NRETr: function (_0x4c3f05, _0x4bed14) {
        return _0x4c3f05 != _0x4bed14;
      },
      EYgmJ: function (_0x575557, _0x45ca0e) {
        return _0xc6ca02.hFUrj(_0x575557, _0x45ca0e);
      },
      RXCNU: function (_0x3aabd8, _0x4d9801) {
        return _0xc6ca02.FZBzo(_0x3aabd8, _0x4d9801);
      },
      hNbWi: function (_0x9cc7e0, _0x3d553a) {
        return _0x9cc7e0 > _0x3d553a;
      }
    };
    let _0x42ad8e = {};
    let _0x4cbbc2 = new Map();
    let _0x568aa5 = new Map();
    let _0x36b6a3 = new Map();
    let _0x1c8d31 = {
      x: 0,
      y: 0,
      z: -1
    };
    let _0x4af8b6 = {
      x: 0,
      y: 0,
      z: 0,
      w: -1
    };
    let _0x27e0e4 = _0x546fe6 => {
      if (_0x546fe6.z === 0) {
        return {
          x: _0x546fe6.x,
          y: _0x546fe6.y,
          z: _0x546fe6.z
        };
      }
      let _0x405637 = 1 / _0x204df6.TDKuq(_0x546fe6.z, _0x1c8d31.z);
      return {
        x: _0x546fe6.x * _0x405637,
        y: _0x204df6.ridRH(_0x546fe6.y, _0x405637),
        z: 0
      };
    };
    let _0x42d6ae = _0x149886 => {
      if (_0xc6ca02.HzuVR(_0x149886.w, 0)) {
        return _0xc6ca02[_0x13659a(1620)](_0x27e0e4, _0x149886);
      }
      let _0x1d55ff = _0xc6ca02.MmBjP(1, _0x149886.w - _0x4af8b6.w);
      return _0xc6ca02.aDisZ(_0x27e0e4, {
        x: _0xc6ca02.ehWGY(_0x149886.x, _0x1d55ff),
        y: _0xc6ca02.ofXFB(_0x149886.y, _0x1d55ff),
        z: _0x149886.z * _0x1d55ff,
        w: 0
      });
    };
    let _0x3325c2 = (_0xaf26c7, _0x242bed) => {
      const _0x3b0d55 = Math.cos(_0x242bed);
      const _0x50562b = Math.sin(_0x242bed);
      const _0x405d96 = _0xc6ca02.SvASp(_0xc6ca02.Mamso(_0xaf26c7.x, _0x3b0d55), _0xc6ca02.mdUYB(_0xaf26c7.z, _0x50562b));
      const _0x3b60ec = _0xc6ca02.XZIse(_0xc6ca02.dvRRk(-_0xaf26c7.x, _0x50562b), _0xaf26c7.z * _0x3b0d55);
      const _0x2131fd = _0xc6ca02.DuTKZ(_0xc6ca02.zGDaz(_0xaf26c7.y, _0x3b0d55), _0xc6ca02.Mamso(_0x3b60ec, _0x50562b));
      const _0xd77e6a = _0xaf26c7.y * _0x50562b + _0x3b60ec * _0x3b0d55;
      return {
        x: _0x405d96,
        y: _0x2131fd,
        z: _0x3b60ec
      };
    };
    let _0x5329ae = (_0x22ac06, _0x445912) => {
      const _0x3db8fb = Math.cos(_0x445912);
      const _0x43fcc7 = Math.sin(_0x445912);
      const _0x4c9878 = _0x22ac06.x * _0x3db8fb + _0xc6ca02.RkGCt(_0x22ac06.z, _0x43fcc7);
      const _0x4d85a3 = -_0x22ac06.x * _0x43fcc7 + _0xc6ca02.YSMYK(_0x22ac06.z, _0x3db8fb);
      const _0x29cbbf = _0xc6ca02.jUppy(_0xc6ca02.BehGR(_0x22ac06.y, _0x3db8fb), _0x4d85a3 * _0x43fcc7);
      const _0x1c1e63 = _0x22ac06.y * _0x43fcc7 + _0x4d85a3 * _0x3db8fb;
      const _0x42709c = _0xc6ca02.GFuTH(_0x29cbbf, _0x3db8fb) - _0xc6ca02.DMCer(_0x22ac06.w, _0x43fcc7);
      const _0x3455a1 = _0xc6ca02.unChd(_0xc6ca02.HRBLR(_0x29cbbf, _0x43fcc7), _0xc6ca02.xuPfJ(_0x22ac06.w, _0x3db8fb));
      const _0x1017c6 = _0x1c1e63 * _0x3db8fb - _0xc6ca02.UtpqC(_0x22ac06.w, _0x43fcc7);
      const _0x42d7e9 = _0xc6ca02.unChd(_0xc6ca02.cpCZa(_0x1c1e63, _0x43fcc7), _0x22ac06.w * _0x3db8fb);
      return {
        x: _0x4c9878,
        y: _0x42709c,
        z: _0x1017c6,
        w: _0x42d7e9
      };
    };
    let _0x512954 = (_0x4ed19b, _0x310b9c) => {
      let _0xc76419 = _0xc6ca02.Doywy(_0x310b9c.x, _0x4ed19b.x);
      let _0x456c57 = _0x310b9c.y - _0x4ed19b.y;
      let _0x5306b2 = _0x310b9c.z - _0x4ed19b.z;
      return _0xc6ca02.HRBLR(_0xc76419, _0xc76419) + _0xc6ca02.wXEHh(_0x456c57, _0x456c57) + _0xc6ca02.RbsMM(_0x5306b2, _0x5306b2);
    };
    let _0x60c51 = (_0x592ef5, _0xe410ae) => {
      let _0x1fc472 = _0x204df6.TDKuq(_0xe410ae.x, _0x592ef5.x);
      let _0x260355 = _0x204df6.KhgSz(_0xe410ae.y, _0x592ef5.y);
      let _0x377260 = _0x204df6.WIJar(_0xe410ae.z, _0x592ef5.z);
      let _0x404817 = _0xe410ae.w - _0x592ef5.w;
      return _0x204df6.SKDqm(_0x204df6.TIDKv(_0x1fc472 * _0x1fc472, _0x204df6.ridRH(_0x260355, _0x260355)), _0x204df6.UFGjf(_0x377260, _0x377260)) + _0x404817 * _0x404817;
    };
    let _0x345d29 = (_0x111d58, _0x4356cf, _0x7b0b3) => {
      let _0x241162 = 0;
      let _0x3e2139 = 0;
      let _0x28053b = 0;
      let _0xfa36e0 = 0;
      for (let _0x36ba7c = 0; _0xc6ca02.VsXtE(_0x36ba7c, _0x4356cf[_0x26a67(1878)]); ++_0x36ba7c) {
        _0x241162 += _0x111d58[_0x4356cf[_0x36ba7c]].z;
        _0x28053b += _0xc6ca02[_0x26a67(830)](_0x512954, _0x1c8d31, _0x111d58[_0x4356cf[_0x36ba7c]]);
      }
      for (let _0x38af22 = 0; _0xc6ca02[_0x26a67(817)](_0x38af22, _0x7b0b3[_0x26a67(1878)]); ++_0x38af22) {
        _0x3e2139 += _0x111d58[_0x7b0b3[_0x38af22]].z;
        _0xfa36e0 += _0xc6ca02.IMwJc(_0x512954, _0x1c8d31, _0x111d58[_0x7b0b3[_0x38af22]]);
      }
      _0x241162 /= _0x4356cf.length;
      _0x3e2139 /= _0x7b0b3.length;
      _0x28053b /= _0xc6ca02.ofXFB(_0x4356cf.length, _0x4356cf.length);
      _0xfa36e0 /= _0x7b0b3.length * _0x7b0b3.length;
      return _0xc6ca02.JGOZN(_0xc6ca02.BehGR(_0x3e2139 - _0x241162, 1000), _0xc6ca02.QjuTK(_0xfa36e0, _0x28053b));
    };
    let _0x4a73e0 = (_0x115f96, _0x34a0c9, _0x159b4e) => {
      let _0x126066 = 0;
      let _0x5eda53 = 0;
      let _0x313dd0 = 0;
      let _0x40e8e3 = 0;
      for (let _0x5914bd = 0; _0xc6ca02[_0x21a39a(817)](_0x5914bd, _0x34a0c9[_0x21a39a(1878)]); ++_0x5914bd) {
        _0x126066 += _0x115f96[_0x34a0c9[_0x5914bd]].w;
        _0x313dd0 += _0x60c51(_0x4af8b6, _0x115f96[_0x34a0c9[_0x5914bd]]);
      }
      for (let _0x1aafb7 = 0; _0xc6ca02.Crgsm(_0x1aafb7, _0x159b4e.length); ++_0x1aafb7) {
        _0x5eda53 += _0x115f96[_0x159b4e[_0x1aafb7]].w;
        _0x40e8e3 += _0xc6ca02[_0x21a39a(2238)](_0x60c51, _0x4af8b6, _0x115f96[_0x159b4e[_0x1aafb7]]);
      }
      _0x126066 /= _0x34a0c9.length;
      _0x5eda53 /= _0x159b4e.length;
      _0x313dd0 /= _0xc6ca02.LzCvS(_0x34a0c9.length, _0x34a0c9.length);
      _0x40e8e3 /= _0xc6ca02.xuPfJ(_0x159b4e.length, _0x159b4e.length);
      return _0xc6ca02.unChd(_0xc6ca02.RkGCt(_0xc6ca02.ZjJZL((_0x5eda53 - _0x126066) * 1000, _0x40e8e3 - _0x313dd0), 1000), _0x345d29(_0x115f96, _0x34a0c9, _0x159b4e));
    };
    let _0x2c4698 = (_0x1ad7ee, _0x519bfd, _0x340955, _0x1ac156, _0xb087f4, _0xe95fbe) => {
      if (_0xbb69eb.gameUpdate && _0x2f50a4.graphical.fancyAnimations && _0x204df6.aGmDZ(_0x519bfd, 1) && _0x204df6.NRETr(_0x1ad7ee, _0x3b9e8e)) {
        if (_0x2f50a4[_0xf64e95(1827)].optimizeMode) {
          if (_0xb087f4 > 0 || _0xe95fbe > 0 || _0x1ac156[_0xf64e95(2091)]) {
            return true;
          }
          return false;
        } else if (_0x204df6[_0xf64e95(1488)](_0x340955, 0) || _0x204df6[_0xf64e95(918)](_0xb087f4, 0) || _0x204df6.hNbWi(_0xe95fbe, 0) || _0x1ac156[_0xf64e95(2091)]) {
          return true;
        }
      }
      return false;
    };
    let _0x56de1f = (_0x51ad85, _0x23afd2, _0x53575a, _0x53144f, _0x168f98, _0x25965e = 0, _0x31dbfb, _0x2d553a, _0x52f062, _0x1b373e = false) => {
      const _0x104083 = {
        GHDGA: function (_0x3ea133, _0x12c942) {
          return _0x3ea133 || _0x12c942;
        },
        fXbXw: _0xc6ca02.dmyvo,
        VkYNp: function (_0x404812, _0x4a190b) {
          return _0x404812 + _0x4a190b;
        }
      };
      try {
        _0x51ad85.beginPath();
        if (_0x168f98 instanceof Array) {
          let _0x390bdf = Math[_0x50fc88(1647)](_0x25965e);
          let _0x337b44 = Math[_0x50fc88(1949)](_0x25965e);
          for (let [_0x40f29a, _0x21644b] of _0x168f98) {
            _0x51ad85.lineTo(_0xc6ca02[_0x50fc88(1742)](_0x23afd2, _0xc6ca02.RkOTX(_0x53144f, _0x40f29a * _0x390bdf - _0x21644b * _0x337b44)), _0xc6ca02[_0x50fc88(1061)](_0x53575a, _0x53144f * (_0x21644b * _0x390bdf + _0xc6ca02[_0x50fc88(584)](_0x40f29a, _0x337b44))));
          }
        } else {
          if (_0xc6ca02[_0x50fc88(579)](_0xc6ca02[_0x50fc88(890)], typeof _0x168f98)) {
            if (_0x168f98[_0x50fc88(1997)]("ring=")) {
              let _0x34f7c7 = _0xc6ca02[_0x50fc88(1620)](parseFloat, _0x168f98[_0x50fc88(1545)](5)) || 0.8;
              _0x51ad85[_0x50fc88(745)]();
              _0x51ad85[_0x50fc88(695)](_0x23afd2, _0x53575a);
              _0x51ad85[_0x50fc88(2203)](_0x25965e);
              _0x51ad85[_0x50fc88(612)]();
              _0x51ad85.arc(0, 0, _0x53144f, 0, Math.PI * 2, true);
              _0x51ad85.arc(0, 0, _0x53144f * _0x34f7c7, 0, _0xc6ca02[_0x50fc88(1071)](2, Math.PI), false);
              _0x51ad85.closePath();
              _0x51ad85[_0x50fc88(1741)] *= _0x2d553a ? 1 : 0.5;
              if (!_0x31dbfb) {
                _0x51ad85[_0x50fc88(651)]();
              }
              if (_0x2d553a) {
                _0x51ad85[_0x50fc88(1792)]();
              }
              _0x51ad85[_0x50fc88(2378)]();
              return;
            }
            if (_0x168f98[_0x50fc88(1997)](_0x50fc88(1926))) {
              let _0x289e69 = _0x42ad8e[_0x168f98];
              if (!_0x289e69) {
                const _0x9d5861 = _0x168f98.startsWith(_0xc6ca02[_0x50fc88(866)]);
                const _0x41245b = _0x168f98.startsWith(_0xc6ca02[_0x50fc88(825)]);
                const _0x34c1fd = _0x168f98[_0x50fc88(1997)](_0xc6ca02[_0x50fc88(1596)]);
                _0x289e69 = new Image();
                _0x289e69[_0x50fc88(1544)] = _0x9d5861 ? _0x50fc88(835)[_0x50fc88(1780)](_0x168f98[_0x50fc88(1545)](6)) : _0x41245b || _0x34c1fd ? ""[_0x50fc88(1780)](_0x34c1fd ? _0x168f98[_0x50fc88(1545)](6) : _0x168f98[_0x50fc88(1545)](7)) : _0xc6ca02[_0x50fc88(1329)];
                _0x289e69[_0x50fc88(844)] = () => {
                  _0x289e69.src = "img/missingno.png";
                };
                _0x42ad8e[_0x168f98] = _0x289e69;
              }
              _0x51ad85.translate(_0x23afd2, _0x53575a);
              _0x51ad85[_0x50fc88(2203)](_0x25965e);
              _0x51ad85[_0x50fc88(1031)] = _0x52f062;
              const _0x4e71a7 = _0x53144f / 1.09;
              _0x51ad85[_0x50fc88(1002)](_0x289e69, -_0x4e71a7, -_0x4e71a7, _0xc6ca02[_0x50fc88(2211)](_0x4e71a7, 2), _0x4e71a7 * 2);
              _0x51ad85[_0x50fc88(1031)] = true;
              _0x51ad85[_0x50fc88(2203)](-_0x25965e);
              _0x51ad85[_0x50fc88(695)](-_0x23afd2, -_0x53575a);
              return;
            }
            if (_0x168f98[_0x50fc88(1997)](_0xc6ca02[_0x50fc88(1669)])) {
              let _0x4d9fca = _0x4cbbc2[_0x50fc88(1376)](_0x168f98);
              if (!_0x4d9fca) {
                let _0x408504 = _0x168f98[_0x50fc88(1545)](3)[_0x50fc88(1860)]("/");
                let _0x2bb042 = _0x408504[0][_0x50fc88(1860)](",")[_0x50fc88(2380)](Number);
                if (_0x2bb042.length % 3 != 0) {
                  throw new Error(_0x50fc88(2360) + _0xc6ca02.JuOOZ(_0x2bb042.length, 3));
                }
                let _0xcca52c = Array(_0x2bb042[_0x50fc88(1878)] / 3);
                for (let _0x58ea41 = 0; _0xc6ca02[_0x50fc88(1522)](_0x58ea41, _0x2bb042[_0x50fc88(1878)]); _0x58ea41 += 3) {
                  _0xcca52c[_0xc6ca02[_0x50fc88(460)](_0x58ea41, 3)] = {
                    x: _0x2bb042[_0x58ea41],
                    y: _0x2bb042[_0x58ea41 + 1],
                    z: _0x2bb042[_0x58ea41 + 2]
                  };
                }
                let _0x56980e = _0x408504[1][_0x50fc88(1860)](";");
                let _0x3eaa41 = [];
                for (let _0x3ad6a9 = 0; _0x3ad6a9 < _0x56980e[_0x50fc88(1878)]; ++_0x3ad6a9) {
                  _0x3eaa41[_0x50fc88(1798)](_0x56980e[_0x3ad6a9][_0x50fc88(1860)](",")[_0x50fc88(2380)](Number));
                }
                let _0x45021b = null;
                if (_0x408504[3]) {
                  _0x45021b = _0x408504[3][_0x50fc88(1860)](",")[_0x50fc88(2380)](_0x5f153c => {
                    _0x5f153c = _0x104083.GHDGA(_0x5f153c, "").trim();
                    if (!_0x5f153c) {
                      return null;
                    }
                    try {
                      return _0x1ee804[_0x245f9c(565)](_0x5f153c[_0x245f9c(943)](" ") ? _0x5f153c : _0x5f153c + _0x104083.fXbXw);
                    } catch (_0x142f3c) {
                      return null;
                    }
                  });
                }
                _0x4d9fca = {
                  vertexes: _0xcca52c,
                  indices: _0x3eaa41,
                  multiplier: _0xc6ca02[_0x50fc88(704)](Number, _0x408504[2]),
                  faceColors: _0x45021b
                };
                _0x4cbbc2[_0x50fc88(1078)](_0x168f98, _0x4d9fca);
              }
              const _0x11c889 = _0x4d9fca.vertexes[_0x50fc88(2380)](_0x101551 => _0x3325c2(_0x101551, _0x25965e));
              const _0x1b3c95 = _0x4d9fca[_0x50fc88(900)][_0x50fc88(1545)]()[_0x50fc88(1531)]((_0x4f7d5a, _0x3d83a1) => _0x345d29(_0x11c889, _0x4f7d5a, _0x3d83a1));
              _0x51ad85.lineWidth /= 2;
              const _0x58d34b = _0x53144f * _0x4d9fca[_0x50fc88(1859)];
              const _0x1fc5ae = _0x51ad85.fillStyle;
              for (const _0x4c9a15 of _0x1b3c95) {
                if (_0x4d9fca[_0x50fc88(2084)]) {
                  const _0xb1b6aa = _0x4d9fca[_0x50fc88(900)][_0x50fc88(1361)](_0x4c9a15);
                  const _0x326a8b = _0xb1b6aa >= 0 ? _0x4d9fca[_0x50fc88(2084)][_0xb1b6aa] : null;
                  _0x51ad85[_0x50fc88(816)] = _0x326a8b || _0x1fc5ae;
                }
                _0x51ad85[_0x50fc88(612)]();
                for (let _0x1786cd = 0; _0x1786cd < _0x4c9a15[_0x50fc88(1878)]; ++_0x1786cd) {
                  const _0x2adfc0 = _0x27e0e4(_0x11c889[_0x4c9a15[_0x1786cd]]);
                  const _0x4c6378 = _0x27e0e4(_0x11c889[_0x4c9a15[_0xc6ca02[_0x50fc88(1119)](_0x1786cd, 1) % _0x4c9a15[_0x50fc88(1878)]]]);
                  _0x51ad85[_0x50fc88(994)](_0xc6ca02[_0x50fc88(1300)](_0x23afd2, _0xc6ca02[_0x50fc88(1757)](_0x2adfc0.x, _0x58d34b)), _0xc6ca02[_0x50fc88(1745)](_0x53575a, _0xc6ca02[_0x50fc88(1771)](_0x2adfc0.y, _0x58d34b)), _0x23afd2 + _0x4c6378.x * _0x58d34b, _0x53575a + _0xc6ca02[_0x50fc88(1586)](_0x4c6378.y, _0x58d34b));
                }
                _0x51ad85.closePath();
                _0x51ad85[_0x50fc88(1792)]();
                _0x51ad85[_0x50fc88(651)]();
              }
              if (_0x4d9fca.faceColors) {
                _0x51ad85.fillStyle = _0x1fc5ae;
              }
              return;
            }
            if (_0x168f98[_0x50fc88(1997)](_0x50fc88(674))) {
              let _0x60fc63 = _0x568aa5[_0x50fc88(1376)](_0x168f98);
              if (!_0x60fc63) {
                let _0x16eb9c = _0x168f98[_0x50fc88(1545)](3)[_0x50fc88(1860)]("/");
                let _0x4d2fc8 = _0x16eb9c[0].split(",").map(Number);
                if (_0xc6ca02[_0x50fc88(1382)](_0xc6ca02[_0x50fc88(1942)](_0x4d2fc8[_0x50fc88(1878)], 4), 0)) {
                  throw new Error(_0xc6ca02.AJQTT(_0xc6ca02[_0x50fc88(642)], _0xc6ca02.fvEZb(_0x4d2fc8.length, 4)));
                }
                let _0x4f70bd = Array(_0x4d2fc8.length / 4);
                for (let _0x3cba86 = 0; _0xc6ca02.iVVCe(_0x3cba86, _0x4d2fc8[_0x50fc88(1878)]); _0x3cba86 += 4) {
                  _0x4f70bd[_0xc6ca02.tLlan(_0x3cba86, 4)] = {
                    x: _0x4d2fc8[_0x3cba86],
                    y: _0x4d2fc8[_0x3cba86 + 1],
                    z: _0x4d2fc8[_0x3cba86 + 2],
                    w: _0x4d2fc8[_0xc6ca02[_0x50fc88(1682)](_0x3cba86, 3)]
                  };
                }
                let _0x853c01 = _0x16eb9c[1][_0x50fc88(1860)](";");
                let _0x5ae33b = [];
                for (let _0x37e8a6 = 0; _0x37e8a6 < _0x853c01[_0x50fc88(1878)]; ++_0x37e8a6) {
                  _0x5ae33b[_0x50fc88(1798)](_0x853c01[_0x37e8a6][_0x50fc88(1860)](",")[_0x50fc88(2380)](Number));
                }
                let _0x5d2ed5 = null;
                if (_0x16eb9c[3]) {
                  _0x5d2ed5 = _0x16eb9c[3][_0x50fc88(1860)](",").map(_0x26c21b => {
                    _0x26c21b = (_0x26c21b || "").trim();
                    if (!_0x26c21b) {
                      return null;
                    }
                    try {
                      return _0x1ee804[_0xa3087b(565)](_0x26c21b[_0xa3087b(943)](" ") ? _0x26c21b : _0x104083[_0xa3087b(907)](_0x26c21b, _0xa3087b(2016)));
                    } catch (_0x2007ed) {
                      return null;
                    }
                  });
                }
                _0x60fc63 = {
                  vertexes: _0x4f70bd,
                  indices: _0x5ae33b,
                  multiplier: _0xc6ca02.cOdST(Number, _0x16eb9c[2]),
                  faceColors: _0x5d2ed5
                };
                _0x568aa5.set(_0x168f98, _0x60fc63);
              }
              const _0x73a8f0 = _0x60fc63.vertexes[_0x50fc88(2380)](_0x230c80 => _0x5329ae(_0x230c80, _0x25965e));
              const _0x368daf = _0x60fc63[_0x50fc88(900)][_0x50fc88(1545)]()[_0x50fc88(1531)]((_0x1dd996, _0x29e2f9) => _0x4a73e0(_0x73a8f0, _0x1dd996, _0x29e2f9));
              _0x51ad85[_0x50fc88(1741)] /= 2;
              const _0x436d09 = _0x53144f * _0x60fc63.multiplier;
              const _0x1e5575 = _0x51ad85.fillStyle;
              for (const _0x45244f of _0x368daf) {
                if (_0x60fc63.faceColors) {
                  const _0x47d20e = _0x60fc63[_0x50fc88(900)][_0x50fc88(1361)](_0x45244f);
                  const _0x5d29ee = _0xc6ca02.CpTMR(_0x47d20e, 0) ? _0x60fc63[_0x50fc88(2084)][_0x47d20e] : null;
                  _0x51ad85[_0x50fc88(816)] = _0x5d29ee || _0x1e5575;
                }
                _0x51ad85[_0x50fc88(612)]();
                for (let _0x3df2d9 = 0; _0xc6ca02[_0x50fc88(492)](_0x3df2d9, _0x45244f.length); ++_0x3df2d9) {
                  const _0x49443c = _0xc6ca02[_0x50fc88(1084)](_0x42d6ae, _0x73a8f0[_0x45244f[_0x3df2d9]]);
                  const _0xa48eb7 = _0x42d6ae(_0x73a8f0[_0x45244f[_0xc6ca02.XZIse(_0x3df2d9, 1) % _0x45244f[_0x50fc88(1878)]]]);
                  _0x51ad85[_0x50fc88(994)](_0xc6ca02[_0x50fc88(1745)](_0x23afd2, _0xc6ca02.Vhveg(_0x49443c.x, _0x436d09)), _0xc6ca02[_0x50fc88(1645)](_0x53575a, _0xc6ca02[_0x50fc88(430)](_0x49443c.y, _0x436d09)), _0xc6ca02[_0x50fc88(1112)](_0x23afd2, _0xc6ca02.aQjUz(_0xa48eb7.x, _0x436d09)), _0x53575a + _0xc6ca02[_0x50fc88(1408)](_0xa48eb7.y, _0x436d09));
                }
                _0x51ad85[_0x50fc88(2064)]();
                _0x51ad85[_0x50fc88(1792)]();
                _0x51ad85[_0x50fc88(651)]();
              }
              if (_0x60fc63[_0x50fc88(2084)]) {
                _0x51ad85[_0x50fc88(816)] = _0x1e5575;
              }
              return;
            }
            let _0x47c53f = _0x36b6a3[_0x50fc88(1376)](_0x168f98);
            if (!_0x47c53f) {
              _0x47c53f = new Path2D(_0x168f98);
              _0x36b6a3[_0x50fc88(1078)](_0x168f98, _0x47c53f);
            }
            _0x51ad85.save();
            _0x51ad85[_0x50fc88(695)](_0x23afd2, _0x53575a);
            _0x51ad85.scale(_0x53144f, _0x53144f);
            _0x51ad85[_0x50fc88(1741)] /= _0x53144f;
            _0x51ad85[_0x50fc88(2203)](_0x25965e);
            _0x51ad85[_0x50fc88(1741)] *= _0x2d553a ? 1 : 0.5;
            if (!_0x31dbfb) {
              _0x51ad85[_0x50fc88(651)](_0x47c53f);
            }
            if (_0x2d553a) {
              _0x51ad85.fill(_0x47c53f);
            }
            _0x51ad85[_0x50fc88(2378)]();
            return;
          }
          _0x25965e += _0xc6ca02.ZxQUy(_0x168f98, 2) ? 0 : Math.PI / _0x168f98;
        }
        if (!_0x168f98) {
          let _0x43d5c6 = _0x51ad85[_0x50fc88(816)];
          let _0x286e95 = _0x51ad85[_0x50fc88(2195)];
          let _0x2ca146 = _0xc6ca02.WLWLb(_0x51ad85.globalAlpha, 1) ? 4 : 2;
          switch (_0x1b373e) {
            case true:
              _0x51ad85[_0x50fc88(1257)](_0x23afd2, _0x53575a, _0x53144f, 0, _0xc6ca02[_0x50fc88(1828)](2, Math.PI));
              _0x51ad85[_0x50fc88(816)] = _0x286e95;
              _0x51ad85[_0x50fc88(1741)] *= _0x2d553a ? 1 : 0.5;
              if (!_0x31dbfb) {
                _0x51ad85[_0x50fc88(651)]();
              }
              break;
            default:
              _0x51ad85[_0x50fc88(1257)](_0x23afd2, _0x53575a, _0xc6ca02[_0x50fc88(1300)](_0x53144f, _0x51ad85.lineWidth / _0x2ca146), 0, Math.PI * 2);
              _0x51ad85[_0x50fc88(816)] = _0x286e95;
              _0x51ad85[_0x50fc88(1741)] /= 2;
              if (!_0x31dbfb) {
                switch (_0x51ad85[_0x50fc88(790)]) {
                  case 1:
                    _0x51ad85[_0x50fc88(1792)]();
                    break;
                  default:
                    _0x51ad85[_0x50fc88(651)]();
                    break;
                }
              }
              break;
          }
          _0x51ad85[_0x50fc88(2064)]();
          _0x51ad85[_0x50fc88(612)]();
          _0x51ad85.fillStyle = _0x43d5c6;
          _0x51ad85[_0x50fc88(1257)](_0x23afd2, _0x53575a, _0xc6ca02[_0x50fc88(1946)](_0x53144f, _0x2d553a), 0, _0xc6ca02[_0x50fc88(868)](2, Math.PI));
          if (_0x2d553a) {
            _0x51ad85[_0x50fc88(1792)]();
          }
          _0x51ad85[_0x50fc88(2064)]();
          return;
        } else if (_0xc6ca02[_0x50fc88(1738)](0, _0x168f98)) {
          if (_0x2f50a4.graphical[_0x50fc88(1897)]) {
            _0x51ad85[_0x50fc88(470)] = _0xc6ca02[_0x50fc88(1028)];
          }
          _0x168f98 = -_0x168f98;
          _0x25965e += _0xc6ca02[_0x50fc88(2240)](_0xc6ca02[_0x50fc88(1895)](_0xc6ca02[_0x50fc88(1820)](_0x168f98, 1), Math.PI), 2);
          _0x168f98 = Math.floor(_0x168f98);
          let _0x20dac6 = 1 - _0xc6ca02[_0x50fc88(1609)](6, _0xc6ca02[_0x50fc88(2249)](_0x168f98, 2));
          _0x51ad85[_0x50fc88(1368)](_0x23afd2 + _0x53144f * Math.cos(_0x25965e), _0x53575a + _0x53144f * Math[_0x50fc88(1949)](_0x25965e));
          _0x51ad85[_0x50fc88(1741)] *= _0x2d553a ? 1 : 0.5;
          for (let _0x18b1e8 = 0; _0x18b1e8 < _0x168f98; _0x18b1e8++) {
            let _0x301bba = _0xc6ca02[_0x50fc88(1345)]((_0x18b1e8 + 0.5) / _0x168f98, 2) * Math.PI + _0x25965e;
            let _0x26250d = _0xc6ca02[_0x50fc88(595)](_0xc6ca02[_0x50fc88(513)](_0xc6ca02.tTcBs(_0x18b1e8, 1), _0x168f98), 2) * Math.PI + _0x25965e;
            let _0x3aa457 = _0x23afd2 + _0xc6ca02.pqAVU(_0x53144f * _0x20dac6, Math.cos(_0x301bba));
            let _0x21d5b1 = _0xc6ca02[_0x50fc88(649)](_0x53575a, _0xc6ca02.XBfzK(_0x53144f * _0x20dac6, Math.sin(_0x301bba)));
            let _0x393696 = _0x23afd2 + _0xc6ca02[_0x50fc88(1750)](_0x53144f, Math[_0x50fc88(1647)](_0x26250d));
            let _0x2ec3d9 = _0xc6ca02[_0x50fc88(1365)](_0x53575a, _0x53144f * Math[_0x50fc88(1949)](_0x26250d));
            if (_0x2f50a4.graphical[_0x50fc88(1523)]) {
              _0x51ad85[_0x50fc88(1978)](_0x3aa457, _0x21d5b1, _0x393696, _0x2ec3d9);
            } else {
              _0x51ad85[_0x50fc88(994)](_0x3aa457, _0x21d5b1);
              _0x51ad85.lineTo(_0x393696, _0x2ec3d9);
            }
          }
        } else if (_0xc6ca02[_0x50fc88(1093)](0, _0x168f98)) {
          _0x25965e += _0xc6ca02[_0x50fc88(930)](_0xc6ca02[_0x50fc88(1942)](_0x168f98, 1), Math.PI) * 2;
          _0x168f98 = Math[_0x50fc88(662)](_0x168f98);
          _0x51ad85[_0x50fc88(1741)] *= _0x2d553a ? 1 : 0.5;
          for (let _0x56f06a = 0; _0x56f06a < _0x168f98; _0x56f06a++) {
            let _0x590cf1 = _0xc6ca02[_0x50fc88(1112)](_0xc6ca02[_0x50fc88(2321)](_0xc6ca02[_0x50fc88(571)](_0x56f06a / _0x168f98, 2), Math.PI), _0x25965e);
            _0x51ad85[_0x50fc88(994)](_0x23afd2 + _0xc6ca02[_0x50fc88(2211)](_0x53144f, Math.cos(_0x590cf1)), _0xc6ca02[_0x50fc88(1742)](_0x53575a, _0xc6ca02[_0x50fc88(594)](_0x53144f, Math[_0x50fc88(1949)](_0x590cf1))));
          }
        }
        _0x51ad85.closePath();
        if (!_0x31dbfb) {
          _0x51ad85[_0x50fc88(651)]();
        }
        if (_0x2d553a) {
          _0x51ad85[_0x50fc88(1792)]();
        }
        _0x51ad85[_0x50fc88(470)] = _0xc6ca02[_0x50fc88(2181)];
      } catch (_0x1772d8) {
        _0xc6ca02[_0x50fc88(806)](_0x2a33f1);
        console[_0x50fc88(1507)](_0xc6ca02[_0x50fc88(1569)](_0xc6ca02[_0x50fc88(852)], _0x1772d8));
      }
    };
    let _0x43f8d4 = (_0x3ad613, _0x1fcd4c, _0x5ee0b0, _0x548a6b, _0x425307, _0x108fae, _0x2e9f9c, _0x53a086, _0x24e703, _0x5389cf, _0x8cbf5b, _0x5247f8) => {
      let _0x4ef0fd = _0xc6ca02.doKwl(_0x425307, _0x108fae > 0 ? _0x108fae : 1);
      let _0x36cce4 = _0x425307 * (_0x108fae > 0 ? 1 : -_0x108fae);
      let _0x3da6fb = Math.sin(_0x2e9f9c);
      let _0x33a085 = Math.cos(_0x2e9f9c);
      let _0x4fdf2f = _0x548a6b * 2 - _0x5247f8;
      let _0x58bbfe = _0xc6ca02.pqAVU(-_0x5247f8, _0x33a085) - _0xc6ca02.eQwHD(_0x36cce4, _0x3da6fb) + _0x1fcd4c;
      let _0x4c5e86 = _0xc6ca02.QttzF(_0xc6ca02.xSnEW(-_0x5247f8, _0x3da6fb) + _0xc6ca02.XiDUo(_0x36cce4, _0x33a085), _0x5ee0b0);
      let _0x1f03ba = _0xc6ca02.EscPq(_0xc6ca02.arYQq(_0x4fdf2f * _0x33a085, _0x4ef0fd * _0x3da6fb), _0x1fcd4c);
      let _0xf59ad5 = _0xc6ca02.tsUYl(_0xc6ca02.QXrtn(_0x4fdf2f * _0x3da6fb, _0xc6ca02.bKKcl(_0x4ef0fd, _0x33a085)), _0x5ee0b0);
      let _0x180017 = _0xc6ca02.bbtbj(_0xc6ca02.pqAVU(_0x4fdf2f, _0x33a085) - -_0x4ef0fd * _0x3da6fb, _0x1fcd4c);
      let _0x194519 = _0xc6ca02.unChd(_0x4fdf2f * _0x3da6fb + -_0x4ef0fd * _0x33a085, _0x5ee0b0);
      let _0x3efd6f = _0xc6ca02.brSCK(-_0x5247f8 * _0x33a085 - -_0x36cce4 * _0x3da6fb, _0x1fcd4c);
      let _0x1aa248 = _0xc6ca02.bbtbj(_0xc6ca02.dHAZs(-_0x5247f8, _0x3da6fb), -_0x36cce4 * _0x33a085) + _0x5ee0b0;
      _0x3ad613.globalAlpha = _0x5389cf;
      _0x3ad613.beginPath();
      _0x3ad613.moveTo(_0x58bbfe, _0x4c5e86);
      _0x3ad613.lineTo(_0x1f03ba, _0xf59ad5);
      _0x3ad613.lineTo(_0x180017, _0x194519);
      _0x3ad613.lineTo(_0x3efd6f, _0x1aa248);
      _0x3ad613.closePath();
      _0x3ad613.lineWidth *= _0x8cbf5b;
      let _0x3a3226 = _0x24e703 ? 1 : 0.5;
      _0x3ad613.lineWidth *= _0x3a3226;
      if (!_0x53a086) {
        _0x3ad613.stroke();
      }
      _0x3ad613.lineWidth /= _0x3a3226;
      if (_0x24e703) {
        _0x3ad613[_0x4d2587(1792)]();
      }
      _0x3ad613.globalAlpha = 1;
    };
    return (_0xc9bccf, _0x17827f, _0x16fe2d, _0x3e7bef, _0x337cbb, _0x408eac = 1, _0x20bcca = 1, _0x3482e3 = 1, _0x532db9 = 0, _0x1ba210 = false, _0x24f8ab = false, _0x4fd3e9 = false, _0x167005 = _0x3e7bef[_0x4d1ec(1948)], _0x5a1c18 = false) => {
      const _0x5856b5 = _0x4fd3e9 ? 1 : _0x167005.status.getFade();
      if (_0xc6ca02.ofksW(_0x5856b5, 0) || _0x408eac === 0) {
        return;
      }
      const _0x21dc80 = _0xc6ca02.QanDv(_0x5856b5, _0x408eac);
      if (!_0xbb69eb.gameUpdate && _0x21dc80 < 0.5) {
        return;
      }
      let _0x360b5c = _0x24f8ab || _0x2db969[1];
      let _0x487123 = _0x3e7bef._cachedMockupIndex;
      if (_0xc6ca02.sipIn(_0x487123, undefined)) {
        const _0x4e3993 = _0x3e7bef[_0x1cc1cf(978)];
        const _0x411f9b = _0x4e3993.indexOf("-");
        _0x487123 = _0xc6ca02[_0x1cc1cf(2156)](_0x411f9b, -1) ? +_0x4e3993 : +_0x4e3993.slice(0, _0x411f9b);
        _0x3e7bef._cachedMockupIndex = _0x487123;
      }
      const _0x22b182 = _0xbb69eb.mockups[_0x487123] || _0xbb69eb.missingno[0];
      const _0x3fb08d = _0xc6ca02.LeSjg(_0x4fd3e9, false) ? _0x3e7bef : _0x4fd3e9;
      const _0x10069b = _0x3e7bef.size;
      let _0x2e6e28 = _0x5a1c18 ? _0xc6ca02.ZLenR(_0x20bcca, _0x337cbb) * _0x5a1c18 : _0xc6ca02.qxmGe(_0xc6ca02.RbsMM(_0x20bcca, _0x337cbb), _0x10069b);
      if (_0xbb69eb.gameUpdate && _0xc6ca02.hFUrj(_0x5856b5, 1)) {
        _0x2e6e28 *= _0x2f50a4[_0x1cc1cf(1827)][_0x1cc1cf(847)] ? _0xc6ca02.ZjJZL(1, _0xc6ca02.ZrPbL(0.5, 1 - _0x5856b5)) : 1 - (1 - _0x5856b5) * 2;
        if (_0xc6ca02[_0x1cc1cf(1861)](_0x2e6e28, 0)) {
          _0x2e6e28 = _0x20bcca * _0x337cbb * _0x10069b;
        }
      }
      if (_0xc6ca02.dcCfj(_0x2e6e28, 0.1)) {
        return;
      }
      let _0xa14246;
      if (_0x3e7bef.isImage) {
        _0xa14246 = _0x3fb08d[_0x1cc1cf(1606)];
      } else {
        _0xa14246 = _0x22b182[_0x1cc1cf(1438)] ? _0x3fb08d[_0x1cc1cf(1606)][_0x1cc1cf(1780)](_0x22b182.props) : _0x3fb08d[_0x1cc1cf(1606)];
        if (_0x22b182.props) {
          _0xa14246[_0x1cc1cf(1531)]((_0x5c9185, _0x23e054) => _0x5c9185[_0x1cc1cf(2343)] - _0x23e054[_0x1cc1cf(2343)]);
        }
      }
      _0x3fb08d.guns.update();
      let _0x27ee43 = _0x17827f;
      let _0x19fe64 = _0x16fe2d;
      const _0x4a5071 = _0xc6ca02.XutRL(_0x2c4698, _0x24f8ab, _0x21dc80, _0x22b182.shape, _0x22b182.glow, _0x3fb08d.guns.length, _0xa14246.length);
      if (_0x4a5071) {
        _0x360b5c = _0x3b9e8e;
        const _0x3e51b3 = _0x22b182.position[_0x1cc1cf(2144)];
        const _0x29bb0f = _0x2e6e28 * _0x3e51b3 + _0x337cbb * 20 * _0x3e51b3;
        _0x360b5c.canvas[_0x1cc1cf(2205)] = _0x360b5c[_0x1cc1cf(2126)][_0x1cc1cf(648)] = _0x29bb0f;
        _0x27ee43 = _0xc6ca02[_0x1cc1cf(2132)](_0x360b5c.canvas[_0x1cc1cf(2205)] / 2, _0xc6ca02[_0x1cc1cf(2322)](_0x2e6e28 * _0x3e51b3 * _0x22b182[_0x1cc1cf(1537)][_0x1cc1cf(2281)].x * Math[_0x1cc1cf(1647)](_0x532db9), 4));
        _0x19fe64 = _0xc6ca02[_0x1cc1cf(1252)](_0x360b5c.canvas[_0x1cc1cf(648)] / 2, _0xc6ca02[_0x1cc1cf(488)](_0x2e6e28 * _0x3e51b3, _0x22b182[_0x1cc1cf(1537)][_0x1cc1cf(2281)].x) * Math[_0x1cc1cf(1949)](_0x532db9) / 4);
        _0x360b5c[_0x1cc1cf(695)](0.5, 0.5);
      } else if (_0x21dc80 < 0.5 && !_0x2f50a4[_0x1cc1cf(1827)][_0x1cc1cf(847)]) {
        return;
      }
      const _0x59eee4 = _0x2f50a4.graphical.sharpEdges;
      const _0x47db6c = _0x2f50a4.graphical.mininumBorderChunk;
      const _0x1ad379 = _0x2f50a4.graphical.borderChunk;
      const _0x5711f0 = _0x3482e3 * Math.max(_0x47db6c, _0x337cbb * _0x1ad379);
      _0x360b5c.lineCap = _0x59eee4 ? _0xc6ca02.acjQf : _0xc6ca02.SpaGn;
      _0x360b5c.lineJoin = _0x59eee4 ? "miter" : _0xc6ca02.SpaGn;
      _0x360b5c.lineWidth = _0x5711f0;
      const _0x933e48 = _0xc6ca02.RkGCt(_0x2e6e28 / _0x22b182.size, _0x22b182.realSize);
      for (let _0x1ff432 = 0; _0x1ff432 < _0xa14246.length; _0x1ff432++) {
        let _0x1aad3a = _0xa14246[_0x1ff432];
        if (_0x1aad3a.isProp) {
          _0x1aad3a = _0x244bdd[_0x1cc1cf(507)](_0x1aad3a);
        }
        if (_0x1aad3a[_0x1cc1cf(1554)] === undefined) {
          _0x1aad3a[_0x1cc1cf(1554)] = _0x1aad3a.facing;
        } else {
          _0x1aad3a[_0x1cc1cf(1554)] = _0x244bdd[_0x1cc1cf(1747)](_0x1aad3a[_0x1cc1cf(1554)], _0x1aad3a[_0x1cc1cf(1359)], 0.1, true);
        }
        _0x1aad3a[_0x1cc1cf(529)] = _0x3e7bef[_0x1cc1cf(529)];
        if (!_0x1aad3a[_0x1cc1cf(2343)]) {
          const _0x496696 = _0xc6ca02[_0x1cc1cf(1119)](_0x1aad3a[_0x1cc1cf(1320)], _0x1aad3a.angle) + _0x532db9;
          const _0xfdd631 = _0xc6ca02.cpCZa(_0x1aad3a.offset, _0x2e6e28);
          const _0x37acac = _0xc6ca02[_0x1cc1cf(1066)](_0x1aad3a.forceAngle, null) || _0x1aad3a.forceAngle === undefined ? _0x1aad3a[_0x1cc1cf(1994)] || _0x1ba210 ? _0x532db9 + _0x1aad3a[_0x1cc1cf(2247)] : _0x1aad3a[_0x1cc1cf(1554)] : _0x1aad3a[_0x1cc1cf(2247)];
          const _0x15e88e = Math[_0x1cc1cf(1647)](_0x496696);
          const _0x40e998 = Math.sin(_0x496696);
          _0x360b5c[_0x1cc1cf(1741)] = _0xc6ca02[_0x1cc1cf(583)](_0x5711f0, _0x1aad3a[_0x1cc1cf(2009)]);
          _0xc6ca02[_0x1cc1cf(1787)](_0x3e6e39, _0xc9bccf, _0x27ee43 + _0xc6ca02[_0x1cc1cf(988)](_0xfdd631, _0x15e88e), _0x19fe64 + _0xfdd631 * _0x40e998, _0x1aad3a, _0x337cbb, 1, _0xc6ca02.ghSOz(_0xc6ca02[_0x1cc1cf(731)](_0xc6ca02[_0x1cc1cf(2239)](_0x2e6e28, _0x337cbb), _0x1aad3a[_0x1cc1cf(2153)]), _0x1aad3a[_0x1cc1cf(2072)]), _0x3482e3, _0x37acac, _0x1ba210, _0x360b5c, _0x1aad3a, _0x167005);
        }
      }
      const _0x4e9efd = _0x3fb08d.guns.getPositions();
      const _0x39ad91 = _0x3fb08d.guns.getConfig();
      const _0x4c4e4c = _0x167005.status.getColor();
      const _0x1be5aa = _0x167005.status.getBlend();
      const _0x3075a0 = _0x3fb08d.guns;
      const _0x353df4 = _0x3075a0.length;
      const _0x1ff8d4 = Date.now();
      const _0x51a90a = _0xbb69eb.gameUpdate && _0x3e7bef.invuln !== 0 && _0xc6ca02.tzVHH(_0x1ff8d4 - _0x3e7bef.invuln, 200) < 100;
      for (let _0x3dc3f1 = 0; _0x3dc3f1 < 2; ++_0x3dc3f1) {
        for (let _0x2d1ba2 = 0; _0xc6ca02[_0x1cc1cf(492)](_0x2d1ba2, _0x353df4); ++_0x2d1ba2) {
          const _0x5c8b33 = _0x39ad91[_0x2d1ba2];
          if (_0xc6ca02[_0x1cc1cf(2156)](_0x3dc3f1, 0) && _0x5c8b33[_0x1cc1cf(1601)] || _0xc6ca02.HzuVR(_0x3dc3f1, 1) && !_0x5c8b33[_0x1cc1cf(1601)]) {
            continue;
          }
          _0x360b5c[_0x1cc1cf(1741)] = _0x5711f0;
          const _0x371840 = _0x5c8b33[_0x1cc1cf(2247)] + _0x532db9;
          const _0x8d11e8 = _0x5c8b33[_0x1cc1cf(1320)] + _0x371840;
          const _0x10e531 = Math.cos(_0x8d11e8);
          const _0x1f58e0 = Math[_0x1cc1cf(1949)](_0x8d11e8);
          const _0x30bac4 = _0xc6ca02.DbBHp(_0x5c8b33[_0x1cc1cf(1234)], _0x10e531);
          const _0x1f297a = _0x5c8b33[_0x1cc1cf(1234)] * _0x1f58e0;
          let _0x35b251 = _0x5c8b33[_0x1cc1cf(562)] == null ? _0x25bea6[_0x1cc1cf(916)] : _0x1ee804.modifyColor(_0x5c8b33[_0x1cc1cf(562)], _0xc9bccf);
          const _0x2626b8 = _0x5c8b33[_0x1cc1cf(909)] === undefined ? 1 : _0x5c8b33[_0x1cc1cf(909)];
          let _0x1b2b76 = _0x1ee804.mixColors(_0x35b251, _0x4c4e4c, _0x1be5aa);
          if (_0x51a90a) {
            _0x1b2b76 = _0x1ee804[_0x1cc1cf(2070)](_0x35b251, _0x1ee804.getColor(6), 0.3);
          }
          _0x1ee804[_0x1cc1cf(1516)](_0x360b5c, _0x1b2b76);
          _0xc6ca02[_0x1cc1cf(1425)](_0x43f8d4, _0x360b5c, _0x27ee43 + _0xc6ca02[_0x1cc1cf(780)](_0x2e6e28, _0x30bac4), _0xc6ca02[_0x1cc1cf(1506)](_0x19fe64, _0x2e6e28 * _0x1f297a), _0x2e6e28 * _0x5c8b33[_0x1cc1cf(1878)] / 2, _0xc6ca02.whHRj(_0x2e6e28, _0x5c8b33.width) / 2, _0x5c8b33[_0x1cc1cf(619)], _0x371840, _0x5c8b33[_0x1cc1cf(754)], _0x5c8b33[_0x1cc1cf(510)], _0x2626b8, _0x5c8b33[_0x1cc1cf(2009)], _0x2e6e28 * _0x4e9efd[_0x2d1ba2]);
        }
        if (_0xc6ca02[_0x1cc1cf(1749)](_0x3dc3f1, 0)) {
          _0x360b5c[_0x1cc1cf(790)] = !_0x4a5071 && _0xc6ca02[_0x1cc1cf(1315)](_0x21dc80, 1) && _0x2f50a4[_0x1cc1cf(1827)][_0x1cc1cf(847)] ? _0x21dc80 : 1;
          _0x360b5c[_0x1cc1cf(1741)] = _0x5711f0 * _0x22b182[_0x1cc1cf(2009)];
          let _0x3bd655 = _0x1ee804[_0x1cc1cf(2070)](_0x1ee804[_0x1cc1cf(565)](_0x3e7bef[_0x1cc1cf(562)], _0xc9bccf), _0x4c4e4c, _0x1be5aa);
          if (_0x51a90a) {
            _0x3bd655 = _0x1ee804[_0x1cc1cf(2070)](_0x1ee804[_0x1cc1cf(565)](_0x3e7bef[_0x1cc1cf(562)], _0xc9bccf), _0x1ee804[_0x1cc1cf(1414)](6), 0.3);
          }
          _0x1ee804[_0x1cc1cf(1516)](_0x360b5c, _0x3bd655);
          const _0x21b7ec = _0x22b182[_0x1cc1cf(1688)];
          const _0x516284 = _0x21b7ec[_0x1cc1cf(2091)];
          if (_0xc6ca02[_0x1cc1cf(1006)](_0x516284, 0)) {
            _0x360b5c[_0x1cc1cf(2164)] = _0x21b7ec[_0x1cc1cf(562)] != null ? _0x1ee804.modifyColor(_0x21b7ec.color) : _0x1ee804[_0x1cc1cf(2070)](_0x1ee804[_0x1cc1cf(565)](_0x3e7bef.color), _0x4c4e4c, 0);
            const _0x5920c2 = _0x516284 * _0x933e48;
            _0x360b5c[_0x1cc1cf(556)] = _0x5920c2;
            _0x360b5c[_0x1cc1cf(1970)] = 0;
            _0x360b5c[_0x1cc1cf(1218)] = 0;
            _0x360b5c[_0x1cc1cf(790)] = _0x21b7ec[_0x1cc1cf(909)];
            const _0xd78333 = _0x21b7ec[_0x1cc1cf(1887)];
            const _0x1df64a = _0x22b182[_0x1cc1cf(2210)];
            for (let _0x401881 = 0; _0xc6ca02[_0x1cc1cf(791)](_0x401881, _0xd78333); ++_0x401881) {
              _0xc6ca02[_0x1cc1cf(1369)](_0x56de1f, _0x360b5c, _0x27ee43, _0x19fe64, _0x933e48, _0x1df64a, _0x532db9, true, _0x22b182.drawFill, false, true);
            }
            _0x360b5c[_0x1cc1cf(790)] = 1;
          }
          if (_0xc6ca02.RCroQ(_0x516284, 0)) {
            _0x360b5c.shadowBlur = 0;
            _0x360b5c[_0x1cc1cf(1970)] = 0;
            _0x360b5c[_0x1cc1cf(1218)] = 0;
          }
          _0xc6ca02[_0x1cc1cf(1857)](_0x56de1f, _0x360b5c, _0x27ee43, _0x19fe64, _0x933e48, _0x22b182[_0x1cc1cf(2210)], _0x532db9, _0x3e7bef[_0x1cc1cf(2167)] ? _0x3e7bef.borderless : _0x22b182[_0x1cc1cf(754)], _0x3e7bef[_0x1cc1cf(2167)] ? _0x3e7bef[_0x1cc1cf(510)] : _0x22b182[_0x1cc1cf(510)], _0x22b182[_0x1cc1cf(1033)]);
        }
      }
      for (let _0x2d4548 = 0; _0x2d4548 < _0xa14246.length; _0x2d4548++) {
        let _0x20d86b = _0xa14246[_0x2d4548];
        if (_0x20d86b[_0x1cc1cf(2167)]) {
          _0x20d86b = _0x244bdd.requestEntityImage(_0x20d86b);
        }
        if (_0xc6ca02.ofksW(_0x20d86b[_0x1cc1cf(1554)], undefined)) {
          _0x20d86b[_0x1cc1cf(1554)] = _0x20d86b.facing;
        } else {
          _0x20d86b[_0x1cc1cf(1554)] = _0x244bdd[_0x1cc1cf(1747)](_0x20d86b.lerpedFacing, _0x20d86b.facing, 0.1, true);
        }
        _0x20d86b[_0x1cc1cf(529)] = _0x3e7bef.invuln;
        if (_0x20d86b[_0x1cc1cf(2343)]) {
          const _0x3a343a = _0xc6ca02[_0x1cc1cf(683)](_0x20d86b[_0x1cc1cf(1320)], _0x20d86b[_0x1cc1cf(2247)]) + _0x532db9;
          const _0x27e63e = _0xc6ca02[_0x1cc1cf(2037)](_0x20d86b[_0x1cc1cf(1234)], _0x2e6e28);
          const _0x3153ce = _0xc6ca02[_0x1cc1cf(477)](_0x20d86b[_0x1cc1cf(1967)], null) || _0xc6ca02.JvrAc(_0x20d86b[_0x1cc1cf(1967)], undefined) ? _0x20d86b[_0x1cc1cf(1994)] || _0x1ba210 ? _0xc6ca02[_0x1cc1cf(683)](_0x532db9, _0x20d86b.angle) : _0x20d86b.lerpedFacing : _0x20d86b.angle;
          const _0x144e42 = Math[_0x1cc1cf(1647)](_0x3a343a);
          const _0x338159 = Math[_0x1cc1cf(1949)](_0x3a343a);
          _0x360b5c[_0x1cc1cf(1741)] = _0x5711f0 * _0x20d86b[_0x1cc1cf(2009)];
          _0xc6ca02[_0x1cc1cf(1787)](_0x3e6e39, _0xc9bccf, _0x27ee43 + _0x27e63e * _0x144e42, _0xc6ca02.jlZRz(_0x19fe64, _0xc6ca02[_0x1cc1cf(1501)](_0x27e63e, _0x338159)), _0x20d86b, _0x337cbb, 1, _0xc6ca02.BrFqK(_0xc6ca02[_0x1cc1cf(1609)](_0x2e6e28 / _0x337cbb, _0x20d86b[_0x1cc1cf(2153)]), _0x20d86b[_0x1cc1cf(2072)]), _0x3482e3, _0x3153ce, _0x1ba210, _0x360b5c, _0x20d86b, _0x167005);
        }
      }
      if (!_0x24f8ab && _0xc6ca02.vgIgX(_0x360b5c, _0x2db969[1]) && _0x360b5c.canvas.width > 0 && _0xc6ca02.lUtqT(_0x360b5c.canvas.height, 0)) {
        const _0x515c46 = _0xc6ca02.cMquw[_0x1cc1cf(1860)]("|");
        let _0x1d9e97 = 0;
        while (true) {
          switch (_0x515c46[_0x1d9e97++]) {
            case "0":
              _0x2db969[1][_0x1cc1cf(1031)] = true;
              continue;
            case "1":
              _0x2db969[1][_0x1cc1cf(1002)](_0x360b5c.canvas, _0x17827f - _0x27ee43, _0xc6ca02.pPpgH(_0x16fe2d, _0x19fe64));
              continue;
            case "2":
              _0x2db969[1].save();
              continue;
            case "3":
              _0x2db969[1][_0x1cc1cf(790)] = _0x21dc80;
              continue;
            case "4":
              _0x2db969[1].restore();
              continue;
          }
          break;
        }
      }
      if (_0x59eee4) {
        _0x360b5c.lineCap = "round";
        _0x360b5c.lineJoin = _0xc6ca02.SpaGn;
      }
    };
  })();
  function _0x19599e(_0x2e5d7c) {
    const _0x3a4fcd = [10, 11, 12, 15, 13, 2, 14, 4, 5, 1, 0, 3];
    return _0x3a4fcd[_0x2e5d7c % _0x3a4fcd.length].toString();
  }
  function _0x45f24b(_0x51dc45, _0xacea72, _0x44fd9c = 0.5) {
    if (_0xc6ca02.mWnPH(0, _0x44fd9c)) {
      return _0x51dc45;
    }
    if (_0x44fd9c >= 1) {
      return _0xacea72;
    }
    let _0x11d8ea = _0xc6ca02.TvzME(1, _0x44fd9c);
    _0x51dc45 = _0xc6ca02.IFBEq(parseInt, _0x51dc45.slice(1, 7), 16);
    _0xacea72 = _0xc6ca02.SLOPM(parseInt, _0xacea72.slice(1, 7), 16);
    return "#" + _0xc6ca02.wghgK(_0xc6ca02.wghgK(_0xc6ca02.brSCK((_0x51dc45 & 16711680) * _0x11d8ea, _0xc6ca02.sLwEb(_0xc6ca02.DsHsI(_0xacea72, 16711680), _0x44fd9c)) & 16711680, _0xc6ca02.MlXyo((_0x51dc45 & 65280) * _0x11d8ea, _0xc6ca02.DsHsI(_0xacea72, 65280) * _0x44fd9c) & 65280), _0xc6ca02.XwujR(_0xc6ca02.DsHsI(_0x51dc45, 255) * _0x11d8ea, (_0xacea72 & 255) * _0x44fd9c) & 255).toString(16).padStart(6, "0");
  }
  function _0x79f6c9(_0x5b0caa) {
    let _0xd28510 = _0x1ee804.getColor(_0xc6ca02.ouocH(_0xc6ca02.tzVHH(_0x5b0caa, 9), 10));
    if (_0xc6ca02.vFhyf(9, _0x5b0caa)) {
      _0xd28510 = _0xc6ca02.YbeLM(_0x45f24b, _0xd28510, _0x1ee804.getColor((_0x5b0caa + Math.floor(_0x5b0caa / 9)) % 9 + 10));
    }
    return _0xd28510;
  }
  function _0x155646(_0x3a2311, _0x1d7193, _0xd7a1f6, _0x7e0666, _0x2ca8ea, _0x3b0cdf, _0x4187bb, _0x2de342, _0x50cbec, _0x71b1e5, _0x4f0933 = false, _0x44d384 = 1) {
    let _0x2371e8 = _0xc6ca02.EXnLn(typeof _0x3a2311, _0xc6ca02.PIqLU) ? _0x3a2311 : _0x244bdd.getEntityImageFromMockup(_0x3a2311, _0x4ede5a.color);
    let _0x49c78a = _0x2371e8.position;
    let _0x5d892b = _0xc6ca02.fvEZb(_0xc6ca02.aHFCD(_0xc6ca02.rhHKe(0.58, _0x7e0666), _0x44d384), _0x49c78a.axis);
    let _0x571669 = _0x1d7193 + _0xc6ca02.ofXFB(0.5, _0x7e0666);
    let _0x5c2e5d = _0xc6ca02.aRYlU(_0xd7a1f6, _0x2ca8ea * 0.45);
    let _0x5dd047 = _0x2371e8.color;
    let _0x5c3863 = _0xc6ca02.udVZy(_0x49c78a.middle.x * Math.cos(_0x4187bb), _0xc6ca02.bQFUS(_0x49c78a.middle.y, Math.sin(_0x4187bb)));
    let _0xc2a612 = _0xc6ca02.GckUi(_0x49c78a.middle.x, Math.sin(_0x4187bb)) + _0x49c78a.middle.y * Math.cos(_0x4187bb);
    _0x571669 -= _0xc6ca02.xSnEW(_0x5d892b, _0x5c3863);
    _0x5c2e5d -= _0x5d892b * _0xc2a612;
    let _0x42ec6e = 8;
    let _0x2de343 = new Path2D();
    if (_0x2de343.roundRect) {
      _0x2de343.roundRect(_0x1d7193, _0xd7a1f6, _0x7e0666, _0x2ca8ea, _0x42ec6e);
    } else {
      _0x2de343.moveTo(_0xc6ca02.srwzK(_0x1d7193, _0x42ec6e), _0xd7a1f6);
      _0x2de343.arcTo(_0xc6ca02.AwWYf(_0x1d7193, _0x7e0666), _0xd7a1f6, _0xc6ca02.BcUWz(_0x1d7193, _0x7e0666), _0xd7a1f6 + _0x2ca8ea, _0x42ec6e);
      _0x2de343.arcTo(_0xc6ca02.RGUDA(_0x1d7193, _0x7e0666), _0xc6ca02.mCRRJ(_0xd7a1f6, _0x2ca8ea), _0x1d7193, _0xd7a1f6 + _0x2ca8ea, _0x42ec6e);
      _0x2de343.arcTo(_0x1d7193, _0xc6ca02.rAVzA(_0xd7a1f6, _0x2ca8ea), _0x1d7193, _0xd7a1f6, _0x42ec6e);
      _0x2de343.arcTo(_0x1d7193, _0xd7a1f6, _0x1d7193 + _0x7e0666, _0xd7a1f6, _0x42ec6e);
      _0x2de343.closePath();
    }
    _0x2db969[2].save();
    _0x2db969[2].clip(_0x2de343);
    _0x2db969[2].globalAlpha = _0x2de342;
    _0x2db969[2].fillStyle = _0x2371e8.upgradeColor != null ? _0x1ee804.modifyColor(_0x2371e8.upgradeColor) : _0x1ee804.getColor(_0x2f50a4.graphical.oldUIStyle ? _0xc6ca02.uMAAN(_0x79f6c9, _0x50cbec) : _0xc6ca02.DfUFq(_0x19599e, _0x50cbec));
    _0x2db969[2].fill(_0x2de343);
    if (_0x4f0933) {
      _0x2db969[2].globalAlpha = _0xbb69eb.clickables.clicked ? 0.3 : 0.15;
      _0x2db969[2].fillStyle = _0xbb69eb.clickables.clicked ? _0x25bea6.black : _0x25bea6.guiwhite;
      _0x2db969[2].fill(_0x2de343);
    }
    _0x2db969[2].globalAlpha = _0x2de342 * 0.9;
    _0x2db969[2].fillStyle = _0xc6ca02.zaQKo;
    _0x2db969[2].fillRect(_0x1d7193, _0xd7a1f6 + _0x2ca8ea * 0.775, _0x7e0666, _0xc6ca02.kaFkJ(_0x2ca8ea, 0.225));
    _0x2db969[2].globalAlpha = 1;
    _0x3e6e39(_0x5dd047, _0x571669, _0x5c2e5d, _0x2371e8, 1, 1, _0xc6ca02.kgrrk(_0x5d892b, _0x2371e8.size), _0x3b0cdf, _0x4187bb, true, _0x2db969[2]);
    _0x2db969[2].restore();
    _0x2db969[2].save();
    _0x2db969[2].strokeStyle = _0x25bea6.black;
    _0x2db969[2].lineWidth = _0x3b0cdf * 2.5;
    _0x2db969[2].stroke(_0x2de343);
    _0x2db969[2].restore();
    _0xc6ca02.cVfQs(_0x2e9c18, _0x2371e8.upgradeName ?? _0x2371e8.name, _0xc6ca02.AJQTT(_0x1d7193, _0xc6ca02.YXfkn(_0x7e0666, 2)), _0xc6ca02.sVRRO(_0xd7a1f6, _0xc6ca02.BiDcA(_0x2ca8ea, 0.885)), _0xc6ca02.jLrWs(_0x2ca8ea, 10.5), _0x25bea6.guiwhite, _0xc6ca02.JPzxs, true);
    if (_0x71b1e5) {
      _0x2e9c18(`[${_0x71b1e5}]`, _0xc6ca02.IiPks(_0xc6ca02.lqJeB(_0x1d7193, _0x7e0666), 7), _0xd7a1f6 + _0x2ca8ea * 0.15, _0x2ca8ea / 12.5, _0x25bea6.vlgrey, _0xc6ca02.mZRJF);
    }
  }
  const _0x2a472d = function () {
    const _0x4b168c = Math.sqrt(3);
    let _0x4c62b0 = [];
    for (let _0x3b4367 = 0; _0xc6ca02[_0x149470(626)](_0x3b4367, _0xc6ca02.GyENh(Math.PI, 2)); _0x3b4367 += _0xc6ca02[_0x149470(607)](Math.PI, 3)) {
      _0x4c62b0[_0x149470(1798)]([_0xc6ca02[_0x149470(2239)](Math[_0x149470(1949)](_0x3b4367), _0x4b168c), _0xc6ca02.tWVgm(Math[_0x149470(1647)](_0x3b4367), _0x4b168c)]);
    }
    return _0x4c62b0;
  }();
  function _0xe82ea9(_0x1311f5, _0x271556, _0x3c4a10) {
    _0x2db969[0].moveTo(_0xc6ca02.qsXQI(_0x1311f5, _0xc6ca02.whHRj(_0x3c4a10, _0x2a472d[0][0])), _0xc6ca02.Kpftx(_0x271556, _0x3c4a10 * _0x2a472d[0][1]));
    for (let _0x38b83d = 1; _0x38b83d < 6; _0x38b83d++) {
      _0x2db969[0][_0x258695(994)](_0xc6ca02[_0x258695(437)](_0x1311f5, _0xc6ca02[_0x258695(613)](_0x3c4a10, _0x2a472d[_0x38b83d][0])), _0x271556 + _0xc6ca02.GckUi(_0x3c4a10, _0x2a472d[_0x38b83d][1]));
    }
    _0x2db969[0].closePath();
  }
  function _0xb24f8b(_0x216555, _0x28e3e3, _0x5c3144, _0x187738) {
    _0xc6ca02.UVXvp(_0x3602db, _0x25bea6.white, 1, _0x2db969[0]);
    _0xc6ca02.wTGFs(_0x3602db, _0x25bea6.guiblack, 0.125, _0x2db969[0]);
    let _0x493584 = _0xbb69eb.gameWidth = _0xbb69eb.player.roomAnim.x.get(_0x187738);
    let _0x20b4d2 = _0xbb69eb.gameHeight = _0xbb69eb.player.roomAnim.y.get(_0x187738);
    _0x2db969[0].globalAlpha = 1;
    _0x2db969[0].fillStyle = _0x25bea6.white;
    let _0x2a029d = _0xc6ca02.TvzME(_0xc6ca02.XkJzQ(-_0x216555, _0xbb69eb.screenWidth / 2), _0x5c3144 * _0x493584 / 2);
    let _0x69bb80 = _0xc6ca02.FBCNw(-_0x28e3e3 + _0xc6ca02.XOQlN(_0xbb69eb.screenHeight, 2), _0x5c3144 * _0x20b4d2 / 2);
    let _0x5f2939 = _0x5c3144 * _0x493584;
    let _0x1485df = _0xc6ca02.YdqQF(_0x5c3144, _0x20b4d2);
    if (_0xbb69eb.advanced.roundArena) {
      _0x2db969[0].save();
      _0x2db969[0].beginPath();
      _0x2db969[0].arc(-_0x216555 + _0xc6ca02.qDLrB(_0xbb69eb.screenWidth, 2), -_0x28e3e3 + _0xc6ca02.iligK(_0xbb69eb.screenHeight, 2), _0xc6ca02.rvoZI(_0xc6ca02.YwdyL(_0x5c3144, _0x493584), 2), 0, Math.PI * 2);
      _0x2db969[0].clip();
    }
    _0x2db969[0].fillRect(_0x2a029d, _0x69bb80, _0x5f2939, _0x1485df);
    if (_0xbb69eb.roomSetup.length) {
      let _0x361eec = _0xbb69eb[_0x5b3338(1174)][0][_0x5b3338(1878)];
      let _0x2bc5b6 = _0xbb69eb[_0x5b3338(1174)].length;
      for (let _0x3f79cf = 0; _0x3f79cf < _0x2bc5b6; _0x3f79cf++) {
        let _0x34d045 = _0xbb69eb[_0x5b3338(1174)][_0x3f79cf];
        for (let _0x2731c3 = 0; _0x2731c3 < _0x361eec; _0x2731c3++) {
          let _0x1765f4 = _0x34d045[_0x2731c3];
          let _0x377632 = _0xc6ca02[_0x5b3338(2269)](_0xc6ca02[_0x5b3338(1223)](_0x5c3144 * _0x2731c3 * _0x493584 / _0x361eec, _0x216555), _0xbb69eb.screenWidth / 2) - _0x5c3144 * _0x493584 / 2;
          let _0x3597d7 = _0xc6ca02[_0x5b3338(2083)](_0xc6ca02[_0x5b3338(1158)](_0xc6ca02[_0x5b3338(1431)](_0xc6ca02[_0x5b3338(723)](_0xc6ca02[_0x5b3338(1152)](_0x5c3144, _0x3f79cf), _0x20b4d2), _0x2bc5b6), _0x28e3e3), _0xc6ca02[_0x5b3338(624)](_0xbb69eb[_0x5b3338(836)], 2)) - _0xc6ca02[_0x5b3338(1785)](_0x5c3144 * _0x20b4d2, 2);
          let _0x3eeb00 = _0xc6ca02[_0x5b3338(1169)](_0xc6ca02[_0x5b3338(1099)](_0xc6ca02[_0x5b3338(687)](_0x5c3144, _0xc6ca02.jlZRz(_0x2731c3, 1)) * _0x493584 / _0x361eec, _0x216555) + _0xc6ca02[_0x5b3338(1048)](_0xbb69eb[_0x5b3338(834)], 2), _0xc6ca02.kehAa(_0x5c3144 * _0x493584, 2));
          let _0x4d7d9d = _0xc6ca02.USKFr(_0xc6ca02[_0x5b3338(657)](_0x5c3144, _0x3f79cf + 1) * _0x20b4d2 / _0x2bc5b6 - _0x28e3e3, _0xc6ca02[_0x5b3338(1547)](_0xbb69eb.screenHeight, 2)) - _0xc6ca02[_0x5b3338(1037)](_0x5c3144, _0x20b4d2) / 2;
          if (_0x1765f4[_0x5b3338(498)] && _0x1765f4[_0x5b3338(1049)] && _0x1765f4.renderImage[_0x5b3338(1198)]) {
            _0x2db969[0][_0x5b3338(790)] = 1;
            _0x2db969[0][_0x5b3338(1002)](_0x1765f4.renderImage, _0x377632, _0x3597d7, _0xc6ca02[_0x5b3338(2022)](_0x3eeb00, _0x377632), _0x4d7d9d - _0x3597d7);
          }
          _0x2db969[0][_0x5b3338(790)] = 0.3;
          if (_0xc6ca02[_0x5b3338(1842)](_0x1765f4[_0x5b3338(562)], _0xc6ca02[_0x5b3338(758)])) {
            _0x1765f4[_0x5b3338(562)] = _0x5b3338(999);
          }
          let _0x2fa477 = _0x1ee804[_0x5b3338(1414)](_0x1765f4.color, true);
          if (_0xc6ca02.ZThdB(_0x2fa477, _0x25bea6.arenacolor)) {
            _0x2db969[0][_0x5b3338(816)] = _0x2fa477;
            _0x2db969[0][_0x5b3338(454)](_0x377632, _0x3597d7, _0x3eeb00 - _0x377632, _0x4d7d9d - _0x3597d7);
          }
        }
      }
    }
    if (_0xbb69eb.advanced.roundArena || _0x2f50a4.graphical.hexaGrid) {
      _0x2db969[0].restore();
    }
    let _0x1c84cd = _0xc6ca02.lftXD(30, _0x5c3144);
    if (_0x2f50a4.graphical.showGrid && _0x1c84cd > 2.5) {
      _0x2db969[0][_0x5b3338(745)]();
      _0x2db969[0].lineWidth = _0xc6ca02.sLwEb(_0x2f50a4[_0x5b3338(1827)].gridDrawSize, _0x5c3144);
      _0x2db969[0][_0x5b3338(2195)] = _0x25bea6[_0x5b3338(2174)];
      _0x2db969[0][_0x5b3338(790)] = 0.04;
      _0x2db969[0][_0x5b3338(612)]();
      _0x1c84cd *= _0x2f50a4[_0x5b3338(1827)][_0x5b3338(2333)];
      if (_0x2f50a4[_0x5b3338(1827)][_0x5b3338(2158)]) {
        let _0x1e9ac4 = _0xc6ca02[_0x5b3338(2239)](_0x1c84cd * 2, 1.1525);
        for (let _0x53a488 = _0xc6ca02[_0x5b3338(797)](_0xc6ca02[_0x5b3338(760)](_0xbb69eb.screenWidth / 2, _0x216555) % _0x1c84cd, _0x1c84cd / 2); _0xc6ca02[_0x5b3338(817)](_0x53a488, _0xbb69eb[_0x5b3338(834)]); _0x53a488 += _0x1c84cd) {
          for (let _0x2a8d10 = _0xc6ca02[_0x5b3338(1184)](_0xc6ca02.yGfzF(_0xc6ca02[_0x5b3338(2239)](_0xbb69eb[_0x5b3338(836)], 2) - _0x28e3e3, _0x1e9ac4), _0x1e9ac4); _0xc6ca02[_0x5b3338(1097)](_0x2a8d10, _0xbb69eb[_0x5b3338(836)] + _0x1e9ac4); _0x2a8d10 += _0x1e9ac4) {
            _0xc6ca02.UVXvp(_0xe82ea9, _0x53a488, _0x2a8d10, _0x1c84cd);
          }
          for (let _0x1c99ba = _0xc6ca02[_0x5b3338(2132)](_0xc6ca02[_0x5b3338(1942)](_0xc6ca02[_0x5b3338(1104)](_0xc6ca02[_0x5b3338(1048)](_0xbb69eb[_0x5b3338(836)], 2), _0x28e3e3), _0x1e9ac4), _0xc6ca02.mBCwE(_0x1e9ac4, 2)); _0xc6ca02[_0x5b3338(791)](_0x1c99ba, _0xbb69eb[_0x5b3338(836)] + _0x1e9ac4); _0x1c99ba += _0x1e9ac4) {
            _0xc6ca02[_0x5b3338(1568)](_0xe82ea9, _0xc6ca02[_0x5b3338(1695)](_0x53a488, _0xc6ca02[_0x5b3338(1233)](_0x1c84cd, 2)), _0x1c99ba, _0x1c84cd);
          }
        }
        _0x2db969[0][_0x5b3338(651)]();
      } else {
        for (let _0x2bfaec = _0xc6ca02[_0x5b3338(1942)](_0xc6ca02[_0x5b3338(908)](_0xc6ca02[_0x5b3338(1283)](_0xbb69eb[_0x5b3338(834)], 2), _0x216555), _0x1c84cd); _0x2bfaec < _0xbb69eb[_0x5b3338(834)]; _0x2bfaec += _0x1c84cd) {
          _0x2db969[0][_0x5b3338(1368)](_0x2bfaec, 0);
          _0x2db969[0][_0x5b3338(994)](_0x2bfaec, _0xbb69eb[_0x5b3338(836)]);
        }
        for (let _0x43e29c = _0xc6ca02[_0x5b3338(1872)](_0xc6ca02[_0x5b3338(843)](_0xbb69eb[_0x5b3338(836)], 2), _0x28e3e3) % _0x1c84cd; _0xc6ca02[_0x5b3338(1515)](_0x43e29c, _0xbb69eb.screenHeight); _0x43e29c += _0x1c84cd) {
          _0x2db969[0][_0x5b3338(1368)](0, _0x43e29c);
          _0x2db969[0][_0x5b3338(994)](_0xbb69eb[_0x5b3338(834)], _0x43e29c);
        }
        _0x2db969[0].stroke();
      }
      _0x2db969[0].globalAlpha = 1;
      _0x2db969[0][_0x5b3338(2378)]();
    }
  }
  const _0x5a88f3 = document.getElementById("gameCanvas-background");
  let _0x341eb3 = false;
  function _0x4c216c(_0x32aaf2, _0x3dd23f, _0x466169, _0x3ba279) {
    const _0x2642be = _0xbb69eb.advanced.blackout.active;
    if (_0xc6ca02.npwTm(_0x2642be, _0x341eb3)) {
      _0x5a88f3.style.display = _0x2642be ? _0xc6ca02.WeDjc : "block";
      _0x341eb3 = _0x2642be;
    }
    if (_0x2642be) {
      _0x2db969[1][_0x383267(1002)](_0x5a88f3, 0, 0, _0xbb69eb[_0x383267(834)], _0xbb69eb[_0x383267(836)]);
      if (_0xbb69eb[_0x383267(1073)]) {
        _0x2db969[1][_0x383267(1002)](_0xbb69eb[_0x383267(1073)], 0, 0, _0xbb69eb.screenWidth, _0xbb69eb.screenHeight);
      }
    }
    const _0x179eee = _0xbb69eb.entities;
    for (let _0x363713 = 0, _0xf125a8 = _0x179eee[_0x383267(1878)]; _0xc6ca02[_0x383267(2043)](_0x363713, _0xf125a8); _0x363713++) {
      let _0x57d64d = _0x179eee[_0x363713];
      if (!_0x57d64d[_0x383267(1948)][_0x383267(2047)]) {
        continue;
      }
      let _0x55d118 = _0xc6ca02[_0x383267(1796)](_0x9388bb);
      const _0x8cfa02 = _0x57d64d.render.status[_0x383267(1046)]();
      if (_0xc6ca02[_0x383267(477)](_0x8cfa02, 1)) {
        _0x55d118.set();
      } else {
        _0x55d118.set(_0x57d64d[_0x383267(1948)].lastRender, _0x57d64d.render[_0x383267(1975)]);
      }
      let _0x57bf57 = _0x57d64d.render.size[_0x383267(1376)](_0x3ba279, _0xc6ca02.vgIgX(_0x8cfa02, 1));
      _0x57d64d.render.x = _0x57d64d[_0x383267(1948)][_0x383267(1532)][_0x383267(1376)](_0x3ba279, _0xc6ca02[_0x383267(792)](_0x8cfa02, 1));
      _0x57d64d[_0x383267(1948)].y = _0x57d64d[_0x383267(1948)][_0x383267(950)].get(_0x3ba279, _0x8cfa02 !== 1);
      _0x57d64d[_0x383267(1948)].f = _0x57d64d[_0x383267(1948)][_0x383267(1765)][_0x383267(1376)](_0x3ba279, _0xc6ca02[_0x383267(761)](_0x8cfa02, 1));
      if (_0xc6ca02.JqUqd(_0x57d64d.id, _0x4ede5a[_0x383267(2398)]) && !_0xbb69eb.autoSpin && !_0xbb69eb[_0x383267(550)] && !_0x57d64d.twiggle && !_0xbb69eb[_0x383267(1512)]) {
        _0x57d64d[_0x383267(1948)].f = Math[_0x383267(2115)](_0xc6ca02[_0x383267(1895)](_0xbb69eb[_0x383267(1306)].y, _0xbb69eb.reverseTank), _0xc6ca02[_0x383267(1057)](_0xbb69eb[_0x383267(1306)].x, _0xbb69eb.reverseTank));
      }
      let _0x2bbb7e = _0xc6ca02.rdMRW(_0x466169, _0x57d64d[_0x383267(1948)].x) - _0x32aaf2;
      let _0x1edcca = _0x466169 * _0x57d64d[_0x383267(1948)].y - _0x3dd23f;
      let _0x2557b0 = _0x57d64d[_0x383267(562)];
      if (_0x57d64d.id === _0x4ede5a[_0x383267(2398)]) {
        const _0x16d967 = !_0x2f50a4[_0x383267(1827)].smoothcamera && !_0xbb69eb[_0x383267(1632)].isScoping && _0x2f50a4[_0x383267(1827)][_0x383267(433)][_0x383267(807)].shakeStartTime == -1 && !_0xbb69eb[_0x383267(1512)];
        _0x2bbb7e = _0x16d967 ? 0 : _0x2bbb7e;
        _0x1edcca = _0x16d967 ? 0 : _0x1edcca;
        _0xbb69eb.player[_0x383267(1720)] = _0x2bbb7e;
        _0xbb69eb.player[_0x383267(1317)] = _0x1edcca;
        _0xbb69eb[_0x383267(1632)][_0x383267(2369)] = _0x57d64d[_0x383267(2369)] ?? "";
      }
      _0x2bbb7e += _0xbb69eb[_0x383267(834)] / 2;
      _0x1edcca += _0xc6ca02[_0x383267(1908)](_0xbb69eb.screenHeight, 2);
      let _0x15836e = _0x57d64d.id === _0x4ede5a[_0x383267(2398)] ? 1 : _0x57d64d[_0x383267(909)];
      _0x15836e = _0x5b3682(_0x15836e, _0x57d64d, false);
      _0xc6ca02[_0x383267(1132)](_0x3e6e39, _0x2557b0, _0x2bbb7e, _0x1edcca, _0x57d64d, _0x466169, _0xc6ca02.sLwEb(_0x57d64d.alpha, _0x15836e), 1, 1, _0x57d64d[_0x383267(1948)].f, false, false, false, _0x57d64d.render, _0x57bf57);
    }
    for (let _0xf563b1 = 0, _0x29a636 = _0x179eee[_0x383267(1878)]; _0xc6ca02[_0x383267(1522)](_0xf563b1, _0x29a636); _0xf563b1++) {
      let _0xe22c0e = _0x179eee[_0xf563b1];
      let _0x59b9bc = _0xc6ca02.RzAMz(_0xe22c0e.id, _0x4ede5a[_0x383267(2398)]) ? 1 : _0xe22c0e[_0x383267(909)];
      _0x59b9bc = _0x5b3682(_0x59b9bc, _0xe22c0e);
      let _0x353e5c = _0xc6ca02[_0x383267(1066)](_0xe22c0e.id, _0x4ede5a[_0x383267(2398)]) ? _0xbb69eb[_0x383267(1632)][_0x383267(1720)] : _0xc6ca02.DuTKZ(_0x466169 * _0xe22c0e.render.x, _0x32aaf2);
      let _0x167608 = _0xe22c0e.id === _0x4ede5a.playerid ? _0xbb69eb[_0x383267(1632)][_0x383267(1317)] : _0x466169 * _0xe22c0e[_0x383267(1948)].y - _0x3dd23f;
      _0x57a906(_0x353e5c, _0x167608, _0xe22c0e, _0x466169, _0x4ede5a[_0x383267(1888)] ? 1 : _0x59b9bc, _0xe22c0e[_0x383267(2153)]);
      _0xc6ca02[_0x383267(705)](_0x1a1552, _0x353e5c, _0x167608, _0xe22c0e, _0x466169, _0x4ede5a[_0x383267(1888)] ? _0xc6ca02[_0x383267(1569)](_0x59b9bc * 0.75, 0.25) : _0x59b9bc, _0xe22c0e[_0x383267(2153)]);
      _0x1a3717(_0x353e5c, false, _0x3dd23f, _0xe22c0e, _0x466169, _0x4ede5a[_0x383267(1888)] ? 1 : _0x59b9bc, _0xe22c0e[_0x383267(2153)], _0x32aaf2, _0x3dd23f);
      _0xc6ca02[_0x383267(860)](_0x50a529, _0x353e5c, _0x167608, _0xe22c0e, _0x466169, _0xe22c0e[_0x383267(2153)]);
    }
    if (_0x2642be) {
      _0x2db969[1][_0x383267(612)]();
      let _0x3ad87d = _0x466169 * _0xbb69eb[_0x383267(1801)];
      let _0x50828e = _0xc6ca02[_0x383267(1616)](_0x466169, _0xbb69eb[_0x383267(1871)]);
      let _0x12cacd = _0xbb69eb[_0x383267(1174)][0][_0x383267(1878)];
      let _0x51aaf4 = _0xbb69eb[_0x383267(1174)][_0x383267(1878)];
      for (let _0x43631d = 0; _0xc6ca02[_0x383267(1097)](_0x43631d, _0x51aaf4); _0x43631d++) {
        for (let _0x52f7e9 = 0; _0xc6ca02[_0x383267(1861)](_0x52f7e9, _0x12cacd); _0x52f7e9++) {
          let _0x5dc26a = _0xc6ca02.TBjtn(_0xc6ca02[_0x383267(1207)](_0xbb69eb.screenWidth / 2, _0x32aaf2) + _0xc6ca02[_0x383267(925)](_0xc6ca02[_0x383267(2277)](_0x52f7e9, 0.5) / _0x12cacd, _0x3ad87d), _0xc6ca02[_0x383267(2074)](_0x3ad87d, 2));
          let _0x4be658 = _0xc6ca02.qfXPQ(_0xc6ca02[_0x383267(843)](_0xbb69eb[_0x383267(836)], 2) - _0x3dd23f + _0xc6ca02[_0x383267(2296)]((_0x43631d + 0.5) / _0x51aaf4, _0x50828e), _0xc6ca02.kgrrk(_0x50828e, 2));
          let _0x3bf3e1 = _0xbb69eb.roomSetup[_0x43631d][_0x52f7e9];
          if (_0x3bf3e1.visibleOnBlackout) {
            _0x2db969[1][_0x383267(1368)](_0xc6ca02.RBlqy(_0x5dc26a, _0xc6ca02.AuYXf(_0xc6ca02[_0x383267(944)](0.5, _0x12cacd), _0x3ad87d)), _0x4be658);
            _0x2db969[1][_0x383267(1257)](_0x5dc26a, _0x4be658, 0.5 / _0x12cacd * _0x3ad87d, 0, _0xc6ca02.iqrjf(2, Math.PI));
          }
        }
      }
      for (let _0x401501 = 0, _0x509dab = _0x179eee.length; _0xc6ca02[_0x383267(1899)](_0x401501, _0x509dab); _0x401501++) {
        let _0x4f4991 = _0x179eee[_0x401501];
        let _0x28fa51 = _0xc6ca02[_0x383267(1966)](_0xc6ca02[_0x383267(912)](_0xc6ca02[_0x383267(717)](_0x466169, _0x4f4991[_0x383267(1948)].x), _0x32aaf2), _0xc6ca02[_0x383267(1508)](_0xbb69eb[_0x383267(834)], 2));
        let _0x4cb7da = _0xc6ca02[_0x383267(1075)](_0x466169 * _0x4f4991[_0x383267(1948)].y, _0x3dd23f) + _0xbb69eb[_0x383267(836)] / 2;
        let _0x2e278a = _0x4f4991.index[_0x383267(1860)]("-");
        let _0x400567 = _0xbb69eb[_0x383267(1440)][_0xc6ca02[_0x383267(1281)](parseInt, _0x2e278a[0])] ?? _0xbb69eb[_0x383267(729)][0];
        if (_0xc6ca02[_0x383267(839)](_0x4f4991.id, _0x4ede5a[_0x383267(2398)]) || _0x400567.visibleOnBlackout && _0xc6ca02[_0x383267(2274)](_0x4f4991[_0x383267(909)], 0.1)) {
          _0x2db969[1][_0x383267(1368)](_0x28fa51, _0x4cb7da);
          _0x2db969[1][_0x383267(1257)](_0x28fa51, _0x4cb7da, _0xc6ca02[_0x383267(753)](_0x4f4991[_0x383267(2153)], _0x466169) * 4, 0, _0xc6ca02[_0x383267(1030)](2, Math.PI));
        }
        if (_0x4f4991.id === _0x4ede5a[_0x383267(2398)] && !_0xbb69eb[_0x383267(1512)]) {
          _0x2db969[1][_0x383267(1368)](_0x28fa51, _0x4cb7da);
          let _0x6ba6b6 = Math.atan2(_0xc6ca02[_0x383267(1664)](_0xbb69eb[_0x383267(1306)].y, _0xbb69eb[_0x383267(1117)]), _0xc6ca02[_0x383267(1946)](_0xbb69eb[_0x383267(1306)].x, _0xbb69eb[_0x383267(1117)]));
          _0x2db969[1][_0x383267(1257)](_0x28fa51, _0x4cb7da, _0xc6ca02[_0x383267(1354)](_0x4f4991[_0x383267(2153)] * _0x466169, 24), _0x6ba6b6 - 0.3, _0xc6ca02[_0x383267(1862)](_0x6ba6b6, 0.3));
          for (let _0x58b925 of _0x400567.guns) {
            let _0x2447cf = _0x4f4991[_0x383267(1948)].f;
            let _0x31b03a = _0xc6ca02[_0x383267(2062)](_0x28fa51 + _0x58b925[_0x383267(1234)] * Math[_0x383267(1647)](_0xc6ca02[_0x383267(1120)](_0xc6ca02[_0x383267(567)](_0x58b925[_0x383267(1320)], _0x58b925.angle), _0x2447cf)), _0xc6ca02[_0x383267(1867)](_0xc6ca02.UUCou(_0x58b925[_0x383267(1878)], 2), Math.cos(_0x58b925.angle + _0x2447cf)));
            let _0x526c7c = _0xc6ca02[_0x383267(799)](_0x4cb7da, _0x58b925[_0x383267(1234)] * Math.sin(_0xc6ca02.brSCK(_0x58b925.direction, _0x58b925[_0x383267(2247)]) + _0x2447cf)) + _0xc6ca02[_0x383267(595)](_0xc6ca02[_0x383267(2328)](_0x58b925.length, 2), Math.sin(_0xc6ca02[_0x383267(1805)](_0x58b925[_0x383267(2247)], _0x2447cf)));
            _0x2db969[1][_0x383267(1368)](_0x31b03a, _0x526c7c);
            let _0x3767ff = _0x2447cf + _0x58b925[_0x383267(2247)];
            _0x2db969[1].arc(_0x31b03a, _0x526c7c, _0x4f4991[_0x383267(2153)] * _0x466169 * _0x58b925[_0x383267(1878)] * 6, _0x3767ff - 0.3, _0x3767ff + 0.3);
          }
        }
      }
      _0x2db969[1][_0x383267(790)] = 1;
      _0x2db969[1][_0x383267(816)] = _0xbb69eb.advanced[_0x383267(1467)][_0x383267(562)];
      _0x2db969[1].globalCompositeOperation = _0xc6ca02[_0x383267(1151)];
      _0x2db969[1][_0x383267(1792)]();
      _0x2db969[1][_0x383267(1035)] = _0x383267(1153);
      _0x2db969[1].fillRect(0, 0, _0xbb69eb[_0x383267(834)], _0xbb69eb[_0x383267(836)]);
      _0x2db969[1][_0x383267(1035)] = _0x383267(1692);
    }
  }
  _0xbb69eb.scrollX = _0xbb69eb.scrollY = _0xbb69eb.fixedScrollX = _0xbb69eb.fixedScrollY = -1;
  _0xbb69eb.scrollVelocityY = _0xbb69eb.scrollVelocityX = 0;
  let _0x26ae17 = null;
  let _0x5577a2 = {
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    momentum: {
      x: 0,
      y: 0
    }
  };
  let _0x20e6ff = [];
  let _0x59b16b = null;
  let _0x282b2c = new Map();
  const _0x59699c = 1.5;
  const _0x1411c6 = 100;
  let _0x34c335 = new Map();
  _0xbb69eb.searchQuery = "";
  function _0x332593(_0x4d4f4d) {
    if (!_0x4d4f4d || _0x4d4f4d.trim() === "") {
      _0x20e6ff = [];
      _0x59b16b = null;
      _0x34c335.clear();
      _0xbb69eb[_0x2b723c(511)] = "";
      return;
    }
    const _0x4d3b10 = _0x4d4f4d.toLowerCase().trim();
    _0xbb69eb.searchQuery = _0x4d4f4d;
    if (_0x282b2c.has(_0x4d3b10)) {
      const _0x4705e0 = _0x282b2c.get(_0x4d3b10);
      _0x20e6ff = _0x4705e0[_0x2b723c(990)];
      _0x59b16b = _0x4705e0[_0x2b723c(1919)];
      return;
    }
    if (_0xc6ca02.FVXuy(_0x34c335.size, 0)) {
      for (let _0x1ec7c4 = 0; _0x1ec7c4 < _0xbb69eb.mockups.length; _0x1ec7c4++) {
        const _0x11c481 = _0xbb69eb.mockups[_0x1ec7c4];
        if (_0x11c481 && _0x11c481.name) {
          _0x34c335.set(_0x1ec7c4, _0x11c481[_0x2b723c(2369)][_0x2b723c(1934)]());
        }
      }
    }
    _0x20e6ff = [];
    const _0x4c84cc = new Set();
    for (let [_0x54c5d8, _0x1a1338] of _0x34c335) {
      if (_0x1a1338[_0x2b723c(943)](_0x4d3b10)) {
        _0x20e6ff[_0x2b723c(1798)](_0xbb69eb[_0x2b723c(1440)][_0x54c5d8]);
        _0x4c84cc.add(_0x54c5d8);
      }
    }
    if (_0x20e6ff.length > 0) {
      _0x59b16b = [];
      const _0x485a8a = (_0x120c54, _0x36bc0e = new Set()) => {
        if (_0x36bc0e.has(_0x120c54)) {
          return false;
        }
        _0x36bc0e.add(_0x120c54);
        if (_0x4c84cc.has(_0xc6ca02.xXXaa(parseInt, _0x120c54))) {
          return true;
        }
        const _0x45f906 = _0xbb69eb.mockups[_0xc6ca02.FpRvP(parseInt, _0x120c54)];
        if (_0x45f906 && _0x45f906.upgrades) {
          for (let _0x3ea35b of _0x45f906[_0x1e676c(525)]) {
            if (_0x485a8a(_0x3ea35b[_0x1e676c(978)], _0x36bc0e)) {
              return true;
            }
          }
        }
        return false;
      };
      for (let _0x42aa8b of _0x18d514) {
        const _0x5d2fb2 = _0xc6ca02[_0x2b723c(1972)](parseInt, _0x42aa8b[_0x2b723c(978)]);
        if (_0x4c84cc[_0x2b723c(1362)](_0x5d2fb2) || _0x485a8a(_0x42aa8b.index)) {
          _0x59b16b[_0x2b723c(1798)](_0x42aa8b);
        }
      }
    } else {
      _0x59b16b = _0x18d514[_0x2b723c(1925)](_0x310988 => {
        const _0x360646 = _0xbb69eb.mockups[parseInt(_0x310988.index)];
        return _0x360646 && _0x360646.className === _0xc6ca02.RcmVM;
      });
    }
    _0x282b2c.set(_0x4d3b10, {
      results: _0x20e6ff,
      tiles: _0x59b16b
    });
  }
  _0xbb69eb.searchTankByName = _0x332593;
  function _0x4eb428(_0x146b84, _0x5dc736) {
    if (_0xbb69eb.died) {
      _0xbb69eb.tankTree(_0xc6ca02[_0x343268(1147)]);
      return;
    }
    if (_0xc6ca02.kBxmL(_0x26ae17, _0x4ede5a.type) || _0xbb69eb.generateTankTree) {
      try {
        let _0x596dda = _0x244bdd[_0x343268(507)](_0x4ede5a.type);
        let _0x5e8ae4 = _0x596dda[_0x343268(1309)] || ["basic"];
        let _0x28fcda = [];
        if (!Array[_0x343268(1945)](_0x5e8ae4)) {
          _0x5e8ae4 = [_0x5e8ae4];
        }
        const _0xf876c4 = _0x5e8ae4[_0x343268(1925)](_0x330547 => _0x330547 === _0x343268(1513) || /body/i[_0x343268(1227)](_0x330547));
        const _0x3a5fd9 = _0x5e8ae4[_0x343268(1925)](_0x278b00 => !_0xf876c4.includes(_0x278b00));
        const _0x46b8d0 = _0xbb69eb[_0x343268(1490)] === _0x343268(1237) ? _0xf876c4.length ? _0xf876c4 : [_0xc6ca02.lPaUd] : _0x3a5fd9[_0x343268(1878)] ? _0x3a5fd9 : [_0xc6ca02[_0x343268(551)]];
        for (let _0x1f4a11 of _0x46b8d0) {
          let _0x56d25c = _0xbb69eb[_0x343268(1440)][_0x343268(2355)](_0xb80bd7 => _0xb80bd7 && _0xb80bd7[_0x343268(1558)] === _0x1f4a11);
          let _0x535561 = !_0x1f4a11 || !_0x56d25c ? -1 : _0x56d25c[_0x343268(978)];
          _0x28fcda.push(_0x535561);
        }
        if (!_0x28fcda[_0x343268(943)](-1)) {
          _0xc6ca02[_0x343268(2202)](_0x3b8103, _0x28fcda);
        }
        _0x26ae17 = _0x4ede5a[_0x343268(1821)];
        _0xbb69eb[_0x343268(2345)] = false;
        _0xbb69eb[_0x343268(511)] = "";
        _0x20e6ff = [];
        _0x59b16b = null;
        _0x282b2c[_0x343268(703)]();
      } catch (_0xf3bd0c) {
        console.error(_0x343268(615), _0xf3bd0c);
      }
    }
    if (!_0x274e0f || _0x18d514.length === 0) {
      _0x2e9c18("Loading Class Tree...", _0xc6ca02[_0x343268(1175)](_0xbb69eb.screenWidth, 2), _0xbb69eb[_0x343268(836)] / 2, 25, _0x25bea6[_0x343268(504)], _0xc6ca02[_0x343268(2232)]);
      return;
    }
    _0x2db969[2].globalAlpha = 0.3;
    _0x2db969[2].fillStyle = _0x25bea6.black;
    _0x2db969[2].fillRect(0, 0, _0xbb69eb.screenWidth, _0xbb69eb.screenHeight);
    _0x2db969[2].globalAlpha = 1;
    if (_0xbb69eb.renderTankTree) {
      let _0x4b869e = _0xc6ca02[_0x343268(2066)](_0x5dc736, 2);
      let _0x2265cb = _0xc6ca02.aUQRU(_0x4b869e, 4);
      let _0x5106d2 = 15;
      let _0x2e7b88 = _0xc6ca02[_0x343268(1340)](_0xc6ca02.eZuWa(_0x5106d2 + _0x4b869e, 2), _0xbb69eb.treeScale);
      let _0x14405a = _0x4b869e / _0x2e7b88;
      let _0x305506 = _0xbb69eb[_0x343268(834)] / _0x2e7b88;
      let _0x69225d = _0xbb69eb[_0x343268(836)] / _0x2e7b88;
      let _0x207beb = _0xc6ca02.lqJeB(1, _0x5106d2 / _0x4b869e);
      if (!_0x5577a2.isDragging) {
        const _0x450e91 = 0.92;
        _0x5577a2[_0x343268(2230)].x *= _0x450e91;
        _0x5577a2[_0x343268(2230)].y *= _0x450e91;
        if (Math[_0x343268(2340)](_0x5577a2[_0x343268(2230)].x) < 0.1) {
          _0x5577a2[_0x343268(2230)].x = 0;
        }
        if (_0xc6ca02[_0x343268(1515)](Math[_0x343268(2340)](_0x5577a2.momentum.y), 0.1)) {
          _0x5577a2[_0x343268(2230)].y = 0;
        }
      }
      _0xbb69eb.scrollVelocityX = _0x5577a2.momentum.x;
      _0xbb69eb[_0x343268(849)] = _0x5577a2[_0x343268(2230)].y;
      _0xbb69eb[_0x343268(1657)] = Math[_0x343268(964)](_0xc6ca02[_0x343268(1895)](-_0x274e0f[_0x343268(2205)], _0x207beb), Math[_0x343268(456)](_0x274e0f.width * _0x207beb, _0xbb69eb[_0x343268(1657)] + _0xbb69eb[_0x343268(2319)]));
      _0xbb69eb.fixedScrollY = Math[_0x343268(964)](_0xc6ca02[_0x343268(971)](-_0x274e0f.height, _0x207beb), Math[_0x343268(456)](_0xc6ca02.QCxzU(_0x274e0f[_0x343268(648)], _0x207beb), _0xbb69eb[_0x343268(1406)] + _0xbb69eb.scrollVelocityY));
      if (Math[_0x343268(2340)](_0xc6ca02[_0x343268(1319)](_0xbb69eb[_0x343268(2315)], _0xbb69eb.treeScale)) > 0.001) {
        _0xbb69eb[_0x343268(519)] += (_0xbb69eb[_0x343268(2315)] - _0xbb69eb.treeScale) * 0.15;
        if (_0xc6ca02.iVVCe(Math.abs(_0xbb69eb.targetTreeScale - _0xbb69eb.treeScale), 0.001)) {
          _0xbb69eb[_0x343268(519)] = _0xbb69eb[_0x343268(2315)];
        }
      }
      _0xbb69eb.scrollX = _0x244bdd[_0x343268(1303)](_0xbb69eb[_0x343268(1968)], _0xbb69eb[_0x343268(1657)], 0.1, true);
      _0xbb69eb.scrollY = _0x244bdd.lerp(_0xbb69eb[_0x343268(846)], _0xbb69eb[_0x343268(1406)], 0.1, true);
      const _0x169ed0 = _0x59b16b || _0x18d514;
      const _0x4a86d0 = _0xbb69eb[_0x343268(834)] / 2;
      const _0x486ae6 = _0xc6ca02[_0x343268(2328)](_0xbb69eb[_0x343268(836)], 2);
      const _0x9b57bd = _0xc6ca02[_0x343268(726)](_0x4b869e, _0x5106d2);
      const _0x39895a = _0xc6ca02[_0x343268(1040)](_0x9b57bd, _0xbb69eb[_0x343268(519)]);
      const _0x4ce947 = _0x2265cb * 0.5;
      _0x2db969[2][_0x343268(790)] = 0.5;
      _0x2db969[2].strokeStyle = _0x343268(702);
      _0x2db969[2][_0x343268(1741)] = _0xc6ca02.hjfBT(3, _0xbb69eb.treeScale);
      _0x2db969[2][_0x343268(612)]();
      for (let [_0x5f0db1, _0x274f28] of _0x2a82e3) {
        let _0x1bb902 = _0xc6ca02[_0x343268(789)]((_0x5f0db1.x - _0xbb69eb[_0x343268(1968)]) * _0x9b57bd, _0x4ce947) * _0xbb69eb[_0x343268(519)] + _0x4a86d0;
        let _0xcbed69 = _0xc6ca02[_0x343268(2211)](_0xc6ca02[_0x343268(1394)](_0xc6ca02[_0x343268(865)](_0x5f0db1.y - _0xbb69eb[_0x343268(846)], _0x9b57bd), _0x4ce947), _0xbb69eb[_0x343268(519)]) + _0x486ae6;
        let _0x2f5dbe = _0xc6ca02[_0x343268(1885)](_0xc6ca02.MGpsC(_0xc6ca02[_0x343268(1761)](_0xc6ca02.pPpgH(_0x274f28.x, _0xbb69eb.scrollX), _0x9b57bd), _0x4ce947) * _0xbb69eb[_0x343268(519)], _0x4a86d0);
        let _0x544ef4 = _0xc6ca02[_0x343268(678)](_0xc6ca02[_0x343268(580)](_0xc6ca02[_0x343268(872)](_0x274f28.y, _0xbb69eb.scrollY), _0x9b57bd) + _0x4ce947, _0xbb69eb[_0x343268(519)]) + _0x486ae6;
        if (Math[_0x343268(964)](_0x1bb902, _0x2f5dbe) < -_0x1411c6 || Math[_0x343268(456)](_0x1bb902, _0x2f5dbe) > _0xbb69eb[_0x343268(834)] + _0x1411c6 || _0xc6ca02[_0x343268(2274)](Math[_0x343268(964)](_0xcbed69, _0x544ef4), -_0x1411c6) || _0xc6ca02[_0x343268(1444)](Math.min(_0xcbed69, _0x544ef4), _0xbb69eb[_0x343268(836)] + _0x1411c6)) {
          continue;
        }
        let _0x4be2cc = _0xc6ca02.XZIse(_0x1bb902, _0x2f5dbe) / 2;
        _0x2db969[2].moveTo(_0x1bb902, _0xcbed69);
        _0x2db969[2][_0x343268(994)](_0x4be2cc, _0xcbed69);
        _0x2db969[2][_0x343268(994)](_0x4be2cc, _0x544ef4);
        _0x2db969[2][_0x343268(994)](_0x2f5dbe, _0x544ef4);
      }
      _0x2db969[2].stroke();
      const _0x27c6d3 = _0x4b869e * _0xbb69eb[_0x343268(519)];
      const _0x4dc769 = -Math.PI / 4;
      for (let {
        x: _0x32d88d,
        y: _0x6f670,
        colorIndex: _0x1485d,
        index: _0x1a286c
      } of _0x169ed0) {
        let _0x136e94 = (_0x32d88d - _0xbb69eb.scrollX) * _0x39895a + _0x4a86d0;
        let _0xc7fed2 = _0xc6ca02.mMEsB(_0x6f670, _0xbb69eb[_0x343268(846)]) * _0x39895a + _0x486ae6;
        if (_0xc6ca02.Dkgpv(_0x136e94, _0xc6ca02.yDqFx(-_0x27c6d3, _0x1411c6)) || _0x136e94 > _0xbb69eb[_0x343268(834)] + _0x1411c6 || _0xc6ca02[_0x343268(533)](_0xc7fed2, -_0x27c6d3 - _0x1411c6) || _0xc7fed2 > _0xc6ca02[_0x343268(2138)](_0xbb69eb.screenHeight, _0x1411c6)) {
          continue;
        }
        _0xc6ca02[_0x343268(1425)](_0x155646, _0x1a286c[_0x343268(2304)](), _0x136e94, _0xc7fed2, _0x27c6d3, _0x27c6d3, _0xbb69eb[_0x343268(519)], _0x4dc769, 1, _0x1485d, false, false, 1);
      }
    }
    _0x115bf5(_0x146b84);
    _0x2db969[2].globalAlpha = 1;
  }
  _0xbb69eb.targetTreeScale = 1;
  _0xbb69eb.classTreeDrag = _0x5577a2;
  function _0x115bf5(_0x2cc421) {
    if (!_0xbb69eb.renderTankTree) {
      _0x2e9c18(_0x46e691(815), _0xc6ca02[_0x46e691(1609)](_0xbb69eb.screenWidth, 2), _0xc6ca02.lIbSK(_0xbb69eb[_0x46e691(836)], 2), 25, _0x25bea6[_0x46e691(2252)], "center");
      return;
    }
    _0xc6ca02.VigAa(_0x2e9c18, "Amorex Upgrade Tree", _0xc6ca02.RjxJt(_0xbb69eb.screenWidth, 2), _0xc6ca02.AwWYf(_0x2cc421, 18), 18, _0x25bea6.guiwhite, "center");
    const _0x3fa502 = 44;
    const _0x227f8c = 20;
    const _0x3dc6a6 = 20;
    _0x3f982f(_0x227f8c, _0x3dc6a6, _0x3fa502, _0x3fa502, 1, "rect", "X", 24, _0x25bea6.red, _0x25bea6.black, _0x25bea6.black, true, _0xc6ca02.ByrPr, _0xc6ca02.hMAcr(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio), 0);
    const _0x1959b1 = 40;
    const _0x406eb0 = 20;
    const _0x28cb5e = _0xc6ca02.JzCDi(_0xc6ca02.aUQRU(_0xbb69eb.screenWidth, _0x406eb0), _0x1959b1);
    const _0x502044 = _0x28cb5e - _0x1959b1 - 10;
    const _0x5649a5 = 20;
    _0xc6ca02.xWMyR(_0x3f982f, _0x502044, _0x5649a5, _0x1959b1, _0x1959b1, 1, "rect", "+", 20, _0x25bea6.green, _0x25bea6.black, _0x25bea6.black, true, _0xc6ca02.DmsAq, _0xc6ca02.EWicL(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio), 0);
    _0x3f982f(_0x28cb5e, _0x5649a5, _0x1959b1, _0x1959b1, 1, _0xc6ca02.HcgNp, "-", 20, _0x25bea6.orange, _0x25bea6.black, _0x25bea6.black, true, _0xc6ca02.EihTL, _0xc6ca02.fvEZb(_0xc6ca02.rvoZI(_0xbb69eb.canvas.height, _0xbb69eb.screenHeight), _0xbb69eb.ratio), 1);
    const _0x362465 = 320;
    const _0x59137c = 38;
    const _0x38f0eb = _0xc6ca02.iAjGw(_0xbb69eb.screenWidth / 2, _0x362465 / 2);
    const _0x4fa445 = _0x2cc421 + 42;
    const _0x1aaace = _0xc6ca02.AXhqC(_0x59137c, 2);
    _0x2db969[2].beginPath();
    if (_0x2db969[2].roundRect) {
      _0x2db969[2].roundRect(_0x38f0eb, _0x4fa445, _0x362465, _0x59137c, _0x1aaace);
    } else {
      _0x2db969[2].arc(_0xc6ca02.MZDrZ(_0x38f0eb, _0x1aaace), _0x4fa445 + _0x1aaace, _0x1aaace, Math.PI / 2, _0xc6ca02.QyRvu(3, Math.PI) / 2);
      _0x2db969[2].arc(_0x38f0eb + _0x362465 - _0x1aaace, _0xc6ca02.EOTkn(_0x4fa445, _0x1aaace), _0x1aaace, _0xc6ca02.dHzpm(3, Math.PI) / 2, _0xc6ca02.etawD(Math.PI, 2));
      _0x2db969[2].closePath();
    }
    _0x2db969[2].globalAlpha = _0xbb69eb.searchBarActive ? 0.95 : 0.85;
    _0x2db969[2].fillStyle = _0xbb69eb.searchBarActive ? "rgba(35, 35, 35, 0.95)" : _0xc6ca02.GwCdR;
    _0x2db969[2].fill();
    _0x2db969[2].strokeStyle = _0xbb69eb.searchBarActive ? _0x25bea6.guiwhite : _0x25bea6.grey;
    _0x2db969[2].lineWidth = _0xbb69eb.searchBarActive ? 2.5 : 1.5;
    _0x2db969[2].stroke();
    _0x2db969[2].globalAlpha = 1;
    const _0x2d1209 = _0xbb69eb.searchBarActive && !_0xbb69eb.searchQuery ? _0xc6ca02.pvotr : _0xbb69eb.searchQuery || _0xc6ca02.zpOWr;
    const _0xb8f9b0 = _0xbb69eb.searchBarActive && _0xc6ca02.UKVAO(_0xc6ca02.tzVHH(Date.now(), 1000), 500);
    _0x2e9c18(_0x2d1209 + (_0xb8f9b0 ? "|" : ""), _0x38f0eb + 18, _0xc6ca02.jMxPe(_0x4fa445, _0xc6ca02.LpCJo(_0x59137c, 2)), 14, _0x25bea6.guiwhite, _0xc6ca02.ooRnS, true);
    const _0x8db96d = 220;
    const _0x20cb57 = 34;
    const _0x342328 = _0xc6ca02.Mplgy(_0xbb69eb.screenHeight, 120);
    _0x3f982f(_0xbb69eb.screenWidth / 2, _0x342328, _0x8db96d, _0x20cb57, 1, _0xc6ca02.HcgNp, _0xc6ca02.eoDQz(_0xbb69eb.classTreeView, _0xc6ca02.bMQgB) ? _0xc6ca02.MmVLV : _0xc6ca02.QQade, 14, _0x25bea6.purple, _0x25bea6.black, _0x25bea6.black, true, "classTreeViewToggle", _0xc6ca02.GAsXq(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio), 0);
    if (_0xbb69eb.searchQuery) {
      const _0x2b1844 = _0xc6ca02.uzVsQ(_0x20e6ff[_0x46e691(1878)], 0) ? _0x46e691(491)[_0x46e691(1780)](_0x20e6ff[_0x46e691(1878)], _0x46e691(2292))[_0x46e691(1780)](_0xc6ca02.XTgfn(_0x20e6ff.length, 1) ? "s" : "") : _0xc6ca02[_0x46e691(1026)];
      _0x2e9c18(_0x2b1844, _0xbb69eb[_0x46e691(834)] / 2, _0x4fa445 + _0x20cb57 + 14, 12, _0xc6ca02[_0x46e691(1179)](_0x20e6ff[_0x46e691(1878)], 0) ? _0x25bea6[_0x46e691(1935)] : _0x25bea6[_0x46e691(1767)], _0xc6ca02[_0x46e691(2232)]);
    }
  }
  function _0x485a65(_0x423f6b, _0x42caf0) {
    let _0x5810df = 18;
    let _0x2b3721 = _0xc6ca02.uridU(_0xbb69eb.screenWidth, 2);
    let _0x11e762 = _0xc6ca02.bkMpT(_0x423f6b, 5);
    if (_0xbb69eb.mobile) {
      if (_0xbb69eb.canUpgrade) {
        _0x21804d.set(0 + (_0xbb69eb.canUpgrade || _0xbb69eb.upgradeHover));
        _0x11e762 += _0x42caf0 / 1.4 * _0x21804d.get();
      }
      _0x11e762 += _0xbb69eb.canSkill || _0xbb69eb.showSkill ? _0xc6ca02.MttBe(_0x42caf0 / 2.2, _0x1269e8.get()) : 0;
    }
    var _0x212770 = Date.now();
    var _0x48239a = _0x2f50a4.animationSettings.ScaleBar;
    for (let _0x2ed0b2 = _0xbb69eb[_0x33952c(1891)][_0x33952c(1878)] - 1; _0xc6ca02.cynyK(_0x2ed0b2, 0); _0x2ed0b2--) {
      let _0x308d06 = _0xbb69eb.messages[_0x2ed0b2];
      let _0x1bec01 = _0x308d06.text;
      let _0x30955f = _0x212770 - _0x308d06[_0x33952c(1940)];
      let _0x168c00 = _0x308d06.duration - _0x30955f;
      let _0x8e04f6 = _0x1bec01;
      if (_0xc6ca02[_0x33952c(506)](0, _0x168c00)) {
        _0xbb69eb.messages[_0x33952c(738)](_0x2ed0b2, 1);
        continue;
      }
      let _0x1f27a7 = Math[_0x33952c(964)](0, Math[_0x33952c(456)](1, _0x30955f / 300, _0xc6ca02[_0x33952c(2134)](_0x168c00, 300)));
      if (_0x308d06[_0x33952c(586)]) {
        let _0x14bf96 = 0;
        _0x308d06[_0x33952c(586)][_0x33952c(1186)](_0x5c1b85 => {
          if (_0xc6ca02.stGBO(_0x14bf96, _0x491179(_0x5c1b85, _0xc6ca02.arYQq(_0x5810df, 4.25), false))) {
            _0x14bf96 = _0x491179(_0x5c1b85, _0xc6ca02.TBjtn(_0x5810df, 4.25), false);
          }
        });
        _0x2db969[2][_0x33952c(790)] = _0xc6ca02[_0x33952c(717)](0.5, _0x1f27a7);
        _0x1c4076(_0x2b3721 - _0xc6ca02[_0x33952c(1785)](_0x14bf96, 2), _0xc6ca02[_0x33952c(2265)](_0x2b3721, _0x14bf96 / 2), _0x11e762 + _0x48239a / 2, _0x5810df, _0x25bea6[_0x33952c(724)], _0xc6ca02[_0x33952c(923)](_0xc6ca02[_0x33952c(436)](_0xc6ca02[_0x33952c(930)](17.5, _0x308d06.textJSON[_0x33952c(1878)]), 17.5), 1));
        _0x2db969[2].globalAlpha = _0x1f27a7;
        _0x308d06[_0x33952c(1045)] = [];
        _0x308d06[_0x33952c(586)][_0x33952c(1186)](_0x575e9b => {
          _0x308d06.textobjs[_0x308d06.textobjs.length] = function () {};
          _0x2e9c18(_0x575e9b, _0x2b3721 - _0x14bf96 / 2 + 2, _0x11e762 + 16 + (_0x308d06.textobjs.length - 1) * 17.5, _0x5810df - 4.3, _0x25bea6.guiwhite, "left", false, 1, 5.5);
        });
        _0x11e762 += _0xc6ca02[_0x33952c(1762)](_0x1f27a7 * 23, _0xc6ca02[_0x33952c(1828)](_0xc6ca02.yxevx(17.5, _0xc6ca02[_0x33952c(1099)](3, _0xc6ca02[_0x33952c(753)](2, _0x1f27a7))) * (_0x308d06[_0x33952c(586)][_0x33952c(1878)] - 1), _0x1f27a7) * _0x1f27a7);
      } else {
        if (_0x308d06.len == null) {
          _0x308d06[_0x33952c(1476)] = _0x491179(_0x8e04f6, _0x5810df - 4.3);
        }
        _0x2db969[2][_0x33952c(790)] = _0x1f27a7 * 0.5;
        _0xf1e94e(_0xc6ca02[_0x33952c(577)](_0x2b3721, _0xc6ca02[_0x33952c(1650)](_0x308d06.len, 2)), _0xc6ca02.UBmkY(_0x2b3721, _0xc6ca02[_0x33952c(2239)](_0x308d06[_0x33952c(1476)], 2)), _0xc6ca02[_0x33952c(2284)](_0x11e762, _0xc6ca02.qDLrB(_0x48239a, 2)), _0xc6ca02[_0x33952c(1706)](_0x5810df, 2), _0x25bea6[_0x33952c(724)]);
        _0x2db969[2][_0x33952c(790)] = _0x1f27a7;
        _0xc6ca02.PkPAW(_0x2e9c18, _0x8e04f6, _0x2b3721, _0x11e762 + _0x48239a / 1.3, _0xc6ca02[_0x33952c(803)](_0x5810df, 4.3), _0x25bea6[_0x33952c(2252)], _0xc6ca02.JPzxs, false, 1, 5.5);
        _0x11e762 += _0xc6ca02[_0x33952c(2037)](_0xc6ca02.LoOad(_0xc6ca02[_0x33952c(1139)](23, 3 - _0x1f27a7 * 2), _0x1f27a7), _0x1f27a7);
      }
    }
    _0x2db969[2].globalAlpha = 1;
  }
  function _0x1a3717(_0xeeece2, _0x49149b, _0x525538, _0x186416, _0x1956a9, _0x253f1d, _0x9f3d70) {
    if (!_0xc6ca02.gdbvB(_0x186416.id, _0x4ede5a.playerid) && _0x186416.alpha < 0.3) {
      return;
    }
    let _0x5c471f = _0xc6ca02.CsvVI(_0x9f3d70, _0x1956a9);
    let _0x4615be = Math.max(20, _0x5c471f);
    if (!_0x49149b) {
      _0x49149b = _0xc6ca02[_0x455575(2001)](_0x186416.id, _0x4ede5a.playerid) ? _0xbb69eb[_0x455575(1632)].screeny - _0xc6ca02[_0x455575(808)](1, _0xbb69eb[_0x455575(632)]) * _0x4615be : _0xc6ca02[_0x455575(1398)](_0x1956a9, _0x186416.render.y) - _0x525538;
    }
    let _0x466f3f = _0x186416.render.status.getFade();
    _0x466f3f *= _0x466f3f;
    _0x2db969[1].globalAlpha = _0x466f3f;
    _0xeeece2 += _0xc6ca02.MnVKP(_0xbb69eb.screenWidth, 2);
    _0x49149b += _0xc6ca02.sZtel(_0xbb69eb.screenHeight, 2);
    if (_0x186416.id !== _0x4ede5a.playerid && _0x186416.nameplate) {
      _0x49149b -= _0xc6ca02[_0x455575(1867)](8, _0x1956a9);
    }
    let _0x34b939 = _0xbb69eb.chats[_0x186416.id];
    if (!_0x34b939) {
      return;
    }
    const _0x27e1ae = _0x4615be * 1;
    for (let _0x1b5f4f = 0; _0x1b5f4f < _0x34b939.length; _0x1b5f4f++) {
      let _0x220435 = _0xc6ca02[_0x455575(2293)](_0x34b939[_0x455575(1878)] - 1, _0x1b5f4f);
      let _0x2fee3e = _0x34b939[_0x220435];
      let _0xbea4be = _0x2fee3e[_0x455575(1148)];
      let _0x2de29f = _0xc6ca02.EZEjp(_0xc6ca02[_0x455575(1038)](_0x491179, _0xbea4be, _0xc6ca02[_0x455575(1946)](0.5, _0x4615be)), 2);
      let _0x27c042 = _0xbb69eb.GUIStatus[_0x455575(1018)] ? 2.66 : 2.26;
      let _0x54377c = _0xbb69eb[_0x455575(1959)][_0x455575(1018)] ? 2.45 : 2.05;
      let _0x411771 = _0x2fee3e[_0x455575(909)][_0x455575(1376)]();
      if (_0x2fee3e.erased && _0xc6ca02[_0x455575(1066)](_0x411771, 0)) {
        _0x244bdd.remove(_0xbb69eb.chats[_0x186416.id], _0x220435);
        _0x34b939[_0x455575(1531)]((_0x35436f, _0x390fbc) => _0x35436f.id - _0x390fbc.id);
      }
      if (!_0x2fee3e.erased && Date[_0x455575(2071)]() >= _0x2fee3e[_0x455575(1471)]) {
        _0x2fee3e[_0x455575(985)] = true;
        _0x2fee3e.alpha.set(0);
      }
      if (_0x2fee3e[_0x455575(2204)] === undefined) {
        _0x2fee3e[_0x455575(2204)] = _0xc6ca02[_0x455575(1674)](_0x1b5f4f, _0x27e1ae);
        _0x2fee3e[_0x455575(1541)] = _0x1b5f4f === 0 ? 0 : _0xc6ca02[_0x455575(430)](_0xc6ca02[_0x455575(908)](_0x1b5f4f, 1), _0x27e1ae);
      }
      _0x2fee3e[_0x455575(2204)] = _0xc6ca02[_0x455575(1053)](_0x1b5f4f, _0x27e1ae);
      const _0x11c263 = 10;
      _0x2fee3e.currentY += _0xc6ca02[_0x455575(516)](_0xc6ca02[_0x455575(2132)](_0x2fee3e[_0x455575(2204)], _0x2fee3e.currentY), _0x11c263) / _0xbb69eb[_0x455575(770)][_0x455575(487)];
      let _0x401659 = _0x2fee3e[_0x455575(1541)];
      if (_0xc6ca02[_0x455575(2294)](_0x411771, 0)) {
        continue;
      }
      _0x2db969[1][_0x455575(790)] = _0xc6ca02[_0x455575(2179)](_0xc6ca02[_0x455575(1434)](_0x411771 * 0.5, _0x253f1d), _0x253f1d) * _0x466f3f;
      _0xc6ca02.aWsde(_0xf1e94e, _0xc6ca02.yDqFx(_0xeeece2, _0x2de29f), _0xeeece2 + _0x2de29f, _0xc6ca02[_0x455575(1075)](_0x49149b - _0x4615be * (_0x186416.id === _0x4ede5a[_0x455575(2398)] ? 2.26 : _0x27c042), _0x401659), _0xc6ca02[_0x455575(2037)](0.75, _0x4615be), _0x1ee804.getColorDark(_0x1ee804[_0x455575(1414)](_0x186416[_0x455575(562)].split(" ")[0])), _0x2db969[1]);
      _0x2db969[1][_0x455575(790)] = _0xc6ca02[_0x455575(572)](_0x411771 * _0x253f1d, _0x466f3f);
      _0x2f50a4[_0x455575(1827)].fontStrokeRatio *= 1.2;
      _0xc6ca02[_0x455575(2148)](_0x2e9c18, _0xbea4be, _0xeeece2, _0xc6ca02.oilpl(_0x49149b - _0xc6ca02[_0x455575(1464)](_0x4615be, _0x186416.id === _0x4ede5a[_0x455575(2398)] ? 2.05 : _0x54377c), _0x401659), _0x4615be * 0.5, _0x25bea6[_0x455575(2252)], _0x455575(2008), false, 1, true, _0x2db969[1]);
      _0x2f50a4[_0x455575(1827)][_0x455575(1797)] /= 1.2;
    }
  }
  function _0x57a906(_0x3201dd, _0xa84734, _0x1e6c3a, _0x19c4a4, _0x4c40c6, _0x436822) {
    if (!_0xc6ca02.CeHAD(0.02, _0x4c40c6)) {
      let _0x5244a0 = _0x1e6c3a[_0x27a806(1948)].status.getFade();
      _0x5244a0 *= _0x5244a0;
      _0x2db969[1].globalAlpha = _0x1e6c3a.alpha;
      let _0x3b0b44 = _0xc6ca02[_0x27a806(2014)](_0x436822, _0x19c4a4);
      let _0x5baf86 = _0x1e6c3a[_0x27a806(978)][_0x27a806(1860)]("-");
      let _0x2f153d = _0xbb69eb[_0x27a806(1440)][_0xc6ca02[_0x27a806(864)](parseInt, _0x5baf86[0])];
      if (!_0x2f153d) {
        _0x2f153d = _0xbb69eb.missingno[0];
      }
      let _0x4cab56 = _0xc6ca02[_0x27a806(2066)](_0x3b0b44, _0x2f153d[_0x27a806(2153)]) * _0x2f153d.realSize;
      if (_0x1e6c3a[_0x27a806(975)]) {
        let _0x1b4181 = _0x1e6c3a[_0x27a806(1948)][_0x27a806(1255)][_0x27a806(1376)]();
        let _0x2471aa = _0x1e6c3a[_0x27a806(1948)][_0x27a806(1081)][_0x27a806(1376)]();
        _0x3201dd += _0xbb69eb[_0x27a806(834)] / 2;
        _0xa84734 += _0xbb69eb[_0x27a806(836)] / 2;
        if (_0x1b4181 < 0.98 || _0x1e6c3a[_0x27a806(771)] && _0x2471aa < 0.98 && _0xbb69eb[_0x27a806(1959)].renderhealth) {
          let _0x589224 = _0x2f50a4[_0x27a806(1827)][_0x27a806(1511)] ? _0x1ee804[_0x27a806(2070)](_0x1ee804[_0x27a806(565)](_0x1e6c3a.color), _0x25bea6[_0x27a806(2252)], 0.5) : _0x25bea6[_0x27a806(1529)];
          let _0x24fd88 = _0xc6ca02.JjzfX(_0xa84734 + _0x4cab56, _0xc6ca02[_0x27a806(1509)](13, _0x19c4a4));
          let _0x165df3 = _0xc6ca02.ZLenR(1.8, _0x19c4a4);
          let _0x369fcc = (_0x2f50a4[_0x27a806(1827)][_0x27a806(954)] || 0) * _0x19c4a4;
          let _0x11d24b = _0x2f50a4[_0x27a806(1827)][_0x27a806(570)];
          _0x2db969[1][_0x27a806(790)] = _0xc6ca02[_0x27a806(1783)](_0xc6ca02.fNzDP(_0x4c40c6, _0x4c40c6), _0x5244a0);
          _0xf1e94e(_0x3201dd - _0x3b0b44, _0x3201dd + _0x3b0b44, _0x24fd88, _0x11d24b ? _0x165df3 + _0x369fcc * 2 : _0xc6ca02[_0x27a806(636)](_0x165df3, _0x369fcc), _0x25bea6[_0x27a806(724)], _0x2db969[1]);
          _0xc6ca02[_0x27a806(1495)](_0xf1e94e, _0x3201dd - _0x3b0b44, _0xc6ca02[_0x27a806(760)](_0x3201dd, _0x3b0b44) + _0xc6ca02[_0x27a806(2321)](_0xc6ca02[_0x27a806(1354)](2, _0x3b0b44), _0x1b4181), _0x11d24b ? _0xc6ca02[_0x27a806(600)](_0x24fd88, _0xc6ca02[_0x27a806(2305)](_0x165df3, 1.7)) : _0x24fd88, _0xc6ca02.jgwxQ(_0x165df3, _0xc6ca02[_0x27a806(2122)](_0x369fcc, 0.35)), _0x589224, _0x2db969[1]);
          if (_0x2471aa || _0x11d24b) {
            if (!_0x11d24b) {
              _0x2db969[1][_0x27a806(790)] *= 0.7;
            }
            _0x2db969[1][_0x27a806(790)] *= 0.3 + _0x2471aa * 0.3;
            _0xc6ca02.LpNhD(_0xf1e94e, _0x3201dd - _0x3b0b44, _0xc6ca02.ZViZN(_0xc6ca02[_0x27a806(1075)](_0x3201dd, _0x3b0b44), _0x3b0b44 * 2 * _0x2471aa), _0x11d24b ? _0xc6ca02[_0x27a806(435)](_0x24fd88, _0xc6ca02[_0x27a806(588)](_0x165df3, 1.45)) : _0x24fd88, _0xc6ca02.lYTeO(_0x165df3, _0x369fcc * 0.35), _0x2f50a4.graphical.coloredHealthbars ? _0x1ee804.mixColors(_0x589224, _0x25bea6[_0x27a806(2174)], 0.25) : _0x25bea6.teal, _0x2db969[1]);
          }
          if (_0x4ede5a[_0x27a806(1292)]) {
            _0xc6ca02.aWsde(_0x2e9c18, _0xc6ca02[_0x27a806(2379)](Math[_0x27a806(1072)](_0x1e6c3a[_0x27a806(2185)]) + "/", Math[_0x27a806(1072)](_0x1e6c3a[_0x27a806(1294)])), _0x3201dd, _0xc6ca02.pDMPx(_0xc6ca02[_0x27a806(1742)](_0xc6ca02[_0x27a806(1682)](_0x24fd88, _0x165df3 * 2), _0xc6ca02.rdMRW(_0x165df3, _0x2f50a4[_0x27a806(1827)][_0x27a806(570)]) * 2), 10), _0x19c4a4 * 12, _0x25bea6[_0x27a806(2252)], _0xc6ca02[_0x27a806(2232)]);
          }
          _0x2db969[1][_0x27a806(790)] = _0x4c40c6;
        }
      }
    }
  }
  function _0x1a1552(_0xe639a7, _0x125222, _0x5cc121, _0xa9f1, _0x9913ba, _0x439ac1) {
    if (!(_0x9913ba < 0.16)) {
      let _0x3f56a9 = _0x5cc121.render.status[_0x27cf4d(1046)]();
      _0x3f56a9 *= _0x3f56a9;
      _0x2db969[2][_0x27cf4d(790)] = _0x3f56a9;
      let _0xe052f5 = _0xc6ca02[_0x27cf4d(613)](_0x439ac1, _0xa9f1);
      _0xe639a7 += _0xbb69eb[_0x27cf4d(834)] / 2;
      _0x125222 += _0xc6ca02.obRBI(_0xbb69eb[_0x27cf4d(836)], 2);
      if (_0x5cc121.id !== _0x4ede5a[_0x27cf4d(2398)] && _0x5cc121.nameplate) {
        var _0x39371b = _0x5cc121.name[_0x27cf4d(1969)](7, _0xc6ca02.Kpftx(_0x5cc121[_0x27cf4d(2369)][_0x27cf4d(1878)], 1));
        var _0x29f20d = _0x5cc121[_0x27cf4d(2369)][_0x27cf4d(1969)](0, 7);
        _0x2db969[1].globalAlpha = _0xc6ca02[_0x27cf4d(1064)](_0x9913ba, _0x9913ba) * _0x3f56a9;
        let _0xd6f7c3 = Math[_0x27cf4d(964)](20, _0xe052f5);
        let _0x6731f0 = _0xbb69eb[_0x27cf4d(1959)][_0x27cf4d(1018)] ? 1.9 : 1.45;
        if (_0x5cc121[_0x27cf4d(899)]) {
          const _0x276995 = _0xbb69eb.mockups[_0xc6ca02[_0x27cf4d(1373)](parseInt, _0x5cc121[_0x27cf4d(978)][_0x27cf4d(1860)]("-")[0])];
          const _0x3d30cd = _0x276995 && _0x276995[_0x27cf4d(2153)] ? _0xe052f5 / _0x276995[_0x27cf4d(2153)] * _0x276995[_0x27cf4d(1291)] : _0xe052f5;
          const _0x258e95 = {
            "[Bot]": _0x27cf4d(1447),
            "[Shiny!]": _0xc6ca02[_0x27cf4d(869)],
            "[Developer]": _0x27cf4d(1577)
          };
          _0x2e9c18(_0x5cc121[_0x27cf4d(899)], _0xe639a7, _0xc6ca02.bSUAk(_0xc6ca02[_0x27cf4d(631)](_0x125222, _0x3d30cd), _0xa9f1 * 26), _0xd6f7c3 * 0.45, _0x258e95[_0x5cc121[_0x27cf4d(899)]] || _0x25bea6[_0x27cf4d(2252)], _0x27cf4d(2008), false, 1, true, _0x2db969[1]);
        }
        if (_0xbb69eb[_0x27cf4d(1959)].renderPlayerNames) {
          _0xc6ca02[_0x27cf4d(1054)](_0x2e9c18, _0x39371b, _0xe639a7, _0x125222 - _0xd6f7c3 * _0x6731f0, _0xd6f7c3 * 0.55, _0x29f20d == _0x27cf4d(496) ? _0x25bea6.guiwhite : _0x29f20d, _0x27cf4d(2008), false, 1, true, _0x2db969[1]);
        }
        if (_0xbb69eb[_0x27cf4d(1959)][_0x27cf4d(1018)] || typeof _0x5cc121.score === _0xc6ca02.LyjEq) {
          _0xc6ca02[_0x27cf4d(1369)](_0x2e9c18, _0xc6ca02[_0x27cf4d(2347)](typeof _0x5cc121[_0x27cf4d(1736)], _0xc6ca02[_0x27cf4d(890)]) ? _0x5cc121[_0x27cf4d(1736)] : _0x244bdd[_0x27cf4d(1684)](_0x5cc121[_0x27cf4d(1736)], 1), _0xe639a7, _0xc6ca02[_0x27cf4d(1636)](_0x125222, _0xd6f7c3 * 1.45), _0xc6ca02.TynlS(0.3, _0xd6f7c3), _0x29f20d == _0x27cf4d(496) ? _0x25bea6[_0x27cf4d(2252)] : _0x29f20d, _0xc6ca02[_0x27cf4d(2232)], false, 1, true, _0x2db969[1]);
        }
        _0x2db969[1][_0x27cf4d(790)] = 1;
      }
    }
  }
  function _0x285464(_0x356f69, _0x36170f) {
    if (_0xbb69eb.mobile) {
      return _0xc6ca02[_0x3a4163(1986)](_0x4ad4f5, _0x356f69, _0x36170f);
    }
    _0x1269e8.set(_0xc6ca02.ZrYjG(0, _0xbb69eb.died || _0xbb69eb.statHover || _0xbb69eb.canSkill && !_0x4ede5a.skills.every(_0x5a0c20 => _0x5a0c20.cap === _0x5a0c20[_0x3a4163(531)])));
    _0xbb69eb.clickables.stat.hide();
    let _0x24c100 = 7;
    let _0x455bf0 = 18;
    let _0xfdb43b = 45;
    let _0x134333 = _0x36170f - 10;
    let _0x580ee4 = _0x134333;
    let _0x479bc1 = _0x356f69 + 3 + _0xc6ca02.qOAgC(_0x1269e8.get() - 1, _0x455bf0 + 50 + _0xc6ca02.dhomw(_0x134333, _0x44a1af(_0x4ede5a.skills.reduce((_0x56fae2, _0x42411a) => Math.max(_0x56fae2, _0x42411a.cap), 0))));
    let _0x22d338 = _0xc6ca02.lJkDe(_0xbb69eb.screenHeight - _0x356f69 - 5.5, _0x455bf0);
    let _0x4dfd36 = 11;
    let _0x1b2ae6;
    try {
      _0x1b2ae6 = _0x4ede5a.getStatNames(_0xbb69eb[_0x3a4163(1440)][parseInt(_0x4ede5a[_0x3a4163(1821)][_0x3a4163(1860)]("-")[0])][_0x3a4163(752)]);
    } catch (_0x3de071) {
      _0x1b2ae6 = _0x4ede5a[_0x3a4163(1605)](_0xbb69eb[_0x3a4163(729)][0].statnames);
    }
    let _0x27b168 = _0xc6ca02.sZtel(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio);
    for (let _0x12caef = 0; _0xc6ca02[_0x3a4163(1725)](_0x12caef, _0x4ede5a[_0x3a4163(1399)][_0x3a4163(1878)]); _0x12caef++) {
      _0x4dfd36--;
      let _0x172db0 = _0x4ede5a[_0x3a4163(1399)][_0x12caef];
      let _0xe2a923 = _0x1b2ae6[_0xc6ca02[_0x3a4163(1219)](_0x4dfd36, 1)];
      let _0x349981 = _0x172db0[_0x3a4163(531)];
      let _0x2a7e53 = _0x25bea6[_0x172db0[_0x3a4163(562)]];
      let _0x504224 = _0x172db0.softcap;
      let _0x31ae9d = _0x172db0[_0x3a4163(1793)];
      if (!_0x504224) {
        continue;
      }
      _0x134333 = _0x580ee4;
      let _0x5335d1 = 0;
      let _0x2179dd = _0xc6ca02[_0x3a4163(2090)](_0x504224, _0x5335d1);
      let _0xce2c5f = _0xc6ca02[_0x3a4163(1861)](_0x504224, _0x31ae9d);
      if (_0x2179dd) {
        _0x5335d1 = _0x504224;
      }
      _0xf1e94e(_0x479bc1 + _0xc6ca02.VRNdF(_0x455bf0, 2), _0xc6ca02[_0x3a4163(1456)](_0x479bc1 - _0x455bf0 / 2, _0x134333 * _0xc6ca02[_0x3a4163(1084)](_0x44a1af, _0x504224)) - 14, _0xc6ca02[_0x3a4163(1506)](_0x22d338, _0x455bf0 / 2), _0xc6ca02[_0x3a4163(2109)](_0x455bf0 - 2.8, _0x2f50a4[_0x3a4163(1827)][_0x3a4163(954)]), _0x25bea6.black);
      _0xc6ca02.njhgn(_0xf1e94e, _0xc6ca02.taluy(_0x479bc1, _0x455bf0 / 2), _0xc6ca02.cjsME(_0xc6ca02.jlZRz(_0x479bc1 + _0xc6ca02.FrMIT(_0x455bf0, 2), _0x134333 * _0xc6ca02.FpRvP(_0x44a1af, _0x504224)), _0xfdb43b), _0x22d338 + _0x455bf0 / 2, _0xc6ca02[_0x3a4163(1636)](_0x455bf0, 3), _0x25bea6[_0x3a4163(1709)]);
      _0xf1e94e(_0xc6ca02[_0x3a4163(788)](_0x479bc1, _0xc6ca02[_0x3a4163(1364)](_0x455bf0, 2)), _0xc6ca02[_0x3a4163(1706)](_0x479bc1, _0x455bf0 / 2) + _0xc6ca02[_0x3a4163(1195)](_0x134333, _0xc6ca02.XqpJu(_0x44a1af, _0x349981)) - _0xfdb43b, _0xc6ca02.aNftF(_0x22d338, _0xc6ca02[_0x3a4163(1305)](_0x455bf0, 2)), _0x455bf0 - 5.5 + _0x2f50a4.graphical.barChunk, _0x25bea6[_0x3a4163(724)]);
      _0xf1e94e(_0x479bc1 + _0x455bf0 / 2, _0x479bc1 + _0x455bf0 / 2 + _0xc6ca02[_0x3a4163(1130)](_0x134333, _0xc6ca02[_0x3a4163(1995)](_0x44a1af, _0x349981)) - _0xfdb43b, _0x22d338 + _0x455bf0 / 2, _0x455bf0 - 3.5, _0x2a7e53);
      if (_0xce2c5f) {
        _0x2db969[2][_0x3a4163(1741)] = 1;
        _0x2db969[2][_0x3a4163(2195)] = _0x25bea6[_0x3a4163(916)];
        for (let _0xf4890d = _0xc6ca02[_0x3a4163(1076)](_0x504224, 1); _0xf4890d < _0x5335d1; _0xf4890d++) {
          _0xc6ca02[_0x3a4163(2276)](_0x3545f6, _0xc6ca02.wjtHl(_0x479bc1, _0x134333 * _0x44a1af(_0xf4890d)) - _0xfdb43b, _0x22d338 + 1.5, _0x479bc1 + _0xc6ca02[_0x3a4163(1905)](_0x134333, _0xc6ca02[_0x3a4163(998)](_0x44a1af, _0xf4890d)) - _0xfdb43b, _0xc6ca02[_0x3a4163(873)](_0x22d338, 3) + _0x455bf0);
        }
      }
      _0x2db969[2][_0x3a4163(2195)] = _0x25bea6[_0x3a4163(724)];
      _0x2db969[2][_0x3a4163(1741)] = 1;
      for (let _0x5345be = 1; _0x5345be < _0x349981 + 1; _0x5345be++) {
        _0x3545f6(_0xc6ca02[_0x3a4163(795)](_0x479bc1, _0x134333 * _0xc6ca02[_0x3a4163(864)](_0x44a1af, _0x5345be)) - _0xfdb43b, _0x22d338 + 1.5, _0xc6ca02[_0x3a4163(2124)](_0x479bc1, _0x134333 * _0xc6ca02[_0x3a4163(1620)](_0x44a1af, _0x5345be)) - _0xfdb43b, _0xc6ca02[_0x3a4163(2076)](_0x22d338, 3) + _0x455bf0);
      }
      _0x134333 = _0x580ee4 * _0xc6ca02.VKfSl(_0x44a1af, _0x5335d1);
      let _0x401f3c = _0x349981 == _0x31ae9d ? _0x2a7e53 : !_0x4ede5a.points || _0xc6ca02[_0x3a4163(2068)](_0x504224, _0x31ae9d) && _0x349981 == _0x504224 ? _0x25bea6.grey : _0x25bea6[_0x3a4163(2252)];
      _0xc6ca02[_0x3a4163(2036)](_0x2e9c18, _0xe2a923, Math[_0x3a4163(1072)](_0x479bc1 + _0x134333 / 2) - 5.5, _0xc6ca02[_0x3a4163(1080)](_0x22d338, _0xc6ca02[_0x3a4163(688)](_0x455bf0, 2)), _0xc6ca02[_0x3a4163(912)](_0x455bf0, 4.1), _0x401f3c, _0x3a4163(2008), true);
      _0x2e9c18(`[${_0xc6ca02[_0x3a4163(1003)](_0x5a4e7b, _0x3a4163(1993).concat(_0x4dfd36))}]`, Math[_0x3a4163(1072)](_0xc6ca02.DhmNp(_0x479bc1 + _0x134333, _0xc6ca02.digJN(_0x455bf0, 0.25))) - 14.5, _0x22d338 + _0x455bf0 / 2, _0x455bf0 - 6, _0x401f3c, _0xc6ca02.mZRJF, true);
      if (_0x401f3c === _0x25bea6[_0x3a4163(2252)]) {
        _0xbb69eb[_0x3a4163(1323)][_0x3a4163(1491)][_0x3a4163(621)](_0xc6ca02[_0x3a4163(959)](_0x4dfd36, 1), _0xc6ca02[_0x3a4163(1816)](_0x479bc1, _0x27b168), _0x22d338 * _0x27b168, _0x134333 * _0x27b168, _0x455bf0 * _0x27b168);
      }
      if (_0x349981) {
        _0x2e9c18("+" + _0x349981, _0xc6ca02[_0x3a4163(1528)](Math[_0x3a4163(1072)](_0xc6ca02[_0x3a4163(813)](_0x479bc1 + _0x134333, 4)), 5.5), _0x22d338 + _0xc6ca02[_0x3a4163(2074)](_0x455bf0, 2), _0x455bf0 - 5, _0x2a7e53, _0x3a4163(675), true);
      }
      _0x22d338 -= _0xc6ca02[_0x3a4163(2386)](_0x455bf0, _0x24c100);
    }
    _0xbb69eb.clickables.hover.place(0, 0, _0xc6ca02.GtdYG(_0x22d338, _0x27b168), _0x134333 * 0.8 * _0x27b168, _0xc6ca02.YSMYK(_0xc6ca02.UrrOh(_0xbb69eb.screenHeight, _0x22d338), _0x27b168));
    if (_0xc6ca02.myhOo(_0x4ede5a.points, 0)) {
      _0xc6ca02.XutRL(_0x2e9c18, "x" + _0x4ede5a.points, Math.round(_0xc6ca02.AJQTT(_0x479bc1, _0x134333) - 2) - 13, _0xc6ca02.ANMdB(Math.round(_0x22d338 + _0x455bf0 - 4), 2), 18.5, _0x25bea6.guiwhite, "right");
    }
  }
  function _0x3b0fda(_0x2fd34c) {
    let _0x31176e = 460;
    let _0xd5f947 = 75;
    let _0x470e4a = 0;
    let _0x420eed = 26;
    let _0x4b8ede = _0xc6ca02.CdDrf(_0xbb69eb.screenWidth, _0x31176e) / 2;
    let _0x278808 = _0xbb69eb.screenHeight - 22 - _0x420eed;
    if (_0x2f50a4.graphical.oldUIStyle) {
      _0x278808 += 2.5;
      _0x31176e -= 90;
      _0xd5f947 -= 37;
      _0x420eed = 25;
      _0x4b8ede = _0xc6ca02.USdhm(_0xc6ca02.LIIzA(_0xbb69eb.screenWidth, _0x31176e), 2);
    }
    _0x2db969[2].lineWidth = 10;
    let _0x3aaa93 = _0x2f50a4.graphical.oldUIStyle ? 5 : 3;
    _0xf1e94e(_0x4b8ede, _0xc6ca02.BcUWz(_0x4b8ede, _0x31176e), _0xc6ca02.rAVzA(_0x278808, _0xc6ca02.fvEZb(_0x420eed, 2)), _0xc6ca02.EOTkn(_0xc6ca02.IiPks(_0x420eed, 3), _0x2f50a4.graphical.barChunk), _0x25bea6.black);
    _0xf1e94e(_0x4b8ede, _0xc6ca02.JFPzk(_0x4b8ede, _0x31176e), _0xc6ca02.jwGQu(_0x278808, _0x420eed / 2), _0xc6ca02.xbGXu(_0x420eed, 3), _0x25bea6.dgrey);
    _0xc6ca02.zyktR(_0xf1e94e, _0x4b8ede, _0x4b8ede + _0xc6ca02.GyENh(_0x31176e, _0x4ede5a.__s.getProgress()), _0xc6ca02.brSCK(_0x278808, _0xc6ca02.RjxJt(_0x420eed, 2)), _0xc6ca02.bBhji(_0x420eed, 3.5), _0x25bea6.teal);
    _0x2e9c18(_0xc6ca02.gQegl("Level ", _0x4ede5a.__s.getLevel()) + " " + _0x4ede5a.class, _0x4b8ede + _0x31176e / 2, _0x2f50a4.graphical.oldUIStyle ? _0xc6ca02.jgwxQ(_0x278808, _0x420eed / 2) + 8 : _0xc6ca02.taluy(_0x278808, _0x420eed / 2) + 9, _0x2f50a4.graphical.oldUIStyle ? 20.5 : 21, _0x25bea6.guiwhite, _0xc6ca02.JPzxs, false, 6);
    _0x420eed = 17;
    _0x278808 -= _0xc6ca02.CtFST(_0x420eed, 5);
    if (_0x2f50a4.graphical.oldUIStyle) {
      _0x278808 += 2;
      _0xd5f947 = 35;
    }
    if (_0xbb69eb.GUIStatus.renderPlayerKillbar) {
      _0x470e4a = -112.2;
      _0xd5f947 = 160;
      if (_0x2f50a4.graphical.oldUIStyle) {
        _0x470e4a = -90.2;
        _0xd5f947 = 120;
      }
      _0xc6ca02.ZIELm(_0xf1e94e, _0xc6ca02.kXNUi(_0x4b8ede, _0xd5f947) - _0x470e4a, _0xc6ca02.XwujR(_0x4b8ede, _0x31176e) - _0xd5f947 - _0x470e4a, _0x278808 + _0xc6ca02.FrMIT(_0x420eed, 2), _0x420eed - _0x3aaa93 + _0x2f50a4.graphical.barChunk, _0x25bea6.black);
      _0xc6ca02.ErnwD(_0xf1e94e, _0xc6ca02.zilTi(_0xc6ca02.TUpBa(_0x4b8ede, _0xd5f947), _0x470e4a), _0xc6ca02.FTbti(_0xc6ca02.cjsME(_0x4b8ede + _0x31176e, _0xd5f947), _0x470e4a), _0x278808 + _0xc6ca02.FRzzq(_0x420eed, 2), _0xc6ca02.xbGXu(_0x420eed, _0x3aaa93), _0x25bea6.grey);
      _0xc6ca02.zyktR(_0xf1e94e, _0xc6ca02.iAjGw(_0xc6ca02.JGOZN(_0x4b8ede, _0xd5f947), _0x470e4a), _0xc6ca02.TxCly(_0xc6ca02.iAjGw(_0x4b8ede, _0x470e4a), _0xc6ca02.KVzMy(_0x31176e, _0xd5f947 / _0x31176e + _0xc6ca02.LZmTx(_0xc6ca02.XLyIR(_0x31176e - _0xd5f947 * 2, _0x31176e), 1 ? Math.min(1, _0x4ede5a.__s.getKills()[0] / 1) : 1))), _0xc6ca02.wLfDI(_0x278808, _0x420eed / 2), _0x420eed - _0x3aaa93 - 0.5, _0x25bea6.ruby);
      _0x3aaa93 = _0x2f50a4.graphical.oldUIStyle ? 5 : 6;
      _0x2e9c18(_0xc6ca02.uMLYN(_0xc6ca02.ggiOZ, _0x244bdd.formatKills(..._0x4ede5a.__s.getKills())), _0xc6ca02.lAAtF(_0xc6ca02.TxCly(_0x4b8ede, _0xc6ca02.SrqUY(_0x31176e, 2)), _0x470e4a), _0xc6ca02.TxCly(_0x278808 + _0x420eed / 2, _0x3aaa93), _0x2f50a4.graphical.oldUIStyle ? 12 : 13, _0x25bea6.guiwhite, "center");
      _0x3aaa93 = _0x2f50a4.graphical.oldUIStyle ? 5 : 3;
      _0x470e4a = 72.5;
      _0xd5f947 = 120;
      if (_0x2f50a4.graphical.oldUIStyle) {
        _0x470e4a = 65.5;
        _0xd5f947 = 95;
      }
    }
    _0xf1e94e(_0xc6ca02.CSyJD(_0x4b8ede + _0xd5f947, _0x470e4a), _0xc6ca02.KJamP(_0xc6ca02.hBhZD(_0xc6ca02.HQYBB(_0x4b8ede, _0x31176e), _0xd5f947), _0x470e4a), _0xc6ca02.mvpek(_0x278808, _0xc6ca02.fGHzV(_0x420eed, 2)), _0x420eed - _0x3aaa93 + _0x2f50a4.graphical.barChunk, _0x25bea6.black);
    _0xf1e94e(_0xc6ca02.DJLLQ(_0x4b8ede + _0xd5f947, _0x470e4a), _0xc6ca02.IIjZg(_0x4b8ede, _0x31176e) - _0xd5f947 - _0x470e4a, _0x278808 + _0xc6ca02.fGTMv(_0x420eed, 2), _0x420eed - _0x3aaa93, _0x25bea6.grey);
    _0xf1e94e(_0x4b8ede + _0xd5f947 - _0x470e4a, _0xc6ca02.MGpsC(_0x4b8ede - _0x470e4a, _0x31176e * (_0xd5f947 / _0x31176e + _0xc6ca02.HdquC(_0xc6ca02.VrCsA(_0xc6ca02.OHYCp(_0x31176e, _0xc6ca02.WkBSi(_0xd5f947, 2)), _0x31176e), _0x2fd34c ? Math.min(1, _0xc6ca02.xlCGd(_0x4ede5a.__s.getScore(), _0x2fd34c)) : 1))), _0xc6ca02.MGpsC(_0x278808, _0xc6ca02.coLWR(_0x420eed, 2)), _0xc6ca02.oPsav(_0xc6ca02.zLVgR(_0x420eed, _0x3aaa93), 0.5), _0x25bea6.green);
    _0x3aaa93 = _0x2f50a4.graphical.oldUIStyle ? 6 : 6;
    _0x2e9c18(_0xc6ca02.MZDrZ("Score: ", _0x244bdd.formatLargeNumber(Math.round(_0x4ede5a.__s.getScore()))), _0xc6ca02.Doywy(_0x4b8ede + _0x31176e / 2, _0x470e4a), _0xc6ca02.BirQx(_0xc6ca02.uvksy(_0x278808, _0xc6ca02.kgrrk(_0x420eed, 2)), _0x3aaa93), _0x2f50a4.graphical.oldUIStyle ? 12.5 : 13, _0x25bea6.guiwhite, "center");
    _0x2db969[2].lineWidth = 4;
    var _0x2c8ba9 = _0xbb69eb.player.name.substring(7, _0xc6ca02.IIjZg(_0xbb69eb.player.name.length, 1));
    _0x2e9c18(_0x2c8ba9, _0xc6ca02.JjzfX(Math.round(_0x4b8ede + _0xc6ca02.NFzZr(_0x31176e, 2)), 1.5), Math.round(_0xc6ca02.CdDrf(_0x278808 - 10, 4)) - 1, 31, _0xbb69eb.nameColor == _0xc6ca02.zjuKG ? _0x25bea6.guiwhite : _0xbb69eb.nameColor, _0xc6ca02.JPzxs);
  }
  function _0x3c27d6() {
    if (_0xc6ca02.ncocY(_0xc6ca02.oPLeA(100, _0x4ede5a.fps), 100)) {
      _0xbb69eb[_0x753cf0(1042)][_0x753cf0(966)] = _0x25bea6.orange;
    } else {
      _0xbb69eb[_0x753cf0(1042)][_0x753cf0(966)] = _0x25bea6[_0x753cf0(2252)];
    }
    if (_0xbb69eb.metrics.rendertime < 10) {
      _0xbb69eb.metrics.rendertime_color = _0x25bea6.orange;
    } else {
      _0xbb69eb[_0x753cf0(770)][_0x753cf0(1194)] = _0x25bea6[_0x753cf0(2252)];
    }
    if (_0xbb69eb.serverStats.mspt > 65) {
      _0xbb69eb[_0x753cf0(1042)][_0x753cf0(1439)] = _0x25bea6[_0x753cf0(709)];
    } else if (_0xc6ca02.jWNus(_0xbb69eb[_0x753cf0(1042)][_0x753cf0(1277)], 30)) {
      _0xbb69eb.serverStats.mspt_color = _0x25bea6[_0x753cf0(1767)];
    } else if (_0xc6ca02.vthoV(_0xbb69eb[_0x753cf0(1042)].mspt, 15)) {
      _0xbb69eb[_0x753cf0(1042)][_0x753cf0(1439)] = _0x25bea6[_0x753cf0(2252)];
    } else {
      _0xbb69eb.serverStats[_0x753cf0(1439)] = _0x25bea6.lgreen;
    }
  }
  function _0x554aea(_0x3afb67, _0x10fc0f, _0x36baf1) {
    let _0x107287 = _0x10fc0f;
    let _0x3859a3 = _0xc6ca02.HRBLR(_0x107287 / _0xbb69eb.gameWidth, _0xbb69eb.gameHeight);
    let _0x334ab9 = Math.ceil(_0xc6ca02.cvJOp(_0x4ede5a.upgrades.length, 7));
    let _0x44fd4f = _0xbb69eb.mobile ? _0x3afb67 : _0xc6ca02.ZBnDB(_0xbb69eb.screenWidth - _0x3afb67, _0x107287) - 5;
    let _0x2bb1ac = _0xbb69eb.mobile ? _0x3afb67 : _0xc6ca02.lJkDe(_0xc6ca02.mypkK(_0xbb69eb.screenHeight, _0x3859a3) - _0x3afb67, 5);
    if (_0x2f50a4.graphical.oldUIStyle) {
      _0x44fd4f += 5;
      _0x2bb1ac += 5;
    }
    if (_0xbb69eb.GUIStatus.renderMinimap) {
      if (_0xbb69eb[_0x42cab7(819)]) {
        _0x2bb1ac += _0xbb69eb[_0x42cab7(2298)] ? _0xc6ca02.NKfmd(_0xc6ca02.IygHV(_0x10fc0f / 1.5, _0x21804d.get()) * _0x334ab9, 1.5) + _0xc6ca02[_0x42cab7(1130)](_0x3afb67, _0xc6ca02[_0x42cab7(1590)](_0x334ab9, 1.55)) + 7 : 0;
        _0x2bb1ac += _0xbb69eb[_0x42cab7(901)] || _0xbb69eb.showSkill ? _0xc6ca02[_0x42cab7(1603)](_0xc6ca02.VRNdF(_0x1269e8[_0x42cab7(1376)]() * _0x10fc0f, 2.6), _0xc6ca02[_0x42cab7(502)](_0x3afb67, 0.75)) : 0;
      }
      let _0x34c669 = _0xc6ca02[_0x42cab7(2324)](_0x44fd4f, _0x107287 / 2);
      let _0x51fd82 = _0xc6ca02[_0x42cab7(1718)](_0x2bb1ac, _0x3859a3 / 2);
      _0x2db969[2].globalAlpha = 0.35;
      _0x2db969[2].save();
      _0x2db969[2][_0x42cab7(816)] = _0x25bea6.white;
      if (_0xbb69eb[_0x42cab7(1759)][_0x42cab7(1924)] == true) {
        _0x326964(_0x44fd4f + _0xc6ca02.NKfmd(_0x107287, 2), _0xc6ca02.RQTNG(_0x2bb1ac, _0xc6ca02[_0x42cab7(1847)](_0x3859a3, 2)), _0xc6ca02.YgIIX(_0x107287, 2));
      } else {
        _0x4466c1(_0x44fd4f, _0x2bb1ac, _0x107287, _0x3859a3);
      }
      _0x2db969[2][_0x42cab7(612)]();
      if (_0xbb69eb.advanced[_0x42cab7(1924)] == true) {
        _0x2db969[2].arc(_0xc6ca02[_0x42cab7(1966)](_0x44fd4f, _0xc6ca02[_0x42cab7(784)](_0x107287, 2)), _0xc6ca02.QttzF(_0x2bb1ac, _0x3859a3 / 2), _0x107287 / 2, 0, Math.PI * 2);
      } else {
        _0x2db969[2][_0x42cab7(609)](_0x44fd4f, _0x2bb1ac, _0x107287, _0x3859a3);
      }
      _0x2db969[2][_0x42cab7(622)]();
      if (_0xbb69eb[_0x42cab7(1174)][_0x42cab7(1878)]) {
        let _0x2a8740 = _0xbb69eb.roomSetup[0][_0x42cab7(1878)];
        let _0x5d3444 = _0xbb69eb[_0x42cab7(1174)][_0x42cab7(1878)];
        let _0x5cb1d1 = 0;
        let _0x37799d = _0xbb69eb[_0x42cab7(1632)].cx[_0x42cab7(497)];
        let _0x5151e9 = _0xbb69eb[_0x42cab7(1632)].cy.animY;
        for (let _0x2e1300 = 0; _0xc6ca02[_0x42cab7(817)](_0x2e1300, _0x5d3444); _0x2e1300++) {
          let _0x5762aa = 0;
          for (let _0xb2360 = 0; _0xc6ca02[_0x42cab7(1899)](_0xb2360, _0x2a8740); _0xb2360++) {
            let _0x34de0c = _0xbb69eb.roomSetup[_0x2e1300][_0xb2360];
            let _0x19219e = (_0xc6ca02[_0x42cab7(460)](_0xb2360, _0x2a8740) - 0.5) * _0xbb69eb[_0x42cab7(1801)];
            let _0x38f389 = (_0xc6ca02[_0x42cab7(2263)](_0x2e1300, _0x5d3444) - 0.5) * _0xbb69eb[_0x42cab7(1871)];
            let _0x1ea543 = _0x19219e - _0x37799d;
            let _0x256921 = _0xc6ca02.WmPRN(_0x38f389, _0x5151e9);
            let _0x361e59 = _0x2f50a4[_0x42cab7(1987)][_0x42cab7(1534)] ? _0x34c669 + _0xc6ca02[_0x42cab7(1480)](_0xc6ca02[_0x42cab7(2245)](_0x1ea543, _0xbb69eb.gameWidth), _0x107287) : _0xc6ca02[_0x42cab7(2083)](_0x44fd4f, _0xc6ca02.RbsMM(_0x5762aa, _0x107287) / _0x2a8740);
            let _0x2733ef = _0x2f50a4[_0x42cab7(1987)][_0x42cab7(1534)] ? _0xc6ca02[_0x42cab7(2083)](_0x51fd82, _0xc6ca02[_0x42cab7(991)](_0x256921, _0xbb69eb[_0x42cab7(1871)]) * _0x3859a3) : _0x2bb1ac + _0xc6ca02.dfLkb(_0x5cb1d1, _0x3859a3) / _0x5d3444;
            let _0x18bc6f = _0x107287 / _0x2a8740;
            let _0x11376a = _0x3859a3 / _0x5d3444;
            if (!_0x34de0c) {
              _0x2db969[2][_0x42cab7(816)] = _0x1ee804[_0x42cab7(1414)](_0xc6ca02[_0x42cab7(623)], true);
              _0xc6ca02[_0x42cab7(2010)](_0x4466c1, _0x361e59, _0x2733ef, _0x18bc6f, _0x11376a);
            } else {
              let _0x3c028b = _0x34de0c[_0x42cab7(562)];
              if (_0x3c028b == _0xc6ca02.WeDjc) {
                _0x34de0c[_0x42cab7(562)] = _0xc6ca02.HtUYx;
              }
              if (_0x34de0c[_0x42cab7(1049)]) {
                _0x2db969[2][_0x42cab7(790)] = 1;
                _0x2db969[2][_0x42cab7(1002)](_0x34de0c[_0x42cab7(1049)], _0x361e59, _0x2733ef, _0x18bc6f, _0x11376a);
              }
              _0x2db969[2][_0x42cab7(790)] = 0.4;
              _0x2db969[2][_0x42cab7(816)] = _0x1ee804[_0x42cab7(1414)](_0x3c028b);
              if (_0xc6ca02[_0x42cab7(1307)](_0x1ee804[_0x42cab7(1414)](_0x3c028b), _0x1ee804.color.white)) {
                _0x4466c1(_0x361e59, _0x2733ef, _0x18bc6f, _0x11376a);
              }
            }
            ;
            _0x5762aa++;
          }
          _0x5cb1d1++;
        }
      }
      _0x2db969[2].globalAlpha = 1;
      for (let _0x1bbe46 of _0x394d47[_0x42cab7(1376)]()) {
        _0x2db969[2][_0x42cab7(816)] = _0x1ee804[_0x42cab7(2070)](_0x1ee804[_0x42cab7(565)](_0x1bbe46[_0x42cab7(562)]), _0x25bea6.black, 0.3);
        _0x2db969[2][_0x42cab7(790)] = _0x1bbe46[_0x42cab7(909)];
        let _0x1673ab = _0xc6ca02.Mplgy(_0x1bbe46.x, _0xbb69eb[_0x42cab7(1632)].cx[_0x42cab7(497)]);
        let _0x25b6f7 = _0x1bbe46.y - _0xbb69eb[_0x42cab7(1632)].cy[_0x42cab7(1753)];
        let _0x460bae = _0x2f50a4.game.centeredMinimap ? _0xc6ca02[_0x42cab7(2374)](_0x34c669, _0xc6ca02[_0x42cab7(2322)](_0x1673ab, _0xbb69eb.gameWidth) * _0x107287) : _0x44fd4f + _0xc6ca02[_0x42cab7(2012)](_0xc6ca02.EWicL(_0x1bbe46.x, _0xbb69eb[_0x42cab7(1801)]), 0.5) * _0x107287;
        let _0x4a088c = _0x2f50a4[_0x42cab7(1987)][_0x42cab7(1534)] ? _0xc6ca02.nAlvo(_0x51fd82, _0x25b6f7 / _0xbb69eb.gameHeight * _0x3859a3) : _0xc6ca02[_0x42cab7(2336)](_0x2bb1ac, _0xc6ca02.QEmIe(_0xc6ca02[_0x42cab7(891)](_0x1bbe46.y, _0xbb69eb[_0x42cab7(1871)]) + 0.5, _0x3859a3));
        switch (_0x1bbe46[_0x42cab7(1821)]) {
          case 2:
            let _0x1a6f93 = _0xc6ca02.LCJtP(_0x1bbe46.size, 2) / 1.1283791671;
            let _0x3a1239 = _0xc6ca02[_0x42cab7(1761)](_0xc6ca02[_0x42cab7(1454)](_0x1a6f93, _0xbb69eb[_0x42cab7(1801)]), _0x107287);
            _0xc6ca02[_0x42cab7(1087)](_0x4466c1, _0x460bae - _0x3a1239, _0xc6ca02[_0x42cab7(696)](_0x4a088c, _0x3a1239), _0xc6ca02.JzioN(_0x3a1239, 2), _0x3a1239 * 2);
            break;
          case 1:
            let _0x2c06ab = _0x1bbe46[_0x42cab7(2153)] / _0xbb69eb.gameWidth * _0x107287;
            _0xc6ca02[_0x42cab7(2338)](_0x326964, _0x460bae, _0x4a088c, _0x2c06ab);
            break;
          case 0:
            if (_0xc6ca02.JhMve(_0x1bbe46.id, _0x4ede5a[_0x42cab7(2398)])) {
              _0x326964(_0x460bae, _0x4a088c, !_0xbb69eb[_0x42cab7(819)] ? 1.5 : 2.75);
            }
            break;
        }
      }
      _0x2db969[2][_0x42cab7(790)] = 1;
      _0x2db969[2][_0x42cab7(1741)] = 1;
      _0x2db969[2][_0x42cab7(2195)] = _0x25bea6.guiblack;
      _0x2db969[2].fillStyle = _0x25bea6.guiblack;
      _0x326964(_0x2f50a4[_0x42cab7(1987)][_0x42cab7(1534)] ? _0x34c669 : _0x44fd4f + _0xc6ca02[_0x42cab7(1843)](_0xbb69eb[_0x42cab7(1632)].cx[_0x42cab7(497)] / _0xbb69eb[_0x42cab7(1801)] + 0.5, _0x107287), _0x2f50a4.game[_0x42cab7(1534)] ? _0x51fd82 : _0x2bb1ac + (_0xbb69eb[_0x42cab7(1632)].cy.animY / _0xbb69eb[_0x42cab7(1871)] + 0.5) * _0x3859a3, !_0xbb69eb[_0x42cab7(819)] ? 2 : 3.5, false);
      _0x2db969[2][_0x42cab7(2378)]();
      _0x2db969[2][_0x42cab7(790)] = 1;
      _0x2db969[2][_0x42cab7(816)] = _0x25bea6[_0x42cab7(724)];
      _0x2db969[2][_0x42cab7(1741)] = 3.5;
      if (_0xc6ca02.BkYyD(_0xbb69eb[_0x42cab7(1759)][_0x42cab7(1924)], true)) {
        _0xc6ca02.NQLNq(_0x326964, _0xc6ca02[_0x42cab7(1007)](_0x44fd4f, _0xc6ca02[_0x42cab7(560)](_0x107287, 2)), _0x2bb1ac + _0x3859a3 / 2, _0x107287 / 2, true);
      } else {
        _0x4466c1(_0x44fd4f, _0x2bb1ac, _0x107287, _0x3859a3, true);
      }
    }
    if (_0xbb69eb.mobile || !_0xbb69eb.GUIStatus.renderMinimap) {
      _0x44fd4f = _0xc6ca02.JzCDi(_0xc6ca02.WoeAE(_0xbb69eb.screenWidth, _0x3afb67), _0x107287);
      _0x2bb1ac = _0xbb69eb.screenHeight - _0x3afb67;
    }
    if (_0xbb69eb.showDebug) {}
    if (!_0xbb69eb.showDebug) {
      _0x2bb1ac += 39;
    }
    _0x3c27d6();
    if (!_0xbb69eb.metrics.latency.length) {
      _0xbb69eb.metrics[_0x42cab7(1413)][_0x42cab7(1798)](0);
    }
    let _0x55af1a = _0xc6ca02.oBcvm(_0xbb69eb.metrics.latency.reduce((_0x25c175, _0x1e2c9d) => _0x25c175 + _0x1e2c9d, 1), _0xbb69eb.metrics.latency.length) - 1;
    let _0x35ccaf = _0xbb69eb.player.renderx / 30;
    let _0x352d5f = _0xbb69eb.player.rendery / 30;
    let _0x4d7072 = _0xc6ca02.dPYqf;
    let _0x5b6fbf = _0xc6ca02.AOzMY(_0xc6ca02.ZtAXX(_0x491179, _0xbb69eb.version ?? "v?", 32), 2);
    let _0x3fce41 = Math.max(_0xc6ca02.Cnjgm(_0x491179, _0x4d7072, 32)) / 16;
    let _0x401701 = _0xbb69eb.showDebug ? 4.1 : 2;
    let _0x4e257b = _0xc6ca02.cvaZu(Math.round(_0xc6ca02.FonGz(_0x44fd4f, _0x107287 / _0x401701)), 0.5);
    let _0x1d4a0d = _0x1ee804.getColor({
      gradient: true,
      asset: [{
        color: `${_0x25bea6.purple}`
      }, {
        color: `${_0x25bea6.magenta}`
      }]
    }, _0x2db969[2], _0xc6ca02.CGumc(_0x4e257b, _0x3fce41), _0xc6ca02.hwqAX(_0x3fce41, 0.085), _0xc6ca02.cViAM(_0x4e257b, _0x3fce41), 0);
    if (_0xbb69eb.showDebug) {
      let _0xf7b3fc = (_0x294a96, _0x1adbc5) => {
        if (_0x1adbc5) {
          _0xbb69eb.renderingInfo.turretEntities += _0x294a96.length;
        } else {
          _0xbb69eb.renderingInfo.entities += _0x294a96.length;
        }
        for (let _0x3becfc of _0x294a96) {
          if (_0x3becfc.name && _0xc6ca02.BZvFU(_0x3becfc.id, _0x4ede5a[_0x1a9987(2398)])) {
            _0xbb69eb.renderingInfo[_0x1a9987(2268)]++;
          }
          if (_0x3becfc[_0x1a9987(1606)][_0x1a9987(1878)]) {
            _0xc6ca02[_0x1a9987(2207)](_0xf7b3fc, _0x3becfc[_0x1a9987(1606)], true);
          }
        }
        ;
      };
      _0xc6ca02[_0x42cab7(1105)](_0xf7b3fc, _0xbb69eb[_0x42cab7(620)], false);
      if (!_0xbb69eb[_0x42cab7(1778)]) {
        _0xbb69eb.tankSpeedHistory = [];
      }
      const _0x6a2a28 = 5;
      let _0x2eea43 = _0xc6ca02.PCuDB(Math[_0x42cab7(1510)](_0xc6ca02[_0x42cab7(1195)](_0xbb69eb[_0x42cab7(1632)].vx, _0xbb69eb[_0x42cab7(1632)].vx) + _0xbb69eb[_0x42cab7(1632)].vy * _0xbb69eb[_0x42cab7(1632)].vy), _0x2f50a4[_0x42cab7(2388)]);
      _0x2eea43 = _0x2eea43 * 0.765;
      _0xbb69eb[_0x42cab7(1778)][_0x42cab7(1798)](_0x2eea43);
      if (_0xc6ca02.aJQZM(_0xbb69eb[_0x42cab7(1778)].length, _0x6a2a28)) {
        _0xbb69eb[_0x42cab7(1778)][_0x42cab7(2309)]();
      }
      let _0x29e61b = _0xc6ca02[_0x42cab7(635)](_0xbb69eb[_0x42cab7(1778)][_0x42cab7(1229)]((_0x34bcb4, _0x1cb570) => _0x34bcb4 + _0x1cb570, 0), _0xbb69eb.tankSpeedHistory[_0x42cab7(1878)]);
      _0x2e9c18(_0x4d7072, _0xc6ca02[_0x42cab7(842)](_0xc6ca02.DmMlG(_0x44fd4f + _0x107287, _0x5b6fbf), 4), _0xc6ca02[_0x42cab7(1131)](_0x2bb1ac, 50) - _0xc6ca02.WbqCI(7, 14) - 2, 15, _0x1d4a0d, _0xc6ca02[_0x42cab7(1500)]);
      _0x2e9c18(_0xbb69eb.version ?? "v?", _0xc6ca02.ehDiF(_0x44fd4f, _0x107287), _0xc6ca02[_0x42cab7(908)](_0xc6ca02[_0x42cab7(1131)](_0x2bb1ac, 50) - _0xc6ca02[_0x42cab7(1040)](7, 14), 2), 15, _0x25bea6.magenta, _0x42cab7(2113));
      _0xc6ca02.CPZim(_0x2e9c18, _0xbb69eb[_0x42cab7(1042)][_0x42cab7(1316)] + _0x42cab7(1800).concat(_0xc6ca02[_0x42cab7(2282)](_0xbb69eb.serverStats[_0x42cab7(1316)], 1) ? "" : "s"), _0x44fd4f + _0x107287, _0xc6ca02[_0x42cab7(997)](_0xc6ca02.yUCgA(_0x2bb1ac, 50), 84), 10, _0x25bea6[_0x42cab7(2252)], _0x42cab7(2113));
      _0xc6ca02[_0x42cab7(458)](_0x2e9c18, _0xbb69eb[_0x42cab7(770)][_0x42cab7(2116)].toFixed(1) + _0xc6ca02.tToSL, _0x44fd4f + _0x107287, _0x2bb1ac - 50 - 70, 10, _0x25bea6[_0x42cab7(2252)], _0xc6ca02[_0x42cab7(1500)]);
      _0xc6ca02[_0x42cab7(458)](_0x2e9c18, _0x42cab7(2189)[_0x42cab7(1780)](_0xbb69eb[_0x42cab7(2344)][_0x42cab7(620)], " entities"), _0x44fd4f + _0x107287, _0x2bb1ac - 50 - _0xc6ca02[_0x42cab7(657)](4, 14), 10, _0x25bea6[_0x42cab7(2252)], _0x42cab7(2113));
      _0x2e9c18(_0x42cab7(1639)[_0x42cab7(1780)](_0xc6ca02[_0x42cab7(1121)](_0xbb69eb[_0x42cab7(1122)][_0x42cab7(1588)], 1000)[_0x42cab7(1173)](1), _0x42cab7(1446)).concat((_0xbb69eb.bandwidth[_0x42cab7(863)] / 1000).toFixed(1), _0x42cab7(2092)), _0xc6ca02[_0x42cab7(1988)](_0x44fd4f, _0x107287), _0xc6ca02[_0x42cab7(527)](_0xc6ca02.fASPL(_0x2bb1ac, 50), _0xc6ca02[_0x42cab7(598)](3, 14)), 10, _0x25bea6.guiwhite, "right");
      _0xc6ca02[_0x42cab7(2346)](_0x2e9c18, _0xbb69eb[_0x42cab7(770)][_0x42cab7(1889)] + _0xc6ca02.yzmgV, _0xc6ca02[_0x42cab7(1604)](_0x44fd4f, _0x107287), _0xc6ca02.qfXPQ(_0x2bb1ac - 50, 28), 10, _0x25bea6.guiwhite, _0xc6ca02[_0x42cab7(1500)]);
      _0x2e9c18("§"[_0x42cab7(1780)](_0xbb69eb[_0x42cab7(770)].rendertime_color, "§ ")[_0x42cab7(1780)](_0xbb69eb.metrics[_0x42cab7(487)], _0x42cab7(1424)) + "§"[_0x42cab7(1780)](_0xbb69eb[_0x42cab7(1042)].mspt_color, "§ ").concat(_0xbb69eb[_0x42cab7(1042)][_0x42cab7(1277)], _0x42cab7(663)), _0x44fd4f + _0x107287, _0x2bb1ac - 50 - 14, 10, _0x25bea6[_0x42cab7(2252)], _0xc6ca02[_0x42cab7(1500)]);
      _0xc6ca02[_0x42cab7(2194)](_0x2e9c18, _0xc6ca02[_0x42cab7(1718)](_0xc6ca02[_0x42cab7(1200)](_0xc6ca02[_0x42cab7(2136)](_0xc6ca02.QlCyT(_0x55af1a[_0x42cab7(1173)](0), _0xc6ca02[_0x42cab7(494)]), _0xbb69eb.serverStats[_0x42cab7(1375)]), " "), _0xbb69eb[_0x42cab7(2057)]), _0x44fd4f + _0x107287, _0xc6ca02.uiKOw(_0x2bb1ac, 50), 10, _0x25bea6.guiwhite, _0xc6ca02.mZRJF);
    } else if (!_0xbb69eb[_0x42cab7(1959)][_0x42cab7(1197)]) {
      _0xc6ca02[_0x42cab7(2194)](_0x2e9c18, _0x4d7072, _0xc6ca02.gDFTt(_0x44fd4f, _0x107287), _0xc6ca02[_0x42cab7(1835)](_0xc6ca02[_0x42cab7(2044)](_0x2bb1ac, 50), _0xc6ca02[_0x42cab7(1129)](3, 14)) - 2, 15, _0x1d4a0d, _0xc6ca02[_0x42cab7(1500)]);
      _0x2e9c18(_0xbb69eb[_0x42cab7(1042)].players + _0x42cab7(1800)[_0x42cab7(1780)](_0xc6ca02[_0x42cab7(1275)](_0xbb69eb[_0x42cab7(1042)][_0x42cab7(1316)], 1) ? "" : "s"), _0xc6ca02[_0x42cab7(1356)](_0x44fd4f, _0x107287), _0xc6ca02.xbGXu(_0xc6ca02[_0x42cab7(1282)](_0x2bb1ac, 50), 28), 10, _0x25bea6[_0x42cab7(2252)], _0x42cab7(2113));
      _0x2e9c18("§"[_0x42cab7(1780)](_0xbb69eb[_0x42cab7(1042)][_0x42cab7(1439)], "§ ")[_0x42cab7(1780)](_0xbb69eb[_0x42cab7(1042)][_0x42cab7(1277)], _0x42cab7(663)), _0x44fd4f + _0x107287, _0xc6ca02[_0x42cab7(837)](_0xc6ca02.nAEkV(_0x2bb1ac, 50), _0xc6ca02[_0x42cab7(1920)](1, 14)), 10, _0x25bea6[_0x42cab7(2252)], _0x42cab7(2113));
      _0x2e9c18(_0x55af1a[_0x42cab7(1173)](0) + _0xc6ca02[_0x42cab7(494)] + _0xbb69eb[_0x42cab7(1042)][_0x42cab7(1375)], _0x44fd4f + _0x107287, _0x2bb1ac - 50, 10, _0x25bea6[_0x42cab7(2252)], "right");
    } else {
      _0xc6ca02[_0x42cab7(627)](_0x2e9c18, _0x4d7072, _0x44fd4f + _0x107287, _0xc6ca02[_0x42cab7(1079)](_0xc6ca02[_0x42cab7(1463)](_0xc6ca02[_0x42cab7(2022)](_0x2bb1ac, 22), _0xc6ca02[_0x42cab7(2395)](2, 14)), 2), 15, _0x1d4a0d, _0xc6ca02[_0x42cab7(1500)]);
    }
  }
  function _0x4935f8(_0xfb79ab, _0x555e48, _0x434a66) {
    let _0x29251a = _0x597f1d.get();
    let _0x1d51bc = 9;
    let _0x394859 = _0x555e48;
    let _0x375132 = 18;
    let _0x3b60a0 = _0xc6ca02.GWPZZ(_0xbb69eb.screenWidth - _0xfb79ab, 10);
    let _0x48e7bd = _0xc6ca02.dsXuA(_0xfb79ab, _0x375132) + 13;
    let _0x32fde5 = _0xbb69eb.mobile ? Math.min(_0x29251a.data.length, 6) : _0x29251a.data.length;
    if (_0x2f50a4.graphical.oldUIStyle) {
      _0x3b60a0 += 10;
      _0x48e7bd -= 5;
    }
    _0x2d7970.set(_0xc6ca02.Wwiru(_0xc6ca02.hRkEt(0, _0x32fde5), 0));
    let _0x290a3f = _0x2d7970.get();
    _0x3b60a0 -= _0x32fde5 ? _0xc6ca02.oEwwT(_0x394859, _0x290a3f) : _0x394859 * _0x290a3f;
    let _0x5eae7f = _0x21804d.get();
    if (_0xbb69eb.mobile) {
      if (_0xbb69eb.canUpgrade && _0xc6ca02.roWTZ(40 + _0xc6ca02.WbqCI(_0x4ede5a.upgrades.length, _0xc6ca02.srwzK(149.5, 17)), _0xc6ca02.CEetW(1.4, _0x3b60a0))) {
        _0x48e7bd += _0xc6ca02.yNGFP(_0x555e48 / 1.4, _0x5eae7f);
      }
      _0x48e7bd += _0xbb69eb.canSkill || _0xbb69eb.showSkill ? _0xc6ca02.RkGCt(_0x555e48 / 2.2, _0x1269e8.get()) : 0;
    }
    if (_0x32fde5 > 0 && _0x290a3f > 0.01) {
      let _0x3ddbea = _0xc6ca02[_0x18ec2b(669)](_0xc6ca02[_0x18ec2b(1884)](_0xc6ca02[_0x18ec2b(1654)](_0x375132, _0x1d51bc), _0x32fde5), 26);
      _0x2db969[2][_0x18ec2b(816)] = _0x18ec2b(1917);
      _0x2db969[2].strokeStyle = "rgba(255, 255, 255, 0.01)";
      _0x2db969[2][_0x18ec2b(1741)] = 2;
      _0x2db969[2][_0x18ec2b(612)]();
      if (_0x2db969[2].roundRect) {
        _0x2db969[2].roundRect(_0xc6ca02[_0x18ec2b(692)](_0x3b60a0, 14), _0xc6ca02[_0x18ec2b(2132)](_0x48e7bd, 20), _0xc6ca02.ehDiF(_0x394859, 40), _0x3ddbea, 8);
      } else {
        _0x2db969[2].rect(_0xc6ca02[_0x18ec2b(822)](_0x3b60a0, 14), _0x48e7bd - 20, _0xc6ca02[_0x18ec2b(1284)](_0x394859, 40), _0x3ddbea);
      }
      _0x2db969[2][_0x18ec2b(1792)]();
      _0x2db969[2].stroke();
    }
    _0xc6ca02.xBwnR(_0x2e9c18, "Scoreboard", Math.round(_0x3b60a0 + _0xc6ca02.XKmeh(_0x394859, 2)) + 0.5, Math.round(_0x48e7bd - 6) + 0.5, _0x375132 + 3.5, _0x25bea6.guiwhite, "center", false, 1, 5.5);
    _0x48e7bd += 7;
    for (let _0x7ada39 = 0; _0x7ada39 < _0x32fde5; _0x7ada39++) {
      let _0x5aac0b = _0x29251a[_0x18ec2b(2291)][_0x7ada39];
      let _0x16b225 = _0x3efd84[_0x5aac0b.id];
      if (!_0x16b225) {
        _0x16b225 = _0x3efd84[_0x5aac0b.id] = {
          ..._0x5aac0b,
          leaderboardUpdate: _0x315c17,
          animX: _0xba6c4(0, 0.3, 1.5, 0.045, true),
          animY: _0xba6c4(0, 0.3, 1.5, 0.045, true),
          x: 0,
          y: _0x7ada39,
          targetX: 1,
          targetY: _0x7ada39
        };
      }
      if (_0x16b225.y !== _0x7ada39 && _0x16b225[_0x18ec2b(2204)] !== _0x7ada39) {
        _0x16b225[_0x18ec2b(2204)] = _0x7ada39;
      }
      _0x16b225.image = _0x5aac0b[_0x18ec2b(498)];
      _0x16b225[_0x18ec2b(1537)] = _0x5aac0b[_0x18ec2b(1537)];
      _0x16b225[_0x18ec2b(1437)] = _0x5aac0b[_0x18ec2b(1437)];
      _0x16b225[_0x18ec2b(2234)] = _0x5aac0b.label;
      _0x16b225[_0x18ec2b(1736)] = _0x5aac0b[_0x18ec2b(1736)];
      _0x16b225.nameColor = _0x5aac0b.nameColor;
      _0x16b225.visible = true;
      _0x16b225.update = _0x315c17;
    }
    for (let _0x3c5ed1 in _0x3efd84) {
      let _0x238369 = _0x3efd84[_0x3c5ed1];
      if (_0xc6ca02[_0x18ec2b(617)](_0x238369[_0x18ec2b(1290)], _0x315c17) && _0xc6ca02[_0x18ec2b(1896)](_0x238369[_0x18ec2b(1564)], 0)) {
        _0x238369.targetX = 0;
      }
      if (_0x238369[_0x18ec2b(1290)] === _0x315c17 && _0x238369[_0x18ec2b(1564)] === 0) {
        _0x238369[_0x18ec2b(1564)] = 1;
      }
      if (_0xc6ca02[_0x18ec2b(2125)](_0x238369[_0x18ec2b(497)][_0x18ec2b(1376)](), 0.999)) {
        _0x238369[_0x18ec2b(497)][_0x18ec2b(1410)](0);
        _0x238369.x = _0x238369[_0x18ec2b(1564)];
        if (_0xc6ca02[_0x18ec2b(579)](_0x238369.x, 0)) {
          _0x238369[_0x18ec2b(2316)] = false;
          delete _0x3efd84[_0x3c5ed1];
        }
        ;
      }
      if (_0xc6ca02[_0x18ec2b(1387)](_0x238369.animY[_0x18ec2b(1376)](), 0.999)) {
        _0x238369[_0x18ec2b(1753)].force(0);
        _0x238369.y = _0x238369[_0x18ec2b(2204)];
      }
      if (_0xc6ca02[_0x18ec2b(1896)](_0x238369.x, _0x238369.targetX)) {
        _0x238369[_0x18ec2b(497)].set(1);
      }
      if (_0x238369.y !== _0x238369[_0x18ec2b(2204)]) {
        _0x238369[_0x18ec2b(1753)][_0x18ec2b(1078)](1);
      }
      if (_0x238369.visible) {
        let _0x5f3be8 = _0xc6ca02[_0x18ec2b(534)](_0x375132, _0x238369[_0x18ec2b(1537)][_0x18ec2b(2144)]);
        let _0x47a142 = _0xc6ca02[_0x18ec2b(443)](_0xbb69eb[_0x18ec2b(834)] + _0xc6ca02.mrbCH(1.5, _0x375132) + _0xc6ca02.qOAgC(_0x5f3be8 * _0x238369.position[_0x18ec2b(2281)].x, Math[_0x18ec2b(877)]), 10);
        let _0x3adaa3 = _0x238369.x ? _0x3b60a0 : _0x47a142;
        if (_0xc6ca02.LAATX(_0x238369.x, _0x238369[_0x18ec2b(1564)])) {
          _0x3adaa3 = _0xc6ca02[_0x18ec2b(947)](_0x3adaa3, _0x238369[_0x18ec2b(497)][_0x18ec2b(1376)]() * _0xc6ca02[_0x18ec2b(1619)](_0x238369[_0x18ec2b(1564)] ? _0x3b60a0 : _0x47a142, _0x3adaa3));
        }
        let _0x502abe = _0x238369.y;
        if (_0x238369.y !== _0x238369[_0x18ec2b(2204)]) {
          _0x502abe = _0xc6ca02[_0x18ec2b(1213)](_0x238369.y, _0x238369[_0x18ec2b(1753)][_0x18ec2b(1376)]() * (_0x238369[_0x18ec2b(2204)] - _0x238369.y));
        }
        let _0x4b77e8 = _0x48e7bd + _0xc6ca02[_0x18ec2b(1843)](_0x1d51bc + _0x375132, _0x502abe);
        _0xf1e94e(_0x3adaa3, _0x3adaa3 + _0x394859, _0xc6ca02[_0x18ec2b(775)](_0x4b77e8, _0x375132 / 2) - 0.7, _0xc6ca02[_0x18ec2b(1158)](_0x375132, 3) + _0x2f50a4[_0x18ec2b(1827)][_0x18ec2b(954)], _0x25bea6[_0x18ec2b(724)]);
        _0xf1e94e(_0x3adaa3, _0xc6ca02[_0x18ec2b(1047)](_0x3adaa3, _0x394859), _0xc6ca02[_0x18ec2b(1557)](_0xc6ca02[_0x18ec2b(1593)](_0x4b77e8, _0x375132 / 2), 0.7), _0x375132 - 3, _0x25bea6[_0x18ec2b(916)]);
        let _0x358ad8 = Math[_0x18ec2b(456)](1, _0x238369.score / _0x434a66);
        _0xc6ca02[_0x18ec2b(785)](_0xf1e94e, _0x3adaa3, _0xc6ca02.TmFlI(_0x3adaa3, _0xc6ca02[_0x18ec2b(583)](_0x394859, _0x358ad8)), _0xc6ca02.SwdJI(_0x4b77e8, _0xc6ca02[_0x18ec2b(1808)](_0x375132, 2)) - 0.7, _0x375132 - 3.5, _0x1ee804.modifyColor(_0x238369.barColor, "mirror 0 1 0 false"));
        let _0x8ae1ba = _0x238369.nameColor || _0x18ec2b(702);
        let _0x1aa879 = _0x238369[_0x18ec2b(2234)][_0x18ec2b(943)]("#") ? _0x238369[_0x18ec2b(2234)].replace("##", Math[_0x18ec2b(1072)](_0x238369[_0x18ec2b(1736)])[_0x18ec2b(2304)]())[_0x18ec2b(1159)]("#s", _0xc6ca02[_0x18ec2b(579)](1, Math[_0x18ec2b(1072)](_0x238369[_0x18ec2b(1736)])) ? "" : "s") : false;
        _0x2e9c18(_0x1aa879 ? _0x1aa879 : _0x238369[_0x18ec2b(2234)] + _0xc6ca02[_0x18ec2b(1590)](": ", _0x244bdd[_0x18ec2b(1684)](Math[_0x18ec2b(1072)](_0x238369[_0x18ec2b(1736)]))), _0xc6ca02[_0x18ec2b(1622)](_0x3adaa3, _0xc6ca02[_0x18ec2b(882)](_0x394859, 2)), _0xc6ca02[_0x18ec2b(676)](_0x4b77e8, _0x375132 / 2), _0x375132 - 4.5, _0x8ae1ba == _0xc6ca02[_0x18ec2b(2141)] ? _0x25bea6[_0x18ec2b(2252)] : _0x8ae1ba, "center", true);
        if (_0x238369[_0x18ec2b(1137)]) {
          let _0x361795 = _0xc6ca02[_0x18ec2b(1131)](_0x3adaa3 - _0x375132 * 1.9, _0x5f3be8 * _0x238369.position.middle.x * Math[_0x18ec2b(877)]);
          let _0x2d7e94 = _0xc6ca02[_0x18ec2b(1589)](_0x4b77e8, _0xc6ca02[_0x18ec2b(1946)](0.5, _0x375132)) - _0xc6ca02.dqZKD(_0xc6ca02[_0x18ec2b(1232)](_0x5f3be8, _0x238369[_0x18ec2b(1537)][_0x18ec2b(2281)].y), Math[_0x18ec2b(877)]);
          let _0x67d558 = _0x238369[_0x18ec2b(562)];
          let _0x5b4256 = 1.2;
          _0x3e6e39(_0x67d558, _0x361795, _0x2d7e94, _0x238369[_0x18ec2b(498)], _0xc6ca02[_0x18ec2b(1912)](1, _0x5f3be8) * _0x5b4256, 1, _0xc6ca02[_0x18ec2b(1044)](_0xc6ca02[_0x18ec2b(2025)](_0x5f3be8, _0x5f3be8) / _0x238369[_0x18ec2b(498)][_0x18ec2b(2153)], _0x5b4256), _0xc6ca02[_0x18ec2b(1092)](_0xc6ca02[_0x18ec2b(1809)](_0xc6ca02[_0x18ec2b(2299)](_0x5f3be8, _0x5f3be8), _0x238369.image[_0x18ec2b(2153)]) / 8.5, _0x5b4256), -Math.PI / 4, true, _0x2db969[2], false, _0x238369[_0x18ec2b(498)].render, false, true);
        }
      }
    }
    _0x315c17++;
  }
  function _0x4e1a5d(_0x5cf21b, _0xd346df) {
    if (_0xbb69eb.optionsMenu_Anim.isOpened) {
      _0xbb69eb.clickables[_0x2ec8d9(1477)][_0x2ec8d9(974)]();
    }
    if (_0x4ede5a.upgrades.length > 0) {
      let _0x285fdd = 12;
      let _0x11d11e = _0xc6ca02[_0x2ec8d9(1286)](_0xd346df, 2.2);
      let _0x114c58 = _0x11d11e;
      _0xbb69eb[_0x2ec8d9(713)] = _0xbb69eb.mobile ? 3 : 4;
      if (!_0xbb69eb.canUpgrade) {
        _0x2d0fde.force(-_0xbb69eb[_0x2ec8d9(713)] * _0xc6ca02[_0x2ec8d9(2336)](_0x11d11e, _0x285fdd));
        _0xbb69eb[_0x2ec8d9(2298)] = true;
      } else if (_0xbb69eb.pullUpgradeMenu) {
        _0x2d0fde.set(_0xc6ca02[_0x2ec8d9(2395)](-_0xbb69eb[_0x2ec8d9(713)], _0x11d11e + _0x285fdd));
      } else {
        _0x2d0fde[_0x2ec8d9(1078)](0);
      }
      let _0x544ced = _0x2d0fde[_0x2ec8d9(1376)]();
      _0x12d591 = Date.now() * 0.0005;
      _0x12d591 = _0xc6ca02[_0x2ec8d9(1395)](_0x12d591, _0xc6ca02[_0x2ec8d9(1464)](_0xc6ca02[_0x2ec8d9(1844)](Math[_0x2ec8d9(662)](_0x12d591 / Math.PI / 2), Math.PI), 2));
      let _0x195d52 = _0xc6ca02[_0x2ec8d9(1998)](_0x5cf21b, 15) + _0x544ced;
      let _0x5a4e93 = _0x195d52;
      let _0x59da70 = _0x5cf21b + 10;
      let _0x3fe314 = _0x195d52;
      let _0x350f55 = 0;
      let _0x5bb68a = _0x59da70;
      let _0x23aaf0 = 0;
      let _0x489a02 = 0;
      let _0x4837c8 = 0;
      let _0x3b3e8b = _0xc6ca02[_0x2ec8d9(1420)](_0xbb69eb[_0x2ec8d9(2126)][_0x2ec8d9(648)] / _0xbb69eb.screenHeight, _0xbb69eb.ratio);
      let _0x2ed6b4 = -1;
      let _0x2d6f5b = _0xbb69eb[_0x2ec8d9(1323)][_0x2ec8d9(1477)].check({
        x: _0xbb69eb[_0x2ec8d9(450)].x,
        y: _0xbb69eb[_0x2ec8d9(450)].y
      });
      for (let _0x3f0170 = 0; _0xc6ca02[_0x2ec8d9(2086)](_0x3f0170, _0x4ede5a[_0x2ec8d9(525)][_0x2ec8d9(1878)]); _0x3f0170++) {
        let _0xe16a38 = _0x4ede5a[_0x2ec8d9(525)][_0x3f0170];
        let _0x333478 = _0xe16a38[0];
        let _0x6ed069 = _0xc6ca02[_0x2ec8d9(2224)](_0xe16a38[1], _0x2ec8d9(941)) ? "" : _0xe16a38[1];
        let _0xb8b2f8 = _0xe16a38[2];
        if (_0xc6ca02[_0x2ec8d9(722)](_0x333478, _0x2ed6b4)) {
          const _0x29cacc = _0x2ec8d9(1289).split("|");
          let _0x46556b = 0;
          while (true) {
            switch (_0x29cacc[_0x46556b++]) {
              case "0":
                if (_0xc6ca02[_0x2ec8d9(541)](_0x3f0170, 0)) {
                  _0x59da70 += _0xc6ca02[_0x2ec8d9(2236)](_0xc6ca02.ICelI(_0x114c58, _0x285fdd), 15);
                }
                continue;
              case "1":
                if (_0xc6ca02.lUtqT(_0x6ed069[_0x2ec8d9(1878)], 0)) {
                  _0x2e9c18(" " + _0x6ed069, _0x195d52, _0x59da70, _0x285fdd * 1.8, _0x25bea6[_0x2ec8d9(2252)], _0xc6ca02.ooRnS, false);
                  _0x59da70 += _0xc6ca02.XiDUo(_0x285fdd, 2);
                }
                continue;
              case "2":
                _0x23aaf0 = 0;
                continue;
              case "3":
                _0x2ed6b4 = _0x333478;
                continue;
              case "4":
                _0x4837c8 = 0;
                continue;
              case "5":
                _0x5a4e93 = _0x195d52;
                continue;
            }
            break;
          }
        } else if (_0x23aaf0 === _0xbb69eb.columnCount) {
          _0x5a4e93 = _0x195d52;
          _0x59da70 += _0xc6ca02[_0x2ec8d9(1246)](_0x114c58, _0x285fdd);
          _0x23aaf0 = 0;
        } else if (_0xc6ca02.jWNus(_0x3f0170, 0) && _0x23aaf0 > 0) {
          _0x5a4e93 += _0x11d11e + _0x285fdd;
        }
        if (_0x59da70 > _0x5bb68a) {
          _0x5bb68a = _0x59da70;
        }
        _0x350f55 = Math[_0x2ec8d9(964)](_0x350f55, _0x5a4e93);
        if (!_0xbb69eb[_0x2ec8d9(2056)][_0x2ec8d9(1244)]) {
          _0xbb69eb[_0x2ec8d9(1323)].upgrade[_0x2ec8d9(621)](_0x3f0170, _0xc6ca02[_0x2ec8d9(601)](_0x5a4e93, _0x3b3e8b), _0x59da70 * _0x3b3e8b, _0xc6ca02[_0x2ec8d9(1954)](_0x11d11e, _0x3b3e8b), _0x114c58 * _0x3b3e8b);
        }
        let _0x44167f = _0xc6ca02[_0x2ec8d9(2202)](_0x5a4e7b, _0x2ec8d9(715)[_0x2ec8d9(1780)](_0x489a02 + 1));
        _0x155646(_0xb8b2f8, _0x5a4e93, _0x59da70, _0x11d11e, _0x114c58, 1, _0x12d591, 0.85, _0x4837c8++, !_0xbb69eb[_0x2ec8d9(819)] ? _0x44167f : false, !_0xbb69eb.mobile ? _0x489a02 == _0x2d6f5b : false);
        _0x23aaf0++;
        _0x489a02++;
      }
      let _0x433094 = 22;
      let _0x3d559e = _0x433094 - 6;
      let _0x18566c = _0xc6ca02[_0x2ec8d9(2015)];
      let _0x6d69eb = _0xc6ca02[_0x2ec8d9(2238)](_0x491179, _0x18566c, _0x3d559e);
      let _0x5b4d46 = _0x3fe314 + _0xc6ca02.ckHJI(_0x11d11e, 2);
      let _0x15cb02 = _0xc6ca02[_0x2ec8d9(2187)](_0x5bb68a + _0x114c58, _0x285fdd) + 15;
      _0x3f982f(_0x5b4d46, _0x15cb02, _0x6d69eb, _0x433094, 1, _0x2f50a4.graphical[_0x2ec8d9(1168)] ? _0x2ec8d9(2220) : _0x2ec8d9(609), _0x18566c, _0xc6ca02[_0x2ec8d9(1909)](_0x3d559e, 3.3), _0x25bea6[_0x2ec8d9(1008)], false, false, true, _0xc6ca02[_0x2ec8d9(640)], _0x3b3e8b, 0);
      if (_0x4ede5a.dailyTank && _0x4ede5a[_0x2ec8d9(987)][_0x2ec8d9(850)]) {
        let _0xc58c4f = _0x244bdd[_0x2ec8d9(507)](_0x4ede5a[_0x2ec8d9(987)][_0x2ec8d9(850)], _0x4ede5a[_0x2ec8d9(562)]);
        let _0x101c86 = _0xbb69eb[_0x2ec8d9(1323)].dailyTankUpgrade[_0x2ec8d9(1109)]({
          x: _0xbb69eb[_0x2ec8d9(450)].x,
          y: _0xbb69eb[_0x2ec8d9(450)].y
        });
        _0xc58c4f[_0x2ec8d9(1782)] = _0xc6ca02[_0x2ec8d9(1341)];
        _0x155646(_0xc58c4f, _0x195d52, _0xc6ca02[_0x2ec8d9(1893)](_0xc6ca02[_0x2ec8d9(1469)](_0x5bb68a, _0x114c58) + _0x285fdd, 50), _0x11d11e, _0x114c58, 1, _0x12d591, 0.8, 10, false, _0x101c86);
        _0x2e9c18(_0x2ec8d9(952), _0x195d52 + _0xc6ca02.YgIIX(_0x11d11e, 2), _0xc6ca02.enEwA(_0x5bb68a, _0x114c58) + _0x285fdd + 42, 11, _0x1ee804[_0x2ec8d9(1414)](36), _0xc6ca02[_0x2ec8d9(2232)]);
        _0xbb69eb[_0x2ec8d9(1323)][_0x2ec8d9(653)][_0x2ec8d9(1078)](_0x195d52 * _0x3b3e8b, _0xc6ca02[_0x2ec8d9(2393)](_0xc6ca02[_0x2ec8d9(578)](_0x5bb68a + _0x114c58, _0x285fdd), 50) * _0x3b3e8b, _0xc6ca02.iKbRs(_0x11d11e, _0x3b3e8b), _0xc6ca02.pOfQB(_0x114c58, _0x3b3e8b));
        if (_0x4ede5a.dailyTank[_0x2ec8d9(875)]) {
          _0xc6ca02.xWMyR(_0x3f982f, _0xc6ca02[_0x2ec8d9(1164)](_0x195d52, _0xc6ca02[_0x2ec8d9(1390)](_0x11d11e, 2)), _0xc6ca02[_0x2ec8d9(1284)](_0x5bb68a + _0x114c58 + _0x285fdd, 160), _0x6d69eb, _0x433094, 1, _0x2ec8d9(609), _0x2ec8d9(1068), _0xc6ca02[_0x2ec8d9(1252)](_0x3d559e, 3.3), _0x25bea6[_0x2ec8d9(1008)], false, false, true, _0x2ec8d9(1587), _0x3b3e8b, false);
        }
      }
      if (_0x2d6f5b > -1 && _0xc6ca02[_0x2ec8d9(712)](_0x2d6f5b, _0x4ede5a[_0x2ec8d9(525)][_0x2ec8d9(1878)]) && !_0xbb69eb[_0x2ec8d9(819)]) {
        let _0x51b648 = _0x4ede5a.upgrades[_0x2d6f5b][2];
        if (_0x51b648.upgradeTooltip && _0x51b648[_0x2ec8d9(1829)][_0x2ec8d9(1878)] > 0) {
          let _0x3135e2 = _0xc6ca02[_0x2ec8d9(1127)](_0x491179, _0x51b648.name, _0xd346df / 10);
          let _0x287d9a = _0xbb69eb.mouse.x * _0xbb69eb[_0x2ec8d9(834)] / _0xbb69eb[_0x2ec8d9(2126)][_0x2ec8d9(2205)] + 10;
          let _0x449791 = _0xc6ca02[_0x2ec8d9(1695)](_0xc6ca02[_0x2ec8d9(935)](_0xbb69eb[_0x2ec8d9(450)].y, _0xbb69eb[_0x2ec8d9(836)]) / _0xbb69eb[_0x2ec8d9(2126)][_0x2ec8d9(648)], 10);
          let _0x2ab390 = 8;
          let _0x6c10a7 = _0x51b648[_0x2ec8d9(1829)].split("\n");
          let _0x2e4065 = _0xc6ca02[_0x2ec8d9(654)](_0x449791, _0x2ab390) + _0xc6ca02[_0x2ec8d9(1677)](_0xd346df, 10);
          for (let _0x54c40f of _0x6c10a7) {
            _0x3135e2 = Math[_0x2ec8d9(964)](_0x3135e2, _0x491179(_0x54c40f, _0xc6ca02[_0x2ec8d9(2322)](_0xd346df, 15)));
          }
          _0x1ee804[_0x2ec8d9(1516)](_0x2db969[2], _0x25bea6[_0x2ec8d9(1709)]);
          _0x2db969[2].lineWidth /= 1.5;
          _0xc6ca02.KohrM(_0x4466c1, _0x287d9a, _0x449791, _0x3135e2 + _0xc6ca02.WkBSi(_0x2ab390, 3), _0xc6ca02[_0x2ec8d9(1603)](_0xc6ca02[_0x2ec8d9(2027)](_0xc6ca02[_0x2ec8d9(2329)](_0xd346df, _0x6c10a7[_0x2ec8d9(1878)] + 1), 10), _0xc6ca02[_0x2ec8d9(2301)](_0x2ab390, 3)), false);
          _0xc6ca02[_0x2ec8d9(860)](_0x4466c1, _0x287d9a, _0x449791, _0xc6ca02[_0x2ec8d9(1667)](_0x3135e2, _0x2ab390 * 3), _0xc6ca02[_0x2ec8d9(1014)](_0xc6ca02[_0x2ec8d9(1360)](_0xd346df, _0x6c10a7[_0x2ec8d9(1878)] + 1), 10) + _0x2ab390 * 3, true);
          _0x2db969[2][_0x2ec8d9(1741)] *= 1.5;
          _0xc6ca02.NNbZb(_0x2e9c18, _0x51b648[_0x2ec8d9(2369)], _0x287d9a + _0xc6ca02[_0x2ec8d9(430)](_0x2ab390, 1.5), _0x2e4065, _0xc6ca02[_0x2ec8d9(910)](_0xd346df, 10), _0x25bea6.guiwhite);
          for (let _0x243286 of _0x6c10a7) {
            _0x2e4065 += _0xc6ca02.QXyVI(_0x2ab390, _0xc6ca02[_0x2ec8d9(731)](_0xd346df, 15));
            _0xc6ca02[_0x2ec8d9(680)](_0x2e9c18, _0x243286, _0xc6ca02.APctv(_0x287d9a, _0x2ab390 * 1.5), _0x2e4065, _0xd346df / 15, _0x25bea6[_0x2ec8d9(2252)]);
          }
        }
      }
    } else {
      _0xbb69eb[_0x2ec8d9(2298)] = false;
      _0x2d0fde[_0x2ec8d9(1410)](0);
      _0xbb69eb.clickables[_0x2ec8d9(1477)][_0x2ec8d9(974)]();
      _0xbb69eb[_0x2ec8d9(1323)][_0x2ec8d9(960)][_0x2ec8d9(974)]();
    }
  }
  function _0x3dbe9a() {
    let _0x5a7b67 = Math.min(_0xbb69eb.mobileStatus.useBigJoysticks ? _0xc6ca02.gczxy(_0xbb69eb.screenWidth, 0.1) : _0xc6ca02.ehWGY(_0xbb69eb.screenWidth, 0.7), _0xbb69eb.mobileStatus.useBigJoysticks ? _0xc6ca02.QDnRd(_0xbb69eb.screenHeight, 0.16) : _0xbb69eb.screenHeight * 0.12);
    _0x2db969[2].globalAlpha = 0.3;
    _0x2db969[2].fillStyle = _0xc6ca02.zjuKG;
    _0x2db969[2].beginPath();
    _0x2db969[2].arc(_0xc6ca02.mBCwE(_0xc6ca02.qxmGe(_0xbb69eb.screenWidth, 1), 6), _0xc6ca02.dZXFZ(_0xbb69eb.screenHeight * 2, 3), _0x5a7b67, 0, Math.PI * 2);
    _0x2db969[2].arc(_0xc6ca02.aNWHk(_0xbb69eb.screenWidth, 5) / 6, _0xc6ca02.cGxfa(_0xbb69eb.screenHeight * 2, 3), _0x5a7b67, 0, _0xc6ca02.rglbS(2, Math.PI));
    _0x2db969[2].fill();
    _0x2db969[2].globalAlpha = 0.5;
    _0x2db969[2].fillStyle = "#ffffff";
    _0x2db969[2].beginPath();
    if (_0xbb69eb.mobileStatus.showJoysticks && _0xbb69eb.canvas.movementTouchPos) {
      _0x2db969[2].arc(_0xc6ca02.QXyVI(_0xbb69eb.canvas.movementTouchPos.x, _0xc6ca02.vhbmv(_0xc6ca02.bBcvs(_0xbb69eb.screenWidth, 1), 6)), _0xbb69eb.canvas.movementTouchPos.y + _0xc6ca02.FRzzq(_0xc6ca02.zvolu(_0xbb69eb.screenHeight, 2), 3), _0xc6ca02.VGnnh(_0x5a7b67, 2.5), 0, _0xc6ca02.iKbRs(2, Math.PI));
      _0x2db969[2].arc(_0xc6ca02.qqoff(_0xbb69eb.canvas.controlTouchPos.x, _0xc6ca02.hLaZQ(_0xbb69eb.screenWidth * 5, 6)), _0xc6ca02.GepeT(_0xbb69eb.canvas.controlTouchPos.y, _0xc6ca02.gczxy(_0xbb69eb.screenHeight, 2) / 3), _0x5a7b67 / 2.5, 0, _0xc6ca02.ZDIkH(2, Math.PI));
    }
    _0x2db969[2].fill();
    _0xc6ca02.CVcSM(_0x40f150);
  }
  ;
  function _0x40f150() {
    if (_0xbb69eb.mobileStatus.showCrosshair && (_0xbb69eb.mobileStatus.enableCrosshair || _0xbb69eb.gamepadMode)) {
      const _0x509c91 = {
        x: _0xc6ca02[_0x4f7bb9(726)](_0xc6ca02[_0x4f7bb9(1121)](_0xbb69eb[_0x4f7bb9(834)], 2), _0xbb69eb.player[_0x4f7bb9(1306)].x),
        y: _0xc6ca02[_0x4f7bb9(1106)](_0xbb69eb[_0x4f7bb9(836)] / 2, _0xbb69eb[_0x4f7bb9(1632)].target.y)
      };
      _0x2db969[2].globalAlpha = 0.5;
      _0x2db969[2][_0x4f7bb9(1741)] = 4;
      _0x2db969[2][_0x4f7bb9(2227)] = _0xc6ca02[_0x4f7bb9(2181)];
      _0x1ee804[_0x4f7bb9(1516)](_0x2db969[2], _0x25bea6[_0x4f7bb9(1538)]);
      _0x2db969[2][_0x4f7bb9(612)]();
      _0x2db969[2][_0x4f7bb9(1368)](_0x509c91.x, _0x509c91.y - 25);
      _0x2db969[2][_0x4f7bb9(994)](_0x509c91.x, _0x509c91.y + 25);
      _0x2db969[2][_0x4f7bb9(1368)](_0x509c91.x - 25, _0x509c91.y);
      _0x2db969[2][_0x4f7bb9(994)](_0x509c91.x + 25, _0x509c91.y);
      _0x2db969[2][_0x4f7bb9(651)]();
      _0x2db969[2][_0x4f7bb9(612)]();
      _0x2db969[2].arc(_0x509c91.x, _0x509c91.y, 6, 0, _0xc6ca02.oQyTR(2, Math.PI));
      _0x2db969[2].fill();
      _0x2db969[2][_0x4f7bb9(790)] = 1;
    }
  }
  function _0x89ce0f(_0x5ac976, _0xcd5dee) {
    const _0x28a1d1 = {
      eXnZJ: function (_0x11bb06, _0x3e1d20) {
        return _0xc6ca02.stGBO(_0x11bb06, _0x3e1d20);
      }
    };
    let _0x41ffd2 = (_0x2f232b, _0x491569, _0x2cf4ae, _0x468959, _0x1adca, _0x5498da, _0x7dc5f2) => {
      _0xbb69eb[_0x181f86(1323)][_0x181f86(1492)][_0x181f86(621)](_0x2f232b, _0xc6ca02[_0x181f86(1781)](_0x491569, _0x7dc5f2), _0xc6ca02.kaFkJ(_0x2cf4ae, _0x7dc5f2), _0x468959 * _0x7dc5f2, _0xc6ca02.UABrZ(_0x1adca, _0x7dc5f2));
      _0x2db969[2].globalAlpha = 0.5;
      _0x2db969[2].fillStyle = _0x25bea6[_0x181f86(916)];
      _0xc6ca02[_0x181f86(1087)](_0x4466c1, _0x491569, _0x2cf4ae, _0x468959, _0x1adca);
      _0x2db969[2][_0x181f86(790)] = 0.1;
      _0x2db969[2][_0x181f86(816)] = _0x25bea6[_0x181f86(724)];
      _0x4466c1(_0x491569, _0xc6ca02[_0x181f86(578)](_0x2cf4ae, _0x1adca * 0.6), _0x468959, _0x1adca * 0.4);
      _0x2db969[2][_0x181f86(790)] = 1;
      _0x2e9c18(_0x5498da, _0xc6ca02[_0x181f86(1205)](_0x491569, _0x468959 / 2), _0x2cf4ae + _0xc6ca02.MttBe(_0x1adca, 0.5), _0xc6ca02[_0x181f86(1360)](_0x1adca, 0.6), _0x25bea6[_0x181f86(2252)], _0x181f86(2008), true);
      _0x2db969[2][_0x181f86(2195)] = _0x25bea6.black;
      _0x2db969[2].lineWidth = 3;
      _0x4466c1(_0x491569, _0x2cf4ae, _0x468959, _0x1adca, true);
    };
    let _0x326e16 = (_0x3a7268, _0x5b6121, _0x49c535, _0x24f8a0, _0x29feeb, _0x5f00dd) => {
      let _0x52deec = _0x5b6121;
      let _0x831def = _0x49c535;
      let _0x45e941 = 0;
      for (let _0x295abf = 0; _0x295abf < _0x3a7268[_0x4e6163(1878)]; _0x295abf++) {
        for (let _0x55b9a0 = 0; _0x28a1d1.eXnZJ(_0x55b9a0, _0x3a7268[_0x295abf][_0x4e6163(1878)]); _0x55b9a0++) {
          _0x41ffd2(_0x3a7268[_0x295abf][_0x55b9a0][3] ?? _0x45e941, _0x52deec, _0x831def, _0x24f8a0 * (_0x3a7268[_0x295abf][_0x55b9a0][1] ?? 1), _0x24f8a0 * (_0x3a7268[_0x295abf][_0x55b9a0][2] ?? 1), _0x3a7268[_0x295abf][_0x55b9a0][0], _0x29feeb);
          _0x52deec += _0x24f8a0 * (_0x3a7268[_0x295abf][_0x55b9a0][1] ?? 1) + _0x5f00dd;
          _0x45e941++;
        }
        _0x52deec = _0x5b6121;
        _0x831def += Math[_0x4e6163(964)](..._0x3a7268[_0x295abf][_0x4e6163(2380)](_0x5a95f7 => _0x24f8a0 * (_0x5a95f7[2] ?? 1))) + _0x5f00dd;
      }
    };
    if (_0xbb69eb.clickables.mobileButtons.active == null) {
      _0xbb69eb[_0x1d99d3(1323)][_0x1d99d3(1492)][_0x1d99d3(547)] = false;
    }
    if (_0xbb69eb.clickables.mobileButtons.altFire == null) {
      _0xbb69eb[_0x1d99d3(1323)].mobileButtons.altFire = false;
    }
    _0xbb69eb.clickables.mobileButtons.hide();
    _0x21804d.set(0 + (_0xbb69eb.canUpgrade || _0xbb69eb.upgradeHover));
    let _0x110da7 = _0xbb69eb.canvas.height / _0xbb69eb.screenHeight / _0xbb69eb.ratio;
    let _0x40cc11 = Math.ceil(_0xc6ca02.ozCCn(_0x4ede5a.upgrades.length, 9));
    let _0x270559 = 0;
    if (_0xbb69eb.mobile) {
      _0x270559 += _0xbb69eb.canUpgrade ? _0xc6ca02.uMLYN(_0xc6ca02.IQyrB(_0xcd5dee / 1.5 * _0x21804d.get() * _0x40cc11 / 1.5, _0x5ac976 * _0xc6ca02.NtGQj(_0x40cc11, 1.55)), -20) : 0;
      _0x270559 += _0xbb69eb.canSkill || _0xbb69eb.showSkill ? _0xc6ca02.orqum(_0xc6ca02.ofXFB(_0x1269e8.get(), _0xcd5dee), 2.6) + _0x5ac976 / 0.75 : 0;
    }
    let _0x5e0d6e;
    let _0x57f238 = _0xc6ca02.fqwah(_0xcd5dee - _0x5ac976 * 2, 3);
    if (_0xbb69eb.mobile) {
      _0x5e0d6e = _0xbb69eb.clickables.mobileButtons.active ? [[[_0xbb69eb.clickables.mobileButtons.active ? "-" : "+"], [`Alt ${_0xbb69eb.clickables.mobileButtons.altFire ? _0xc6ca02.vCJvF : "Disabled"}`, 6], [`${!document.fullscreenElement ? "Full" : _0xc6ca02.lRxgV} Screen`, 5]], [["Autofire", 3.5], ["Reverse", 3.5], [_0xc6ca02.VKqzY, 5]], [[_0xc6ca02.xjAzI, 3.5], ["Override", 3.5], [_0xc6ca02.mHCyz, 5]], [[_0xc6ca02.bcovM, 3.5], ["Special", 3.5], ["Chat", 5]]] : [[[_0xbb69eb.clickables.mobileButtons.active ? "-" : "+"]]];
    }
    if (_0xbb69eb.clickables.mobileButtons.altFire) {
      _0x5e0d6e[_0x1d99d3(1798)]([["❖", 2, 2]]);
    }
    let _0x18dfb7 = _0xcd5dee;
    _0xc6ca02.GjfAy(_0x326e16, _0x5e0d6e, _0xc6ca02.gDFTt(_0x18dfb7, _0xc6ca02.QBiff(_0x5ac976, 2)), _0xc6ca02.Hwrmj(_0x270559, _0x5ac976), _0x57f238, _0x110da7, _0x5ac976);
  }
  function _0x4ad4f5(_0x1b640f, _0x862850) {
    _0xbb69eb.canSkill = _0xc6ca02.roWTZ(_0x4ede5a.points, 0) && _0x4ede5a.skills.some(_0x2ed6a2 => _0x2ed6a2[_0x43d552(531)] < _0x2ed6a2[_0x43d552(1793)]) && !_0xbb69eb.canUpgrade;
    _0xbb69eb.showSkill = !_0xbb69eb.canUpgrade && !_0xbb69eb.canSkill && _0xbb69eb.died;
    _0x1269e8.set(_0xbb69eb.canSkill || _0xbb69eb.showSkill || _0xbb69eb.disconnected ? 1 : 0);
    let _0x63683f = _0x1269e8.get();
    _0xbb69eb.clickables.stat.hide();
    let _0x5d0248 = _0x862850 / 2;
    let _0x26ac9c = _0x862850 / 3;
    let _0x2c545e = _0xc6ca02.RwScO(_0xc6ca02.WbqCI(2, _0x63683f) * _0x1b640f, _0x1b640f);
    let _0x4cb828;
    let _0x1b003c = _0xbb69eb.canvas.height / _0xbb69eb.screenHeight / _0xbb69eb.ratio;
    try {
      _0x4cb828 = _0x4ede5a.getStatNames(_0xbb69eb[_0x43d552(1440)][parseInt(_0x4ede5a[_0x43d552(1821)].split("-")[0])][_0x43d552(752)]);
    } catch (_0x32a2bf) {
      _0x4cb828 = _0x4ede5a[_0x43d552(1605)](_0xbb69eb[_0x43d552(729)][0][_0x43d552(752)]);
    }
    if (_0xbb69eb.canSkill || _0xbb69eb.showSkill) {
      for (let _0xb970b8 = 0; _0xc6ca02[_0x43d552(1097)](_0xb970b8, _0x4ede5a[_0x43d552(1399)].length); _0xb970b8++) {
        let _0x46f734 = _0x4ede5a[_0x43d552(1399)][_0xb970b8];
        let _0x433ccd = _0x46f734[_0x43d552(922)];
        if (_0xc6ca02[_0x43d552(2129)](_0x433ccd, 0)) {
          continue;
        }
        let _0x44daae = _0x46f734[_0x43d552(531)];
        let _0x1abda7 = _0x25bea6[_0x46f734[_0x43d552(562)]];
        let _0x4c14b2 = _0x46f734[_0x43d552(1793)];
        let _0x4c0cf7 = _0x4cb828[9 - _0xb970b8][_0x43d552(1860)](/\s+/);
        let _0x170c6e = Math[_0x43d552(662)](_0xc6ca02.mfnPT(_0x4c0cf7.length, 2));
        let [_0x992518, _0x406e10] = _0xc6ca02[_0x43d552(1749)](_0x4c0cf7.length, 1) ? [_0x4c0cf7[0], null] : [_0x4c0cf7[_0x43d552(1545)](0, _0x170c6e)[_0x43d552(1155)](" "), _0x4c0cf7.slice(_0x170c6e)[_0x43d552(1155)](" ")];
        _0x2db969[2][_0x43d552(790)] = 0.5;
        _0x2db969[2].fillStyle = _0x1abda7;
        _0xc6ca02[_0x43d552(1262)](_0x4466c1, _0x2c545e, _0x1b640f, _0x5d0248, _0xc6ca02[_0x43d552(688)](_0xc6ca02[_0x43d552(1646)](2, _0x26ac9c), 3));
        _0x2db969[2][_0x43d552(790)] = 0.1;
        _0x2db969[2][_0x43d552(816)] = _0x25bea6[_0x43d552(724)];
        _0xc6ca02[_0x43d552(2154)](_0x4466c1, _0x2c545e, _0xc6ca02.ZViZN(_0x1b640f, _0xc6ca02[_0x43d552(1051)](_0xc6ca02.qtYyL(_0x26ac9c * 2, 3) * 2, 3)), _0x5d0248, _0xc6ca02[_0x43d552(2248)](_0xc6ca02[_0x43d552(1305)](_0x26ac9c * 2, 3), 3));
        _0x2db969[2][_0x43d552(790)] = 1;
        _0x2db969[2][_0x43d552(816)] = _0x25bea6[_0x43d552(2252)];
        _0x4466c1(_0x2c545e, _0xc6ca02[_0x43d552(2250)](_0x1b640f, _0xc6ca02.oPLeA(_0x26ac9c, 2) / 3), _0x5d0248, _0xc6ca02[_0x43d552(544)](_0x26ac9c, 3));
        _0x2db969[2][_0x43d552(816)] = _0x1abda7;
        _0xc6ca02[_0x43d552(2010)](_0x4466c1, _0x2c545e, _0xc6ca02[_0x43d552(726)](_0x1b640f, _0x26ac9c * 2 / 3), _0xc6ca02[_0x43d552(1283)](_0xc6ca02[_0x43d552(2211)](_0x5d0248, _0x44daae), _0x433ccd), _0xc6ca02[_0x43d552(688)](_0x26ac9c, 3));
        _0x2db969[2][_0x43d552(2195)] = _0x25bea6[_0x43d552(724)];
        _0x2db969[2][_0x43d552(1741)] = 1;
        for (let _0x1b0e92 = 1; _0x1b0e92 < _0x4c14b2; _0x1b0e92++) {
          let _0x497472 = _0x2c545e + _0xc6ca02.XvroE(_0x1b0e92 / _0x433ccd, _0x5d0248);
          _0xc6ca02[_0x43d552(1087)](_0x3545f6, _0x497472, _0xc6ca02[_0x43d552(1641)](_0x1b640f, _0xc6ca02[_0x43d552(1270)](_0x26ac9c, 2) / 3), _0x497472, _0xc6ca02.mbDca(_0x1b640f, _0x26ac9c));
        }
        if (_0x4c14b2 !== 0 && !!_0x4ede5a[_0x43d552(2177)] && (_0x433ccd === _0x4c14b2 || !_0xc6ca02[_0x43d552(839)](_0x44daae, _0x433ccd))) {
          _0xbb69eb[_0x43d552(1323)].stat.place(_0xc6ca02[_0x43d552(1663)](9, _0xb970b8), _0xc6ca02.cpCZa(_0x2c545e, _0x1b003c), _0xc6ca02.hJwkP(_0x1b640f, _0x1b003c), _0x5d0248 * _0x1b003c, _0x26ac9c * _0x1b003c);
        }
        if (_0x406e10) {
          _0x2e9c18(_0x406e10, _0x2c545e + _0xc6ca02[_0x43d552(913)](_0x5d0248, 2), _0xc6ca02[_0x43d552(1622)](_0x1b640f, _0x26ac9c * 0.55), _0xc6ca02[_0x43d552(976)](_0x26ac9c, 5), _0x25bea6[_0x43d552(2252)], _0x43d552(2008));
          _0xc6ca02[_0x43d552(1614)](_0x2e9c18, _0x992518, _0x2c545e + _0xc6ca02.MZkuv(_0x5d0248, 2), _0x1b640f + _0xc6ca02.ZDIkH(_0x26ac9c, 0.3), _0xc6ca02[_0x43d552(882)](_0x26ac9c, 5), _0x25bea6[_0x43d552(2252)], _0xc6ca02.JPzxs);
        } else {
          _0xc6ca02[_0x43d552(2346)](_0x2e9c18, _0x992518, _0x2c545e + _0x5d0248 / 2, _0xc6ca02[_0x43d552(884)](_0x1b640f, _0xc6ca02[_0x43d552(2135)](_0x26ac9c, 0.425)), _0x26ac9c / 5, _0x25bea6[_0x43d552(2252)], _0xc6ca02[_0x43d552(2232)]);
        }
        if (_0xc6ca02[_0x43d552(942)](_0x44daae, 0)) {
          _0xc6ca02[_0x43d552(2194)](_0x2e9c18, "+"[_0x43d552(1780)](_0x44daae), _0xc6ca02[_0x43d552(2385)](_0x2c545e, _0xc6ca02[_0x43d552(560)](_0x5d0248, 2)), _0x1b640f + _0x26ac9c * 1.3, _0x26ac9c / 4, _0x1abda7, _0x43d552(2008));
        }
        _0x2db969[2][_0x43d552(2195)] = _0x25bea6[_0x43d552(724)];
        _0x2db969[2][_0x43d552(790)] = 1;
        _0x2db969[2][_0x43d552(1741)] = 3;
        _0x3545f6(_0x2c545e, _0xc6ca02.MGiVE(_0x1b640f, _0xc6ca02[_0x43d552(561)](_0x26ac9c * 2, 3)), _0xc6ca02[_0x43d552(1569)](_0x2c545e, _0x5d0248), _0xc6ca02.vurLD(_0x1b640f, _0xc6ca02[_0x43d552(1701)](_0x26ac9c, 2) / 3));
        _0x4466c1(_0x2c545e, _0x1b640f, _0x5d0248, _0x26ac9c, true);
        _0x2c545e += _0xc6ca02.UrCJz(_0x63683f, _0xc6ca02.uIneT(_0x5d0248, 14));
      }
      if (_0x4ede5a[_0x43d552(2177)] > 1) {
        _0x2e9c18("x"[_0x43d552(1780)](_0x4ede5a[_0x43d552(2177)]), _0x2c545e, _0xc6ca02[_0x43d552(1352)](_0x1b640f, 20), 20, _0x25bea6.guiwhite, _0xc6ca02.ooRnS);
      }
    }
  }
  ;
  let _0x339870 = 0;
  function _0x50a529(_0x507d02, _0x1a4f0f, _0x50ceff, _0x513d40, _0x54c854) {
    if (_0xc6ca02.eoDQz(_0xbb69eb.showChat, 0) || !_0xbb69eb.canvas.chatBox) {
      return;
    }
    if (_0xc6ca02.gdbvB(_0x50ceff.id, _0x4ede5a.playerid)) {
      let _0x2a4fac = _0xc6ca02[_0x514765(1781)](_0x54c854, _0x513d40);
      let _0x9a47d4 = Math[_0x514765(964)](20, _0x2a4fac);
      if (!_0xbb69eb[_0x514765(1687)]) {
        if (_0xc6ca02[_0x514765(2320)](_0x339870, 0)) {
          _0x34cf7a[_0x514765(1410)](0);
        }
        if (_0xc6ca02[_0x514765(856)](_0x339870, 200)) {
          return;
        }
        _0x339870++;
      } else if (_0x339870) {
        _0x339870 = 0;
        _0x34cf7a[_0x514765(1410)](0);
      }
      if (_0xbb69eb[_0x514765(1512)] && _0xbb69eb[_0x514765(1687)]) {
        _0xbb69eb.canvas[_0x514765(2131)][_0x514765(1355)]();
        _0xbb69eb.canvas.cv.focus();
        _0xbb69eb[_0x514765(1687)] = false;
        if (_0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(1760)]) {
          _0xbb69eb[_0x514765(2126)][_0x514765(2131)].value = "";
        }
      }
      _0x34cf7a[_0x514765(1078)](1);
      _0xbb69eb[_0x514765(632)] = _0xbb69eb[_0x514765(1687)] ? _0x34cf7a[_0x514765(1376)]() : 1 - _0x34cf7a.get();
      _0x507d02 += _0xbb69eb[_0x514765(834)] / 2;
      _0x1a4f0f += _0xbb69eb.screenHeight / 2;
      let _0x1f748a = _0xc6ca02[_0x514765(1847)](_0xc6ca02[_0x514765(552)](10.49, _0x9a47d4), 2);
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(1036)] = true;
      _0xbb69eb[_0x514765(2126)].chatBox[_0x514765(429)][_0x514765(562)] = _0x25bea6[_0x514765(724)];
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(429)].backgroundColor = _0x25bea6[_0x514765(2252)];
      _0xbb69eb[_0x514765(2126)].chatBox.style[_0x514765(739)] = _0x25bea6.black;
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)].style[_0x514765(1929)] = _0xc6ca02[_0x514765(1120)](_0x9a47d4 * 0.1, "px");
      _0xbb69eb[_0x514765(2126)].chatBox.style.opacity = _0xbb69eb[_0x514765(632)];
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(429)][_0x514765(2205)] = _0xc6ca02.rTDzk(_0xc6ca02[_0x514765(2312)]((_0x1f748a * 2 + _0x9a47d4 * 0.75) / _0xbb69eb[_0x514765(834)], 100), "%");
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(429)][_0x514765(648)] = _0xc6ca02[_0x514765(1865)](0.95, _0x9a47d4) + "px";
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(429)][_0x514765(675)] = _0xc6ca02[_0x514765(1904)](_0xc6ca02[_0x514765(2301)](_0xc6ca02[_0x514765(1931)](_0x507d02 - _0x1f748a - _0xc6ca02[_0x514765(1432)](0.75, _0x9a47d4) / 2, _0xbb69eb[_0x514765(834)]), 100), "%");
      _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(429)][_0x514765(581)] = _0xc6ca02.wBAtW(_0xc6ca02[_0x514765(2169)](_0xc6ca02.JAWXN(_0x1a4f0f, _0x9a47d4 * 2.26) - _0x9a47d4 * 0.55, _0xbb69eb.screenWidth) * window.innerWidth, "px");
      _0xbb69eb[_0x514765(2126)][_0x514765(1295)].style[_0x514765(486)] = _0xbb69eb[_0x514765(632)];
      _0xbb69eb.canvas[_0x514765(1295)][_0x514765(429)]["font-size"] = _0x9a47d4 * 0.5 + "px";
      _0xbb69eb.canvas[_0x514765(1295)][_0x514765(429)][_0x514765(562)] = _0x25bea6[_0x514765(724)];
      _0xbb69eb[_0x514765(2126)].chatInput[_0x514765(429)][_0x514765(2205)] = _0xc6ca02[_0x514765(1773)](_0xc6ca02[_0x514765(1905)](_0xc6ca02[_0x514765(1569)](_0x1f748a * 2, _0x9a47d4 * 0.35) / _0xbb69eb[_0x514765(834)], 100), "%");
      _0xbb69eb.canvas.chatInput[_0x514765(429)][_0x514765(648)] = _0x9a47d4 * 0.95 + "px";
      _0xbb69eb[_0x514765(2126)][_0x514765(1295)].style.left = _0xc6ca02[_0x514765(2225)](_0xc6ca02[_0x514765(528)]((_0xc6ca02[_0x514765(2348)](_0x507d02, _0x1f748a) - _0x9a47d4 * 0.35 / 2) / _0xbb69eb[_0x514765(834)], 100), "%");
      _0xbb69eb.canvas[_0x514765(1295)].style[_0x514765(581)] = _0xc6ca02.wXmgj(_0xc6ca02.UEHvL(_0xc6ca02[_0x514765(1079)](_0xc6ca02[_0x514765(2271)](_0x1a4f0f, _0xc6ca02[_0x514765(588)](_0x9a47d4, 2.26)), _0xc6ca02[_0x514765(2018)](0.55, _0x9a47d4)) / _0xbb69eb[_0x514765(834)], window[_0x514765(1110)]), "px");
      if (_0xbb69eb.canvas[_0x514765(2131)] && _0xc6ca02[_0x514765(1189)](_0xbb69eb.showChatGlide, 0.005) && !_0xbb69eb[_0x514765(1687)]) {
        _0x34cf7a[_0x514765(1410)](0);
        _0xbb69eb.canvas[_0x514765(1295)][_0x514765(1685)]();
        _0xbb69eb[_0x514765(2126)][_0x514765(2131)][_0x514765(1685)]();
        _0xbb69eb.canvas.chatBox = false;
      }
    }
  }
  let _0x1d8642 = () => {
    _0x1ee804.setColor(_0x2db969[2], "#000");
    _0x2db969[2].globalAlpha = 0.8;
    _0xc6ca02.KHGVz(_0x4466c1, 0, 0, _0xbb69eb.screenWidth, _0xbb69eb.screenHeight);
    let _0xc1b76e = _0xbb69eb.dailyTankAd.width;
    let _0xc0751 = _0xbb69eb.dailyTankAd.height;
    let _0x121b42 = _0xc6ca02.NDGox(_0xbb69eb.screenWidth, _0xc1b76e) / 2;
    let _0x39ae08 = _0xc6ca02.AXhqC(_0xc6ca02.rHotD(_0xbb69eb.screenHeight, _0xc0751), 2);
    _0x2db969[2].globalAlpha = 1;
    _0x1ee804.setColor(_0x2db969[2], "#000");
    _0x4466c1(_0x121b42, _0x39ae08, _0xc1b76e, _0xc0751);
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.grey);
    _0x2db969[2].lineWidth = 3;
    _0x4466c1(_0x121b42, _0x39ae08, _0xc1b76e, _0xc0751, true);
    if (_0xbb69eb.dailyTankAd.readyToRender) {
      _0x2db969[2][_0xefbcb0(1031)] = true;
      _0x2db969[2][_0xefbcb0(1002)](_0xbb69eb.dailyTankAd[_0xefbcb0(1948)], _0xc6ca02[_0xefbcb0(2310)](_0x121b42, 1.7), _0xc6ca02[_0xefbcb0(854)](_0x39ae08, 1.7), _0xc1b76e - 3.5, _0xc6ca02[_0xefbcb0(1169)](_0xc0751, 3.6));
      _0x2db969[2][_0xefbcb0(1031)] = false;
      if (_0xbb69eb[_0xefbcb0(1587)].isVideo) {
        if (!_0xbb69eb[_0xefbcb0(1587)][_0xefbcb0(1017)]) {
          _0xbb69eb[_0xefbcb0(1587)].videoBar = _0xc6ca02[_0xefbcb0(714)](_0x46b9c9, 0, 4, 1);
          _0xbb69eb[_0xefbcb0(1587)][_0xefbcb0(1017)][_0xefbcb0(1078)](0);
        }
        const _0x4581f5 = _0xbb69eb.dailyTankAd[_0xefbcb0(1948)][_0xefbcb0(857)];
        _0xbb69eb.dailyTankAd.videoBar[_0xefbcb0(1078)](_0xbb69eb.dailyTankAd[_0xefbcb0(1948)][_0xefbcb0(1192)]);
        _0x1ee804[_0xefbcb0(1516)](_0x2db969[2], _0xefbcb0(1794));
        _0x4466c1(_0xc6ca02[_0xefbcb0(1840)](_0x121b42, 1.8), _0x39ae08 + _0xc0751 - 22, Math[_0xefbcb0(456)](_0xc1b76e, _0xc6ca02[_0xefbcb0(764)](_0xbb69eb.dailyTankAd[_0xefbcb0(1948)][_0xefbcb0(1192)] * _0xc1b76e / _0x4581f5, 4)), 20.2);
      }
      if (_0xbb69eb[_0xefbcb0(1587)][_0xefbcb0(1301)]) {
        if (!_0xbb69eb.dailyTankAd[_0xefbcb0(1240)]) {
          _0xbb69eb[_0xefbcb0(1587)][_0xefbcb0(1240)] = _0x46b9c9(0, 0.3, 1);
          // TOLOOK
          setTimeout(() => {
            _0xbb69eb.dailyTankAd.closebtnAnim.set(1);
          }, 1000);
        }
        _0xc6ca02[_0xefbcb0(1077)](_0x3f982f, _0xc6ca02[_0xefbcb0(2257)](_0x121b42, _0xc1b76e) - 25, _0x39ae08 + 7, 35, 35, _0xbb69eb[_0xefbcb0(1587)][_0xefbcb0(1240)][_0xefbcb0(1376)](), _0xc6ca02.HcgNp, "✕", 24, _0x25bea6[_0xefbcb0(709)], _0x25bea6.red, false, true, _0xc6ca02[_0xefbcb0(920)], _0xc6ca02[_0xefbcb0(1628)](_0xc6ca02[_0xefbcb0(1612)](_0xbb69eb[_0xefbcb0(2126)][_0xefbcb0(648)], _0xbb69eb[_0xefbcb0(836)]), _0xbb69eb[_0xefbcb0(481)]), false);
      }
    } else {
      _0xc6ca02[_0xefbcb0(1553)](_0x2e9c18, _0xefbcb0(815), _0xc6ca02[_0xefbcb0(708)](_0xbb69eb.screenWidth, 2), _0xc6ca02.RjxJt(_0xbb69eb[_0xefbcb0(836)], 2), 40, _0xefbcb0(2178), _0xc6ca02.JPzxs, false, 1, false);
    }
    let _0x33bdd3 = _0xc6ca02.ncJaR(_0xbb69eb.dailyTankAd.width, 2);
    let _0x2b6abe = 35;
    _0x1ee804.setColor(_0x2db969[2], _0xc6ca02.fdYIH);
    _0x2db969[2].globalAlpha = 0.5;
    _0xc6ca02.qGPjK(_0x4466c1, _0x121b42 - 1.5, _0xc6ca02.NZrCx(_0x39ae08, _0xc0751) + 10, _0x33bdd3, _0x2b6abe);
    _0x2db969[2].globalAlpha = 1;
    _0x2e9c18("Watch this ad to get your reward!", _0x121b42 + _0xc6ca02.XKmAS(_0x33bdd3, 2), _0xc6ca02.WmYRM(_0x39ae08 + _0xc0751, 34), 20, "#fff", _0xc6ca02.JPzxs, false, 1, false);
  };
  let _0x511ded = () => {
    let _0x53c7a4 = {
      " kills": [Math.round(_0xbb69eb.finalKills[0].get()), 1],
      " assists": [Math.round(_0xbb69eb.finalKills[1].get()), 0.5],
      " bosses defeated": [Math.round(_0xbb69eb.finalKills[2].get()), 3],
      " polygons destroyed": [Math.round(_0xbb69eb.finalKills[3].get()), 0.05]
    };
    let _0x5b2db6 = [];
    let _0x3eaed8 = 0;
    for (let _0x2a6fa5 in _0x53c7a4) {
      if (_0x53c7a4[_0x2a6fa5][0]) {
        _0x3eaed8 += _0xc6ca02[_0x126554(1241)](_0x53c7a4[_0x2a6fa5][0], _0x53c7a4[_0x2a6fa5][1]);
        _0x5b2db6.push(_0xc6ca02[_0x126554(932)](_0x53c7a4[_0x2a6fa5][0], _0x2a6fa5));
      }
    }
    return _0xc6ca02.KISBp(_0xc6ca02.xvIaG(_0xc6ca02.fTNOW(_0x3eaed8, 0) ? "🌼" : _0xc6ca02.LZOpQ(_0x3eaed8, 4) ? "🎯" : _0x3eaed8 < 8 ? "💥" : _0x3eaed8 < 15 ? "💢" : _0xc6ca02.iVVCe(_0x3eaed8, 25) ? "🔥" : _0x3eaed8 < 50 ? "💣" : _0x3eaed8 < 75 ? "👺" : _0x3eaed8 < 100 ? _0xc6ca02.gqKzE : "💯", " "), !_0x5b2db6.length ? _0xc6ca02.eUScQ : _0x5b2db6.length == 1 ? _0x5b2db6.join(" and ") : _0xc6ca02.fNEBs(_0x5b2db6.slice(0, -1).join(", "), _0xc6ca02.OwsZl) + _0x5b2db6[_0x5b2db6.length - 1]);
  };
  let _0x4b585f = () => {
    let _0x3bf2b1 = "";
    if (_0xbb69eb.finalKillers.length) {
      _0x3bf2b1 = _0xc6ca02[_0x13f76f(590)];
      for (let _0x204a0d of _0xbb69eb.finalKillers) {
        _0x3bf2b1 += _0xc6ca02[_0x13f76f(789)](" ", _0x244bdd[_0x13f76f(1770)](_0x244bdd[_0x13f76f(1163)](_0x204a0d)[_0x13f76f(2369)])) + _0x13f76f(559);
      }
      _0x3bf2b1 = _0x3bf2b1[_0x13f76f(1545)](0, -4);
    } else {
      _0x3bf2b1 += _0x13f76f(1212);
    }
    return _0x3bf2b1;
  };
  let _0x3657cf = () => {
    let _0x307042 = "❓ ";
    if (_0xbb69eb.finalKillers.length) {
      _0x307042 += _0xc6ca02.BFcKJ;
    } else {
      _0x307042 += "Kill players and polygons to get more score";
    }
    return _0x307042;
  };
  const _0x58f677 = () => {
    let _0x27b248 = _0xbb69eb.deathAnimation.get();
    let _0x24163d = _0xc6ca02.foETf(_0xbb69eb.screenWidth, 2);
    let _0x6d7ab9 = _0xc6ca02.iHtSn(Math.min(_0xc6ca02.YgOjE(_0xbb69eb.screenHeight, 2) - 60, _0xbb69eb.screenHeight - 500), _0xc6ca02.YqTgZ(800, _0xc6ca02.PiqXu(1, _0xbb69eb.lerp(0, 1, _0x27b248))));
    let _0x3be743 = 140;
    let _0x5ea6b8 = _0xbb69eb.mockups[_0xc6ca02.uMAAN(parseInt, _0x4ede5a.type.split("-")[0])].position;
    let _0x10e5fd = _0x3be743 / _0x5ea6b8.axis;
    let _0x57a2fd = _0xc6ca02.NuzTH(_0xc6ca02.dsjdT(_0xbb69eb.screenWidth, 2), _0xc6ca02.mdUYB(_0x10e5fd, _0x5ea6b8.middle.x) * 0.707);
    let _0x543c01 = _0x6d7ab9 + _0xc6ca02.yeSQp(_0xc6ca02.MVHuX(_0x10e5fd, _0x5ea6b8.middle.y), Math.SQRT1_2);
    let _0x5c1054 = _0x244bdd.getEntityImageFromMockup(_0x4ede5a.type, _0x4ede5a.color);
    let _0x3fcff6 = _0x5c1054.color;
    let _0xf51f62 = _0xbb69eb.player.name.substring(7, _0xc6ca02.ONcko(_0xbb69eb.player.name.length, 1));
    let _0x26460e = Math.floor(Date.now() / 1000);
    _0xc6ca02.FcgIA(_0x3602db, _0x25bea6.black, 0.1 + _0xbb69eb.lerp(0, 0.5, _0x27b248) * 0.15, _0x2db969[2]);
    let _0x490592 = _0x244bdd.getScreenRatio();
    _0x5bee0e(_0x490592, true);
    _0xc6ca02.KetPQ(_0x3e6e39, _0x3fcff6, _0xc6ca02.feyHY(_0xc6ca02.dNYEv(_0x57a2fd, 190), _0x3be743 / 2) + 0.5 | 0, _0xc6ca02.wghgK(_0xc6ca02.brSCK(_0xc6ca02.jcJPi(_0x543c01, -5), 0.5), 0), _0x5c1054, 1.5, 1, _0xc6ca02.fvEZb(_0x10e5fd * 0.5, _0x5c1054.realSize), 1, _0xc6ca02.tOjgL(-Math.PI, 4), true, _0x2db969[2]);
    _0xc6ca02.IXFGH(_0x2e9c18, _0xc6ca02.xxBDK(_0xc6ca02.zLhRX, _0x4ede5a.__s.getLevel()), _0xc6ca02.YHuWP(_0x24163d, 275), _0xc6ca02.VaYkQ(_0x6d7ab9, -80), 14, _0x25bea6.guiwhite, "center");
    _0x2e9c18(_0x5c1054.name, _0xc6ca02.snaZy(_0x24163d, 275), _0x6d7ab9 - -110, 24, _0x25bea6.guiwhite, "center");
    _0xc6ca02.QrDcs(_0x2e9c18, _0xc6ca02.JoFIn(_0x26460e, ""), _0x24163d, _0x6d7ab9 - 80, 10, _0x25bea6.guiwhite, "center");
    _0xc6ca02.kHnWF(_0x2e9c18, _0xf51f62 == "" ? _0xc6ca02.QuCZj : _0xc6ca02.XMwoS(_0xf51f62, _0xc6ca02.Wbmcm), _0xc6ca02.rHotD(_0x24163d, 170), _0x6d7ab9 - 30, 24, _0x25bea6.guiwhite);
    _0x2e9c18(_0x244bdd.formatLargeNumber(Math.round(_0xbb69eb.finalScore.get())), _0x24163d - 170, _0xc6ca02.MGiVE(_0x6d7ab9, 25), 50, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(1, 1.25, _0x27b248);
    _0x2e9c18("⌚ Survived for " + _0x244bdd.timeForHumans(Math.round(_0xbb69eb.finalLifetime.get())), _0xc6ca02.jUppy(_0x24163d, 170), _0xc6ca02.vJGbU(_0x6d7ab9, 55), 16, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(1.25, 1.5, _0x27b248);
    _0xc6ca02.NNbZb(_0x2e9c18, _0xc6ca02.CVcSM(_0x511ded), _0xc6ca02.SKRQb(_0x24163d, 170), _0x6d7ab9 + 77, 16, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(1.5, 1.75, _0x27b248);
    _0x2e9c18(_0xc6ca02.peXNj(_0x4b585f), _0xc6ca02.QjuTK(_0x24163d, 170), _0x6d7ab9 + 99, 16, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(1.75, 2, _0x27b248);
    _0xc6ca02.vDTSa(_0x2e9c18, _0x3657cf(), _0xc6ca02.iAjGw(_0x24163d, 170), _0x6d7ab9 + 122, 16, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(2, 2.25, _0x27b248);
    _0x2e9c18(_0xc6ca02.INLMO(_0xc6ca02.rKIOJ, (_0x4ede5a.fps * 100).toFixed(0)) + "%" + _0xc6ca02.QcYUo, _0x24163d - 170, _0xc6ca02.AOuPZ(_0x6d7ab9, 144), 16, _0x25bea6.guiwhite);
    _0x2db969[2].globalAlpha = _0xbb69eb.lerp(3, 3.25, _0x27b248);
    if (_0xbb69eb.cannotRespawn || _0xbb69eb.mobile || _0xbb69eb.gamepadMode) {
      _0x2e9c18(_0xbb69eb[_0x4a69af(1556)] ? _0xbb69eb[_0x4a69af(1204)] ? _0xc6ca02[_0x4a69af(1984)](_0xc6ca02[_0x4a69af(2089)](_0xc6ca02[_0x4a69af(1082)] + _0xbb69eb.respawnTimeout, _0x4a69af(1001)) + ""[_0x4a69af(1780)](_0xbb69eb.respawnTimeout <= 1 ? "" : "s"), ")") : _0x4a69af(1468) : _0xbb69eb[_0x4a69af(819)] ? _0xc6ca02.jdhBI : _0xbb69eb[_0x4a69af(1191)] ? _0x4a69af(2143) : "", _0x24163d, _0xc6ca02.CaeMi(_0x6d7ab9, 189), 16, _0x25bea6[_0x4a69af(2252)], _0x4a69af(2008));
    }
    if (!_0xbb69eb.disconnected && !_0xbb69eb.cannotRespawn) {
      if (!_0xbb69eb[_0x4a69af(819)] && !_0xbb69eb[_0x4a69af(1191)]) {
        _0x3f982f(_0xc6ca02.xsNbb(_0x24163d, 80), _0xc6ca02.WmYRM(_0x6d7ab9, 195), 130, 30, _0xbb69eb[_0x4a69af(1303)](3, 3.25, _0x27b248), _0x4a69af(609), _0xc6ca02[_0x4a69af(1328)], 15, false, false, false, true, _0x4a69af(1737), _0xc6ca02[_0x4a69af(1991)](_0xc6ca02[_0x4a69af(1254)](_0xbb69eb[_0x4a69af(2126)].height, _0xbb69eb.screenHeight), _0xbb69eb[_0x4a69af(481)]), 0);
        _0x3f982f(_0xc6ca02[_0x4a69af(1988)](_0x24163d, 80), _0x6d7ab9 + 195, 130, 30, _0xbb69eb[_0x4a69af(1303)](3, 3.25, _0x27b248), _0x4a69af(609), _0x4a69af(2356), 15, false, false, false, true, _0xc6ca02.pqaBB, _0xc6ca02[_0x4a69af(1526)](_0xbb69eb.canvas[_0x4a69af(648)] / _0xbb69eb[_0x4a69af(836)], _0xbb69eb[_0x4a69af(481)]), 0);
      } else {
        _0xc6ca02.oUEfZ(_0x3f982f, _0x24163d, _0x6d7ab9 + 215, 150, 50, _0xbb69eb.lerp(3, 3.25, _0x27b248), _0x4a69af(609), _0x4a69af(2108), 25, false, false, false, true, _0xc6ca02[_0x4a69af(1542)], _0xbb69eb[_0x4a69af(2126)][_0x4a69af(648)] / _0xbb69eb[_0x4a69af(836)] / _0xbb69eb.ratio, 0);
      }
    }
  };
  const _0x382a0e = (_0xa6c559 = _0x51e512(605), _0x3a67fc = false) => {
    let _0x57f9ac = _0xc6ca02.yNlka(_0xa6c559, "gui") ? _0x2f50a4.graphical.shakeProperties.UIShake : _0x2f50a4.graphical.shakeProperties.CameraShake;
    var _0x14b333 = 0;
    var _0x54fca7 = 0;
    if (_0x57f9ac.shakeStartTime == -1) {
      return;
    }
    var _0x26a291 = Date.now() - _0x57f9ac.shakeStartTime;
    if (_0x26a291 > _0x57f9ac.shakeDuration) {
      _0x57f9ac[_0x44dd11(1419)] = -1;
      _0x57f9ac[_0x44dd11(1170)] = -1;
      _0x57f9ac.shakeAmount = -1;
      return;
    }
    var _0x17836b = _0x26a291 / _0x57f9ac.shakeDuration;
    var _0x56a166 = Math.pow(_0x17836b - 1, 3);
    _0x14b333 = _0xc6ca02.ZjjHZ(_0xc6ca02.kaFkJ(_0xc6ca02.DgWvQ(_0x56a166, Math.cos(_0x26a291 * 0.1) + Math.cos(_0x26a291 * 0.3115)), Math.random()), _0x57f9ac.shakeAmount);
    _0x54fca7 = _0xc6ca02.mLcMk(_0xc6ca02.rglbS(_0x56a166, Math.sin(_0x26a291 * 0.05) + Math.sin(_0xc6ca02.ImojB(_0x26a291, 0.3115))), Math.random()) * _0x57f9ac.shakeAmount;
    if (_0x57f9ac.keepShake && _0xc6ca02.Zzvpz(_0x26a291, 100)) {
      _0x57f9ac[_0x44dd11(1419)] = Date[_0x44dd11(2071)]();
    }
    if (_0x14b333 == 0 && _0xc6ca02.xmfOg(_0x54fca7, 0)) {
      return;
    }
    if (_0x3a67fc) {
      return {
        dx: _0x14b333,
        dy: _0x54fca7
      };
    }
    _0xbb69eb.player.renderx += _0x14b333;
    _0xbb69eb.player.rendery += _0x54fca7;
  };
  const _0x55a194 = (_0x3c336b, _0x35f48b) => {
    _0xbb69eb.metrics.rendertimes++;
    _0xbb69eb.GRAPHDATA = 0;
    let _0x51f67d = _0x46d3f5 ? _0xc6ca02.XsHaK(_0x3c336b, _0x46d3f5) : null;
    _0x46d3f5 = _0x3c336b;
    let _0x20c03d = _0x9388bb();
    _0x20c03d.set();
    _0xbb69eb.GRAPHDATA = _0x20c03d.getPrediction();
    let _0x366ee4 = _0xbb69eb.player.animX.get(_0x3c336b);
    let _0x36c616 = _0xbb69eb.player.animY.get(_0x3c336b);
    const _0x195c08 = _0x2f50a4.graphical;
    const _0xa9f6be = _0x195c08.shakeProperties.CameraShake;
    if (_0x195c08.lerpAnimations) {
      _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(772)] = _0x244bdd[_0x4ea07a(1303)](_0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(772)], _0xbb69eb.player.cx.x, 0.1, true);
      _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(1004)] = _0x244bdd.lerp(_0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(1004)], _0xbb69eb.player.cy.y, 0.1, true);
    } else if (_0x195c08[_0x4ea07a(1339)] && _0xc6ca02.fcfpZ(_0xa9f6be[_0x4ea07a(1419)], -1)) {
      let _0xd9578d = _0x51f67d === null ? 0 : Math.max(0, 0.99 ** _0x51f67d);
      _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(772)] = _0xc6ca02[_0x4ea07a(1353)](_0xbb69eb[_0x4ea07a(1632)].renderx * _0xd9578d, _0x366ee4 * _0xc6ca02.MZVVA(1, _0xd9578d));
      _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(1004)] = _0xc6ca02[_0x4ea07a(1824)](_0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(1004)], _0xd9578d) + _0x36c616 * _0xc6ca02.DhmNp(1, _0xd9578d);
    } else if (!_0x195c08[_0x4ea07a(1065)]) {
      _0xbb69eb.player.renderx = _0x20c03d[_0x4ea07a(1852)](_0xbb69eb[_0x4ea07a(1632)].lastx, _0xbb69eb[_0x4ea07a(1632)].cx.x, _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(1215)], _0xbb69eb.player.vx);
      _0xbb69eb.player.rendery = _0x20c03d[_0x4ea07a(1852)](_0xbb69eb.player[_0x4ea07a(1274)], _0xbb69eb[_0x4ea07a(1632)].cy.y, _0xbb69eb.player[_0x4ea07a(1675)], _0xbb69eb.player.vy);
    } else {
      _0xbb69eb[_0x4ea07a(1632)][_0x4ea07a(772)] = _0x366ee4;
      _0xbb69eb.player.rendery = _0x36c616;
    }
    if (_0xa9f6be.shakeStartTime !== -1) {
      _0xc6ca02[_0x4ea07a(1285)](_0x382a0e);
    }
    _0xbb69eb.player.cx.animX = _0x366ee4;
    _0xbb69eb.player.cy.animY = _0x36c616;
    let _0x41580e = _0x35f48b * _0xbb69eb.player.renderx;
    let _0x2da8a8 = _0x35f48b * _0xbb69eb.player.rendery;
    if (!_0xbb69eb.mobile && !_0xbb69eb.gamepadMode) {
      _0xc6ca02.CVcSM(_0x3da929);
    }
    let _0xc6daa2 = 20;
    _0xb24f8b(_0x41580e, _0x2da8a8, _0x35f48b, _0x3c336b);
    _0xc6ca02.oCQFh(_0x4c216c, _0x41580e, _0x2da8a8, _0x35f48b, _0x3c336b, _0xc6daa2);
  };
  const _0x240a2c = (_0x23f069, _0x1e4cfc) => {
    _0x5bee0e(_0x1e4cfc, true);
    let _0x2287cf = _0x244bdd.getScreenRatio();
    let _0x36c42a = 20;
    let _0x465d49 = _0xc6ca02.mdhbr(200, _0x2287cf);
    _0x4ede5a.__s.update();
    let _0x4feab7 = _0x597f1d.get();
    let _0x5f00a8 = _0x4feab7.max;
    _0xbb69eb.canSkill = !!_0x4ede5a.points && !_0xbb69eb.showTree && !_0xbb69eb.pullSkillBar;
    const _0x194202 = _0x2f50a4.graphical.shakeProperties.UIShake;
    let _0xbc9a5f = false;
    if (_0x194202.shakeStartTime !== -1) {
      _0xbc9a5f = _0xc6ca02.uLGrj(_0x382a0e, "gui", true);
    }
    if (_0xbc9a5f) {
      _0x2db969[2].translate(_0xbc9a5f.dx, _0xbc9a5f.dy);
    }
    if (_0xbb69eb.mobile) {
      _0x3dbe9a();
      _0x89ce0f(_0x36c42a, _0x465d49);
    }
    if (_0xbb69eb.gamepadMode) {
      _0xc6ca02[_0x50aebc(2260)](_0x40f150);
    }
    const _0xfaf2ca = _0xbb69eb.GUIStatus;
    if (_0xfaf2ca.renderGUI) {
      _0xc6ca02[_0x50aebc(1560)](_0x485a65, _0x36c42a, _0x465d49);
      if (_0xfaf2ca.renderUpgrades) {
        _0xc6ca02[_0x50aebc(633)](_0x285464, _0x36c42a, _0x465d49);
      }
      if (_0xfaf2ca[_0x50aebc(2088)]) {
        _0xc6ca02[_0x50aebc(2200)](_0x3b0fda, _0x5f00a8);
      }
      _0x554aea(_0x36c42a, _0x465d49, _0xbb69eb.GRAPHDATA, _0x23f069);
      if (_0xfaf2ca.renderLeaderboard) {
        _0x4935f8(_0x36c42a, _0x465d49, _0x5f00a8);
      }
      if (_0xfaf2ca[_0x50aebc(473)]) {
        _0x4e1a5d(_0x36c42a, _0x465d49);
      }
    } else if (_0xfaf2ca[_0x50aebc(473)]) {
      _0x4e1a5d(_0x36c42a, _0x465d49);
    }
    if (_0xbb69eb.showTree) {
      _0x4eb428(_0x36c42a, _0x465d49);
    }
    if (_0xbc9a5f) {
      _0x2db969[2][_0x50aebc(695)](-_0xbc9a5f.dx, -_0xbc9a5f.dy);
    }
    _0xbb69eb.metrics.lastrender = _0x29eafe();
  };
  function _0x2f717b(_0x2a5394, _0x243f74, _0xdd945f, _0x2d4222, _0x2401b8) {
    const _0xd6e11b = _0xc6ca02.wLjfV.split("|");
    let _0x5580d5 = 0;
    while (true) {
      switch (_0xd6e11b[_0x5580d5++]) {
        case "0":
          _0x2db969[2][_0x1ead77(994)](_0x2a5394, _0xc6ca02.xALlh(_0x243f74, _0x2401b8));
          continue;
        case "1":
          _0x2db969[2][_0x1ead77(1978)](_0x2a5394, _0x243f74, _0x2a5394 + _0x2401b8, _0x243f74);
          continue;
        case "2":
          _0x2db969[2][_0x1ead77(994)](_0xc6ca02[_0x1ead77(870)](_0x2a5394, _0xdd945f), _0x243f74 + _0x2d4222 - _0x2401b8);
          continue;
        case "3":
          _0x2db969[2][_0x1ead77(1368)](_0x2a5394 + _0x2401b8, _0x243f74);
          continue;
        case "4":
          _0x2db969[2][_0x1ead77(2064)]();
          continue;
        case "5":
          _0x2db969[2].lineTo(_0xc6ca02[_0x1ead77(2073)](_0xc6ca02[_0x1ead77(2139)](_0x2a5394, _0xdd945f), _0x2401b8), _0x243f74);
          continue;
        case "6":
          _0x2db969[2][_0x1ead77(994)](_0xc6ca02[_0x1ead77(1312)](_0x2a5394, _0x2401b8), _0x243f74 + _0x2d4222);
          continue;
        case "7":
          _0x2db969[2][_0x1ead77(612)]();
          continue;
        case "8":
          _0x2db969[2][_0x1ead77(1978)](_0x2a5394 + _0xdd945f, _0x243f74, _0xc6ca02[_0x1ead77(1928)](_0x2a5394, _0xdd945f), _0x243f74 + _0x2401b8);
          continue;
        case "9":
          _0x2db969[2][_0x1ead77(1978)](_0x2a5394, _0x243f74 + _0x2d4222, _0x2a5394, _0xc6ca02[_0x1ead77(2331)](_0x243f74 + _0x2d4222, _0x2401b8));
          continue;
        case "10":
          _0x2db969[2][_0x1ead77(1978)](_0xc6ca02[_0x1ead77(2379)](_0x2a5394, _0xdd945f), _0xc6ca02[_0x1ead77(1124)](_0x243f74, _0x2d4222), _0xc6ca02[_0x1ead77(1280)](_0x2a5394, _0xdd945f) - _0x2401b8, _0xc6ca02.OmurM(_0x243f74, _0x2d4222));
          continue;
      }
      break;
    }
  }
  function _0x24741d(_0x12daf5) {
    _0x12daf5.tooltipService.alpha.set(_0x12daf5.tooltipService.targetAlpha);
    const _0x1fa62b = _0x12daf5.tooltipService.alpha.get();
    const _0x55a41a = _0xc6ca02.HmNJb(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio);
    if (_0xc6ca02.jWNus(_0x1fa62b, 0.001)) {
      _0x2db969[2].save();
      _0x2db969[2].globalAlpha = _0x1fa62b;
      const _0x4c3f74 = 9;
      const _0x11069e = 6;
      const _0x35854e = _0x12daf5.tooltipService[_0x187381(1148)].split("\n");
      let _0x3cfbe2 = _0x12daf5[_0x187381(650)][_0x187381(1148)][_0x187381(1878)];
      for (let _0x1c0e4b of _0x35854e) {
        _0x3cfbe2 = Math[_0x187381(964)](_0x3cfbe2, _0x491179(_0x1c0e4b, 13.5));
      }
      const _0x4d2790 = 16;
      const _0xe60df4 = _0x3cfbe2 + _0xc6ca02.LcXfR(_0x4c3f74, 2);
      let _0x3100df = 0;
      if (_0x35854e[_0x187381(1878)] === 1) {
        _0x3100df = _0x4d2790 + _0xc6ca02.kflfm(_0x11069e, 2.5);
      }
      if (_0x35854e[_0x187381(1878)] !== 1) {
        for (let _0x4cae92 of _0x35854e) {
          _0x3100df += _0x4d2790;
        }
      }
      const _0x1b7f29 = _0xc6ca02.NFzZr(_0x12daf5[_0x187381(650)].x, _0x55a41a);
      const _0x37a667 = _0xc6ca02[_0x187381(1233)](_0x12daf5[_0x187381(650)].y, _0x55a41a);
      const _0x15dc4c = _0x1b7f29;
      const _0x59c730 = _0x37a667;
      let _0x1ef314 = _0x59c730;
      _0x2db969[2][_0x187381(816)] = _0xc6ca02.FtZGD;
      _0x2f717b(_0x15dc4c, _0x59c730, _0xe60df4, _0xc6ca02[_0x187381(566)](_0x35854e[_0x187381(1878)], 1) ? _0x3100df : _0x3100df + 15, 8);
      _0x2db969[2][_0x187381(1792)]();
      _0x2db969[2][_0x187381(790)] = _0x1fa62b;
      for (let _0xcfa4a4 = 0; _0xcfa4a4 < _0x35854e[_0x187381(1878)]; _0xcfa4a4++) {
        let _0x104922 = _0x35854e[_0xcfa4a4];
        let _0x5d5bde = _0x35854e.length === 1 ? 22 : 17.6;
        _0x1ef314 += _0x5d5bde;
        _0x2e9c18(_0x104922, _0x15dc4c + _0x4c3f74, _0x35854e[_0x187381(1878)] === 1 ? _0x1ef314 : _0x1ef314 + 3, 13.5, _0x25bea6[_0x187381(2252)]);
      }
      _0x2db969[2][_0x187381(2378)]();
    }
  }
  function _0x8a883d(_0x18a3d6 = _0xbb69eb[_0x51e512(450)]) {
    const _0x4cf79c = _0xbb69eb.canvas.width || _0xbb69eb.screenWidth;
    const _0xc7e8cd = _0xbb69eb.canvas.height || _0xbb69eb.screenHeight;
    return {
      x: _0x18a3d6.x * (_0xbb69eb.screenWidth || _0x4cf79c) / _0x4cf79c,
      y: _0x18a3d6.y * (_0xbb69eb.screenHeight || _0xc7e8cd) / _0xc7e8cd
    };
  }
  function _0x26ee6c() {
    let _0x5c13d9 = document.getElementById(_0xc6ca02.gzroU);
    if (!_0x5c13d9) {
      return [];
    }
    return Array.from(_0x5c13d9.options).filter(_0x9cea97 => _0x9cea97.value).map(_0x2187e0 => ({
      value: _0x2187e0[_0x491197(1760)],
      label: _0x2187e0[_0x491197(1443)][_0x491197(1159)]("UI Scale", "").replace("(", "")[_0x491197(1159)](")", "")[_0x491197(1159)](" ", "")
    }));
  }
  function _0x3b7024() {
    let _0x37b565 = document.getElementById("optGraphics");
    if (!_0x37b565) {
      return [];
    }
    console.log(Array.from(_0x37b565.options).filter(_0x1385c1 => _0x1385c1.value).map(_0x4da9e3 => ({
      value: _0x4da9e3[_0x5e5110(1760)],
      label: _0x4da9e3.textContent
    })));
    return Array.from(_0x37b565.options).filter(_0x2acd66 => _0x2acd66[_0x5e5110(1760)]).map(_0x3bf0a6 => ({
      value: _0x3bf0a6.value,
      label: _0x3bf0a6.textContent
    }));
  }
  function _0x4e42e0() {
    if (!_0xbb69eb.optionsMenu_Anim.tabOffset) {
      _0xbb69eb.optionsMenu_Anim.tabOffset = _0xc6ca02.DcxHP(_0xba6c4, _0xbb69eb.optionsMenu_Anim.activeTab || 0, 2, 3, 0.08, 0.025, true);
      _0xbb69eb.optionsMenu_Anim.scrollOffsets = [_0xc6ca02.JFwEg(_0xba6c4, 0, 2, 3, 0.05, 0.13, true), _0xba6c4(0, 2, 3, 0.05, 0.13, true), _0xc6ca02.QrDcs(_0xba6c4, 0, 2, 3, 0.05, 0.13, true)];
      _0xbb69eb.optionsMenu_Anim.scrollTargets = [0, 0, 0];
    }
    const _0x34edde = _0xbb69eb.optionsMenu_Anim.switchMenu_button.get();
    const _0x5e115f = 30;
    const _0x12d999 = _0x5e115f / 1.57;
    const _0x450bd8 = 119;
    const _0x3eb5a9 = _0x2f50a4.graphical.oldUIStyle ? -4 : 1;
    const _0x56f7aa = _0x2f50a4.graphical.oldUIStyle ? 19 : 25;
    const _0x386b5f = _0xbb69eb.canvas ? _0xbb69eb.canvas.height / _0xbb69eb.screenHeight / _0xbb69eb.ratio : 1;
    const _0x4c2dfb = _0xbb69eb.optionsMenu_Anim.optionsButtonProgress.get();
    let _0x53c2f1 = {
      x: _0xbb69eb.mouse.x,
      y: _0xbb69eb.mouse.y
    };
    const _0x5b46c8 = _0xc6ca02.sFXXt(_0x12d999, _0xc6ca02.Tumqy(_0xc6ca02.zilTi(_0x450bd8, _0x12d999), _0x4c2dfb));
    if (_0xbb69eb.clickables && _0xbb69eb.clickables.optionsMenu.switchButton) {
      if (_0xbb69eb[_0x31dc16(2056)][_0x31dc16(1244)]) {
        _0xbb69eb.clickables[_0x31dc16(2161)][_0x31dc16(879)][_0x31dc16(974)]();
      } else {
        _0xbb69eb[_0x31dc16(1323)].optionsMenu[_0x31dc16(879)][_0x31dc16(621)](0, _0xc6ca02.BiVOm(_0xc6ca02[_0x31dc16(1044)](_0x3eb5a9, _0x386b5f), 4), _0xc6ca02[_0x31dc16(1201)](_0x56f7aa, _0x386b5f), _0xc6ca02.owIEz(_0x5b46c8 * _0x386b5f, 4), _0x5e115f * _0x386b5f);
      }
    }
    let _0x4010cd = _0xbb69eb.clickables && _0xbb69eb.clickables.optionsMenu.switchButton ? _0xbb69eb.clickables.optionsMenu.switchButton.check(_0x53c2f1) === 0 : false;
    if (_0x4010cd) {
      _0xbb69eb.optionsMenu_Anim.optionsButtonProgress.set(1);
    } else {
      _0xbb69eb.optionsMenu_Anim.optionsButtonProgress.set(0);
    }
    const _0x22799a = _0xc6ca02.wxmkQ(_0x12d999, _0xc6ca02.rhHKe(_0xc6ca02.WKqmv(_0x450bd8, _0x12d999), _0x4c2dfb));
    _0x2db969[2].translate(_0x34edde, 0);
    _0x2db969[2].save();
    _0x2db969[2].lineWidth = 3;
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.green);
    _0xc6ca02.KHGVz(_0x4466c1, _0x3eb5a9, _0x56f7aa, _0x22799a, _0x5e115f);
    if (_0x4010cd) {
      _0x1ee804.setColor(_0x2db969[2], _0xbb69eb.clickables.clicked ? "#000" : "#fff");
      _0x2db969[2].globalAlpha = _0xbb69eb.clickables.clicked ? 0.15 : 0.2;
      _0xc6ca02.suCfi(_0x4466c1, _0x3eb5a9, _0x56f7aa, _0x22799a, _0x5e115f);
      _0x2db969[2].globalAlpha = 1;
    }
    if (_0xc6ca02.nMTGh(_0x4c2dfb, 0.1)) {
      const _0x435183 = _0xc6ca02[_0x31dc16(970)](_0x3eb5a9, _0x12d999 / 2) + _0x22799a - 105;
      const _0x210111 = _0x56f7aa + _0xc6ca02[_0x31dc16(1809)](_0x5e115f, 2);
      _0x2e9c18(_0xc6ca02[_0x31dc16(818)], _0x435183, _0x210111 * 1.13, 13, _0x25bea6[_0x31dc16(2252)], _0x31dc16(675));
    }
    _0x2db969[2].lineWidth = 3;
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.black);
    _0x4466c1(_0x3eb5a9, _0x56f7aa, _0x22799a, _0x5e115f, true);
    if (_0xc6ca02.FZBzo(_0x4c2dfb, 0.001)) {
      const _0x415214 = _0xc6ca02[_0x31dc16(912)](_0xc6ca02[_0x31dc16(2244)](_0x3eb5a9, _0x22799a) - _0x12d999, 2);
      _0x2db969[2][_0x31dc16(2195)] = _0x25bea6[_0x31dc16(724)];
      _0x2db969[2][_0x31dc16(1741)] = 6;
      _0x2db969[2].beginPath();
      _0x2db969[2][_0x31dc16(1368)](_0x415214, _0x56f7aa + 2);
      _0x2db969[2][_0x31dc16(994)](_0x415214, _0xc6ca02[_0x31dc16(1699)](_0x56f7aa, _0x5e115f) - 2);
      _0x2db969[2].stroke();
    }
    const _0x55e405 = _0xc6ca02.XESPf(_0x12d999, 0.3);
    const _0x1b7feb = _0x5e115f * 0.3;
    const _0x22def2 = _0xc6ca02.oSdkr(_0x3eb5a9, _0x12d999 / 2);
    const _0xfea0af = _0xc6ca02.iKgIR(_0x22def2 + _0x22799a, 19);
    const _0x313c1c = _0xc6ca02.PQfRW(_0x56f7aa, _0x5e115f / 2);
    const _0x545578 = _0xc6ca02.zkuNM(_0xfea0af, _0x55e405 / 3);
    const _0x3937ab = _0xc6ca02.YuLOH(_0xfea0af, _0x55e405 / 2);
    const _0x492904 = _0x313c1c - _0x1b7feb / 2;
    const _0x41a92a = _0x313c1c + _0xc6ca02.HnvoA(_0x1b7feb, 2);
    _0x2db969[2].fillStyle = _0xc6ca02.zjuKG;
    _0x2db969[2].lineJoin = _0xc6ca02.SpaGn;
    _0x2db969[2].lineCap = _0xc6ca02.SpaGn;
    _0x2db969[2].lineWidth = 3;
    _0x2db969[2].beginPath();
    _0x2db969[2].moveTo(_0x545578, _0x492904);
    _0x2db969[2].lineTo(_0x3937ab, _0x313c1c);
    _0x2db969[2].lineTo(_0x545578, _0x41a92a);
    _0x2db969[2].closePath();
    _0x2db969[2].fill();
    _0x2db969[2].strokeStyle = "#ffffff";
    _0x2db969[2].stroke();
    _0x2db969[2].restore();
    _0x2db969[2].translate(-_0x34edde, -0);
    const _0x458a16 = _0xbb69eb.optionsMenu_Anim.mainMenu.get();
    if (_0xc6ca02.bbtKC(_0x458a16, -470)) {
      return;
    }
    const _0x5c3d9a = _0x2f50a4.graphical.oldUIStyle ? 5 : 0;
    const _0x1bdc05 = _0x2f50a4.graphical.oldUIStyle ? 6 : 0;
    const _0x12f237 = 460;
    const _0x120f42 = 75 - _0x1bdc05;
    const _0x1847a9 = _0xc6ca02.RwScO(_0xbb69eb.screenHeight, _0x120f42) - 25;
    const _0x88c7fb = Math.min(_0xbb69eb.optionsMenu_Anim.mainMenuHeight.get(), _0x1847a9);
    const _0x3a8da6 = _0x458a16;
    const _0x31a9c9 = _0x3a8da6 - _0x12f237 - 20;
    const _0x24bfc4 = _0xc6ca02.SVZuu(_0x31a9c9, _0xc6ca02.aUQRU(_0x3a8da6, _0x31a9c9)) - _0x5c3d9a;
    const _0x577eb7 = [_0xc6ca02.nSyhK(_0xc6ca02.oSdkr(_0x120f42 + 685, 40), 45) - _0x120f42, 300, 300];
    const _0x3a423b = [0, 300, 300];
    _0xbb69eb.clickables.optionsMenu.mainMenuIdle.set(_0x24bfc4 * _0x386b5f, _0x120f42 * _0x386b5f, _0x12f237 * _0x386b5f, _0xc6ca02.xSnEW(_0x88c7fb, _0x386b5f));
    const _0x5124b5 = _0xbb69eb.optionsMenu_Anim.activeTab || 0;
    const _0xb446d0 = _0xbb69eb.optionsMenu_Anim.scrollOffsets[_0x5124b5];
    const _0x1f75fa = _0x577eb7[_0x5124b5];
    const _0x20fd98 = _0x3a423b[_0x5124b5];
    const _0x1fbedc = Math.max(0, _0xc6ca02.zLVgR(_0x1f75fa, _0x88c7fb));
    if (_0xbb69eb.optionsMenu_Anim.scrollTargets[_0x5124b5] < 0) {
      _0xbb69eb.optionsMenu_Anim[_0x31dc16(2104)][_0x5124b5] = 0;
    }
    if (_0xc6ca02.QGLgt(_0xbb69eb.optionsMenu_Anim.scrollTargets[_0x5124b5], _0x1fbedc)) {
      _0xbb69eb[_0x31dc16(2056)].scrollTargets[_0x5124b5] = _0x1fbedc;
    }
    _0xb446d0.set(_0xbb69eb.optionsMenu_Anim.scrollTargets[_0x5124b5]);
    const _0x1eefeb = _0xb446d0.get();
    _0xbb69eb.optionsMenu_Anim._panelX = _0x24bfc4;
    _0xbb69eb.optionsMenu_Anim._panelY = _0x120f42;
    _0xbb69eb.optionsMenu_Anim._panelW = _0x12f237;
    _0xbb69eb.optionsMenu_Anim._panelH = _0x88c7fb;
    if (_0xbb69eb.optionsMenu_Anim.isOpened && _0xc6ca02.qtnLi(_0xbb69eb.optionsMenu_Anim._wheelHandler, undefined)) {
      _0xbb69eb.optionsMenu_Anim[_0x31dc16(2184)] = _0x13e4fd => {
        if (!_0xbb69eb.clickables.optionsMenu.mainMenuIdle.check({
          x: _0xbb69eb.mouse.x,
          y: _0xbb69eb.mouse.y
        })) {
          return;
        }
        const _0x14e1c6 = _0xbb69eb.optionsMenu_Anim.activeTab || 0;
        _0xbb69eb.optionsMenu_Anim.scrollTargets[_0x14e1c6] = (_0xbb69eb.optionsMenu_Anim.scrollTargets[_0x14e1c6] || 0) + _0x13e4fd.deltaY * 0.8;
      };
      window[_0x31dc16(1879)](_0x31dc16(1096), _0xbb69eb[_0x31dc16(2056)]._wheelHandler, {
        passive: true
      });
    } else if (!_0xbb69eb[_0x31dc16(2056)][_0x31dc16(1244)] && _0xbb69eb.optionsMenu_Anim[_0x31dc16(2184)]) {
      window[_0x31dc16(1655)](_0xc6ca02[_0x31dc16(2058)], _0xbb69eb[_0x31dc16(2056)][_0x31dc16(2184)]);
      _0xbb69eb[_0x31dc16(2056)][_0x31dc16(2184)] = undefined;
    }
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha = 1;
    _0x2db969[2].lineWidth = 3;
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.grey);
    _0xc6ca02.PqSnO(_0x4466c1, _0x24bfc4, _0x120f42, _0x12f237, _0x88c7fb);
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.black);
    _0x4466c1(_0x24bfc4, _0x120f42, _0x12f237, _0x88c7fb, true);
    const _0x8a7177 = _0xc6ca02.JHwBd(_0x12f237, 3.73);
    const _0x336ffe = 50;
    const _0x5b20c2 = _0xc6ca02.AcxAf(_0x120f42, _0x336ffe);
    const _0x2a8ebf = _0xbb69eb.optionsMenu_Anim.tabs;
    _0xc6ca02.bBwoK(_0x2e9c18, "ingame options is not finished, expect missing features and bugs lol", _0x24bfc4 + _0xc6ca02.VRNdF(_0x12f237, 2), _0xc6ca02.laNAs(_0x120f42, 57), 13.5, _0x25bea6.guiwhite, _0xc6ca02.JPzxs);
    for (let _0xce7f2d = 0; _0xce7f2d < _0x2a8ebf[_0x31dc16(1878)]; _0xce7f2d++) {
      const _0xb88abe = _0xc6ca02.fCKps(_0x24bfc4, _0xce7f2d * _0x8a7177 * 1.162);
      const _0x49f47c = _0xc6ca02[_0x31dc16(1417)](_0xb88abe, 50);
      const _0x2f1bf2 = _0x49f47c * _0x386b5f;
      const _0x4b3b22 = _0x5b20c2 * _0x386b5f;
      const _0x3ca914 = _0x8a7177 * _0x386b5f;
      const _0x374c2e = _0xc6ca02[_0x31dc16(828)](_0x336ffe, _0x386b5f);
      _0xbb69eb[_0x31dc16(2056)][_0x31dc16(1732)].place(_0xce7f2d, _0x2f1bf2, _0x4b3b22, _0x3ca914, _0x374c2e);
      const _0x4cb383 = _0xbb69eb[_0x31dc16(2056)][_0x31dc16(1732)][_0x31dc16(1109)](_0x53c2f1) === _0xce7f2d;
      _0x2db969[2][_0x31dc16(1741)] = 3;
      _0x1ee804[_0x31dc16(1516)](_0x2db969[2], _0x1ee804[_0x31dc16(2070)](_0x25bea6[_0x31dc16(916)], _0x25bea6.black, 0.3));
      _0xc6ca02[_0x31dc16(2010)](_0x4466c1, _0x49f47c, _0x5b20c2, _0x8a7177, _0x336ffe);
      if (_0x4cb383) {
        _0x1ee804[_0x31dc16(1516)](_0x2db969[2], _0xbb69eb[_0x31dc16(1323)][_0x31dc16(1536)] ? _0x25bea6[_0x31dc16(2174)] : _0x25bea6[_0x31dc16(2218)]);
        _0x2db969[2][_0x31dc16(790)] = _0xbb69eb[_0x31dc16(1323)].clicked ? 0.1 : 1;
        _0x4466c1(_0x49f47c, _0x5b20c2, _0x8a7177, _0x336ffe);
        _0x2db969[2][_0x31dc16(790)] = 1;
      }
    }
    for (let _0x3da5fa = 0; _0x3da5fa < _0x2a8ebf[_0x31dc16(1878)]; _0x3da5fa++) {
      const _0x3610ec = _0x24bfc4 + _0xc6ca02[_0x31dc16(1976)](_0xc6ca02[_0x31dc16(1621)](_0x3da5fa, _0x8a7177), 1.162);
      const _0x40298d = _0x3610ec + 50;
      _0x2db969[2][_0x31dc16(1741)] = 3;
      _0x1ee804[_0x31dc16(1516)](_0x2db969[2], _0x25bea6[_0x31dc16(724)]);
      _0xc6ca02.YAsQB(_0x4466c1, _0x40298d, _0x5b20c2, _0x8a7177, _0x336ffe, true);
    }
    const _0x5eb371 = _0xbb69eb.optionsMenu_Anim.tabOffset.get();
    const _0x4d457e = _0x24bfc4 + _0xc6ca02.QudYe(_0x5eb371 * _0x8a7177, 1.162) + 50;
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.grey);
    _0x4466c1(_0x4d457e, _0x5b20c2, _0x8a7177, _0xc6ca02.vJGbU(_0x336ffe, 3));
    _0x2db969[2].strokeStyle = _0x25bea6.black;
    _0x2db969[2].lineWidth = 3;
    _0x2db969[2].beginPath();
    _0x2db969[2].moveTo(_0x4d457e, _0x5b20c2);
    _0x2db969[2].lineTo(_0xc6ca02.aNftF(_0x4d457e, _0x8a7177), _0x5b20c2);
    _0x2db969[2].moveTo(_0x4d457e, _0x5b20c2);
    _0x2db969[2].lineTo(_0x4d457e, _0xc6ca02.TmFlI(_0x5b20c2, _0x336ffe));
    _0x2db969[2].moveTo(_0xc6ca02.CaeMi(_0x4d457e, _0x8a7177), _0x5b20c2);
    _0x2db969[2].lineTo(_0xc6ca02.hhdrR(_0x4d457e, _0x8a7177), _0x5b20c2 + _0x336ffe);
    _0x2db969[2].stroke();
    for (let _0x5a9ca7 = 0; _0xc6ca02[_0x31dc16(2274)](_0x5a9ca7, _0x2a8ebf[_0x31dc16(1878)]); _0x5a9ca7++) {
      const _0x137171 = _0xc6ca02[_0x31dc16(1966)](_0x24bfc4, _0x5a9ca7 * _0x8a7177 * 1.162);
      const _0x16358e = _0xc6ca02.yUCgA(_0x137171 + _0x8a7177, 11);
      const _0x3375f5 = _0xc6ca02[_0x31dc16(2372)](_0xc6ca02.IkDkn(_0x5b20c2, _0x336ffe), 18);
      _0x2e9c18(_0x2a8ebf[_0x5a9ca7][0], _0x16358e, _0x3375f5, 16, _0x25bea6[_0x31dc16(2252)], _0x31dc16(2008));
    }
    const _0x29b27f = Math.max(0, _0xc6ca02.GWPZZ(1, Math.abs(0 - _0x5eb371)));
    const _0x1ce03f = Math.max(0, _0xc6ca02.pnNEH(1, Math.abs(_0xc6ca02.nOfcP(1, _0x5eb371))));
    const _0x34c847 = Math.max(0, 1 - Math.abs(_0xc6ca02.SnZWd(2, _0x5eb371)));
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha *= _0x29b27f;
    _0x2db969[2].beginPath();
    _0x2db969[2].rect(_0x24bfc4, _0x120f42 + 15, _0x12f237, _0xc6ca02.AlFHn(_0x88c7fb, 30));
    _0x2db969[2].clip();
    _0x2db969[2].translate(0, -_0x1eefeb);
    if (_0xc6ca02.roWTZ(_0x29b27f, 0.01)) {
      _0x2e9c18(_0x31dc16(832), _0x24bfc4 + _0x12f237 / 2, _0x120f42 + 30, 15.5, _0x25bea6[_0x31dc16(2252)], _0x31dc16(2008));
      _0x2e9c18(_0xc6ca02[_0x31dc16(2127)], _0x24bfc4 + _0xc6ca02[_0x31dc16(1710)](_0x12f237, 2), _0xc6ca02[_0x31dc16(1125)](_0x120f42, 385), 15.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02.JPzxs);
      _0x2e9c18(_0xc6ca02[_0x31dc16(995)], _0x24bfc4 + _0x12f237 / 2, _0xc6ca02.vpvvi(_0x120f42, 575), 15.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02.JPzxs);
      _0x2e9c18("Performance", _0xc6ca02[_0x31dc16(600)](_0x24bfc4, _0xc6ca02[_0x31dc16(1712)](_0x12f237, 2)), _0x120f42 + 745, 15.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02.JPzxs);
      if (!_0xbb69eb.optionsCheckboxes) {
        _0xbb69eb[_0x31dc16(518)] = [{
          type: _0xc6ca02[_0x31dc16(1063)],
          id: _0xc6ca02[_0x31dc16(644)],
          label: _0x31dc16(1849),
          column: 0,
          row: 0,
          section: _0x31dc16(1985),
          tooltip: _0x31dc16(968)
        }, {
          type: "checkbox",
          id: _0xc6ca02[_0x31dc16(728)],
          label: _0xc6ca02[_0x31dc16(697)],
          column: 0,
          row: 1,
          section: _0xc6ca02.RTtbl,
          tooltip: _0x31dc16(1383)
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: _0xc6ca02[_0x31dc16(2190)],
          label: _0xc6ca02.PZUnh,
          column: 0,
          row: 2,
          section: _0x31dc16(1985),
          tooltip: _0x31dc16(1676),
          reverseCheck: true
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(805)],
          label: _0xc6ca02[_0x31dc16(1982)],
          column: 0,
          row: 3,
          section: "appearance",
          tooltip: _0xc6ca02[_0x31dc16(1405)]
        }, {
          type: _0xc6ca02.gpHmd,
          id: _0xc6ca02[_0x31dc16(645)],
          label: _0xc6ca02[_0x31dc16(2352)],
          column: 0,
          row: 4,
          section: _0xc6ca02[_0x31dc16(1777)],
          tooltip: _0xc6ca02[_0x31dc16(1144)](_0x31dc16(1932), _0x31dc16(686))
        }, {
          type: _0xc6ca02.gpHmd,
          id: _0xc6ca02[_0x31dc16(1607)],
          label: _0x31dc16(1211),
          column: 0,
          row: 5,
          section: _0xc6ca02[_0x31dc16(1777)],
          tooltip: _0xc6ca02[_0x31dc16(2272)]
        }, {
          type: _0x31dc16(2273),
          id: _0x31dc16(1450),
          label: _0x31dc16(2106),
          column: 0,
          row: 7,
          section: _0xc6ca02.RTtbl,
          tooltip: _0xc6ca02.USoEs,
          maxValue: 6,
          maxLowestValue: 0.7,
          listTarget: _0x31dc16(1827),
          target: _0xc6ca02[_0x31dc16(1167)],
          trigger: (_0x5a9ace, _0x1f16a8) => {
            let _0x479a04 = _0x8a883d();
            if (_0x1f16a8.bounds) {
              let _0x5b7ee6 = _0x2f50a4[_0x1f16a8[_0x4fe741(500)]];
              const _0x23c9ce = 12.2;
              const _0x4d9665 = _0x23c9ce / 2;
              const _0x11d115 = _0x1f16a8[_0x4fe741(2149)].x + _0x4d9665;
              const _0x2a73e2 = _0xc6ca02.pzmkY(_0x1f16a8[_0x4fe741(2149)][_0x4fe741(2205)], _0x23c9ce);
              const _0x345e47 = Math.max(0, Math[_0x4fe741(456)](1, _0xc6ca02[_0x4fe741(1123)](_0x479a04.x, _0x11d115) / _0x2a73e2));
              const _0x1d5631 = _0xc6ca02[_0x4fe741(2044)](_0x1f16a8[_0x4fe741(1404)], _0x1f16a8[_0x4fe741(2024)]);
              let _0x37486e = _0x345e47 * _0x1d5631 + _0x1f16a8[_0x4fe741(2024)];
              _0x5b7ee6[_0x1f16a8[_0x4fe741(1306)]] = _0x37486e;
            }
          }
        }, {
          type: _0x31dc16(677),
          id: _0x31dc16(1525),
          label: "Chat Messages",
          column: 1,
          row: 0,
          section: _0x31dc16(1985),
          tooltip: _0x31dc16(2283)
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: _0x31dc16(1633),
          label: _0x31dc16(2313),
          column: 1,
          row: 1,
          section: "appearance",
          tooltip: _0xc6ca02[_0x31dc16(1703)]
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(1418)],
          label: _0xc6ca02.rrfxS,
          column: 1,
          row: 2,
          section: _0x31dc16(1985),
          tooltip: _0xc6ca02[_0x31dc16(482)]
        }, {
          type: "checkbox",
          id: _0xc6ca02[_0x31dc16(1552)],
          label: _0xc6ca02[_0x31dc16(1598)],
          column: 1,
          row: 3,
          section: _0x31dc16(1985),
          tooltip: _0xc6ca02[_0x31dc16(2162)](_0x31dc16(1573), _0x31dc16(686))
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: _0xc6ca02[_0x31dc16(982)],
          label: _0xc6ca02.WAsVE,
          column: 1,
          row: 4,
          section: _0xc6ca02[_0x31dc16(1777)],
          tooltip: _0x31dc16(1714) + _0xc6ca02.srBvd
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(2168)],
          label: _0xc6ca02[_0x31dc16(1873)],
          column: 1,
          row: 6,
          section: _0xc6ca02[_0x31dc16(1777)],
          tooltip: _0xc6ca02[_0x31dc16(1372)] + _0xc6ca02[_0x31dc16(1530)]
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(2077)],
          label: _0x31dc16(2111),
          column: 0,
          row: 0,
          section: "ui",
          tooltip: _0x31dc16(2376)
        }, {
          type: "checkbox",
          id: _0xc6ca02[_0x31dc16(810)],
          label: _0x31dc16(563),
          column: 0,
          row: 1,
          section: "ui",
          tooltip: _0x31dc16(449)
        }, {
          type: _0x31dc16(677),
          id: _0x31dc16(2165),
          label: _0xc6ca02[_0x31dc16(2101)],
          column: 0,
          row: 2,
          section: "ui",
          tooltip: _0xc6ca02[_0x31dc16(814)]
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(434)],
          label: _0x31dc16(2280),
          column: 0,
          row: 3,
          section: "ui",
          tooltip: _0x31dc16(938)
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02[_0x31dc16(604)],
          label: _0xc6ca02[_0x31dc16(710)],
          column: 1,
          row: 0,
          section: "ui",
          tooltip: _0xc6ca02[_0x31dc16(2229)]
        }, {
          type: _0x31dc16(677),
          id: _0xc6ca02.wFIqU,
          label: _0xc6ca02[_0x31dc16(1199)],
          column: 1,
          row: 1,
          section: "ui",
          tooltip: _0xc6ca02[_0x31dc16(548)]
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: "optReducedInfo",
          label: _0x31dc16(1579),
          column: 1,
          row: 2,
          section: "ui",
          tooltip: _0x31dc16(2085),
          reverseCheck: true
        }, {
          type: _0xc6ca02.wPNOb,
          id: _0x31dc16(499),
          label: "",
          column: 0,
          row: 0,
          section: _0x31dc16(1165),
          tooltip: _0xc6ca02[_0x31dc16(1519)],
          optionData: _0x26ee6c(),
          width: 202.5,
          location: _0x31dc16(659),
          trigger: (_0x2d7e62, _0x2593e5) => {
            let _0xe1e679 = document.getElementById(_0x2d7e62.id);
            _0xe1e679.value = _0x2593e5.value;
            _0x244bdd.submitToLocalStorage(_0x2d7e62.id);
            _0x2d7e62.optionService.opened = false;
            _0x2d7e62.optionService.selected = _0x2d7e62.label;
            _0xc6ca02.FKQqv(_0x5506c9);
          }
        }, {
          type: _0xc6ca02.gpHmd,
          id: _0x31dc16(1371),
          label: _0xc6ca02[_0x31dc16(1089)],
          column: 0,
          row: 1,
          section: _0xc6ca02[_0x31dc16(1696)],
          tooltip: _0x31dc16(1193)
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: "autoLevelUp",
          label: _0xc6ca02.uTuNo,
          column: 0,
          row: 2,
          section: _0xc6ca02[_0x31dc16(1696)],
          tooltip: _0xc6ca02[_0x31dc16(1337)]
        }, {
          type: _0xc6ca02[_0x31dc16(1063)],
          id: _0x31dc16(2176),
          label: _0xc6ca02.MLnlV,
          column: 1,
          row: 1,
          section: _0xc6ca02[_0x31dc16(1696)],
          tooltip: _0xc6ca02[_0x31dc16(1205)](_0x31dc16(1156), _0x31dc16(686))
        }, {
          type: _0xc6ca02.gpHmd,
          id: _0xc6ca02[_0x31dc16(1067)],
          label: _0xc6ca02[_0x31dc16(2392)],
          column: 1,
          row: 2,
          section: _0x31dc16(1165),
          tooltip: "Hide you from the leaderboard and make your score appear low to other players."
        }, {
          id: _0xc6ca02.XuHfK,
          label: _0xc6ca02[_0x31dc16(1273)],
          column: 1,
          row: 0,
          section: _0x31dc16(1981),
          tooltip: _0xc6ca02[_0x31dc16(1638)] + _0xc6ca02[_0x31dc16(667)]
        }];
        for (const _0x2352ff of _0xbb69eb[_0x31dc16(518)]) {
          if (_0xc6ca02[_0x31dc16(459)](_0x2352ff.type, _0xc6ca02[_0x31dc16(1063)])) {
            let _0x469b74 = document[_0x31dc16(1764)](_0x2352ff.id);
            if (_0x469b74) {
              _0x2352ff[_0x31dc16(1760)] = _0x469b74[_0x31dc16(1624)];
              _0x2352ff[_0x31dc16(2339)] = _0x2352ff[_0x31dc16(1760)];
            }
          }
        }
      }
      const _0xc151c9 = 25;
      const _0x2bc5e7 = 40;
      for (let _0x177f7b = 0; _0x177f7b < _0xbb69eb[_0x31dc16(518)].length; _0x177f7b++) {
        const _0x5e435e = _0xbb69eb[_0x31dc16(518)][_0x177f7b];
        let _0x1b1e6d = _0x120f42 + 45;
        if (_0x5e435e[_0x31dc16(1475)] === "ui") {
          _0x1b1e6d = _0x120f42 + 400;
        }
        if (_0x5e435e[_0x31dc16(1475)] === _0x31dc16(1165)) {
          _0x1b1e6d = _0xc6ca02.rApZI(_0x120f42, 590);
        }
        if (_0x5e435e.section === _0xc6ca02[_0x31dc16(2353)]) {
          _0x1b1e6d = _0xc6ca02.cyzIO(_0x120f42, 760);
        }
        const _0x2f316d = _0xc6ca02[_0x31dc16(2225)](_0x24bfc4, 20);
        const _0x5abea2 = _0xc6ca02[_0x31dc16(1840)](_0x24bfc4, _0x12f237 / 2) + 7.5;
        const _0x170913 = _0xc6ca02[_0x31dc16(1839)](_0x5e435e[_0x31dc16(1923)], 0) ? _0x2f316d : _0x5abea2;
        const _0xd1d3c = _0xc6ca02[_0x31dc16(762)](_0x1b1e6d, _0x5e435e[_0x31dc16(1626)] * _0x2bc5e7);
        const _0x3d768c = _0x170913 * _0x386b5f;
        const _0x2ce87b = _0xd1d3c * _0x386b5f;
        let _0x1b937a = _0x2ce87b - _0xc6ca02[_0x31dc16(2033)](_0x1eefeb, _0x386b5f);
        if (!_0x5e435e[_0x31dc16(650)]) {
          _0xbb69eb[_0x31dc16(518)][_0x177f7b][_0x31dc16(650)] = {
            text: _0x5e435e[_0x31dc16(1689)],
            targetAlpha: 0,
            alpha: _0xba6c4(0, 2, 3, 0.06, 0.025, true),
            x: 0,
            y: 0
          };
        }
        if (_0x5e435e[_0x31dc16(1821)] === "option") {
          _0x5e435e[_0x31dc16(650)].x = _0x3d768c;
          _0x5e435e[_0x31dc16(650)].y = _0xc6ca02[_0x31dc16(666)](_0x2ce87b + 33, _0x1eefeb * _0x386b5f);
          _0x5e435e[_0x31dc16(650)][_0x31dc16(1584)] = 0;
          if (!_0x5e435e[_0x31dc16(2288)]) {
            _0x5e435e[_0x31dc16(2288)] = {
              opened: false,
              smoothbar: _0xc6ca02[_0x31dc16(495)](_0xba6c4, 0, 2, 3, 0.07, 0.025, true),
              selected: "",
              x: _0x170913,
              y: _0xd1d3c,
              hitX: _0x3d768c,
              hitY: _0x2ce87b,
              hitYCalc: _0x1b937a
            };
          }
          if (!_0x5e435e.optionService[_0x31dc16(1162)]) {
            if (_0x5e435e[_0x31dc16(538)]) {
              let _0x51215d = [];
              for (let _0x17eb0d of _0x5e435e[_0x31dc16(538)]) {
                for (let _0x5ad840 of _0x5e435e.optionData) {
                  if (_0x5ad840[_0x31dc16(1760)] === _0x17eb0d) {
                    _0x51215d.push(_0x5ad840);
                  }
                }
              }
              _0x5e435e[_0x31dc16(1226)] = _0x51215d;
            }
            let _0x42a9d3 = document[_0x31dc16(1764)](_0x5e435e.id);
            let _0x58bd81 = _0x5e435e.optionData.find(_0x219d98 => _0x219d98[_0x31dc16(1760)] === _0x42a9d3[_0x31dc16(1760)]);
            if (_0x58bd81) {
              _0x5e435e[_0x31dc16(2288)][_0x31dc16(1162)] = _0x58bd81[_0x31dc16(2234)];
            }
          }
          _0x5e435e[_0x31dc16(2288)].x = _0x170913;
          _0x5e435e.optionService.y = _0xc6ca02[_0x31dc16(2308)](_0xd1d3c, _0x1eefeb);
          _0x5e435e[_0x31dc16(2288)][_0x31dc16(1349)] = _0x3d768c;
          _0x5e435e[_0x31dc16(2288)].hitY = _0x2ce87b;
          _0x5e435e[_0x31dc16(2288)][_0x31dc16(699)] = _0x1b937a;
          _0x2db969[2][_0x31dc16(816)] = _0x25bea6[_0x31dc16(2252)];
          _0x4466c1(_0x170913, _0xd1d3c, _0x5e435e[_0x31dc16(2205)], 25);
          _0x2db969[2][_0x31dc16(2195)] = _0x25bea6[_0x31dc16(724)];
          _0x2db969[2][_0x31dc16(1741)] = 3;
          _0x4466c1(_0x170913, _0xd1d3c, _0x5e435e.width, 25, true);
          _0xc6ca02[_0x31dc16(553)](_0x2e9c18, _0x5e435e[_0x31dc16(2288)][_0x31dc16(1162)], _0x170913 + 13, _0xc6ca02[_0x31dc16(1280)](_0xd1d3c, 17), 11.5, _0x25bea6[_0x31dc16(2252)], "left", false, 1, 6.5);
          _0x2db969[2].fillStyle = _0x25bea6[_0x31dc16(724)];
          const _0x2c31e5 = 5;
          const _0x27c0ff = 9;
          const _0x2f2a9c = _0xc6ca02[_0x31dc16(1947)](_0x170913, _0x5e435e[_0x31dc16(2205)]) + 17;
          const _0x39f0ee = _0x2f2a9c - 19;
          const _0x18d0b6 = _0xc6ca02[_0x31dc16(989)](_0xd1d3c, 18.4);
          const _0x335f78 = _0x39f0ee - _0x2c31e5;
          const _0x15c9d5 = _0xc6ca02.gQegl(_0x39f0ee, _0x2c31e5);
          const _0x4636af = _0xc6ca02[_0x31dc16(803)](_0x18d0b6, _0x27c0ff);
          const _0x58ede7 = _0x18d0b6 - 2.9;
          _0x2db969[2][_0x31dc16(612)]();
          _0x2db969[2][_0x31dc16(1368)](_0xc6ca02[_0x31dc16(931)](_0x335f78, 14), _0x4636af);
          _0x2db969[2].lineTo(_0xc6ca02[_0x31dc16(803)](_0x15c9d5, 12), _0x18d0b6 - 9);
          _0x2db969[2][_0x31dc16(994)](_0xc6ca02[_0x31dc16(1952)](_0x335f78, 8), _0x58ede7);
          _0x2db969[2][_0x31dc16(2064)]();
          _0x2db969[2][_0x31dc16(1792)]();
          _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(725)][_0x31dc16(621)](_0x177f7b, _0x3d768c, _0x1b937a, _0x5e435e[_0x31dc16(2205)] * _0x386b5f, _0x386b5f * 25);
          _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)].HoverBoxes[_0x31dc16(621)](_0x177f7b, _0x3d768c, _0x1b937a, _0xc6ca02[_0x31dc16(2321)](_0x5e435e[_0x31dc16(2205)], _0x386b5f), _0x386b5f * 25);
        } else if (_0xc6ca02[_0x31dc16(1389)](_0x5e435e[_0x31dc16(1821)], _0xc6ca02[_0x31dc16(1299)])) {
          _0x5e435e.tooltipService.x = _0x3d768c;
          _0x5e435e.tooltipService.y = _0xc6ca02.wdtMe(_0xc6ca02.RGUDA(_0x2ce87b, 35), _0x1eefeb * _0x386b5f);
          _0x5e435e[_0x31dc16(650)][_0x31dc16(1584)] = 0;
          _0x5e435e[_0x31dc16(2149)] = {
            x: _0x170913,
            width: 150
          };
          let _0xecd1a6 = _0x2f50a4[_0x5e435e.listTarget];
          const _0x340232 = _0xecd1a6[_0x5e435e[_0x31dc16(1306)]] ?? 0;
          const _0x4dff77 = Math[_0x31dc16(964)](_0x5e435e.maxLowestValue, Math[_0x31dc16(456)](_0x5e435e[_0x31dc16(1404)], _0x340232));
          const _0x1c89b7 = _0x5e435e[_0x31dc16(1404)] - _0x5e435e[_0x31dc16(2024)];
          const _0x272f42 = _0xc6ca02[_0x31dc16(2125)](_0x1c89b7, 0) ? (_0x4dff77 - _0x5e435e.maxLowestValue) / _0x1c89b7 : 0;
          _0x2db969[2][_0x31dc16(816)] = _0x25bea6[_0x31dc16(2252)];
          _0xc6ca02[_0x31dc16(1005)](_0x4466c1, _0x170913, _0xc6ca02[_0x31dc16(2109)](_0xd1d3c, 2.5), 150, 20);
          _0x2db969[2].fillStyle = _0x25bea6[_0x31dc16(1935)];
          _0x2db969[2][_0x31dc16(790)] = _0x29b27f * 0.7;
          _0x4466c1(_0x170913, _0xc6ca02[_0x31dc16(1112)](_0xd1d3c, 2.5), _0x272f42 * 150, 20);
          _0x2db969[2].globalAlpha = _0x29b27f;
          _0x2db969[2].strokeStyle = _0x25bea6[_0x31dc16(724)];
          _0x2db969[2].lineWidth = 3;
          _0x4466c1(_0x170913, _0xc6ca02.kwBYy(_0xd1d3c, 2.5), 150, 20, true);
          const _0x5f007c = _0x170913 + _0xc6ca02[_0x31dc16(657)](137.5, _0x272f42);
          _0x2db969[2].fillStyle = _0x25bea6[_0x31dc16(1935)];
          _0xc6ca02[_0x31dc16(1637)](_0x4466c1, _0x5f007c, _0xd1d3c, 12.5, _0xc6ca02[_0x31dc16(596)](17, 8));
          _0x2db969[2][_0x31dc16(2195)] = _0x25bea6[_0x31dc16(724)];
          _0xc6ca02[_0x31dc16(940)](_0x4466c1, _0x5f007c, _0xd1d3c, 12.5, _0xc6ca02[_0x31dc16(2136)](17, 8), true);
          _0xc6ca02[_0x31dc16(1708)](_0x2e9c18, _0x5e435e[_0x31dc16(2234)], _0xc6ca02[_0x31dc16(2310)](_0x170913, 160), _0xc6ca02[_0x31dc16(1356)](_0xd1d3c, 18), 13.5, _0x25bea6[_0x31dc16(2252)], _0x31dc16(675), false, 1, 5.5);
          _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(2228)][_0x31dc16(621)](_0x177f7b, _0x3d768c, _0x1b937a + 2.5, _0xc6ca02[_0x31dc16(2117)](150, _0xc6ca02[_0x31dc16(2038)](_0xc6ca02.TnYjW(_0x491179, _0x5e435e[_0x31dc16(2234)], _0xc6ca02.wUrfw(25, _0x386b5f)), 0.65)), _0xc6ca02.jhQwV(22, _0x386b5f));
          _0xbb69eb[_0x31dc16(1323)].optionsMenu[_0x31dc16(725)][_0x31dc16(621)](_0x177f7b, _0x3d768c, _0xc6ca02[_0x31dc16(788)](_0x1b937a, 2.5), _0xc6ca02[_0x31dc16(865)](150, _0x386b5f), _0x386b5f * 22);
        } else if (_0x5e435e[_0x31dc16(1821)] === "checkbox") {
          const _0x13ab4f = _0xc151c9 * _0x386b5f;
          _0x5e435e[_0x31dc16(650)].x = _0x3d768c;
          _0x5e435e.tooltipService.y = _0xc6ca02[_0x31dc16(1134)](_0x2ce87b, _0x13ab4f) + 10 - _0x1eefeb * _0x386b5f;
          if (_0x29b27f > 0.2 && _0xc6ca02.HzuVR(_0xbb69eb.clickables[_0x31dc16(2161)].optionBoxes[_0x31dc16(1109)](_0x53c2f1), -1)) {
            _0xbb69eb.clickables[_0x31dc16(2161)][_0x31dc16(725)][_0x31dc16(621)](_0x177f7b, _0x3d768c, _0x1b937a, _0x13ab4f, _0x13ab4f);
            _0xbb69eb.clickables[_0x31dc16(2161)].HoverBoxes[_0x31dc16(621)](_0x177f7b, _0x3d768c, _0x1b937a, _0x13ab4f + _0x491179(_0x5e435e[_0x31dc16(2234)], _0xc151c9) * 0.65, _0x13ab4f);
          } else {
            _0xbb69eb.clickables[_0x31dc16(2161)].toggleBoxes[_0x31dc16(974)]();
            _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(2228)][_0x31dc16(974)]();
          }
          let _0x3bdbe1 = _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(725)][_0x31dc16(1109)](_0x53c2f1);
          let _0x5d1d3e = _0xbb69eb.clickables[_0x31dc16(2161)][_0x31dc16(2228)][_0x31dc16(1109)](_0x53c2f1);
          if (_0x5d1d3e !== -1) {
            _0xbb69eb[_0x31dc16(518)][_0x5d1d3e].tooltipService.targetAlpha = 1;
          } else {
            _0xbb69eb[_0x31dc16(518)][_0x177f7b][_0x31dc16(650)].targetAlpha = 0;
          }
          if (_0xc6ca02.RKAvw(_0x5e435e[_0x31dc16(2339)], _0x5e435e[_0x31dc16(1760)])) {
            _0x5e435e[_0x31dc16(2339)] = _0x5e435e[_0x31dc16(1760)];
            _0x5506c9();
            if (_0xc6ca02[_0x31dc16(1563)](_0x5e435e.id, _0x31dc16(880))) {
              _0x2a33f1();
            }
          }
          const _0x5eacec = _0x5e435e[_0x31dc16(1990)] && !_0x5e435e[_0x31dc16(1760)] || !_0x5e435e[_0x31dc16(1990)] && _0x5e435e[_0x31dc16(1760)];
          _0x2db969[2][_0x31dc16(1741)] = 3;
          _0x1ee804.setColor(_0x2db969[2], _0x5eacec ? _0x25bea6[_0x31dc16(1935)] : _0x25bea6.guiwhite);
          _0x4466c1(_0x170913, _0xd1d3c, _0xc151c9, _0xc151c9);
          if (_0x3bdbe1 !== -1 && _0xc6ca02[_0x31dc16(1484)](_0x3bdbe1, _0x177f7b)) {
            _0x1ee804[_0x31dc16(1516)](_0x2db969[2], !_0x5eacec ? _0xbb69eb[_0x31dc16(1323)].clicked ? _0x25bea6[_0x31dc16(2174)] : _0x25bea6.black : _0xbb69eb[_0x31dc16(1323)][_0x31dc16(1536)] ? _0x25bea6[_0x31dc16(724)] : _0x25bea6[_0x31dc16(2252)]);
            _0x2db969[2][_0x31dc16(790)] = _0xbb69eb[_0x31dc16(1323)][_0x31dc16(1536)] ? 0.25 : 0.2;
            _0xc6ca02[_0x31dc16(1005)](_0x4466c1, _0x170913, _0xd1d3c, _0xc151c9, _0xc151c9);
            _0x2db969[2][_0x31dc16(790)] = _0xc6ca02[_0x31dc16(1331)](1, _0x29b27f);
          }
          _0x1ee804.setColor(_0x2db969[2], _0x25bea6[_0x31dc16(724)]);
          _0xc6ca02.ErnwD(_0x4466c1, _0x170913, _0xd1d3c, _0xc151c9, _0xc151c9, true);
          if (_0x5eacec) {
            const _0x56dfe3 = _0xc6ca02[_0x31dc16(2075)][_0x31dc16(1860)]("|");
            let _0x267d87 = 0;
            while (true) {
              switch (_0x56dfe3[_0x267d87++]) {
                case "0":
                  _0x2db969[2][_0x31dc16(1368)](_0x170913 + 5.5, _0xd1d3c + _0xc6ca02.LjQXc(_0xc151c9, 1.8));
                  continue;
                case "1":
                  _0x2db969[2].stroke();
                  continue;
                case "2":
                  _0x2db969[2][_0x31dc16(994)](_0xc6ca02.CZiGh(_0x170913 + _0xc151c9, 6), _0xc6ca02[_0x31dc16(1259)](_0xd1d3c, 8));
                  continue;
                case "3":
                  _0x2db969[2][_0x31dc16(994)](_0x170913 + _0xc6ca02[_0x31dc16(1547)](_0xc151c9, 2) - 3, _0xd1d3c + _0xc151c9 - 7);
                  continue;
                case "4":
                  _0x2db969[2][_0x31dc16(612)]();
                  continue;
                case "5":
                  _0x2db969[2][_0x31dc16(2195)] = _0x31dc16(496);
                  continue;
                case "6":
                  _0x2db969[2][_0x31dc16(1741)] = 3;
                  continue;
              }
              break;
            }
          }
          _0xc6ca02[_0x31dc16(553)](_0x2e9c18, _0x5e435e[_0x31dc16(2234)], _0xc6ca02[_0x31dc16(1666)](_0xc6ca02[_0x31dc16(1603)](_0x170913, _0xc151c9), 10.5), _0xc6ca02[_0x31dc16(1716)](_0xc6ca02[_0x31dc16(1589)](_0xd1d3c, _0xc151c9 / 2), 6), 13.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02[_0x31dc16(2367)], false, 1, 5.5);
        }
      }
    }
    _0x2db969[2].restore();
    for (const _0x501dd9 of _0xbb69eb[_0x31dc16(518)]) {
      if (_0x501dd9[_0x31dc16(1821)] === _0xc6ca02[_0x31dc16(1459)] && _0x501dd9[_0x31dc16(2288)]) {
        let _0x2adfd4 = _0xc6ca02[_0x31dc16(459)](_0x501dd9[_0x31dc16(2002)], _0xc6ca02.vcQbI);
        let _0x210fae = 0;
        for (let _0x38f202 of _0x501dd9.optionData) {
          _0x210fae += 25;
        }
        const _0x4b0863 = _0x501dd9[_0x31dc16(2288)].y + 25 + _0x210fae;
        if (_0xc6ca02[_0x31dc16(1444)](_0x4b0863, _0xbb69eb.screenHeight) && _0x501dd9.location === _0x31dc16(659)) {
          _0x2adfd4 = true;
        }
        if (_0x501dd9.optionService.opened) {
          _0x501dd9[_0x31dc16(2288)][_0x31dc16(1334)][_0x31dc16(1078)](_0x210fae);
          _0x501dd9[_0x31dc16(2288)][_0x31dc16(2316)] = true;
        } else if (_0x501dd9.optionService.visible) {
          _0x501dd9[_0x31dc16(2288)][_0x31dc16(1334)][_0x31dc16(1078)](0);
        }
        if (_0x501dd9[_0x31dc16(2288)][_0x31dc16(2316)]) {
          const _0xb2cc24 = _0x501dd9[_0x31dc16(2288)];
          const _0x169b7b = _0xb2cc24[_0x31dc16(1334)][_0x31dc16(1376)]();
          if (!_0xb2cc24.opened && _0x169b7b < 0.5) {
            _0xb2cc24[_0x31dc16(1334)][_0x31dc16(1410)](0);
            _0xb2cc24[_0x31dc16(2316)] = false;
          }
          if (_0x2adfd4) {
            let _0x58bdaf = _0xb2cc24.y - _0x169b7b;
            _0x2db969[2][_0x31dc16(745)]();
            _0x2db969[2].beginPath();
            _0x2db969[2].rect(_0xc6ca02[_0x31dc16(1230)](_0xb2cc24.x, 3), _0xb2cc24.y - _0xc6ca02[_0x31dc16(1831)](_0x501dd9[_0x31dc16(1226)][_0x31dc16(1878)], 25) - 3, _0xc6ca02[_0x31dc16(1181)](_0x501dd9[_0x31dc16(2205)], 6), _0xc6ca02.QyRvu(_0x501dd9[_0x31dc16(1226)][_0x31dc16(1878)], 25) + 3);
            _0x2db969[2][_0x31dc16(622)]();
            for (let _0x3c2e1c = 0; _0xc6ca02[_0x31dc16(533)](_0x3c2e1c, _0x501dd9[_0x31dc16(1226)].length); _0x3c2e1c++) {
              let _0x582bc0 = _0x501dd9.optionData[_0x3c2e1c];
              let _0x55634f = _0xbb69eb.clickables[_0x31dc16(2161)][_0x31dc16(568)][_0x31dc16(1109)](_0x53c2f1);
              _0x2db969[2][_0x31dc16(816)] = _0x25bea6[_0x31dc16(2252)];
              _0xc6ca02[_0x31dc16(1637)](_0x4466c1, _0xb2cc24.x, _0x58bdaf, _0x501dd9[_0x31dc16(2205)], 25);
              if (_0xc6ca02[_0x31dc16(1823)](_0x55634f, _0x3c2e1c)) {
                _0x2db969[2][_0x31dc16(816)] = _0x25bea6.black;
                _0x2db969[2][_0x31dc16(790)] = _0xbb69eb[_0x31dc16(1323)][_0x31dc16(1536)] ? 0.9 : 0.7;
                _0xc6ca02[_0x31dc16(2010)](_0x4466c1, _0xb2cc24.x, _0x58bdaf, _0x501dd9[_0x31dc16(2205)], 25);
                _0x2db969[2][_0x31dc16(790)] = 1;
              }
              _0x2db969[2][_0x31dc16(2195)] = _0x25bea6.black;
              _0x2db969[2].lineWidth = 3;
              _0xc6ca02[_0x31dc16(452)](_0x4466c1, _0xb2cc24.x, _0x58bdaf, _0x501dd9.width, 25, true);
              _0xc6ca02[_0x31dc16(1553)](_0x2e9c18, _0x582bc0[_0x31dc16(2234)], _0xc6ca02.aNftF(_0xb2cc24.x, 13), _0xc6ca02[_0x31dc16(1951)](_0x58bdaf, 17), 11.5, _0x25bea6[_0x31dc16(2252)], _0x31dc16(675), false, 1, 6.5);
              if (_0xb2cc24[_0x31dc16(1748)] && _0xb2cc24[_0x31dc16(672)]) {
                _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)].optionBoxes[_0x31dc16(621)](_0x3c2e1c, _0xc6ca02[_0x31dc16(1178)](_0xb2cc24.x, _0x386b5f), _0xc6ca02[_0x31dc16(2023)](_0x58bdaf, _0x386b5f), _0xc6ca02.NKhiO(_0x501dd9[_0x31dc16(2205)], _0x386b5f), _0xc6ca02[_0x31dc16(868)](25, _0x386b5f));
              } else {
                _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)].optionBoxes[_0x31dc16(974)]();
              }
              _0x58bdaf += 25;
            }
            _0x2db969[2][_0x31dc16(2378)]();
            _0x2db969[2][_0x31dc16(1741)] = 3;
            _0xc6ca02.oCQFh(_0x4466c1, _0xb2cc24.x, _0xb2cc24.y, _0x501dd9[_0x31dc16(2205)], 0, true);
          } else {
            let _0x1337f7 = _0xb2cc24.y + 25;
            _0x2db969[2][_0x31dc16(745)]();
            _0x2db969[2][_0x31dc16(612)]();
            _0x2db969[2][_0x31dc16(609)](_0xb2cc24.x, _0x1337f7, _0x501dd9.width, _0x169b7b);
            _0x2db969[2][_0x31dc16(622)]();
            for (let _0x2936c8 = 0; _0xc6ca02[_0x31dc16(1522)](_0x2936c8, _0x501dd9[_0x31dc16(1226)][_0x31dc16(1878)]); _0x2936c8++) {
              let _0x3b2e32 = _0x501dd9[_0x31dc16(1226)][_0x2936c8];
              let _0x36f1d7 = _0xbb69eb.clickables[_0x31dc16(2161)][_0x31dc16(568)][_0x31dc16(1109)](_0x53c2f1);
              _0x2db969[2][_0x31dc16(816)] = _0x25bea6[_0x31dc16(2252)];
              _0x4466c1(_0xb2cc24.x, _0x1337f7, _0x501dd9[_0x31dc16(2205)], 25);
              if (_0x36f1d7 === _0x2936c8) {
                _0x2db969[2].fillStyle = _0x25bea6[_0x31dc16(724)];
                _0x2db969[2][_0x31dc16(790)] = _0xbb69eb[_0x31dc16(1323)][_0x31dc16(1536)] ? 0.9 : 0.7;
                _0x4466c1(_0xb2cc24.x, _0x1337f7, _0x501dd9.width, 25);
                _0x2db969[2].globalAlpha = 1;
              }
              _0x2db969[2][_0x31dc16(2195)] = _0x25bea6.black;
              _0x2db969[2][_0x31dc16(1741)] = 3;
              _0x4466c1(_0xb2cc24.x, _0x1337f7, _0x501dd9[_0x31dc16(2205)], 25, true);
              _0xc6ca02[_0x31dc16(444)](_0x2e9c18, _0x3b2e32[_0x31dc16(2234)], _0xc6ca02[_0x31dc16(1877)](_0xb2cc24.x, 13), _0x1337f7 + 17, 11.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02.ooRnS, false, 1, 6.5);
              if (_0xb2cc24.opened) {
                _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(568)][_0x31dc16(621)](_0x2936c8, _0xb2cc24.x * _0x386b5f, _0x1337f7 * _0x386b5f, _0xc6ca02.LDpuG(_0x501dd9[_0x31dc16(2205)], _0x386b5f), _0x386b5f * 25);
              } else {
                _0xbb69eb[_0x31dc16(1323)][_0x31dc16(2161)][_0x31dc16(568)][_0x31dc16(974)]();
              }
              _0x1337f7 += 25;
            }
            _0x2db969[2].restore();
            _0x2db969[2][_0x31dc16(1741)] = 3;
            _0x4466c1(_0xb2cc24.x, _0xc6ca02[_0x31dc16(1482)](_0xb2cc24.y, 25), _0x501dd9[_0x31dc16(2205)], _0x169b7b, true);
          }
        }
      }
      _0xc6ca02[_0x31dc16(2200)](_0x24741d, _0x501dd9);
    }
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha *= _0x1ce03f;
    _0x2db969[2].translate(0, -_0x1eefeb);
    if (_0xc6ca02.nMTGh(_0x1ce03f, 0.01)) {
      const _0x33a54d = _0xc6ca02[_0x31dc16(1870)](_0x120f42, 50);
      const _0x1093e0 = _0x24bfc4 + 30;
      _0x2db969[2][_0x31dc16(816)] = _0x25bea6.guiwhite;
      _0x2db969[2][_0x31dc16(1779)] = _0xc6ca02[_0x31dc16(1102)];
      _0x2db969[2][_0x31dc16(564)] = _0xc6ca02.ooRnS;
      _0x2db969[2][_0x31dc16(1533)] = _0x31dc16(2281);
      _0x2e9c18(_0xc6ca02.WVvkL, _0x24bfc4 + _0xc6ca02[_0x31dc16(1431)](_0x12f237, 2), _0xc6ca02[_0x31dc16(1822)](_0x120f42, 30), 15.5, _0x25bea6[_0x31dc16(2252)], _0xc6ca02.JPzxs);
      _0xc6ca02[_0x31dc16(1135)](_0x2e9c18, _0xc6ca02.obCcY, _0x1093e0, _0x33a54d, 20, _0x25bea6[_0x31dc16(2252)], _0xc6ca02[_0x31dc16(2367)]);
    }
    _0x2db969[2].restore();
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha *= _0x34c847;
    _0x2db969[2].translate(0, -_0x1eefeb);
    if (_0xc6ca02.CeHAD(_0x34c847, 0.01)) {
      const _0x30d83d = _0xc6ca02[_0x31dc16(1088)](_0x120f42, 50);
      const _0x352f8e = _0xc6ca02[_0x31dc16(1124)](_0x24bfc4, 30);
      _0x2db969[2][_0x31dc16(816)] = _0x25bea6[_0x31dc16(2252)];
      _0x2db969[2][_0x31dc16(1779)] = _0xc6ca02[_0x31dc16(1102)];
      _0x2db969[2][_0x31dc16(564)] = _0x31dc16(675);
      _0x2db969[2].textBaseline = "middle";
      _0xc6ca02.TvxxV(_0x2e9c18, _0x31dc16(1996), _0xc6ca02[_0x31dc16(532)](_0x24bfc4, _0x12f237 / 2), _0x120f42 + 30, 15.5, _0x25bea6[_0x31dc16(2252)], _0x31dc16(2008));
      _0xc6ca02.XeRgP(_0x2e9c18, _0xc6ca02.obCcY, _0x352f8e, _0x30d83d, 20, _0x25bea6.guiwhite, _0xc6ca02[_0x31dc16(2367)]);
    }
    _0x2db969[2].restore();
    const _0x32fa5e = 30;
    const _0x4c00f4 = _0x24bfc4;
    const _0x128233 = _0x120f42 - _0x32fa5e - 20;
    _0xbb69eb.clickables.optionsMenu.switchButton.place(1, _0xc6ca02.XSbHk(_0x4c00f4, _0x386b5f), _0x128233 * _0x386b5f, _0xc6ca02.hwqAX(_0x32fa5e, _0x386b5f), _0xc6ca02.HsUWB(_0x32fa5e, _0x386b5f));
    const _0x1722ae = _0xbb69eb.clickables.optionsMenu.switchButton.check(_0x53c2f1);
    _0x2db969[2].save();
    _0x2db969[2].globalAlpha = 1;
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.red);
    _0x2db969[2].lineWidth = 3;
    _0xc6ca02.fQMlw(_0x4466c1, _0x4c00f4, _0x128233, _0x32fa5e, _0x32fa5e);
    if (_0xc6ca02.gocfl(_0x1722ae, 1)) {
      _0x1ee804.setColor(_0x2db969[2], _0xbb69eb.clickables.clicked ? _0xc6ca02.JZRqd : _0xc6ca02.Nwzav);
      _0x2db969[2].globalAlpha = 0.25;
      _0xc6ca02.PqSnO(_0x4466c1, _0x4c00f4, _0x128233, _0x32fa5e, _0x32fa5e);
      _0x2db969[2].globalAlpha = 1;
    }
    _0x1ee804.setColor(_0x2db969[2], _0x25bea6.black);
    _0x4466c1(_0x4c00f4, _0x128233, _0x32fa5e, _0x32fa5e, true);
    _0x2db969[2].strokeStyle = _0xc6ca02.zjuKG;
    _0x2db969[2].lineWidth = 4;
    _0x2db969[2].beginPath();
    _0x2db969[2].moveTo(_0xc6ca02.MXhxC(_0x4c00f4, 8), _0x128233 + 8);
    _0x2db969[2].lineTo(_0x4c00f4 + _0x32fa5e - 8, _0x128233 + _0x32fa5e - 8);
    _0x2db969[2].moveTo(_0x4c00f4 + _0x32fa5e - 8, _0xc6ca02.yxtNs(_0x128233, 8));
    _0x2db969[2].lineTo(_0x4c00f4 + 8, _0xc6ca02.uxkte(_0x128233, _0x32fa5e) - 8);
    _0x2db969[2].stroke();
    _0x2db969[2].restore();
    _0x2db969[2].restore();
  }
  function _0x18aa9f() {
    let _0x4129a2 = // TOLOOK
    setInterval(() => {
      if (_0xbb69eb.gameUpdate && !_0xbb69eb.disconnected) {
        _0xc6ca02.uMAAN(clearInterval, _0x4129a2);
        _0x2a33f1();
        _0xbb69eb.socket.ping(Date.now(), _0xc6ca02.arYQq(_0x57f7a4.clockDiff, _0x57f7a4.serverStart));
      }
      ;
    }, 500);
  }
  let _0xe0de9a = () => {
    let _0x7b642a = _0x244bdd.getScreenRatio();
    _0x5bee0e(_0x7b642a, true);
    _0x3602db(_0x25bea6.white, 1, _0x2db969[2]);
    _0x2e9c18("Connecting...", _0xc6ca02.DFNqq(_0xbb69eb.screenWidth, 2), _0xbb69eb.screenHeight / 2 - 25, 45, _0x25bea6.guiwhite, "center");
    _0xc6ca02.cMVuB(_0x2e9c18, _0xbb69eb.message, _0xc6ca02.ygRiv(_0xbb69eb.screenWidth, 2), _0xc6ca02.OmurM(_0xc6ca02.eWMfD(_0xbb69eb.screenHeight, 2), 30), 15, _0x25bea6.orange, _0xc6ca02.JPzxs);
    _0xc6ca02.TvxxV(_0x2e9c18, _0xbb69eb.tips, _0xbb69eb.screenWidth / 2, _0xc6ca02.nJXDp(_0xbb69eb.screenHeight, 2) + 90, 15, _0x25bea6.lgreen, _0xc6ca02.JPzxs);
  };
  const _0x49aa8b = () => {
    let _0x2462cc = _0x244bdd.getScreenRatio();
    _0xc6ca02.lmZEb(_0x5bee0e, _0x2462cc, true);
    _0x3602db(_0x1ee804.mixColors(_0x25bea6.red, _0x25bea6.guiblack, 0.3), _0xbb69eb.gameStart ? 0.25 : 1, _0x2db969[2]);
    _0x2e9c18(_0xc6ca02.HudGo, _0xbb69eb.screenWidth / 2, _0xbb69eb.screenHeight / 2 - 25, 45, _0x25bea6.guiwhite, _0xc6ca02.JPzxs);
    if (_0xbb69eb.message === "") {
      _0xbb69eb[_0x600fd6(2059)] = _0x600fd6(716);
    }
    _0xc6ca02.IXFGH(_0x2e9c18, _0xbb69eb.message, _0xc6ca02.USdhm(_0xbb69eb.screenWidth, 2), _0xbb69eb.screenHeight / 2 + 40, 15, _0x25bea6.orange, "center");
    _0x4cb2e8 = 0;
    _0xc6ca02.WRcMo(_0x3f982f, _0xbb69eb.screenWidth / 2 - 80, _0xbb69eb.screenHeight / 2 + 135, 130, 30, 1, "rect", "Back", 15, false, false, false, true, "exitGame", _0xc6ca02.LveyP(_0xbb69eb.canvas.height, _0xbb69eb.screenHeight) / _0xbb69eb.ratio, 0);
    _0xc6ca02.WLGNa(_0x3f982f, _0xbb69eb.screenWidth / 2 + 80, _0xbb69eb.screenHeight / 2 + 135, 130, 30, 1, "rect", "Reconnect", 15, false, false, false, true, "reconnect", _0xc6ca02.erjjx(_0xbb69eb.canvas.height / _0xbb69eb.screenHeight, _0xbb69eb.ratio), 0);
  };
  const _0x3a102e = () => {
    let _0xf8880b = _0x244bdd.getScreenRatio();
    _0xc6ca02.Cnjgm(_0x5bee0e, _0xf8880b, true);
    _0xc6ca02.DFuzk(_0x3602db, _0x1ee804.mixColors(_0x25bea6.black, _0x25bea6.guiblack, 0.3), 0.25, _0x2db969[2]);
    _0x2e9c18("Out of sync!", _0xbb69eb.screenWidth / 2, _0xc6ca02.cjsME(_0xc6ca02.jLrWs(_0xbb69eb.screenHeight, 2), 10), 30, _0x25bea6.red, "center");
    _0xc6ca02.ThUwo(_0x2e9c18, "The client is out of sync, please wait until this screen has disappeared.", _0xbb69eb.screenWidth / 2, _0xc6ca02.auxnZ(_0xbb69eb.screenHeight / 2, 40), 15, _0x25bea6.guiwhite, _0xc6ca02.JPzxs);
    _0xc6ca02.cMVuB(_0x2e9c18, "The rendering has paused to prevent interuptions.", _0xc6ca02.tFEBT(_0xbb69eb.screenWidth, 2), _0xc6ca02.QSCmC(_0xbb69eb.screenHeight, 2) + 90, 15, _0x25bea6.guiwhite, "center");
  };
  const _0xf36bb5 = () => {
    let _0x239910 = _0x244bdd.getScreenRatio();
    _0xc6ca02.DjsqE(_0x5bee0e, _0x239910, true);
    _0x3602db(_0x1ee804.mixColors(_0x25bea6.black, _0x25bea6.guiblack, 0.3), 0.25, _0x2db969[2]);
    _0x2e9c18(_0xc6ca02.iVCIx, _0xbb69eb.screenWidth / 2, _0xbb69eb.screenHeight / 2, 30, _0x25bea6.red, _0xc6ca02.JPzxs);
    _0xc6ca02.bBwoK(_0x2e9c18, _0xc6ca02.jmVNb, _0xbb69eb.screenWidth / 2, _0xc6ca02.Mvtwj(_0xbb69eb.screenHeight, 2) + 30, 15, _0x25bea6.guiwhite, "center");
    _0x2e9c18("Check your browser's console logs and report whatever you see to the developers.", _0xbb69eb.screenWidth / 2, _0xc6ca02.XkJzQ(_0xc6ca02.MnVKP(_0xbb69eb.screenHeight, 2), 60), 15, _0x25bea6.guiwhite, "center");
  };
  let _0x3d7baf = !/Chrome\/8[4-6]\.0\.41([4-7][0-9]|8[0-3])\./.test(navigator.userAgent) && window.requestAnimationFrame || (_0x16e835 => // TOLOOK
  setTimeout(() => _0x16e835(Date[_0x51e512(2071)]()), 1000 / 60));
  function _0x56f62a(_0x3ce8ea) {
    if (_0xc6ca02.eqwrb(document.getElementById(_0xc6ca02.tPonU).style.display, "none")) {
      _0xc6ca02[_0x4f56ed(441)](setTimeout, () => _0x56f62a(Date[_0x4f56ed(2071)]()), 200);
      return;
    }
    _0x3d7baf(_0x56f62a);
    if (_0xbb69eb.gameStart) {
      let _0x530844 = _0x509561 ? _0xc6ca02.TvzME(_0x3ce8ea, _0x509561) : null;
      _0x509561 = _0x3ce8ea;
      let _0x319d6e = _0xc6ca02[_0x4f56ed(2282)](null, _0x530844) ? 0 : _0x2f50a4.graphical[_0x4f56ed(1348)] ? 0.97 : 0.99 ** _0x530844;
      let _0x3538ac = _0xbb69eb.player[_0x4f56ed(1460)].get(_0x3ce8ea);
      _0xbb69eb[_0x4f56ed(1632)][_0x4f56ed(1901)] = _0xc6ca02[_0x4f56ed(1960)](_0xbb69eb[_0x4f56ed(1632)][_0x4f56ed(1901)] * _0x319d6e, _0xc6ca02[_0x4f56ed(1743)](_0x3538ac, 1 - _0x319d6e));
      _0xbb69eb[_0x4f56ed(2344)][_0x4f56ed(620)] = 0;
      _0xbb69eb.renderingInfo[_0x4f56ed(2186)] = 0;
      _0xbb69eb.renderingInfo.entitiesWithName = 0;
    }
    var _0x344148 = _0x2f50a4.graphical.screenshotMode ? 2 : _0x244bdd.getRatio();
    _0x1ee804.reanimateColors();
    for (let _0x2872a7 of _0x2db969) {
      _0x2872a7[_0x4f56ed(2227)] = _0xc6ca02[_0x4f56ed(2181)];
      _0x2872a7.lineJoin = _0x4f56ed(1072);
      _0x2872a7[_0x4f56ed(1249)](0, 0, _0xbb69eb[_0x4f56ed(834)], _0xbb69eb[_0x4f56ed(836)]);
    }
    if (isNaN(_0xbb69eb.player.renderx) && isNaN(_0xbb69eb.player.rendery)) {
      _0xbb69eb.player.renderx = _0xbb69eb.player.cx.x;
      _0xbb69eb.player.rendery = _0xbb69eb.player.cy.y;
    }
    if (_0xbb69eb.gameUpdate && !_0xbb69eb.disconnected) {
      _0xbb69eb[_0x4f56ed(1940)] = _0xc6ca02[_0x4f56ed(1421)](_0x29eafe);
      if (_0xc6ca02[_0x4f56ed(1133)](isNaN, _0xbb69eb[_0x4f56ed(1940)])) {
        _0xbb69eb.gameUpdate = false;
        _0xbb69eb[_0x4f56ed(981)] = true;
        _0xbb69eb[_0x4f56ed(719)] = true;
        _0x2a33f1();
        _0x382ef0();
      }
      if (_0xc6ca02[_0x4f56ed(1989)](_0xc6ca02[_0x4f56ed(641)](_0xbb69eb[_0x4f56ed(1940)], _0x4cb2e8), 1000)) {
        const _0x2c6d7d = _0x4f56ed(1374)[_0x4f56ed(1860)]("|");
        let _0x5624a9 = 0;
        while (true) {
          switch (_0x2c6d7d[_0x5624a9++]) {
            case "0":
              _0xbb69eb.metrics[_0x4f56ed(487)] = _0xbb69eb[_0x4f56ed(770)].rendertimes - 1;
              continue;
            case "1":
              _0x4cb2e8 = _0xbb69eb[_0x4f56ed(1940)];
              continue;
            case "2":
              _0xbb69eb.bandwidth[_0x4f56ed(1465)] = 0;
              continue;
            case "3":
              _0xbb69eb[_0x4f56ed(2042)] = _0xbb69eb[_0x4f56ed(770)][_0x4f56ed(487)];
              continue;
            case "4":
              _0xbb69eb[_0x4f56ed(1691)] = 0;
              continue;
            case "5":
              _0xbb69eb[_0x4f56ed(1122)][_0x4f56ed(744)] = 0;
              continue;
            case "6":
              _0xbb69eb[_0x4f56ed(1122)][_0x4f56ed(863)] = _0xbb69eb.bandwidth[_0x4f56ed(744)];
              continue;
            case "7":
              _0xbb69eb[_0x4f56ed(770)][_0x4f56ed(1889)] = _0xbb69eb.updateTimes;
              continue;
            case "8":
              if (!_0xbb69eb.secondaryLoop) {
                _0xbb69eb.secondaryLoop = true;
                _0x18aa9f();
              }
              continue;
            case "9":
              _0xbb69eb.bandwidth[_0x4f56ed(1588)] = _0xbb69eb[_0x4f56ed(1122)][_0x4f56ed(1465)];
              continue;
            case "10":
              _0xbb69eb[_0x4f56ed(770)][_0x4f56ed(2391)] = 0;
              continue;
          }
          break;
        }
      }
      _0xbb69eb[_0x4f56ed(770)][_0x4f56ed(732)] = _0xc6ca02[_0x4f56ed(1617)](_0xbb69eb[_0x4f56ed(1940)], _0xbb69eb[_0x4f56ed(1632)].time);
    }
    if (_0xbb69eb.GUIStatus.fullHDMode) {
      _0x2db969[2][_0x4f56ed(695)](0.5, 0.5);
    }
    let _0x1e800f = performance.now();
    try {
      _0x55a194(_0x3ce8ea, _0x344148);
      _0xc6ca02.Tydqm(_0x240a2c, _0x3ce8ea, _0x244bdd[_0x4f56ed(2201)]());
      if (_0xbb69eb.gameConnecting && !_0xbb69eb[_0x4f56ed(1350)]) {
        _0xe0de9a();
      }
      ;
      if (_0xbb69eb[_0x4f56ed(1512)]) {
        _0xc6ca02[_0x4f56ed(1660)](_0x58f677);
      }
      if (_0xc6ca02[_0x4f56ed(721)](isNaN, _0xbb69eb[_0x4f56ed(1940)])) {
        _0xc6ca02[_0x4f56ed(618)](_0x3a102e);
      }
      if (_0xbb69eb[_0x4f56ed(1350)]) {
        _0xc6ca02[_0x4f56ed(2289)](_0x49aa8b);
      }
      if (_0xbb69eb[_0x4f56ed(1587)].renderUI) {
        _0x1d8642();
      }
      if (_0xbb69eb[_0x4f56ed(1959)].renderIngameOptions) {
        _0xc6ca02[_0x4f56ed(2193)](_0x4e42e0, _0x3ce8ea, 20, _0x244bdd.getScreenRatio());
      }
      if (_0xbb69eb[_0x4f56ed(1959)][_0x4f56ed(2183)]) {
        _0x2db969[2][_0x4f56ed(695)](-0.5, -0.5);
      }
    } catch (_0x4d42c5) {
      _0xf36bb5();
      if (_0xbb69eb[_0x4f56ed(1959)][_0x4f56ed(2183)]) {
        _0x2db969[2][_0x4f56ed(695)](-0.5, -0.5);
      }
      throw _0x4d42c5;
    }
    let _0x5a94b9 = performance.now();
    _0xbb69eb.metrics.mspt = _0xc6ca02.QCSbC(_0x5a94b9, _0x1e800f);
  }
})(util, global, config, Canvas, _0x328721, gameDraw, _0x75bf6, keybinderHandler);

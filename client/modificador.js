const _0x403f19 = _0x2653;
(function (_0x5def6e, _0x39d12c) {
  const _0x117cfe = _0x2653,
    _0x286164 = _0x5def6e();
  while (!![]) {
    try {
      const _0x34ad8d =
        (-parseInt(_0x117cfe(0x220)) / 0x1) *
          (-parseInt(_0x117cfe(0x269)) / 0x2) +
        (-parseInt(_0x117cfe(0x1c6)) / 0x3) *
          (-parseInt(_0x117cfe(0x25a)) / 0x4) +
        parseInt(_0x117cfe(0x214)) / 0x5 +
        parseInt(_0x117cfe(0x24e)) / 0x6 +
        (parseInt(_0x117cfe(0x297)) / 0x7) *
          (-parseInt(_0x117cfe(0x2db)) / 0x8) +
        (parseInt(_0x117cfe(0x2d8)) / 0x9) *
          (parseInt(_0x117cfe(0x2a7)) / 0xa) +
        -parseInt(_0x117cfe(0x230)) / 0xb;
      if (_0x34ad8d === _0x39d12c) break;
      else _0x286164["push"](_0x286164["shift"]());
    } catch (_0x2a7eb1) {
      _0x286164["push"](_0x286164["shift"]());
    }
  }
})(_0x1ca7, 0x51f1b);
import { global } from "./global.js";
import { gameDraw } from "./gameDraw.js";
const PREVIEW_TOGGLE = document[_0x403f19(0x1d7)](_0x403f19(0x1cd)),
  PREVIEW_CANVAS = document[_0x403f19(0x1d7)]("tank-preview-canvas"),
  PREVIEW_CONTEXT = PREVIEW_CANVAS?.["getContext"]("2d"),
  PANEL = document[_0x403f19(0x1d7)](_0x403f19(0x1c7)),
  TRIGGER = document[_0x403f19(0x1d7)](_0x403f19(0x1dd)),
  CLOSE = document[_0x403f19(0x1d7)](_0x403f19(0x22a)),
  LABEL_INPUT = document[_0x403f19(0x1d7)](_0x403f19(0x1cb)),
  BARREL_CONTAINER = document["getElementById"](_0x403f19(0x27f)),
  ADD_BARREL = document[_0x403f19(0x1d7)]("add-barrel-btn"),
  EXPORT_BOX = document[_0x403f19(0x1d7)]("export-code-box"),
  APPLY = document["getElementById"]("apply-live-btn");
let previewEnabled = ![];
const liveTankConfig = {
    label: _0x403f19(0x20f),
    body: {
      COLOR_MODE: _0x403f19(0x2b9),
      CUSTOM_COLOR: _0x403f19(0x251),
      SHAPE: 0x0,
      SIZE: 0x14,
      DANGER: 0x5,
      ACCELERATION: 0x1,
      SPEED: 0x1,
      HEALTH: 0x1,
      DAMAGE: 0x1,
      PENETRATION: 0x1,
      SHIELD: 0x1,
      REGEN: 0x1,
      FOV: 0x1,
      DENSITY: 0x1,
      PUSHABILITY: 0x1,
      HETERO: 0x3,
    },
    guns: [],
  },
  BULLET_STAT_PRESETS = {
    bullet: {
      reload: 0x18,
      recoil: 0.5,
      shudder: 0.1,
      damage: 0.6,
      pen: 1.2,
      speed: 0x3,
      spray: 0xf,
    },
    trap: {
      reload: 0x30,
      shudder: 0.25,
      size: 0.9,
      damage: 0.6,
      pen: 1.7,
      speed: 0x3,
      resist: 3.5,
      density: 1.5,
      range: 0.9,
      spray: 0xa,
    },
    drone: {
      reload: 0x3c,
      shudder: 0.1,
      size: 0.65,
      damage: 0.6,
      penetration: 1.3,
      speed: 0.6,
    },
    swarm: {
      reload: 0x1a,
      recoil: 0.25,
      shudder: 0.05,
      size: 0.4,
      damage: 0.7,
      speed: 3.5,
      spray: 0x5,
    },
    minion: {
      reload: 0x38,
      shudder: 0.1,
      size: 0.7,
      damage: 0.7,
      speed: 2.75,
      spray: 0.1,
    },
  },
  AMMO_TYPE_TO_ENTITY_TYPE = {
    bullet: _0x403f19(0x2c3),
    trap: _0x403f19(0x245),
    drone: _0x403f19(0x286),
    swarm: "swarm",
    minion: "minion",
  },
  BODY_STAT_KEYS = [
    _0x403f19(0x29b),
    "SPEED",
    _0x403f19(0x2a2),
    "DAMAGE",
    _0x403f19(0x1d3),
    _0x403f19(0x20e),
    _0x403f19(0x2d6),
    "FOV",
    "DENSITY",
    _0x403f19(0x299),
    "HETERO",
  ];
(TRIGGER?.["addEventListener"]("click", () => {
  const _0x18a09e = _0x403f19,
    _0x538c37 = { bQWoh: _0x18a09e(0x1e2), XTDXe: "none" };
  PANEL[_0x18a09e(0x2b6)][_0x18a09e(0x208)] =
    PANEL["style"][_0x18a09e(0x208)] === _0x538c37["bQWoh"]
      ? _0x538c37[_0x18a09e(0x215)]
      : _0x538c37[_0x18a09e(0x28a)];
}),
  CLOSE?.[_0x403f19(0x216)](_0x403f19(0x274), () => {
    const _0x423af1 = _0x403f19;
    PANEL[_0x423af1(0x2b6)][_0x423af1(0x208)] = _0x423af1(0x294);
  }));
function getAvailableThemeColors() {
  const _0x5bc94f = _0x403f19,
    _0x117123 = gameDraw || global[_0x5bc94f(0x2cf)],
    _0x50f53e = _0x117123?.["color"]
      ? Object[_0x5bc94f(0x2cc)](_0x117123[_0x5bc94f(0x1e8)])
      : [],
    _0x36a102 = _0x117123?.[_0x5bc94f(0x1f8)]
      ? Object["keys"](_0x117123[_0x5bc94f(0x1f8)])
      : [];
  return [...new Set([..._0x50f53e, ..._0x36a102])];
}
function _0x2653(_0x5c1b93, _0x212733) {
  _0x5c1b93 = _0x5c1b93 - 0x1c1;
  const _0x1ca722 = _0x1ca7();
  let _0x265342 = _0x1ca722[_0x5c1b93];
  if (_0x2653["fgcaCH"] === undefined) {
    var _0xe0035a = function (_0x50e2e7) {
      const _0x2a9700 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0xb015c4 = "",
        _0x1b43c8 = "";
      for (
        let _0x1ae59b = 0x0, _0x5a0991, _0xc93c99, _0x2b1d3b = 0x0;
        (_0xc93c99 = _0x50e2e7["charAt"](_0x2b1d3b++));
        ~_0xc93c99 &&
        ((_0x5a0991 =
          _0x1ae59b % 0x4 ? _0x5a0991 * 0x40 + _0xc93c99 : _0xc93c99),
        _0x1ae59b++ % 0x4)
          ? (_0xb015c4 += String["fromCharCode"](
              0xff & (_0x5a0991 >> ((-0x2 * _0x1ae59b) & 0x6)),
            ))
          : 0x0
      ) {
        _0xc93c99 = _0x2a9700["indexOf"](_0xc93c99);
      }
      for (
        let _0xfdd5cd = 0x0, _0x4fe8c2 = _0xb015c4["length"];
        _0xfdd5cd < _0x4fe8c2;
        _0xfdd5cd++
      ) {
        _0x1b43c8 +=
          "%" +
          ("00" + _0xb015c4["charCodeAt"](_0xfdd5cd)["toString"](0x10))[
            "slice"
          ](-0x2);
      }
      return decodeURIComponent(_0x1b43c8);
    };
    ((_0x2653["CwtExp"] = _0xe0035a),
      (_0x2653["udtLIW"] = {}),
      (_0x2653["fgcaCH"] = !![]));
  }
  const _0x4ee38e = _0x1ca722[0x0];
  _0x2653["pwGmQE"] !== _0x4ee38e &&
    ((_0x2653["udtLIW"] = {}), (_0x2653["pwGmQE"] = _0x4ee38e));
  const _0x5b6023 = _0x2653["udtLIW"][_0x5c1b93];
  return (
    _0x5b6023 === undefined
      ? ((_0x265342 = _0x2653["CwtExp"](_0x265342)),
        (_0x2653["udtLIW"][_0x5c1b93] = _0x265342))
      : (_0x265342 = _0x5b6023),
    _0x265342
  );
}
function getPreviewHexForColor(_0x422b64) {
  const _0x50996a = _0x403f19,
    _0xd41af9 = {
      EXkgA: function (_0x1fa1e8, _0xd040c0) {
        return _0x1fa1e8 !== _0xd040c0;
      },
      SlCfK: _0x50996a(0x2a6),
      HCaLz: "#b58efd",
    };
  if (_0xd41af9[_0x50996a(0x283)](typeof _0x422b64, _0xd41af9["SlCfK"]))
    return "#b58efd";
  const _0x3d70f5 = _0x422b64[_0x50996a(0x2bc)]();
  if (/^#[0-9a-fA-F]{3,8}$/["test"](_0x3d70f5)) return _0x3d70f5;
  const _0x3cf8ae = gameDraw || global["gameDraw"];
  if (
    _0x3cf8ae?.["color"] &&
    typeof _0x3cf8ae[_0x50996a(0x1e8)][_0x3d70f5] === _0x50996a(0x2a6)
  )
    return _0x3cf8ae[_0x50996a(0x1e8)][_0x3d70f5];
  if (_0x3cf8ae?.[_0x50996a(0x1f8)] && _0x3cf8ae[_0x50996a(0x1f8)][_0x3d70f5]) {
    const _0x50d4b6 = _0x3cf8ae[_0x50996a(0x1f8)][_0x3d70f5];
    if (typeof _0x50d4b6 === _0x50996a(0x2a6)) return _0x50d4b6;
    if (
      Array[_0x50996a(0x206)](_0x50d4b6) &&
      typeof _0x50d4b6[0x0] === "string"
    )
      return _0x50d4b6[0x0];
  }
  return _0xd41af9[_0x50996a(0x243)];
}
function generateNineDigitId() {
  const _0xf7302d = _0x403f19,
    _0x539055 = {
      aHlOZ: function (_0x1420e4, _0x354282) {
        return _0x1420e4(_0x354282);
      },
      llEMi: function (_0x2fc0b3, _0x46aa72) {
        return _0x2fc0b3 + _0x46aa72;
      },
      BjyTT: function (_0x4146f5, _0x13ed97) {
        return _0x4146f5 * _0x13ed97;
      },
    };
  return _0x539055[_0xf7302d(0x235)](
    String,
    Math[_0xf7302d(0x1d9)](
      _0x539055[_0xf7302d(0x244)](
        0x5f5e100,
        _0x539055[_0xf7302d(0x273)](Math[_0xf7302d(0x2bf)](), 0x35a4e900),
      ),
    ),
  );
}
function isValidHexColor(_0x3fa49a) {
  const _0x561fdc = _0x403f19;
  return (
    typeof _0x3fa49a === _0x561fdc(0x2a6) &&
    /^#[0-9a-fA-F]{6}$/[_0x561fdc(0x2c4)](_0x3fa49a[_0x561fdc(0x2bc)]())
  );
}
function _0x1ca7() {
  const _0x4b0844 = [
    "ENfqvMS",
    "C3rYAw5NAwz5",
    "u1Loq1nFu0TjteXt",
    "Dg9mB3DLCKnHC2u",
    "pMj1BgXLDdWVB3b0Aw9UpGOGicaGicaGicaGicaGicaGicaGidXVChrPB24GDMfSDwu9iNrYyxaIia",
    "rwzMC0u",
    "nda1nZG2vgPoCNzt",
    "DgfUAY1LzgL0B3iTCgfUzwW",
    "vgzJvfy",
    "pKn1C3rVBsbizxGGkcnsuKDhqKiPpc9VChrPB24+",
    "cIaGicaGicaGicaGidXKAxyGC3r5Bgu9iMrPC3bSyxK6zMXLEdSGANvZDgLMEs1JB250zw50oNnWywnLlwjLDhDLzw47igfSAwDUlwL0zw1ZoMnLBNrLCJSGy3vYC29YoNbVAw50zxi7iIbKyxrHlxrVz2DSzt0I",
    "zwrPDc1SywjLBa",
    "ChvZAa",
    "DgfUAY1WCMv2Awv3lxrVz2DSzq",
    "CeTZzvO",
    "refor0vs",
    "cIaGicaGicaGpgGZpKjVzhK8l2GZpGOGicaGicaGidXKAxyGC3r5Bgu9iMjHy2TNCM91BMq6iZfHmweYndSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbWywrKAw5NoJHWEdSGBwfYz2LUlwjVDhrVBtOXmNb4oYbIB3jKzxiTCMfKAxvZoJrWEdSIpGOGicaGicaGicaGica8zgL2ihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSGBwfYz2LUlwjVDhrVBtO4ChG7iJ4kicaGicaGicaGicaGicaGiezPBMfSieXHyMvSoIa8C3bHBIbZDhLSzt0Iy29SB3i6iZaWzMzJyZSGzM9UDc1Myw1PBhK6Bw9UB3nWywnLoYi+",
    "qNr6zhu",
    "C2LU",
    "uevorvrsqvrjt04",
    "zw50CMLLCW",
    "C2f2zq",
    "swnMv2K",
    "z2v0rwXLBwvUDej5swq",
    "AvLJzg0",
    "zMXVB3i",
    "cIaGicaGicaGicaGidWVC2vSzwn0pGOkicaGicaGicaGicaGpgrPDIbPzd0Iy3vZDg9TlwHLEc13CMfWCgvYiIbZDhLSzt0IzgLZCgXHEtO",
    "AhDgD1O",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpLDPzhrOpc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzMLLBgq9iLDjrfriiIbKyxrHlwLUzgv4psi",
    "B3bLBI1LzgL0B3iTDhjPz2DLCG",
    "A2nurxq",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpKrLBgf5pc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzMLLBgq9iKrftefziIbKyxrHlwLUzgv4psi",
    "uvjnuw4",
    "rNrmu0G",
    "yMXVy2S",
    "CxvLCNLtzwXLy3rVCKfSBa",
    "q0nmC0e",
    "pc9VChrPB24+",
    "i2u3ztDLyW",
    "DKnHrLG",
    "y29SB3i",
    "yM9KEvn0yxq",
    "wvf1zKS",
    "iGOGicaGicaGicaGicaGicaGicaGicaGica",
    "yM9KEs1JDxn0B20TAgv4",
    "iIbTAw49iJeIig1HEd0ImJu1iIb2ywX1zt0I",
    "CM90yxrL",
    "oYbTyxjNAw4TyM90Dg9ToJHWEdSIpGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2y1yJvJmtSGzgLZCgXHEtPIBg9JAZSIpKn1C3rVBsbizxGGkcnsuKDhqKiPpc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1DaOGicaGicaGicaGicaGicaGicaGihr5Cgu9iNrLEhqIcIaGicaGicaGicaGicaGicaGicaGAwq9iMjVzhKTy3vZDg9TlwHLEcikicaGicaGicaGicaGicaGicaGicb2ywX1zt0I",
    "iIbTAw49iI0YntuIig1HEd0ImJu1iIb2ywX1zt0I",
    "y3nJwfa",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpLKGt2zMC2v0pc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzMLLBgq9iLKIigrHDgeTAw5KzxG9iG",
    "yM9KEs1Kyw5Nzxi",
    "tKPpvvu",
    "mgrLzW",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpKfUz2XLpc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzMLLBgq9iKfor0XfiIbKyxrHlwLUzgv4psi",
    "zNjVBq",
    "yw5PBwf0zwrdB2XVCG",
    "tevor1ri",
    "qvnqrunu",
    "qu1nt19uwvbf",
    "CMvZDg9Yzq",
    "shP0yLO",
    "q3nzwNi",
    "BNvTyMvY",
    "Dgv4DenVBNrLBNq",
    "pNrYyxa8l29WDgLVBJ4kicaGicaGicaGicaGicaGicaGica8B3b0Aw9UihzHBhvLpsjKCM9UzsiG",
    "zMLLBgq",
    "D2LKDgG",
    "vxPqzMm",
    "zw1yAg8",
    "AxnbCNjHEq",
    "yM9KEs1Zzxr0Aw5NCY1JB250ywLUzxi",
    "zgLZCgXHEq",
    "vLfeCe4",
    "ufrfBxK",
    "yw1TB0LUzgv4",
    "BwLUpsiZiG",
    "DgfYz2v0",
    "u0HjruXe",
    "q3vZDg9TifrHBMS",
    "y2XLyxjszwn0",
    "q1vtve9nx0npte9s",
    "C3rHDhnuB2DNBgu",
    "txzWy1O",
    "mtqWmtyWnwfqufn4ra",
    "wfrewgu",
    "ywrKrxzLBNrmAxn0zw5LCG",
    "BwLU",
    "vNbQu3i",
    "EK5JyxO",
    "ktSIpUkwTJWVC3bHBJ4kicaGicaGicaGicaGicaGicaGica8C3rYB25NpKjHCNjLBcaJ",
    "C3rYB2TLuMvJDa",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGica8BgfIzwWGC3r5Bgu9iMzVBNqTC2L6ztOXmxb4oYbJB2XVCJOJywfHoYbKAxnWBgf5oMjSB2nRoYi+u2L6ztWVBgfIzwW+cIaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigLKpsjIB2r5lxnPEMuIig1PBJ0ImIiGBwf4psi1mtiIihn0zxa9iJeIihzHBhvLpsi",
    "yw1TB1n0yxrZq29SBgfWC2vtDgf0zxm",
    "cIaGicaGicaGicaGicaGica8zgL2ihn0EwXLpsjTyxjNAw4TyM90Dg9ToJvWEdSIpGOGicaGicaGicaGicaGicaGicaGidXSywjLBcbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7ignVBg9YoIm5yMqXzMy7igrPC3bSyxK6yMXVy2S7iJ4",
    "y2HHBMDL",
    "mtfWC1zRr2W",
    "zgPtwwi",
    "C3rHDeTLEq",
    "DhjHBNnSyxrL",
    "Dg9Nz2XL",
    "yM9KEq",
    "zNPjz3G",
    "iIbTAw49iJaIig1HEd0InsiGC3rLCd0Imc4XiIb2ywX1zt0I",
    "iGOGicaGicaGicaGicaGicaGicaGihbSywnLAg9SzgvYpsiJzJvInwmXiGOGicaGicaGicaGicaGicaGicaGig1HEgXLBMD0Ad0InYikicaGicaGicaGicaGicaGicaGicbZDhLSzt0ID2LKDgG6mtaWjtSGyMfJA2DYB3vUzdOJmJiYoYbIB3jKzxi6mxb4ihnVBgLKicnMnwi1yZe7ignVBg9YoInMzMy7ihbHzgrPBMC6nhb4oYbIB3GTC2L6Aw5NoMjVCMrLCI1IB3G7iGOGicaGicaGicaGicaGicaGpGOGicaGicaGicaGica8l2rPDJ4kcIaGicaGicaGicaGidXSywjLBcbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7ignVBg9YoInHywe7igrPC3bSyxK6yMXVy2S7iJ5tAwrLCZWVBgfIzwW+cIaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigLKpsjIB2r5lxnOyxbLiIbTAw49iI02nYiGBwf4psi2nYiGC3rLCd0ImsiGDMfSDwu9iG",
    "teHzELy",
    "y2XVC2uTzwrPDg9Ylwj0BG",
    "u0LArq",
    "zgLtthe",
    "pc9ZDhjVBMC+cIaGicaGicaGicaGicaGicaGicaGphnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXmxb4oYbJB2XVCJOJyJu4zwzKoYi+wW",
    "iGOGicaGicaGicaGicaGicaGicaGicaGicbKyxrHlxn0yxqTA2v5psi",
    "BgrYyLy",
    "mZeXnJq3nML2wLrAuW",
    "Aw5WDxrBzgf0ys1IB2r5lxn0yxrD",
    "EfbzEgG",
    "yMfJA2DYB3vUzdOJmweXyti0oYbIB3jKzxi6mxb4ihnVBgLKicm0ndq7ihbHzgrPBMC6ohb4oYbTyxjNAw4TyM90Dg9ToJHWEdSGyM9YzgvYlxjHzgL1CZO0ChG7",
    "Aw5Uzxjive1m",
    "yuHSt1O",
    "C3rVCfbYB3bHz2f0Aw9U",
    "v0fjvf9ut19dwunmrq",
    "qxLjwfy",
    "s25Wz0C",
    "cIaGicaGicaGicaGicaGicaGicaGicaGia",
    "DKPuAKe",
    "y2XVC2vqyxrO",
    "uwfpywy",
    "Aw5WDxrBzgf0ys1MAwvSzf0",
    "uwnmEvu",
    "ywDXv2K",
    "qw1Sqw8",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpLGGt2zMC2v0pc9SywjLBd4kicaGicaGicaGicaGicaGidXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzMLLBgq9iLGIigrHDgeTAw5KzxG9iG",
    "senHthO",
    "BgXftwK",
    "DhjHCa",
    "pc9ZCgfUpGOGicaGicaGicaGicaGicaGpgj1DhrVBIb0ExbLpsjIDxr0B24IigLKpsjYzxjVBgWTAwqTyNrUiIbZDhLSzt0IBwfYz2LUlwXLzNq6nNb4oYbIywnRz3jVDw5KoImZmZm7ignVBg9YoInMzMy7igjVCMrLCJOXChGGC29SAwqGiZu1ntSGy3vYC29YoNbVAw50zxi7igzVBNqTC2L6ztOXmhb4oYbWywrKAw5NoJfWEca2ChG7igjVCMrLCI1YywrPDxm6m3b4oYi+tMv3ieLepc9IDxr0B24+cIaGicaGicaGicaGidWVzgL2pGOkicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSGzgLZCgXHEtPIBg9JAZSIpKnpte9spc9SywjLBd4kicaGicaGicaGicaGphnLBgvJDcbPzd0IyM9KEs1JB2XVCI1ZzwXLy3qIihn0EwXLpsj3Awr0AdOXmdaLoYbTyxjNAw4TyM90Dg9ToJzWEdSGyMfJA2DYB3vUzdOJmJiYoYbIB3jKzxi6mxb4ihnVBgLKicm0ndq7ignVBg9YoInMzMy7ihbHzgrPBMC6nhb4oYbIB3GTC2L6Aw5NoMjVCMrLCI1IB3G7iJ4kicaGicaGicaGicaGicaGia",
    "C3rLCd0Iyw55iG",
    "Aw5WDxq",
    "yNjnCxe",
    "Au9mq3m",
    "zMLSBfjLy3q",
    "iJ4kicaGicaGicaGicaGicaGidXKAxyGC3r5Bgu9iMrPC3bSyxK6zMXLEdSGywXPz24TAxrLBxm6y2vUDgvYoYbNyxa6ohb4oYi+cIaGicaGicaGicaGicaGicaGicaGphnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXmNb4oYb0CMfUC2L0Aw9UoNrYyw5ZzM9YBsaWlJjZoYbKAxnWBgf5oMLUBgLUzs1IBg9JAZSGDhjHBNnMB3jToNjVDgf0zsG",
    "pMrYB25Lpc9VChrPB24+cIaGicaGicaGicaGicaGicaGicaGpg9WDgLVBIb2ywX1zt0IC3DHCM0Iia",
    "mJu3odeYmK1urhvOAa",
    "ifbYzxzPzxC",
    "wMjmChO",
    "i2y1yJvJmq",
    "pc9SywjLBd4kicaGicaGicaGicaGpgLUChv0cIaGicaGicaGicaGicaGicb0ExbLpsjUDw1IzxiIcIaGicaGicaGicaGicaGicbKyxrHlwjVzhKTC3rHDd0I",
    "iGOGicaGicaGicaGicaGicaGicaGicaGicbZDhLSzt0ID2LKDgG6mtaWjtSGyMfJA2DYB3vUzdOJmJiYoYbIB3jKzxi6mxb4ihnVBgLKicm0ndq7ignVBg9YoInMzMy7ihbHzgrPBMC6nhb4oYbIB3GTC2L6Aw5NoMjVCMrLCI1IB3G7iGOGicaGicaGicaGicaGicaGicaGid4kicaGicaGicaGicaGicaGidWVzgL2pGOGicaGicaGicaGica",
    "mhWYFdr8mxWZ",
    "revmqvK",
    "laOGicaGq09mt1i6ia",
    "ktSIpUkwTJWVC3bHBJ4kicaGicaGicaGicaGicaGicaGicaGicaGphnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXmxb4oYbMB250lxDLAwDODdPIB2XKoYbJB2XVCJOJmdbMzMnJoYi+qw1TBYbtDgf0CYaO",
    "Aw5Zzxj0qMvMB3jL",
    "Cg93tvq",
    "nhL4A1Lrra",
    "vfLqrq",
    "vgrowxG",
    "sNfNq1q",
    "yxjJ",
    "DMjQy0C",
    "wffhveq",
    "laOGicaGr1vouZOG",
    "q2XVC2u",
    "w2rHDgeTC3rHDhmTDg9Nz2XLxq",
    "C2vSzwn0w2rHDgeTyw1TBY1PBMrLEf0",
    "z2XVyMfSqwXWAge",
    "w2rHDgeTDg9Nz2XLxq",
    "sevlu0m",
    "zM9YrwfJAa",
    "mZGYmtzQuxH3B3y",
    "tKXYDgy",
    "BLPzv0q",
    "y29Uy2f0",
    "iZeXmq",
    "C2vSzwn0zwq",
    "C3bSAwnL",
    "Bxj4ww4",
    "AgvPz2H0",
    "yM9KEs1JB2XVCI1ZzwXLy3q",
    "qMP5vfq",
    "y2XPy2S",
    "Aw5WDxrBzgf0ys1ZDgf0lwLUzgv4xq",
    "u2HVDW",
    "sfvVv0q",
    "BgfIzwW",
    "u1rbvfm",
    "iGOGicaGicaGicaGicaGicaGC3rLCd0Imc4WnsikicaGicaGicaGicaGicaGihzHBhvLpsi",
    "AM9PBG",
    "De1xzem",
    "r3LRBfu",
    "laOGicaGqK9ewtOG",
    "yMfYCMvSCY1JB250ywLUzxi",
    "u0Hbueu",
    "u3nWvNC",
    "zgL2",
    "rvHRz0e",
    "qvvut0zjuKu",
    "BNroAvq",
    "zhjVBMu",
    "zurqwxO",
    "z3vUCW",
    "DMfSDwu",
    "yLfxB2G",
    "qLvuve9o",
    "C3rLCd0Imc4Wnsi",
    "AMX1tKi",
    "B0TkvhK",
    "y29Z",
    "DgfSAW",
    "laOGicaGu0LArtOG",
    "BwfW",
    "CKDyrvq",
    "BM9Uzq",
    "tufyx0nisuXeuKvo",
    "Aw5KzxG",
    "ndGYotmWvu96vxn3",
    "cIaGicaGicaGicaGicaGicaGicaGpc9KAxy+cIaGicaGicaGicaGicaGica8l2rPDJ4kicaGicaGica",
    "ufvtsefcsuXjvfK",
    "cN07",
    "qundruXfuKfusu9o",
    "CfPpz3m",
    "BgLUzvrV",
    "zMLUza",
    "zMLSBa",
    "q2XHC3mUy3vZDg9TrwrPDg9YvgfUAYa9ihSkicaGifbbuKvovdOGiMDLBMvYAwnuyw5RiIWkicaGieXbqKvmoIa",
    "y3jLyxrLrwXLBwvUDa",
    "sevbtfri",
    "u1rbvf9dquXdvuXbve9s",
    "tgLSufm",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO4ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgrPDIbZDhLSzt0IyM9YzgvYlxrVCdOXChGGzgfZAgvKicmZmZm7ihbHzgrPBMCTDg9WoJHWEdSGBwfYz2LUlxrVCdO0ChG7iJ4kicaGicaGicaGicaGicaGicaGica8zgL2igrHDgeTC3rHDhmTDg9Nz2XLpsi",
    "C3rYAw5N",
    "mJmXmgDYBwzmBq",
    "ywjZ",
    "yMfYCMvSq29SBgfWC2vtDgf0zxm",
    "CgfYzw50rwXLBwvUDa",
    "zLfbD1i",
    "C3rLCd0Imsi",
    "AxngAw5PDgu",
    "EfPAs1y",
    "C3bSAxq",
    "laOGicaGu0Hbueu6ia",
    "B2jQzwn0",
    "Bwf4",
    "C3DHCM0",
    "vvPcCuC",
    "s3nywg4",
    "C3r5Bgu",
    "q09mt1jFtu9erq",
    "C3rYB2TLu3r5Bgu",
    "yMX1zq",
    "r0fHBLi",
    "yM9KEs1ZAgfWzq",
    "DhjPBq",
    "y3vZDg9T",
    "C29JA2v0",
    "CMfUzg9T",
    "wKfIthi",
    "pg9WDgLVBIb2ywX1zt0Iy3vZDg9TiIa",
    "CMvSB2fK",
    "yNvSBgv0",
    "DgvZDa",
    "iIbZDhLSzt0IyMfJA2DYB3vUzdOJztC0yZnJoYbIB3jKzxi6BM9UztSGy29SB3i6i2zMzJSGy3vYC29YoNbVAw50zxi7ihbHzgrPBMC6mNb4idzWEdSGyM9YzgvYlxjHzgL1CZOZChG7igzVBNqTC2L6ztOXmxb4oYi+uMvTB3zLpc9IDxr0B24+cIaGicaGicaGicaGidWVzgL2pGOkicaGicaGicaGicaGpgrPDIbJBgfZCZ0IyMfYCMvSlwjVzhKTzMLLBgrZiIbZDhLSzt0IzgLZCgXHEtO",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO2ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGica8BgfIzwWGC3r5Bgu9iMzVBNqTC2L6ztOXmxb4oYbJB2XVCJOJywfHoYbKAxnWBgf5oMjSB2nRoYi+uhjPB3jPDhK8l2XHyMvSpGOGicaGicaGicaGica8Aw5WDxqGDhLWzt0IBNvTyMvYiIbPzd0IyM9KEs1Kyw5NzxiIig1PBJ0ImciGBwf4psiXmdaWiIbZDgvWpsiXiIb2ywX1zt0I",
    "cIaGicaGicaGicaGidWVzgL2pGOGicaGicaGidWVzgL2pGOGicaG",
    "BuHRqu4",
    "uer1tha",
    "DgfNtMfTzq",
    "zMLSBfn0EwXL",
    "A2v5CW",
    "qu5hteu",
    "BwLUAw9U",
    "z2fTzurYyxC",
    "pc9SywjLBd4kicaGicaGicaGicaGicaGicaGica8Aw5WDxqkicaGicaGicaGicaGicaGicaGicaGicaGDhLWzt0IBNvTyMvYiGOGicaGicaGicaGicaGicaGicaGicaGicbKyxrHlxn0yxqTAw5KzxG9iG",
    "zhrrCM0",
    "cIaGicaGicaGicaGicaGicaGicaGicaGihzHBhvLpsi",
    "CxrlqLq",
    "w2rHDgeTCMvTB3zLxq",
    "v0LeveG",
    "uKvhru4",
    "BgLUzvDPzhrO",
    "mtGWoxzwvNLOAa",
    "xtWVC3bHBJ4kicaGicaGicaGicaGicaGidWVzgL2pGOGicaGicaGicaGicaGicaGpgj1DhrVBIb0ExbLpsjIDxr0B24IigrHDgeTCMvTB3zLpsi",
    "pM1PBMLVBJWVB3b0Aw9UpGOGicaGicaGicaGicaGicaGpc9ZzwXLy3q+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpKXLBMD0AdWVBgfIzwW+cIaGicaGicaGicaGicaGica8Aw5WDxqGDhLWzt0IBNvTyMvYiIbKyxrHlwzPzwXKpsjmru5hveGIigrHDgeTAw5KzxG9iG",
    "ntzYzufmEMC",
    "pg9WDgLVBIb2ywX1zt0I",
    "zNjVBuvUDhjPzxm",
    "C3rHDeLUzgv4",
    "vM5xvuC",
    "uKrLvfy",
    "zgf0yxnLDa",
    "iIbZDhLSzt0ID2LKDgG6mtaWjtSGBwfYz2LUlwjVDhrVBtO4ChG7igjHy2TNCM91BMq6iZiYmJSGyM9YzgvYoJfWEcbZB2XPzcaJndq0oYbJB2XVCJOJzMzMoYbWywrKAw5NoJrWEdSGyM94lxnPEMLUzZPIB3jKzxiTyM94oYi+cGOGicaGicaGicaGicaGicaGpgXHyMvSihn0EwXLpsjMB250lxnPEMu6mtfWEdSGy29SB3i6i2fHytSIpLDPzhrOifr5Cgu8l2XHyMvSpGOGicaGicaGicaGicaGicaGpgLUChv0ihr5Cgu9iM51BwjLCIiGzgf0ys1MAwvSzd0IqvnqrunuiIbKyxrHlwLUzgv4psi",
  ];
  _0x1ca7 = function () {
    return _0x4b0844;
  };
  return _0x1ca7();
}
let currentLabelSuffix = generateNineDigitId();
function getEffectiveLabel() {
  const _0x451bdd = _0x403f19,
    _0x3a957b = (LABEL_INPUT?.[_0x451bdd(0x289)] ||
      liveTankConfig[_0x451bdd(0x278)] ||
      _0x451bdd(0x20f))[_0x451bdd(0x2bc)](),
    _0x2da142 = Math[_0x451bdd(0x2b2)](0x1, 0x30 - 0xa);
  return ""
    ["concat"](_0x3a957b["slice"](0x0, _0x2da142), "\x20")
    ["concat"](currentLabelSuffix);
}
function getEffectiveColor() {
  const _0x445665 = _0x403f19,
    _0x5f2991 = {
      ldrbV: function (_0x9d3d76, _0x20a305) {
        return _0x9d3d76 === _0x20a305;
      },
      vCaFX: function (_0x15e0fe, _0x2821c8) {
        return _0x15e0fe(_0x2821c8);
      },
      iOLCs: _0x445665(0x251),
    };
  if (
    _0x5f2991[_0x445665(0x22f)](
      liveTankConfig[_0x445665(0x225)]["COLOR_MODE"],
      "custom",
    )
  )
    return _0x5f2991[_0x445665(0x1e7)](
      isValidHexColor,
      liveTankConfig[_0x445665(0x225)]["CUSTOM_COLOR"],
    )
      ? liveTankConfig[_0x445665(0x225)]["CUSTOM_COLOR"][_0x445665(0x2bc)]()
      : _0x5f2991[_0x445665(0x24a)];
  return liveTankConfig[_0x445665(0x225)]["COLOR_MODE"];
}
function sanitizeStatValue(_0x31be71, _0x2b9590) {
  const _0x450144 = _0x403f19,
    _0x5b09a1 = {
      VpjSr: function (_0x339ad3, _0x16f429) {
        return _0x339ad3(_0x16f429);
      },
      nZYWD: function (_0xd6cc9b, _0x1a132b) {
        return _0xd6cc9b === _0x1a132b;
      },
      GAanR: _0x450144(0x2c2),
    };
  let _0xea1339 = _0x5b09a1[_0x450144(0x218)](Number, _0x2b9590);
  if (!Number[_0x450144(0x2ad)](_0xea1339)) return 0x0;
  if (_0x5b09a1[_0x450144(0x26b)](_0x31be71, _0x5b09a1[_0x450144(0x2ba)]))
    return Math[_0x450144(0x2b2)](0x3, _0xea1339);
  return _0xea1339;
}
function getPresetStatsForType(_0x5c39f4) {
  const _0x345a70 = _0x403f19,
    _0x5206fe = { ljQWi: _0x345a70(0x2c3), QRMQn: _0x345a70(0x1ff) },
    _0x4a669d = BULLET_STAT_PRESETS[_0x5c39f4] ? _0x5c39f4 : _0x5206fe["ljQWi"],
    _0x24373e = { ...BULLET_STAT_PRESETS[_0x4a669d] };
  return (
    typeof _0x24373e[_0x345a70(0x2c2)] === _0x5206fe[_0x345a70(0x1e0)] &&
      (_0x24373e[_0x345a70(0x2c2)] = Math[_0x345a70(0x2b2)](
        0x3,
        _0x24373e[_0x345a70(0x2c2)],
      )),
    _0x24373e
  );
}
function renderTankPreview() {
  const _0x4adb43 = _0x403f19,
    _0x265b51 = {
      xPYxh: function (_0x5552dc, _0x3e1610) {
        return _0x5552dc / _0x3e1610;
      },
      ntNiT: function (_0x30430c, _0xf036e7) {
        return _0x30430c(_0xf036e7);
      },
      XQGTD: function (_0x581a90) {
        return _0x581a90();
      },
      zNcaz: function (_0x128df3, _0x3659f6) {
        return _0x128df3(_0x3659f6);
      },
      BqgMa: "#111",
      mHkAN: function (_0x41a15c, _0x21d7ed) {
        return _0x41a15c >= _0x21d7ed;
      },
      ukYZR: function (_0x4c4656, _0x35f0fa) {
        return _0x4c4656 * _0x35f0fa;
      },
      xZZKV: function (_0x5b5862, _0x5b5f61) {
        return _0x5b5862 * _0x5b5f61;
      },
      zqPVk: function (_0x42fa71, _0x13bdc7) {
        return _0x42fa71 + _0x13bdc7;
      },
      ZAbLr: function (_0x54ddbf, _0x5e4205) {
        return _0x54ddbf + _0x5e4205;
      },
      TfcTV: function (_0x23d1da, _0x45af38) {
        return _0x23d1da / _0x45af38;
      },
      JgKCd: _0x4adb43(0x1e6),
    };
  if (!PREVIEW_CONTEXT || !previewEnabled) return;
  const _0x5a8e37 = PREVIEW_CONTEXT,
    _0x5af0fc = PREVIEW_CANVAS[_0x4adb43(0x203)] / 0x2,
    _0x5f033 = _0x265b51["xPYxh"](PREVIEW_CANVAS[_0x4adb43(0x271)], 0x2);
  (_0x5a8e37[_0x4adb43(0x210)](
    0x0,
    0x0,
    PREVIEW_CANVAS[_0x4adb43(0x203)],
    PREVIEW_CANVAS[_0x4adb43(0x271)],
  ),
    _0x5a8e37["save"](),
    (_0x5a8e37[_0x4adb43(0x265)] = 0.5));
  const _0x4cb9f0 = _0x265b51["ntNiT"](
      getPreviewHexForColor,
      _0x265b51[_0x4adb43(0x260)](getEffectiveColor),
    ),
    _0x599faa = Math["floor"](
      _0x265b51[_0x4adb43(0x219)](
        Number,
        liveTankConfig[_0x4adb43(0x225)][_0x4adb43(0x280)],
      ) || 0x0,
    ),
    _0x4d045b = Math[_0x4adb43(0x2a8)](_0x599faa),
    _0x25faef = Math["max"](
      0x8,
      Math[_0x4adb43(0x217)](
        0x41,
        (_0x265b51[_0x4adb43(0x285)](
          Number,
          liveTankConfig["body"][_0x4adb43(0x22b)],
        ) || 0x14) * 1.4,
      ),
    );
  ((_0x5a8e37[_0x4adb43(0x2cb)] = _0x4cb9f0),
    (_0x5a8e37[_0x4adb43(0x2b8)] = _0x265b51["BqgMa"]),
    (_0x5a8e37[_0x4adb43(0x2d7)] = 0x3),
    _0x5a8e37["beginPath"]());
  if (_0x265b51[_0x4adb43(0x2c8)](_0x4d045b, 0x3)) {
    for (let _0x293d6d = 0x0; _0x293d6d < _0x4d045b; _0x293d6d++) {
      const _0xe79da9 = _0x265b51[_0x4adb43(0x232)](
          _0x265b51["ukYZR"](_0x265b51["xZZKV"](_0x293d6d, Math["PI"]), 0x2),
          _0x4d045b,
        ),
        _0x144224 = _0x265b51[_0x4adb43(0x2e3)](
          _0x5af0fc,
          _0x265b51[_0x4adb43(0x2ae)](
            Math[_0x4adb43(0x28f)](_0xe79da9),
            _0x25faef,
          ),
        ),
        _0x1b4e54 = _0x265b51[_0x4adb43(0x2c0)](
          _0x5f033,
          Math[_0x4adb43(0x1d2)](_0xe79da9) * _0x25faef,
        );
      if (_0x293d6d === 0x0) _0x5a8e37["moveTo"](_0x144224, _0x1b4e54);
      else _0x5a8e37[_0x4adb43(0x29d)](_0x144224, _0x1b4e54);
    }
    _0x5a8e37[_0x4adb43(0x23c)]();
  } else
    _0x5a8e37[_0x4adb43(0x25e)](
      _0x5af0fc,
      _0x5f033,
      _0x25faef,
      0x0,
      Math["PI"] * 0x2,
    );
  (_0x5a8e37[_0x4adb43(0x29f)](), _0x5a8e37["stroke"]());
  for (const _0x4c9458 of liveTankConfig[_0x4adb43(0x288)]) {
    const _0x3487c7 = _0x265b51[_0x4adb43(0x1c8)](
        (_0x4c9458[_0x4adb43(0x2cd)] || 0x0) * Math["PI"],
        0xb4,
      ),
      _0x555b57 = _0x4c9458["X"] || 0x0,
      _0x49363b = _0x4c9458["Y"] || 0x0,
      _0x2fe397 = _0x4c9458[_0x4adb43(0x1f9)] || 0xf,
      _0x19d82d = _0x4c9458[_0x4adb43(0x2d5)] || 0x8;
    (_0x5a8e37[_0x4adb43(0x1d5)](),
      _0x5a8e37[_0x4adb43(0x223)](_0x5af0fc + _0x555b57, _0x5f033 + _0x49363b),
      _0x5a8e37[_0x4adb43(0x1ee)](_0x3487c7),
      (_0x5a8e37[_0x4adb43(0x2cb)] = _0x265b51["JgKCd"]),
      (_0x5a8e37[_0x4adb43(0x2b8)] = _0x4adb43(0x26d)),
      (_0x5a8e37[_0x4adb43(0x2d7)] = 0x2),
      _0x5a8e37[_0x4adb43(0x24b)](
        0x0,
        _0x265b51[_0x4adb43(0x232)](-_0x19d82d, 0x2),
        _0x265b51[_0x4adb43(0x2ae)](_0x2fe397, 0x2),
        _0x19d82d,
      ),
      _0x5a8e37[_0x4adb43(0x21b)](
        0x0,
        _0x265b51["TfcTV"](-_0x19d82d, 0x2),
        _0x2fe397 * 0x2,
        _0x19d82d,
      ),
      _0x5a8e37[_0x4adb43(0x1fc)]());
  }
  _0x5a8e37["restore"]();
}
PREVIEW_TOGGLE?.[_0x403f19(0x216)]("click", () => {
  const _0x2d7c96 = _0x403f19,
    _0x34032c = {
      PTEmy: _0x2d7c96(0x1e2),
      IWpVM: "none",
      qtKBT: function (_0x4c4fc2) {
        return _0x4c4fc2();
      },
    };
  ((previewEnabled = !previewEnabled),
    (PREVIEW_TOGGLE[_0x2d7c96(0x200)] = ""[_0x2d7c96(0x26c)](
      previewEnabled ? _0x2d7c96(0x262) : _0x2d7c96(0x276),
      _0x2d7c96(0x24f),
    )),
    (PREVIEW_CANVAS[_0x2d7c96(0x2b6)]["display"] = previewEnabled
      ? _0x34032c[_0x2d7c96(0x20a)]
      : _0x34032c["IWpVM"]),
    _0x34032c[_0x2d7c96(0x2d3)](renderTankPreview));
});
function renderBodySettings() {
  const _0x42d0f9 = _0x403f19,
    _0x423e72 = {
      PxPJt: function (_0x11036f) {
        return _0x11036f();
      },
      vbjcG: function (_0x2411b4) {
        return _0x2411b4();
      },
      pZOgs: function (_0x46cc4e) {
        return _0x46cc4e();
      },
      NLrtf: function (_0x4fbf77, _0x2858aa) {
        return _0x4fbf77(_0x2858aa);
      },
      calUA: function (_0x477e6a) {
        return _0x477e6a();
      },
      fzIgx: function (_0x522044, _0x4beeeb) {
        return _0x522044(_0x4beeeb);
      },
      GyklU: _0x42d0f9(0x282),
      UZBqG: "body-settings-container",
      jluNB: function (_0x4789c6, _0x2d63c4) {
        return _0x4789c6 === _0x2d63c4;
      },
      emXho: _0x42d0f9(0x2bd),
      HUoWD: _0x42d0f9(0x26e),
      LHYzV: "reroll-id-btn",
      oKJTy: "click",
      GDNwI: _0x42d0f9(0x272),
      tKGvR: _0x42d0f9(0x1ec),
      zSWiX: _0x42d0f9(0x248),
      AyIXV: _0x42d0f9(0x280),
      HEKSC: "body-size",
      eqvlg: _0x42d0f9(0x1cf),
    };
  let _0x5c3b24 = document["getElementById"](_0x42d0f9(0x207));
  if (!_0x5c3b24 && BARREL_CONTAINER?.[_0x42d0f9(0x2aa)]) {
    ((_0x5c3b24 = document[_0x42d0f9(0x2a1)](_0x423e72[_0x42d0f9(0x27d)])),
      (_0x5c3b24["id"] = _0x423e72[_0x42d0f9(0x2b4)]));
    const _0xd5b874 = Array[_0x42d0f9(0x1f7)](
      BARREL_CONTAINER[_0x42d0f9(0x2aa)][_0x42d0f9(0x1e3)]("h3"),
    )[_0x42d0f9(0x29e)](
      (_0x7cba1b) =>
        _0x7cba1b[_0x42d0f9(0x200)]
          ?.[_0x42d0f9(0x2bc)]()
          [_0x42d0f9(0x1c3)]() === "barrels",
    );
    _0xd5b874
      ? BARREL_CONTAINER[_0x42d0f9(0x2aa)][_0x42d0f9(0x258)](
          _0x5c3b24,
          _0xd5b874,
        )
      : BARREL_CONTAINER["parentElement"][_0x42d0f9(0x258)](
          _0x5c3b24,
          BARREL_CONTAINER,
        );
  }
  if (!_0x5c3b24) return;
  const _0x1aeb77 = liveTankConfig[_0x42d0f9(0x225)],
    _0x4eb4e4 = _0x423e72["pZOgs"](getAvailableThemeColors),
    _0x3c1026 = _0x423e72[_0x42d0f9(0x28d)](
      _0x1aeb77[_0x42d0f9(0x2b7)],
      _0x423e72[_0x42d0f9(0x205)],
    ),
    _0x223a62 = [
      ..._0x4eb4e4[_0x42d0f9(0x292)]((_0x4c94c0) =>
        _0x42d0f9(0x2dc)
          [_0x42d0f9(0x26c)](_0x4c94c0, "\x22\x20")
          [_0x42d0f9(0x26c)](
            _0x1aeb77["COLOR_MODE"] === _0x4c94c0 ? _0x42d0f9(0x26e) : "",
            ">",
          )
          ["concat"](_0x4c94c0, _0x42d0f9(0x1e5)),
      ),
      _0x42d0f9(0x2c1)[_0x42d0f9(0x26c)](
        _0x3c1026 ? _0x423e72[_0x42d0f9(0x277)] : "",
        _0x42d0f9(0x1c9),
      ),
    ]["join"](""),
    _0x53db2a = BODY_STAT_KEYS["map"]((_0x3c0691) =>
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-bottom:5px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20style=\x22font-size:11px;\x20color:#9bd1ff;\x20display:block;\x22>BODY."
        [_0x42d0f9(0x26c)](_0x3c0691, _0x42d0f9(0x252))
        [_0x42d0f9(0x26c)](_0x3c0691, _0x42d0f9(0x27a))
        [_0x42d0f9(0x26c)](
          _0x1aeb77[_0x3c0691],
          "\x22\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20style=\x22width:100%;\x20background:#222;\x20border:1px\x20solid\x20#444;\x20color:#fff;\x20padding:4px;\x20box-sizing:border-box;\x22\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20",
        ),
    )[_0x42d0f9(0x27b)]("");
  ((_0x5c3b24[_0x42d0f9(0x234)] = _0x42d0f9(0x1d0)
    ["concat"](_0x423e72[_0x42d0f9(0x29c)](getEffectiveLabel), _0x42d0f9(0x246))
    [_0x42d0f9(0x26c)](_0x223a62, _0x42d0f9(0x1da))
    [_0x42d0f9(0x26c)](
      _0x3c1026 ? _0x42d0f9(0x1e2) : _0x42d0f9(0x294),
      _0x42d0f9(0x1ef),
    )
    [_0x42d0f9(0x26c)](_0x1aeb77[_0x42d0f9(0x211)], _0x42d0f9(0x228))
    [_0x42d0f9(0x26c)](_0x1aeb77[_0x42d0f9(0x280)], _0x42d0f9(0x21c))
    [_0x42d0f9(0x26c)](_0x1aeb77[_0x42d0f9(0x22b)], _0x42d0f9(0x2c6))
    [_0x42d0f9(0x26c)](
      _0x1aeb77[_0x42d0f9(0x1cf)],
      "\x22\x20style=\x22width:100%;\x20margin-bottom:8px;\x20background:#222;\x20border:1px\x20solid\x20#444;\x20color:#fff;\x20padding:4px;\x20box-sizing:border-box;\x22>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22border-top:1px\x20dashed\x20#333;\x20padding-top:8px;\x20margin-top:4px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:11px;\x20font-weight:bold;\x20color:#b58efd;\x20margin-bottom:6px;\x22>BODY\x20Stats</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
    )
    [_0x42d0f9(0x26c)](_0x53db2a, _0x42d0f9(0x2c7))),
    document[_0x42d0f9(0x1d7)](_0x423e72[_0x42d0f9(0x229)])?.[_0x42d0f9(0x216)](
      _0x423e72[_0x42d0f9(0x28e)],
      () => {
        const _0x3765d3 = _0x42d0f9;
        ((currentLabelSuffix = _0x423e72["PxPJt"](generateNineDigitId)),
          _0x423e72["vbjcG"](renderBodySettings),
          _0x423e72[_0x3765d3(0x25f)](generateExport));
      },
    ),
    document["getElementById"](_0x423e72["GDNwI"])?.[_0x42d0f9(0x216)](
      "change",
      (_0x1afaa4) => {
        const _0x313617 = _0x42d0f9;
        ((_0x1aeb77[_0x313617(0x2b7)] =
          _0x1afaa4[_0x313617(0x20d)][_0x313617(0x289)]),
          renderBodySettings(),
          _0x423e72["pZOgs"](generateExport),
          renderTankPreview());
      },
    ),
    document[_0x42d0f9(0x1d7)](_0x423e72["tKGvR"])?.[_0x42d0f9(0x216)](
      _0x423e72["zSWiX"],
      (_0x5a13e3) => {
        const _0x186d8d = _0x42d0f9;
        ((_0x1aeb77[_0x186d8d(0x211)] =
          _0x5a13e3[_0x186d8d(0x20d)][_0x186d8d(0x289)]),
          generateExport(),
          renderTankPreview());
      },
    ));
  const _0x271595 = [
    [_0x42d0f9(0x2bb), _0x423e72[_0x42d0f9(0x238)], 0x0],
    [_0x423e72[_0x42d0f9(0x267)], _0x42d0f9(0x22b), 0x14],
    [_0x42d0f9(0x1f3), _0x423e72["eqvlg"], 0x5],
  ];
  for (const [_0xf7ea9c, _0x35fa01, _0x51f914] of _0x271595) {
    document[_0x42d0f9(0x1d7)](_0xf7ea9c)?.[_0x42d0f9(0x216)](
      _0x42d0f9(0x248),
      (_0x58d881) => {
        const _0x3347cc = _0x42d0f9,
          _0x2ed943 = _0x423e72[_0x3347cc(0x26a)](
            Number,
            _0x58d881["target"][_0x3347cc(0x289)],
          );
        ((_0x1aeb77[_0x35fa01] = Number["isFinite"](_0x2ed943)
          ? _0x2ed943
          : _0x51f914),
          generateExport(),
          _0x423e72["calUA"](renderTankPreview));
      },
    );
  }
  _0x5c3b24[_0x42d0f9(0x1e3)](_0x42d0f9(0x231))[_0x42d0f9(0x268)](
    (_0xaefa94) => {
      const _0x10f7af = _0x42d0f9;
      _0xaefa94[_0x10f7af(0x216)](_0x10f7af(0x248), () => {
        const _0xffc7ee = _0x10f7af,
          _0x4662f6 = _0xaefa94["dataset"][_0xffc7ee(0x1e9)],
          _0x47f1fa = _0x423e72[_0xffc7ee(0x226)](
            Number,
            _0xaefa94[_0xffc7ee(0x289)],
          );
        Number["isFinite"](_0x47f1fa) &&
          ((_0x1aeb77[_0x4662f6] = _0x47f1fa), generateExport());
      });
    },
  );
}
function addBarrel() {
  const _0x649a07 = _0x403f19,
    _0x2f5f77 = { kcTEt: _0x649a07(0x2c3) },
    _0x2d739d = _0x2f5f77[_0x649a07(0x1de)];
  (liveTankConfig[_0x649a07(0x288)][_0x649a07(0x1cc)]({
    LENGTH: 0x10,
    WIDTH: 0x8,
    X: 0x0,
    Y: 0x0,
    ANGLE: 0x0,
    DELAY: 0x0,
    ASPECT: 0x1,
    AMMO_TYPE: _0x2d739d,
    TYPE: AMMO_TYPE_TO_ENTITY_TYPE[_0x2d739d],
    STATS: getPresetStatsForType(_0x2d739d),
  }),
    renderBarrels());
}
ADD_BARREL?.[_0x403f19(0x216)](_0x403f19(0x274), addBarrel);
if (!window[_0x403f19(0x2a9)]) window["barrelCollapseStates"] = {};
if (!window[_0x403f19(0x21d)]) window["ammoStatsCollapseStates"] = {};
function renderBarrels() {
  const _0xbd5b1a = _0x403f19,
    _0x3587d6 = {
      agqWi: _0xbd5b1a(0x2c2),
      QaOaf: "bullet",
      HztbZ: function (_0x424c36, _0xe57a18) {
        return _0x424c36 !== _0xe57a18;
      },
      NJOUU: _0xbd5b1a(0x2b1),
      FaCnQ: _0xbd5b1a(0x233),
      LilPS: _0xbd5b1a(0x1f5),
      RDeTV: "90deg",
      JqgCT: function (_0x9daa79, _0x2bb8fc) {
        return _0x9daa79 === _0x2bb8fc;
      },
      FtLSH: _0xbd5b1a(0x26e),
      djSYb: _0xbd5b1a(0x2b3),
      MvpcZ: _0xbd5b1a(0x294),
      kDGPn: "block",
      vIVkm: function (_0x3e8e5e) {
        return _0x3e8e5e();
      },
      IcfWi: _0xbd5b1a(0x274),
      tMWdC: function (_0x240704) {
        return _0x240704();
      },
      rGXET: function (_0x52e992) {
        return _0x52e992();
      },
      powMT: _0xbd5b1a(0x21f),
      QcLyU: _0xbd5b1a(0x248),
      CCLsA: function (_0x36bb44, _0x57ca16) {
        return _0x36bb44(_0x57ca16);
      },
      pKseZ: function (_0x60085) {
        return _0x60085();
      },
      diSLq: _0xbd5b1a(0x264),
      TdNYx: _0xbd5b1a(0x275),
      QHyFw: _0xbd5b1a(0x263),
      vJTjA: function (_0x3a0405) {
        return _0x3a0405();
      },
    };
  BARREL_CONTAINER[_0xbd5b1a(0x234)] = "";
  if (!window["barrelCollapseStates"]) window[_0xbd5b1a(0x2a9)] = {};
  if (!window[_0xbd5b1a(0x21d)]) window[_0xbd5b1a(0x21d)] = {};
  (liveTankConfig["guns"]["forEach"]((_0x3697a3, _0x3a4642) => {
    const _0x392efb = _0xbd5b1a,
      _0x24dade = _0x3697a3["AMMO_TYPE"] || _0x3587d6[_0x392efb(0x23d)];
    ((_0x3697a3[_0x392efb(0x1fb)] = _0x24dade),
      (_0x3697a3[_0x392efb(0x25b)] =
        _0x3697a3["TYPE"] ||
        AMMO_TYPE_TO_ENTITY_TYPE[_0x24dade] ||
        _0x3587d6[_0x392efb(0x23d)]));
    (!_0x3697a3[_0x392efb(0x279)] ||
      _0x3587d6[_0x392efb(0x1fd)](
        typeof _0x3697a3[_0x392efb(0x279)],
        _0x3587d6[_0x392efb(0x1f4)],
      )) &&
      (_0x3697a3[_0x392efb(0x279)] = getPresetStatsForType(_0x24dade));
    const _0x53303c = window["barrelCollapseStates"][_0x3a4642] || ![],
      _0x5c3b5e = window[_0x392efb(0x21d)][_0x3a4642] || ![],
      _0x1308db = document[_0x392efb(0x2a1)]("div");
    _0x1308db["style"]["cssText"] = _0x3587d6["FaCnQ"];
    const _0x1b1c54 = Object[_0x392efb(0x1d4)](_0x3697a3[_0x392efb(0x279)])
      ["map"](([_0x41a686, _0x29ddf3]) => {
        const _0x335d4 = _0x392efb,
          _0x2d2bb1 =
            _0x41a686 === _0x3587d6[_0x335d4(0x240)]
              ? _0x335d4(0x20c)
              : _0x335d4(0x247),
          _0x491c5f =
            _0x41a686 === _0x335d4(0x2c2) ? _0x335d4(0x2ac) : _0x335d4(0x28c);
        return _0x335d4(0x21e)
          [_0x335d4(0x26c)](_0x41a686, _0x335d4(0x2d0))
          [_0x335d4(0x26c)](_0x3a4642, _0x335d4(0x22e))
          [_0x335d4(0x26c)](_0x41a686, _0x335d4(0x1eb))
          [_0x335d4(0x26c)](_0x2d2bb1, _0x335d4(0x23a))
          [_0x335d4(0x26c)](_0x491c5f, _0x335d4(0x2d2))
          [_0x335d4(0x26c)](_0x29ddf3, _0x335d4(0x253));
      })
      [_0x392efb(0x27b)]("");
    ((_0x1308db[_0x392efb(0x234)] = _0x392efb(0x1ca)
      [_0x392efb(0x26c)](_0x3a4642, _0x392efb(0x24c))
      [_0x392efb(0x26c)](
        _0x53303c ? _0x3587d6[_0x392efb(0x2a4)] : _0x3587d6[_0x392efb(0x2e0)],
        _0x392efb(0x21a),
      )
      [_0x392efb(0x26c)](_0x3a4642 + 0x1, _0x392efb(0x22d))
      ["concat"](_0x3697a3[_0x392efb(0x1fb)], _0x392efb(0x2d9))
      [_0x392efb(0x26c)](_0x3a4642, _0x392efb(0x2c5))
      ["concat"](
        _0x53303c ? _0x392efb(0x294) : _0x392efb(0x1e2),
        ";\x20margin-top:10px;\x20border-top:1px\x20solid\x20#333;\x20padding-top:8px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20style=\x22font-size:11px;\x20color:#aaa;\x20display:block;\x22>Bullet\x20Type</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20data-ammo-index=\x22",
      )
      ["concat"](
        _0x3a4642,
        "\x22\x20style=\x22width:100%;\x20margin-bottom:8px;\x20background:#222;\x20border:1px\x20solid\x20#5865F2;\x20color:#fff;\x20padding:4px;\x20box-sizing:border-box;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22bullet\x22\x20",
      )
      [_0x392efb(0x26c)](
        _0x24dade === _0x3587d6[_0x392efb(0x23d)] ? _0x392efb(0x26e) : "",
        _0x392efb(0x1c4),
      )
      [_0x392efb(0x26c)](
        _0x3587d6[_0x392efb(0x25d)](_0x24dade, "trap")
          ? _0x3587d6[_0x392efb(0x1e1)]
          : "",
        _0x392efb(0x201),
      )
      [_0x392efb(0x26c)](
        _0x3587d6[_0x392efb(0x25d)](_0x24dade, _0x392efb(0x286))
          ? "selected"
          : "",
        _0x392efb(0x24d),
      )
      [_0x392efb(0x26c)](
        _0x24dade === _0x3587d6[_0x392efb(0x221)] ? _0x392efb(0x26e) : "",
        ">swarm</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22minion\x22\x20",
      )
      [_0x392efb(0x26c)](
        _0x24dade === _0x392efb(0x2ce) ? _0x392efb(0x26e) : "",
        _0x392efb(0x2da),
      )
      ["concat"](_0x3a4642, _0x392efb(0x1ed))
      [_0x392efb(0x26c)](_0x3697a3["LENGTH"], _0x392efb(0x1dc))
      [_0x392efb(0x26c)](
        _0x3a4642,
        "\x22\x20min=\x221\x22\x20max=\x22255\x22\x20value=\x22",
      )
      [_0x392efb(0x26c)](_0x3697a3[_0x392efb(0x2d5)], _0x392efb(0x242))
      ["concat"](_0x3a4642, _0x392efb(0x1f0))
      [_0x392efb(0x26c)](_0x3697a3["X"], _0x392efb(0x1f2))
      [_0x392efb(0x26c)](_0x3a4642, _0x392efb(0x1f0))
      [_0x392efb(0x26c)](_0x3697a3["Y"], _0x392efb(0x1f6))
      [_0x392efb(0x26c)](
        _0x3a4642,
        "\x22\x20min=\x220\x22\x20max=\x22360\x22\x20value=\x22",
      )
      [_0x392efb(0x26c)](_0x3697a3["ANGLE"], _0x392efb(0x1df))
      ["concat"](_0x3a4642, _0x392efb(0x227))
      [_0x392efb(0x26c)](_0x3697a3[_0x392efb(0x255)], _0x392efb(0x2e2))
      ["concat"](
        _0x3a4642,
        "\x22\x20min=\x22-5\x22\x20max=\x225\x22\x20step=\x220.1\x22\x20value=\x22",
      )
      [_0x392efb(0x26c)](_0x3697a3[_0x392efb(0x1fa)], _0x392efb(0x2a5))
      [_0x392efb(0x26c)](
        _0x3a4642,
        "\x22\x20style=\x22display:flex;\x20align-items:center;\x20gap:6px;\x20cursor:pointer;\x20user-select:none;\x20margin-bottom:6px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22font-size:10px;\x20color:#00ffcc;\x20transition:transform\x200.2s;\x20display:inline-block;\x20transform:rotate(",
      )
      [_0x392efb(0x26c)](
        _0x5c3b5e ? _0x392efb(0x1f5) : "90deg",
        _0x392efb(0x257),
      )
      [_0x392efb(0x26c)](
        _0x24dade,
        ")</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22ammo-stats-fields\x22\x20style=\x22display:",
      )
      [_0x392efb(0x26c)](
        _0x5c3b5e ? _0x3587d6[_0x392efb(0x213)] : _0x3587d6["kDGPn"],
        ";\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
      )
      [_0x392efb(0x26c)](_0x1b1c54, _0x392efb(0x298))),
      BARREL_CONTAINER["appendChild"](_0x1308db));
  }),
    BARREL_CONTAINER[_0xbd5b1a(0x1e3)](_0xbd5b1a(0x266))[_0xbd5b1a(0x268)](
      (_0x4c8698) => {
        const _0x23a475 = _0xbd5b1a,
          _0x1ad5f7 = {
            eDPYz: function (_0x3851de, _0x48f86b) {
              const _0x5e988a = _0x2653;
              return _0x3587d6[_0x5e988a(0x25d)](_0x3851de, _0x48f86b);
            },
            ZbLpz: function (_0x36917a, _0x429c1f) {
              return _0x36917a(_0x429c1f);
            },
            SspVw: function (_0xdebb02) {
              return _0xdebb02();
            },
          };
        _0x4c8698[_0x23a475(0x216)]("click", (_0x172f5c) => {
          const _0x4b57c1 = _0x23a475;
          if (
            _0x1ad5f7[_0x4b57c1(0x287)](
              _0x172f5c["target"][_0x4b57c1(0x2ca)],
              _0x4b57c1(0x28b),
            )
          )
            return;
          const _0x1c4dee = _0x1ad5f7[_0x4b57c1(0x250)](
            Number,
            _0x4c8698[_0x4b57c1(0x2e1)][_0x4b57c1(0x224)],
          );
          ((window[_0x4b57c1(0x2a9)][_0x1c4dee] =
            !window[_0x4b57c1(0x2a9)][_0x1c4dee]),
            _0x1ad5f7[_0x4b57c1(0x281)](renderBarrels));
        });
      },
    ),
    BARREL_CONTAINER[_0xbd5b1a(0x1e3)](_0xbd5b1a(0x2d4))["forEach"](
      (_0x5e11b2) => {
        const _0x43928d = _0xbd5b1a;
        _0x5e11b2[_0x43928d(0x216)](_0x3587d6[_0x43928d(0x1d6)], () => {
          const _0x40cd56 = _0x43928d,
            _0x265496 = Number(_0x5e11b2[_0x40cd56(0x2e1)]["remove"]);
          (liveTankConfig[_0x40cd56(0x288)][_0x40cd56(0x26f)](_0x265496, 0x1),
            delete window[_0x40cd56(0x2a9)][_0x265496],
            _0x3587d6["vIVkm"](renderBarrels),
            renderTankPreview());
        });
      },
    ),
    BARREL_CONTAINER[_0xbd5b1a(0x1e3)](_0x3587d6[_0xbd5b1a(0x22c)])[
      _0xbd5b1a(0x268)
    ]((_0x24039e) => {
      const _0x4a16ea = _0xbd5b1a;
      _0x24039e[_0x4a16ea(0x216)](_0x3587d6[_0x4a16ea(0x259)], () => {
        const _0x2fe7ee = _0x4a16ea,
          _0x44ac01 = Number(_0x24039e[_0x2fe7ee(0x2e1)][_0x2fe7ee(0x20b)]),
          _0x169ed5 = _0x24039e[_0x2fe7ee(0x289)],
          _0x225646 = liveTankConfig["guns"][_0x44ac01];
        ((_0x225646[_0x2fe7ee(0x1fb)] = _0x169ed5),
          (_0x225646["TYPE"] =
            AMMO_TYPE_TO_ENTITY_TYPE[_0x169ed5] || _0x3587d6[_0x2fe7ee(0x23d)]),
          (_0x225646[_0x2fe7ee(0x279)] = getPresetStatsForType(_0x169ed5)),
          _0x3587d6[_0x2fe7ee(0x27c)](renderBarrels),
          _0x3587d6[_0x2fe7ee(0x293)](renderTankPreview));
      });
    }),
    BARREL_CONTAINER[_0xbd5b1a(0x1e3)](_0xbd5b1a(0x23e))["forEach"](
      (_0x3b1e2e) => {
        const _0x3bc42a = _0xbd5b1a;
        _0x3b1e2e[_0x3bc42a(0x216)](_0x3587d6[_0x3bc42a(0x23f)], () => {
          const _0xfe0290 = _0x3bc42a,
            _0x76b106 = Number(_0x3b1e2e["dataset"][_0xfe0290(0x296)]),
            _0x25c1b4 = _0x3b1e2e[_0xfe0290(0x2e1)][_0xfe0290(0x202)];
          ((liveTankConfig[_0xfe0290(0x288)][_0x76b106][_0x25c1b4] = Number(
            _0x3b1e2e[_0xfe0290(0x289)],
          )),
            generateExport(),
            _0x3587d6[_0xfe0290(0x27c)](renderTankPreview));
        });
      },
    ),
    BARREL_CONTAINER["querySelectorAll"](_0x3587d6[_0xbd5b1a(0x25c)])[
      _0xbd5b1a(0x268)
    ]((_0x2382bc) => {
      const _0x15ba82 = _0xbd5b1a,
        _0x27fa06 = {
          EffsE: function (_0x4d0440, _0x116a65) {
            const _0x19f890 = _0x2653;
            return _0x3587d6[_0x19f890(0x1e4)](_0x4d0440, _0x116a65);
          },
          dtQrm: function (_0x2e4494) {
            return _0x2e4494();
          },
        };
      _0x2382bc["addEventListener"](_0x3587d6[_0x15ba82(0x259)], () => {
        const _0x2a066c = _0x15ba82,
          _0x4ff547 = _0x27fa06[_0x2a066c(0x1c5)](
            Number,
            _0x2382bc["dataset"][_0x2a066c(0x2de)],
          ),
          _0x5bcab4 = _0x2382bc[_0x2a066c(0x2e1)][_0x2a066c(0x222)],
          _0x5e4d60 = sanitizeStatValue(_0x5bcab4, _0x2382bc[_0x2a066c(0x289)]);
        ((liveTankConfig[_0x2a066c(0x288)][_0x4ff547]["STATS"][_0x5bcab4] =
          _0x5e4d60),
          (_0x2382bc[_0x2a066c(0x289)] = _0x5e4d60),
          _0x27fa06[_0x2a066c(0x2d1)](generateExport));
      });
    }),
    BARREL_CONTAINER[_0xbd5b1a(0x1e3)](_0x3587d6["QHyFw"])["forEach"](
      (_0x45263d) => {
        const _0x158eaa = _0xbd5b1a,
          _0x2b6312 = {
            VnWUG: function (_0x35bf85, _0x97170) {
              return _0x35bf85(_0x97170);
            },
            brMqq: function (_0x59c194) {
              const _0x5e2d1d = _0x2653;
              return _0x3587d6[_0x5e2d1d(0x1ce)](_0x59c194);
            },
          };
        _0x45263d[_0x158eaa(0x216)](_0x158eaa(0x274), (_0x4f8334) => {
          const _0x50271d = _0x158eaa;
          _0x4f8334[_0x50271d(0x236)]();
          const _0x103038 = _0x2b6312[_0x50271d(0x2df)](
            Number,
            _0x45263d[_0x50271d(0x2e1)][_0x50271d(0x212)],
          );
          ((window[_0x50271d(0x21d)][_0x103038] =
            !window["ammoStatsCollapseStates"][_0x103038]),
            _0x2b6312[_0x50271d(0x249)](renderBarrels));
        });
      },
    ),
    _0x3587d6["vJTjA"](generateExport),
    _0x3587d6[_0xbd5b1a(0x23b)](renderTankPreview));
}
function generateExport() {
  const _0x4a2287 = _0x403f19,
    _0x46b8f3 = {
      UzPfc: _0x4a2287(0x2c3),
      hwFwZ: function (_0x23d95f, _0x58f755) {
        return _0x23d95f === _0x58f755;
      },
      KnpgG: _0x4a2287(0x286),
      AmlAo: function (_0x4c8cc6, _0x57e1cc) {
        return _0x4c8cc6 === _0x57e1cc;
      },
      YQufK: function (_0x509032, _0x2a614c) {
        return _0x509032 === _0x2a614c;
      },
      iYcdm: _0x4a2287(0x245),
      fQAwR: _0x4a2287(0x20f),
      CsYZr: function (_0x583d56) {
        return _0x583d56();
      },
      cscXP: function (_0x55a4ea) {
        return _0x55a4ea();
      },
      mrxYn: function (_0x51346b, _0x11b4d5) {
        return _0x51346b(_0x11b4d5);
      },
      PDuLp: function (_0x31ae75, _0xc72954) {
        return _0x31ae75(_0xc72954);
      },
    };
  liveTankConfig[_0x4a2287(0x278)] =
    LABEL_INPUT?.[_0x4a2287(0x289)] || _0x46b8f3[_0x4a2287(0x2ab)];
  const _0x5e613e = _0x46b8f3[_0x4a2287(0x1fe)](getEffectiveLabel),
    _0x56306b = _0x46b8f3[_0x4a2287(0x1f1)](getEffectiveColor),
    _0x380d93 = liveTankConfig[_0x4a2287(0x225)],
    _0xb87638 = liveTankConfig[_0x4a2287(0x288)][_0x4a2287(0x292)](
      (_0x32ed51) => {
        const _0x2f5d3a = _0x4a2287,
          _0x4e8fc9 =
            _0x32ed51[_0x2f5d3a(0x1fb)] || _0x46b8f3[_0x2f5d3a(0x204)],
          _0x22c162 = {};
        for (const [_0x57714e, _0x3a8afc] of Object[_0x2f5d3a(0x1d4)](
          _0x32ed51[_0x2f5d3a(0x279)] || {},
        )) {
          _0x22c162[_0x57714e] = sanitizeStatValue(_0x57714e, _0x3a8afc);
        }
        const _0x38ce16 = {
          SHOOT_SETTINGS: _0x22c162,
          TYPE:
            _0x32ed51[_0x2f5d3a(0x25b)] ||
            AMMO_TYPE_TO_ENTITY_TYPE[_0x4e8fc9] ||
            _0x46b8f3[_0x2f5d3a(0x204)],
        };
        if (
          _0x46b8f3[_0x2f5d3a(0x1db)](_0x4e8fc9, _0x46b8f3[_0x2f5d3a(0x239)]) ||
          _0x46b8f3[_0x2f5d3a(0x241)](_0x4e8fc9, _0x2f5d3a(0x2ce))
        ) {
          const _0x2efd2f = _0x2f5d3a(0x254)[_0x2f5d3a(0x2af)]("|");
          let _0xa9b37f = 0x0;
          while (!![]) {
            switch (_0x2efd2f[_0xa9b37f++]) {
              case "0":
                _0x38ce16[_0x2f5d3a(0x284)] = !![];
                continue;
              case "1":
                _0x38ce16[_0x2f5d3a(0x295)] = 0x3;
                continue;
              case "2":
                _0x38ce16[_0x2f5d3a(0x1c2)] = !![];
                continue;
              case "3":
                _0x38ce16[_0x2f5d3a(0x237)] = !![];
                continue;
              case "4":
                _0x38ce16[_0x2f5d3a(0x2a3)] = _0x2f5d3a(0x286);
                continue;
            }
            break;
          }
        } else {
          if (_0x46b8f3[_0x2f5d3a(0x1ea)](_0x4e8fc9, _0x2f5d3a(0x2b3)))
            ((_0x38ce16[_0x2f5d3a(0x284)] = !![]),
              (_0x38ce16[_0x2f5d3a(0x1c2)] = !![]),
              (_0x38ce16[_0x2f5d3a(0x2a3)] = _0x2f5d3a(0x286)),
              (_0x38ce16[_0x2f5d3a(0x295)] = 0x3));
          else
            _0x4e8fc9 === _0x2f5d3a(0x245) &&
              (_0x38ce16[_0x2f5d3a(0x2a3)] = _0x46b8f3[_0x2f5d3a(0x1d8)]);
        }
        return {
          POSITION: {
            LENGTH: _0x32ed51["LENGTH"],
            WIDTH: _0x32ed51[_0x2f5d3a(0x2d5)],
            X: _0x32ed51["X"],
            Y: _0x32ed51["Y"],
            ANGLE: _0x32ed51[_0x2f5d3a(0x2cd)],
            DELAY: _0x32ed51[_0x2f5d3a(0x255)],
            ASPECT: _0x32ed51[_0x2f5d3a(0x1fa)],
          },
          PROPERTIES: _0x38ce16,
        };
      },
    ),
    _0x21fcc8 = {};
  for (const _0x13ce2f of BODY_STAT_KEYS) {
    _0x21fcc8[_0x13ce2f] = _0x46b8f3[_0x4a2287(0x270)](
      Number,
      _0x380d93[_0x13ce2f],
    );
  }
  EXPORT_BOX["value"] = _0x4a2287(0x2a0)
    [_0x4a2287(0x26c)](JSON[_0x4a2287(0x1c1)](_0x5e613e), _0x4a2287(0x256))
    [_0x4a2287(0x26c)](JSON[_0x4a2287(0x1c1)](_0x56306b), _0x4a2287(0x2b0))
    ["concat"](
      _0x46b8f3[_0x4a2287(0x270)](Number, _0x380d93[_0x4a2287(0x280)]) || 0x0,
      _0x4a2287(0x291),
    )
    ["concat"](
      _0x46b8f3[_0x4a2287(0x2c9)](Number, _0x380d93[_0x4a2287(0x22b)]) || 0x14,
      ",\x0a\x20\x20\x20\x20DANGER:\x20",
    )
    [_0x4a2287(0x26c)](
      _0x46b8f3["PDuLp"](Number, _0x380d93[_0x4a2287(0x1cf)]) || 0x5,
      _0x4a2287(0x27e),
    )
    [_0x4a2287(0x26c)](
      JSON["stringify"](_0x21fcc8, null, 0x4),
      _0x4a2287(0x261),
    )
    ["concat"](JSON["stringify"](_0xb87638, null, 0x4), _0x4a2287(0x29a));
}
APPLY?.[_0x403f19(0x216)](_0x403f19(0x274), () => {
  const _0x10e94e = _0x403f19,
    _0x4b83a4 = {
      Btzdu: function (_0x7581ca, _0x5893e6, _0x53b97f) {
        return _0x7581ca(_0x5893e6, _0x53b97f);
      },
      REfFO: _0x10e94e(0x2c3),
      KsXXn: function (_0xf3d178) {
        return _0xf3d178();
      },
      GaAAw: function (_0x3e3628, _0x1211a5) {
        return _0x3e3628(_0x1211a5);
      },
      VQDpN: function (_0xb05062) {
        return _0xb05062();
      },
    };
  if (!global[_0x10e94e(0x2be)]?.[_0x10e94e(0x290)]) return;
  ((currentLabelSuffix = generateNineDigitId()),
    renderBodySettings(),
    _0x4b83a4[_0x10e94e(0x2b5)](generateExport),
    _0x4b83a4[_0x10e94e(0x2b5)](renderTankPreview));
  const _0x2aa6c6 = liveTankConfig[_0x10e94e(0x225)],
    _0x34b910 = {
      COLOR: _0x4b83a4[_0x10e94e(0x2b5)](getEffectiveColor),
      SHAPE: Number(_0x2aa6c6[_0x10e94e(0x280)]) || 0x0,
      SIZE: _0x4b83a4["GaAAw"](Number, _0x2aa6c6[_0x10e94e(0x22b)]) || 0x14,
      DANGER: Number(_0x2aa6c6["DANGER"]) || 0x5,
      BODY: Object[_0x10e94e(0x2dd)](
        BODY_STAT_KEYS[_0x10e94e(0x292)]((_0x5181ec) => [
          _0x5181ec,
          Number(_0x2aa6c6[_0x5181ec]),
        ]),
      ),
    },
    _0x4bfa85 = liveTankConfig[_0x10e94e(0x288)]["map"]((_0x51c273) => {
      const _0x290142 = _0x10e94e,
        _0x550188 = _0x51c273[_0x290142(0x1fb)] || _0x290142(0x2c3),
        _0x51ee97 = {};
      for (const [_0x20ff43, _0x97f53d] of Object[_0x290142(0x1d4)](
        _0x51c273[_0x290142(0x279)] || {},
      )) {
        _0x51ee97[_0x20ff43] = _0x4b83a4[_0x290142(0x1d1)](
          sanitizeStatValue,
          _0x20ff43,
          _0x97f53d,
        );
      }
      return {
        LENGTH: _0x51c273[_0x290142(0x1f9)],
        WIDTH: _0x51c273["WIDTH"],
        X: _0x51c273["X"],
        Y: _0x51c273["Y"],
        ANGLE: _0x51c273[_0x290142(0x2cd)],
        DELAY: _0x51c273[_0x290142(0x255)],
        ASPECT: _0x51c273[_0x290142(0x1fa)],
        AMMO_TYPE: _0x550188,
        TYPE:
          _0x51c273[_0x290142(0x25b)] ||
          AMMO_TYPE_TO_ENTITY_TYPE[_0x550188] ||
          _0x4b83a4["REfFO"],
        STATS: _0x51ee97,
      };
    });
  global[_0x10e94e(0x2be)]["talk"](
    "TE",
    JSON[_0x10e94e(0x1c1)]({
      label: _0x4b83a4[_0x10e94e(0x209)](getEffectiveLabel),
      body: _0x34b910,
      guns: _0x4bfa85,
    }),
  );
});
export function setTankEditorPermission(_0x18b91b) {
  const _0x46a25f = _0x403f19;
  ((TRIGGER[_0x46a25f(0x2b6)][_0x46a25f(0x208)] = _0x18b91b
    ? _0x46a25f(0x1e2)
    : _0x46a25f(0x294)),
    !_0x18b91b && (PANEL["style"][_0x46a25f(0x208)] = "none"));
}
(renderBarrels(),
  LABEL_INPUT?.["addEventListener"](_0x403f19(0x248), () => {
    const _0x2e2a8b = {
      HqYUw: function (_0x212757) {
        return _0x212757();
      },
    };
    (renderBodySettings(),
      _0x2e2a8b["HqYUw"](generateExport),
      renderTankPreview());
  }));

const _0x12a1f5 = _0x590f;
(function (_0x1b35d0, _0x53e2b1) {
  const _0x3e0203 = _0x590f,
    _0x508fa1 = _0x1b35d0();
  while (!![]) {
    try {
      const _0x54553b =
        -parseInt(_0x3e0203(0xe5)) / 0x1 +
        -parseInt(_0x3e0203(0x177)) / 0x2 +
        (-parseInt(_0x3e0203(0xe4)) / 0x3) * (parseInt(_0x3e0203(0xb8)) / 0x4) +
        (parseInt(_0x3e0203(0xba)) / 0x5) *
          (-parseInt(_0x3e0203(0x11f)) / 0x6) +
        (parseInt(_0x3e0203(0xae)) / 0x7) *
          (-parseInt(_0x3e0203(0x140)) / 0x8) +
        -parseInt(_0x3e0203(0x9f)) / 0x9 +
        parseInt(_0x3e0203(0xe2)) / 0xa;
      if (_0x54553b === _0x53e2b1) break;
      else _0x508fa1["push"](_0x508fa1["shift"]());
    } catch (_0x2dd016) {
      _0x508fa1["push"](_0x508fa1["shift"]());
    }
  }
})(_0x30dd, 0x461e2);
import { config } from "./config.js";
import { util } from "./util.js";
import { gui } from "./socketinit.js";
const cosmicState = {
    activeModeIndex: 0x0,
    cycleStart: null,
    cycleDurationMs: 0x1f40,
    brightnessShift: 0x0,
    reverse: ![],
  },
  DEFAULT_COSMIC_PALETTE = [
    _0x12a1f5(0x87),
    _0x12a1f5(0xa8),
    _0x12a1f5(0x142),
    "#7209b7",
  ],
  DEFAULT_COSMIC_MODES = [{ reverse: ![] }, { reverse: !![] }];
function applyCosmicBrightness(_0x3c6d17, _0x3b6299) {
  const _0x44015d = _0x12a1f5,
    _0x2d73f1 = {
      ahtvk: function (_0x258fe9, _0x48edab) {
        return _0x258fe9 / _0x48edab;
      },
      DFmvt: "#ffffff",
    };
  if (!_0x3b6299) return _0x3c6d17;
  const _0x55b8d7 = Math[_0x44015d(0x9a)](
    _0x2d73f1["ahtvk"](Math[_0x44015d(0x14f)](_0x3b6299), 0x64),
    0x1,
  );
  return _0x3b6299 > 0x0
    ? gameDraw[_0x44015d(0xf1)](
        _0x3c6d17,
        _0x2d73f1[_0x44015d(0xc8)],
        _0x55b8d7,
      )
    : gameDraw[_0x44015d(0xf1)](_0x3c6d17, _0x44015d(0x123), _0x55b8d7);
}
function _0x590f(_0x23c096, _0x160f6c) {
  _0x23c096 = _0x23c096 - 0x68;
  const _0x30dd25 = _0x30dd();
  let _0x590f3f = _0x30dd25[_0x23c096];
  if (_0x590f["mGqylK"] === undefined) {
    var _0x1a2784 = function (_0x30b6fa) {
      const _0x14457b =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x5510e6 = "",
        _0x5d9ce6 = "";
      for (
        let _0x2dbd3b = 0x0, _0x159e43, _0x42157d, _0x21a0f8 = 0x0;
        (_0x42157d = _0x30b6fa["charAt"](_0x21a0f8++));
        ~_0x42157d &&
        ((_0x159e43 =
          _0x2dbd3b % 0x4 ? _0x159e43 * 0x40 + _0x42157d : _0x42157d),
        _0x2dbd3b++ % 0x4)
          ? (_0x5510e6 += String["fromCharCode"](
              0xff & (_0x159e43 >> ((-0x2 * _0x2dbd3b) & 0x6)),
            ))
          : 0x0
      ) {
        _0x42157d = _0x14457b["indexOf"](_0x42157d);
      }
      for (
        let _0xe1bc1a = 0x0, _0x3497bb = _0x5510e6["length"];
        _0xe1bc1a < _0x3497bb;
        _0xe1bc1a++
      ) {
        _0x5d9ce6 +=
          "%" +
          ("00" + _0x5510e6["charCodeAt"](_0xe1bc1a)["toString"](0x10))[
            "slice"
          ](-0x2);
      }
      return decodeURIComponent(_0x5d9ce6);
    };
    ((_0x590f["qOBLKB"] = _0x1a2784),
      (_0x590f["lXXtdk"] = {}),
      (_0x590f["mGqylK"] = !![]));
  }
  const _0x1154df = _0x30dd25[0x0];
  _0x590f["mVzHba"] !== _0x1154df &&
    ((_0x590f["lXXtdk"] = {}), (_0x590f["mVzHba"] = _0x1154df));
  const _0x16068c = _0x590f["lXXtdk"][_0x23c096];
  return (
    _0x16068c === undefined
      ? ((_0x590f3f = _0x590f["qOBLKB"](_0x590f3f)),
        (_0x590f["lXXtdk"][_0x23c096] = _0x590f3f))
      : (_0x590f3f = _0x16068c),
    _0x590f3f
  );
}
function _0x30dd() {
  const _0x36bd42 = [
    "iZfHmgiZyG",
    "vgrzwLm",
    "BwLYCM9Y",
    "z01jseq",
    "Dhj1zvrYyw5Z",
    "iZaWodHInq",
    "DhjHBNm",
    "DLD3Eha",
    "z0ntywK",
    "rgHKwfy",
    "i2zMzJu2nG",
    "u01PvMW",
    "yvLSufK",
    "mtyGmcaXidaGzMfSC2u",
    "DMXNCMv5",
    "y3jHC2HLCG",
    "uunTBLK",
    "z3vPyMXHy2S",
    "vfjRENK",
    "BwLU",
    "z3jLEv9Yzwq",
    "z2f5",
    "CMDIvg9iC2W",
    "swHQANu",
    "ndy3otm1mMHjt3Dgzq",
    "zMXHC2HhCMf5uMvK",
    "yw5PBwf0zwrhCMv5qMX1zq",
    "C3vIC3rYAw5N",
    "A2P6DMG",
    "qu1uCeq",
    "Bgf2zw5Kzxi",
    "BxvZDgfYza",
    "D2L0AgvYmq",
    "iZvImtG5yq",
    "z3vPD2HPDgu",
    "BgLNAhrhCMvLBG",
    "D2L0AgvY",
    "ze54thK",
    "AM9SDuO",
    "mZa4mtqWzfzdtuLL",
    "AfPvC3e",
    "uurVz3u",
    "C1jRy0u",
    "CgLUAW",
    "t1nOvg4",
    "BMvZDa",
    "CM9NDwu",
    "BuPhwLm",
    "AKrrrNq",
    "mJG0CeXszxrj",
    "yNjVD24",
    "mZq4mdvwC0r0zKm",
    "yMX1zq",
    "CM91BMq",
    "AgfZ",
    "CMvKx2DYzxK",
    "wwrTA2q",
    "D2HPDgu",
    "BLrLrge",
    "C2HPBNK",
    "qKX5s28",
    "uhH2wg4",
    "D2L0AgvYmG",
    "zgfYA0jVCMrLCNm",
    "D2L0AgvYmW",
    "rezTDNq",
    "s25dvgu",
    "su5qB1O",
    "AM9PBG",
    "zMXHC2HszwrhCMf5",
    "zK1lBfC",
    "yw5PBwf0zwrdB2XVCNm",
    "sezlqxa",
    "CMfUzg9T",
    "BvHkCKy",
    "yuHuBwy",
    "BfzHAfO",
    "txbnAKS",
    "AxnbCNjHEq",
    "shHrtgS",
    "zMXHC2HcBhvLr3jHEq",
    "AgvHDMvUBhK",
    "y29SB3i",
    "EhPbEgO",
    "tKfVq1m",
    "C21HC2HLCG",
    "twrXBwy",
    "EvP1zxi",
    "zfrtrMW",
    "BePms2O",
    "EwvSBg93",
    "mtG5mdG2mdb4CNzABgq",
    "BuXJCfu",
    "mJqXnJjKtuvUwhG",
    "mJmZndGYDxjjC2DZ",
    "D2L0AgvYrgfYA1b1CNbSzq",
    "BgvNzw5Kyxj5",
    "yNjPz2H0BMvZC1nOAwz0",
    "vhzdwNq",
    "C3rYAw5N",
    "y29SB3jLze5LC3q",
    "z2v0",
    "u1Hiyuu",
    "ChvYCgXL",
    "i2yZzJnMmW",
    "ChvYzujSywnR",
    "BwL4q29SB3jZ",
    "yLHzCha",
    "DgvHBa",
    "D2L0AgvYuhvYCgXL",
    "yxnZzxq",
    "z3jLEq",
    "D2L0AgvYtgLNAhrqDxjWBgu",
    "uvvUDMu",
    "CMvLzG",
    "i2y3ytHIoa",
    "yxf1yq",
    "zezuy3e",
    "weXevMS",
    "svLmzvy",
    "yMX1zv9Yzwq",
    "tfPtueq",
    "yLvJAKe",
    "DLHws0W",
    "CMvK",
    "BgLTzq",
    "t2DcqxO",
    "zhrzAwC",
    "BgLNAhrhCMf5",
    "D2L0AgvYq29ZBwLJ",
    "y3LHBG",
    "BgDYzwvU",
    "yw5PBwf0zwrcBhvLr3jHEq",
    "wfzYCxq",
    "u1zKs2m",
    "tgnhzNK",
    "rLn5A2W",
    "D015Cwy",
    "AhvLvg9sz2i",
    "vKDJBNG",
    "zw1LCMfSza",
    "zgvJyKe",
    "B3jHBMDL",
    "D2fSBa",
    "C3bSAxq",
    "Cfrrrwm",
    "txLSCw4",
    "zufYBuK",
    "yw5PBwf0zwrhCMv5uMvK",
    "AgvHDMvU",
    "C1D6tuS",
    "Chzvsfa",
    "mtm4DMnosuX5",
    "qNDPv1i",
    "Dhj1zvDPDgHLCG",
    "sfbrAMS",
    "iZaWmdaWma",
    "z3jHCgHPy2fS",
    "yw5PBwf0zwrszwrhCMf5",
    "zMLSBfn0EwXL",
    "u3DMs08",
    "ywzRtNO",
    "yvntAxm",
    "CNvOANq",
    "Dhzwr2S",
    "tLfzDgK",
    "zMXVB3i",
    "y3LJBgveDxjHDgLVBK1Z",
    "zeTiC3i",
    "zgfYA0DYyxK",
    "s2Djz3e",
    "rxHmzxq",
    "z29SzgvU",
    "z3jLEv9IBhvL",
    "tg1yqMC",
    "vKDIBum",
    "A29qBe4",
    "rhzmte8",
    "vwPir3i",
    "B092sNq",
    "qKrkthu",
    "B1nrC0G",
    "iZaWnMi2na",
    "C2v0",
    "zgLHBw9Uza",
    "ogzLAgT1vW",
    "Bw9UB2nOCM9Tzq",
    "iZaWyJrKoa",
    "Avjjyw8",
    "zwDN",
    "y2ftB1q",
    "Bwf4",
    "zMXHC2HcBhvLuMvK",
    "z3jLzw4",
    "yuPJs0G",
    "BKDmA00",
    "EunqBvG",
    "BgvUz3rO",
    "sMT4rKO",
    "DhvYCxvVAxnL",
    "ywjZ",
    "vuTlz04",
    "y2LYy2XL",
    "DhPfv1i",
    "mNW1Fdf8mhWZFdq",
    "BwfNzw50yq",
    "yw5PBwf0zwrszwrhCMv5",
    "txDOqM0",
    "r1ndA1C",
    "DMvYEuXPz2H0r3jLEq",
    "Dw5KzwzPBMvK",
    "DxPXAxK",
    "CfHHB0C",
    "y29SB3jdywnOzq",
    "BgTqwu4",
    "sgTXr0q",
    "Dg9tDhjPBMC",
    "DhjPyw5NBgu",
    "C2LU",
    "AhnSvg9sz2i",
    "zMXHC2HszwrhCMv5",
    "rMHPrKy",
    "z2v0q29SB3jeyxjR",
    "t3PrBhG",
    "zfHQEfa",
    "wg1lshe",
    "BfrztgG",
    "CgfKu3rHCNq",
    "BgDYzxK",
    "iZu1y2rMyW",
    "i2q2mJKWma",
    "yM9YzgvY",
    "BM1XEhK",
    "DuPJyvC",
    "C3rYB2TLu3r5Bgu",
    "zNbbr2q",
    "BgLNAhrhCMv5",
    "wK5mAg4",
    "zgDYzxK",
    "BM93",
    "mtq4ntGYvvzitu13",
    "z3vxrNi",
    "EMzoCLq",
    "Dhj1zq",
    "CNvIEq",
    "yw5PBwf0zwrdB2XVCG",
    "C3rHCNrZv2L0Aa",
    "yw5PBwf0zwrnywDLBNrH",
    "y3LJBgvtDgfYDa",
    "shb5Cvm",
    "y3jLyxrLtgLUzwfYr3jHzgLLBNq",
    "DMvYEuXPz2H0r3jHEq",
    "Agv4ywDVBG",
    "z29Sza",
    "z3jHEq",
    "yMjZyuG",
    "BMvVBG",
    "zMXHC2HhCMf5qMX1zq",
    "ELnJy2m",
    "ANz6tvG",
    "yw5PBwf0zwrhCMf5uMvK",
    "BMv1DhjHBa",
    "tM1eD28",
    "i2zMzMzMzG",
    "reDWqLO",
    "yw5PBwf0zwrxAxrOzxi",
    "EeDkC0u",
    "zMXHC2HcBhvLr3jLEq",
    "yMX1zv9NCMv5",
    "y29Z",
    "CMv2zxjZzq",
    "venTywi",
    "y29ZBwLJ",
    "yNHVBe8",
    "DgTPEei",
    "C2XPy2u",
    "sNzLzLq",
    "yMXHy2S",
    "zMXHC2HhCMv5qMX1zq",
    "BgvZyMLHBG",
    "terSzvC",
    "sfrtDuC",
    "ywrKq29SB3jtDg9W",
    "EenAsMm",
    "y29YywXbBMLTyxrLza",
    "DgfUz2vYAw5L",
    "z2v0q29SB3i",
    "qMforuq",
  ];
  _0x30dd = function () {
    return _0x36bd42;
  };
  return _0x30dd();
}
function sampleCosmicPalette(_0x15413e, _0x5df9f6, _0x580d79, _0x421c5a = ![]) {
  const _0x4f3f41 = _0x12a1f5,
    _0x3b41a0 = {
      VNZDM: function (_0x25be55, _0x3ca75b) {
        return _0x25be55 - _0x3ca75b;
      },
      RfTzC: function (_0x2df866, _0x401a5c) {
        return _0x2df866 % _0x401a5c;
      },
      caSoT: function (_0x32e1c8, _0x4d31a1) {
        return _0x32e1c8 < _0x4d31a1;
      },
      zjnrW: function (_0x91671b, _0x8b457) {
        return _0x91671b * _0x8b457;
      },
      UtiaC: function (_0x268df8, _0x1a1db0) {
        return _0x268df8 - _0x1a1db0;
      },
      VGbmC: function (_0x3e7569, _0x3f2dc3) {
        return _0x3e7569 * _0x3f2dc3;
      },
    },
    _0x194a5e = _0x5df9f6["length"] - 0x1,
    _0x4b0639 = Math[_0x4f3f41(0x146)](
      0x0,
      _0x3b41a0["VNZDM"](_0x15413e, cosmicState["cycleStart"]),
    ),
    _0x34a72b = Math[_0x4f3f41(0x9a)](
      _0x3b41a0["RfTzC"](_0x4b0639, _0x580d79) / _0x580d79,
      0.9999,
    ),
    _0x4bd2f3 = _0x3b41a0[_0x4f3f41(0x145)](_0x34a72b, 0.5)
      ? _0x34a72b * 0x2
      : _0x3b41a0["zjnrW"](0x1 - _0x34a72b, 0x2);
  let _0x61626c = _0x4bd2f3 * _0x194a5e;
  _0x421c5a && (_0x61626c = _0x3b41a0["UtiaC"](_0x194a5e, _0x61626c));
  const _0x392c64 = Math[_0x4f3f41(0x9a)](
      Math["floor"](_0x61626c),
      _0x194a5e - 0x1,
    ),
    _0x3bda39 = _0x61626c - _0x392c64,
    _0x3b4f58 =
      (0x1 - Math["cos"](_0x3b41a0[_0x4f3f41(0x136)](_0x3bda39, Math["PI"]))) /
      0x2;
  return gameDraw["mixColors"](
    _0x5df9f6[_0x392c64],
    _0x5df9f6[_0x392c64 + 0x1],
    _0x3b4f58,
  );
}
function rollCosmicCycle(_0x42b4a5, _0x4435af) {
  const _0x5f350c = _0x12a1f5,
    _0x1158ae = {
      NmDwo: function (_0x594578, _0x1985cd) {
        return _0x594578 * _0x1985cd;
      },
    },
    _0x47c51c = _0x4435af[
      Math[_0x5f350c(0x12d)](
        Math[_0x5f350c(0xd0)]() * _0x4435af[_0x5f350c(0x14c)],
      )
    ] || { reverse: ![] };
  ((cosmicState["cycleStart"] = _0x42b4a5),
    (cosmicState["cycleDurationMs"] = 0x1388 + Math["random"]() * 0x2710),
    (cosmicState[_0x5f350c(0xe8)] =
      Math["floor"](_0x1158ae[_0x5f350c(0x6d)](Math[_0x5f350c(0xd0)](), 0x15)) -
      0xd),
    (cosmicState[_0x5f350c(0x75)] = Boolean(_0x47c51c[_0x5f350c(0x75)])));
}
function updateCosmicColor(_0x3647d7 = Date[_0x12a1f5(0x176)]()) {
  const _0x583459 = _0x12a1f5,
    _0x22d1a0 = {
      CNTIK: function (_0x59a3a1, _0x26cb52) {
        return _0x59a3a1 !== _0x26cb52;
      },
      QUnve: "undefined",
      Ydmkd: function (_0x12c9a1, _0x2504bc) {
        return _0x12c9a1 - _0x2504bc;
      },
      HxQLk: function (_0x5be93c, _0x7af39b, _0x5f0ffc) {
        return _0x5be93c(_0x7af39b, _0x5f0ffc);
      },
      kjzvh: function (_0x34e2c3, _0x26c7b7, _0x2f261, _0x3053cb, _0x5c5156) {
        return _0x34e2c3(_0x26c7b7, _0x2f261, _0x3053cb, _0x5c5156);
      },
      oOvJt: function (_0x86e347, _0xf4f998, _0x38558e) {
        return _0x86e347(_0xf4f998, _0x38558e);
      },
    },
    _0x48540c =
      _0x22d1a0["CNTIK"](typeof COSMIC_PALETTE, _0x583459(0x159)) &&
      Array[_0x583459(0xd5)](COSMIC_PALETTE) &&
      COSMIC_PALETTE[_0x583459(0x14c)] >= 0x2
        ? COSMIC_PALETTE
        : DEFAULT_COSMIC_PALETTE,
    _0x5b339d =
      _0x22d1a0["CNTIK"](typeof COSMIC_MODES, _0x22d1a0[_0x583459(0xf8)]) &&
      Array["isArray"](COSMIC_MODES) &&
      COSMIC_MODES[_0x583459(0x14c)] > 0x0
        ? COSMIC_MODES
        : DEFAULT_COSMIC_MODES;
  (cosmicState[_0x583459(0x17f)] === null ||
    _0x22d1a0[_0x583459(0xbf)](_0x3647d7, cosmicState["cycleStart"]) >=
      cosmicState[_0x583459(0x12e)]) &&
    _0x22d1a0[_0x583459(0xd6)](rollCosmicCycle, _0x3647d7, _0x5b339d);
  const _0x1c5d3d = _0x22d1a0[_0x583459(0xa3)](
    sampleCosmicPalette,
    _0x3647d7,
    _0x48540c,
    cosmicState[_0x583459(0x12e)],
    cosmicState[_0x583459(0x75)],
  );
  return (
    (gameDraw["animatedColor"][_0x583459(0x77)] = _0x22d1a0[_0x583459(0x13a)](
      applyCosmicBrightness,
      _0x1c5d3d,
      cosmicState[_0x583459(0xe8)],
    )),
    gameDraw[_0x583459(0x17c)][_0x583459(0x77)]
  );
}
var gameDraw = {
  color: null,
  decimal2hex: (_0x5f051b) => {
    const _0xfe5f2 = _0x12a1f5;
    return _0x5f051b[_0xfe5f2(0x15f)](0x10);
  },
  hex2decimal: (_0x3cf03f) => {
    return parseInt(_0x3cf03f, 0x10);
  },
  mixColors: (function () {
    const _0x531171 = {
        sRkcE: function (_0x5d1974, _0x5478c6, _0x1bf89f) {
          return _0x5d1974(_0x5478c6, _0x1bf89f);
        },
        PxvXn: function (_0x48668c, _0x1bb3eb) {
          return _0x48668c === _0x1bb3eb;
        },
        zfNrT: function (_0x1edb44, _0x33e766) {
          return _0x1edb44 + _0x33e766;
        },
        ExLet: function (_0x3e48a5, _0x1465c3) {
          return _0x3e48a5 << _0x1465c3;
        },
        BaNED: function (_0x52c571, _0x7ec371) {
          return _0x52c571 * _0x7ec371;
        },
        lTYLh: function (_0x1f15be, _0x4a698f) {
          return _0x1f15be << _0x4a698f;
        },
        JkxFJ: function (_0x5e3495, _0x5cb424) {
          return _0x5e3495 * _0x5cb424;
        },
        wMyqf: function (_0xbbff0c, _0x41d6d7) {
          return _0xbbff0c & _0x41d6d7;
        },
        nGLkM: function (_0x5d8020, _0x33915a) {
          return _0x5d8020 | _0x33915a;
        },
        kmHBa: function (_0x530164, _0x52548e) {
          return _0x530164 | _0x52548e;
        },
        nmqxy: function (_0x535537, _0x273611) {
          return _0x535537 << _0x273611;
        },
        nepEq: function (_0x27892b, _0x5d2d1e) {
          return _0x27892b - _0x5d2d1e;
        },
        uJcaW: function (_0x52748d, _0x2d1fa8) {
          return _0x52748d << _0x2d1fa8;
        },
        lkPYN: function (_0x2b5cbe, _0x1ea23b) {
          return _0x2b5cbe - _0x1ea23b;
        },
        vXVKL: function (_0x21712c, _0x58ca63) {
          return _0x21712c | _0x58ca63;
        },
        ZUtmC: function (_0x29adfd, _0x1e75b6) {
          return _0x29adfd + _0x1e75b6;
        },
      },
      _0x8b7900 = new Map(),
      _0x14accc = new Map();
    return function _0x6b29f1(_0xd686e1, _0x1d179e, _0x1ba7be = 0.5) {
      const _0x1257ed = _0x590f;
      let _0x283062 = _0x14accc["get"](_0xd686e1);
      _0x283062 === undefined &&
        ((_0x283062 = _0x531171[_0x1257ed(0xb1)](
          parseInt,
          _0xd686e1[_0x1257ed(0x7a)](0x1),
          0x10,
        )),
        _0x14accc[_0x1257ed(0x13e)](_0xd686e1, _0x283062));
      let _0x4b76ae = _0x14accc[_0x1257ed(0xec)](_0x1d179e);
      _0x531171[_0x1257ed(0xc4)](_0x4b76ae, undefined) &&
        ((_0x4b76ae = _0x531171[_0x1257ed(0xb1)](
          parseInt,
          _0x1d179e[_0x1257ed(0x7a)](0x1),
          0x10,
        )),
        _0x14accc[_0x1257ed(0x13e)](_0x1d179e, _0x4b76ae));
      const _0x3d229c = _0x531171[_0x1257ed(0x179)](
        _0x283062 * _0x531171[_0x1257ed(0x132)](0x1, 0x1d) +
          _0x531171[_0x1257ed(0x86)](
            _0x4b76ae,
            _0x531171[_0x1257ed(0x169)](0x1, 0x5),
          ),
        Math[_0x1257ed(0xbc)](_0x531171["JkxFJ"](_0x1ba7be, 0x1f)),
      );
      if (_0x8b7900[_0x1257ed(0xbd)](_0x3d229c))
        return _0x8b7900[_0x1257ed(0xec)](_0x3d229c);
      const _0x565be4 = _0x531171["wMyqf"](_0x283062 >> 0x10, 0xff),
        _0x5252ad = _0x531171[_0x1257ed(0x110)](_0x283062 >> 0x8, 0xff),
        _0x56ae24 = _0x283062 & 0xff,
        _0x52addb = _0x531171[_0x1257ed(0x14a)](
          _0x531171["kmHBa"](
            _0x531171[_0x1257ed(0x16f)](0x1, 0x18) |
              _0x531171[_0x1257ed(0x132)](
                (_0x565be4 +
                  _0x531171["BaNED"](
                    _0x531171["nepEq"]((_0x4b76ae >> 0x10) & 0xff, _0x565be4),
                    _0x1ba7be,
                  )) |
                  0x0,
                0x10,
              ),
            _0x531171[_0x1257ed(0x170)](
              _0x531171[_0x1257ed(0x179)](
                _0x5252ad,
                _0x531171[_0x1257ed(0x14d)](
                  _0x531171[_0x1257ed(0x15d)](
                    (_0x4b76ae >> 0x8) & 0xff,
                    _0x5252ad,
                  ),
                  _0x1ba7be,
                ),
              ) | 0x0,
              0x8,
            ),
          ),
          _0x531171[_0x1257ed(0x102)](
            _0x56ae24 +
              (_0x531171["wMyqf"](_0x4b76ae, 0xff) - _0x56ae24) * _0x1ba7be,
            0x0,
          ),
        ),
        _0xcdebaf = _0x531171["ZUtmC"](
          "#",
          (_0x52addb & 0xffffff)
            [_0x1257ed(0x15f)](0x10)
            [_0x1257ed(0x16a)](0x6, "0"),
        );
      return (_0x8b7900["set"](_0x3d229c, _0xcdebaf), _0xcdebaf);
    };
  })(),
  hslToRgb: (_0x3d0899, _0x27eff3, _0x5c3953) => {
    const _0x411f8a = _0x12a1f5,
      _0x1506c6 = {
        RVusO: function (_0xcd8632, _0x40be0f) {
          return _0xcd8632 === _0x40be0f;
        },
        nTeDa: function (_0x53a84d, _0x249580) {
          return _0x53a84d < _0x249580;
        },
        XmKHq: function (_0x10d226, _0x12ebc9) {
          return _0x10d226 * _0x12ebc9;
        },
        VGcnx: function (_0x1b9146, _0x370a75) {
          return _0x1b9146 + _0x370a75;
        },
        bxolO: function (_0xcf7824, _0x15ff29) {
          return _0xcf7824 - _0x15ff29;
        },
        jvzMX: function (_0x1bcf76, _0x2f5df9) {
          return _0x1bcf76 * _0x2f5df9;
        },
        LZSPD: function (_0xa5068b, _0x4696aa) {
          return _0xa5068b + _0x4696aa;
        },
        DvLLO: function (_0x591238, _0x214769) {
          return _0x591238 / _0x214769;
        },
        KzUOa: function (_0x35f7aa, _0x28e889) {
          return _0x35f7aa + _0x28e889;
        },
        JvefT: function (_0x4b641a, _0x1d5af9) {
          return _0x4b641a * _0x1d5af9;
        },
      };
    let _0xe695eb, _0x30b61a, _0x3dc621;
    if (_0x1506c6["RVusO"](_0x27eff3, 0x0))
      _0xe695eb = _0x30b61a = _0x3dc621 = _0x5c3953;
    else {
      const _0x5a704f = _0x1506c6[_0x411f8a(0xc1)](_0x5c3953, 0.5)
          ? _0x1506c6["XmKHq"](
              _0x5c3953,
              _0x1506c6[_0x411f8a(0x112)](0x1, _0x27eff3),
            )
          : _0x5c3953 + _0x27eff3 - _0x5c3953 * _0x27eff3,
        _0x596e38 = _0x1506c6[_0x411f8a(0x78)](
          _0x1506c6[_0x411f8a(0x6a)](0x2, _0x5c3953),
          _0x5a704f,
        );
      ((_0xe695eb = gameDraw[_0x411f8a(0x111)](
        _0x596e38,
        _0x5a704f,
        _0x1506c6[_0x411f8a(0x100)](_0x3d0899, 0x1 / 0x3),
      )),
        (_0x30b61a = gameDraw[_0x411f8a(0x111)](
          _0x596e38,
          _0x5a704f,
          _0x3d0899,
        )),
        (_0x3dc621 = gameDraw[_0x411f8a(0x111)](
          _0x596e38,
          _0x5a704f,
          _0x1506c6["bxolO"](_0x3d0899, _0x1506c6[_0x411f8a(0x138)](0x1, 0x3)),
        )));
    }
    return _0x1506c6["KzUOa"](
      "#" +
        Math["round"](_0xe695eb * 0xff)
          [_0x411f8a(0x15f)](0x10)
          [_0x411f8a(0x16a)](0x2, "0") +
        Math[_0x411f8a(0xbc)](_0x1506c6[_0x411f8a(0x168)](_0x30b61a, 0xff))
          [_0x411f8a(0x15f)](0x10)
          ["padStart"](0x2, "0"),
      Math[_0x411f8a(0xbc)](_0x1506c6[_0x411f8a(0x7b)](_0x3dc621, 0xff))
        [_0x411f8a(0x15f)](0x10)
        [_0x411f8a(0x16a)](0x2, "0"),
    );
  },
  rgbToHsl: (_0x599f91) => {
    const _0x52e727 = _0x12a1f5,
      _0x163e1e = {
        NAoCS: function (_0x4f3c4d, _0x55b2fa) {
          return _0x4f3c4d / _0x55b2fa;
        },
        Swwmn: function (_0x432d53, _0x4dde1c, _0x39edd1) {
          return _0x432d53(_0x4dde1c, _0x39edd1);
        },
        SVdKc: function (_0x16905e, _0x38ba82, _0x5669b2) {
          return _0x16905e(_0x38ba82, _0x5669b2);
        },
        LmXBg: function (_0x498acd, _0x2d28fd) {
          return _0x498acd / _0x2d28fd;
        },
        bbsaH: function (_0x3c468b, _0x131f93, _0x59047d) {
          return _0x3c468b(_0x131f93, _0x59047d);
        },
        MpMjK: function (_0x3ebc2c, _0x3afa70) {
          return _0x3ebc2c - _0x3afa70;
        },
        TdYZS: function (_0x54a61b, _0x2a4bd6) {
          return _0x54a61b == _0x2a4bd6;
        },
        gMIHD: function (_0x4083a5, _0x1fcd4d) {
          return _0x4083a5 * _0x1fcd4d;
        },
        oacmS: function (_0x1b1952, _0x5db87d) {
          return _0x1b1952 - _0x5db87d;
        },
        hZUsq: function (_0x450c32, _0x1ac4cd) {
          return _0x450c32 + _0x1ac4cd;
        },
        joluJ: function (_0x22303d, _0x1f90dd) {
          return _0x22303d / _0x1f90dd;
        },
        XLDVk: function (_0x12e1b0, _0x438825) {
          return _0x12e1b0 - _0x438825;
        },
        QYBdr: function (_0x2954f9, _0x423f7b) {
          return _0x2954f9 / _0x423f7b;
        },
        QDogu: function (_0x2dd744, _0xf1b245) {
          return _0x2dd744 - _0xf1b245;
        },
      };
    let _0x31e156, _0x21177b, _0x1dbf9a, _0x346613, _0x197fa5, _0x301f95;
    ((_0x31e156 = _0x163e1e[_0x52e727(0xdb)](
      _0x163e1e["Swwmn"](parseInt, _0x599f91[_0x52e727(0xa2)](0x1, 0x3), 0x10),
      0xff,
    )),
      (_0x21177b = _0x163e1e[_0x52e727(0xdb)](
        _0x163e1e[_0x52e727(0x10d)](
          parseInt,
          _0x599f91[_0x52e727(0xa2)](0x3, 0x5),
          0x10,
        ),
        0xff,
      )),
      (_0x1dbf9a = _0x163e1e[_0x52e727(0x135)](
        _0x163e1e[_0x52e727(0x186)](
          parseInt,
          _0x599f91["substring"](0x5, 0x7),
          0x10,
        ),
        0xff,
      )));
    let _0x15d725 = Math[_0x52e727(0x146)](_0x31e156, _0x21177b, _0x1dbf9a),
      _0xb23c6e = Math[_0x52e727(0x9a)](_0x31e156, _0x21177b, _0x1dbf9a),
      _0x2273eb = _0x163e1e[_0x52e727(0xd4)](_0x15d725, _0xb23c6e);
    switch (!![]) {
      case _0x163e1e[_0x52e727(0x88)](_0x2273eb, 0x0):
        _0x346613 = 0x0;
        break;
      case _0x15d725 == _0x31e156:
        _0x346613 = _0x163e1e[_0x52e727(0x8a)](
          0x1 / 0x6,
          _0x163e1e[_0x52e727(0x135)](
            _0x163e1e["oacmS"](_0x21177b, _0x1dbf9a),
            _0x2273eb,
          ) % 0x6,
        );
        break;
      case _0x163e1e[_0x52e727(0x88)](_0x15d725, _0x21177b):
        _0x346613 =
          (0x1 / 0x6) *
          _0x163e1e[_0x52e727(0xaf)](
            _0x163e1e[_0x52e727(0xad)](
              _0x163e1e[_0x52e727(0xfd)](_0x1dbf9a, _0x31e156),
              _0x2273eb,
            ),
            0x2,
          );
        break;
      case _0x15d725 == _0x1dbf9a:
        _0x346613 = (0x1 / 0x6) * ((_0x31e156 - _0x21177b) / _0x2273eb + 0x4);
        break;
    }
    _0x301f95 = (_0x15d725 + _0xb23c6e) / 0x2;
    if (_0x163e1e["TdYZS"](_0x2273eb, 0x0)) _0x197fa5 = 0x0;
    else
      _0x197fa5 = _0x163e1e["QYBdr"](
        _0x2273eb,
        _0x163e1e[_0x52e727(0xfd)](
          0x1,
          Math[_0x52e727(0x14f)](
            _0x163e1e[_0x52e727(0xb0)](
              _0x163e1e[_0x52e727(0x8a)](0x2, _0x301f95),
              0x1,
            ),
          ),
        ),
      );
    return [_0x346613, _0x197fa5, _0x301f95];
  },
  hueToRgb: (_0x257a23, _0x20b3d7, _0x47d1f2) => {
    const _0x4ea58b = _0x12a1f5,
      _0xb30826 = {
        XVrqt: _0x4ea58b(0x153),
        vWwxp: function (_0x3332d4, _0x1bb505) {
          return _0x3332d4 < _0x1bb505;
        },
        BLyKo: function (_0x31cb3f, _0x595c8a) {
          return _0x31cb3f + _0x595c8a;
        },
        TRkzy: function (_0x2b2b81, _0x53690f) {
          return _0x2b2b81 * _0x53690f;
        },
        fpAGd: function (_0x4706e0, _0x482357) {
          return _0x4706e0 * _0x482357;
        },
        DGpBZ: function (_0x5f4fbb, _0x534961) {
          return _0x5f4fbb < _0x534961;
        },
        AMTpD: function (_0x143e56, _0x12eba4) {
          return _0x143e56 * _0x12eba4;
        },
        sWzMK: function (_0xc3d2aa, _0x5afc3b) {
          return _0xc3d2aa - _0x5afc3b;
        },
        SwfKO: function (_0x18d40c, _0x1220b0) {
          return _0x18d40c / _0x1220b0;
        },
        IYLeV: function (_0x1a25cb, _0x1439cb) {
          return _0x1a25cb > _0x1439cb;
        },
      },
      _0xa0278 = _0xb30826[_0x4ea58b(0x10c)][_0x4ea58b(0x117)]("|");
    let _0x391537 = 0x0;
    while (!![]) {
      switch (_0xa0278[_0x391537++]) {
        case "0":
          if (_0xb30826[_0x4ea58b(0x8e)](_0x47d1f2, 0.5)) return _0x20b3d7;
          continue;
        case "1":
          if (_0x47d1f2 < 0.166)
            return _0xb30826[_0x4ea58b(0xc3)](
              _0x257a23,
              _0xb30826[_0x4ea58b(0x99)](
                _0xb30826[_0x4ea58b(0x172)](_0x20b3d7 - _0x257a23, 0x6),
                _0x47d1f2,
              ),
            );
          continue;
        case "2":
          if (_0x47d1f2 < 0x0) _0x47d1f2 += 0x1;
          continue;
        case "3":
          if (_0xb30826[_0x4ea58b(0x6f)](_0x47d1f2, 0.666))
            return (
              _0x257a23 +
              _0xb30826["fpAGd"](
                _0xb30826[_0x4ea58b(0xa4)](
                  _0x20b3d7 - _0x257a23,
                  _0xb30826[_0x4ea58b(0x11d)](
                    _0xb30826[_0x4ea58b(0x127)](0x2, 0x3),
                    _0x47d1f2,
                  ),
                ),
                0x6,
              )
            );
          continue;
        case "4":
          return _0x257a23;
        case "5":
          if (_0xb30826[_0x4ea58b(0xfe)](_0x47d1f2, 0x1)) _0x47d1f2 -= 0x1;
          continue;
      }
      break;
    }
  },
  clamp: (_0x5c2f16, _0xddfb15, _0x182a62) => {
    const _0x2b7a96 = _0x12a1f5;
    return Math["min"](_0x182a62, Math[_0x2b7a96(0x146)](_0xddfb15, _0x5c2f16));
  },
  colorCache: {},
  modifyColor: (_0x33187f, _0x1eb56c = _0x12a1f5(0x94)) => {
    const _0x30cfbb = _0x12a1f5,
      _0x3c35a1 = {
        wngpi: function (_0x1c9995, _0x34b77b) {
          return _0x1c9995 === _0x34b77b;
        },
        foAnP: _0x30cfbb(0x89),
        LOpPA: function (_0x5274da, _0x1eeb27) {
          return _0x5274da / _0x1eeb27;
        },
        yZuer: function (_0x21afc6, _0x2e289d) {
          return _0x21afc6(_0x2e289d);
        },
        VhluO: function (_0x5ccb8a, _0xf14a02) {
          return _0x5ccb8a == _0xf14a02;
        },
        dTSFl: function (_0x1a7785, _0x2632bf) {
          return _0x1a7785 % _0x2632bf;
        },
        YCfqB: function (_0x42d7a9, _0x493453) {
          return _0x42d7a9 < _0x493453;
        },
        TCmab: function (_0xb0eb2a, _0xbf91fb) {
          return _0xb0eb2a * _0xbf91fb;
        },
      };
    let _0x45df4d = _0x33187f[_0x30cfbb(0x117)]("\x20"),
      _0x104601 = _0x1eb56c["split"]("\x20");
    (_0x3c35a1["wngpi"](_0x45df4d[0x0], "-1") ||
      _0x3c35a1["wngpi"](_0x45df4d[0x0], _0x30cfbb(0x89))) &&
      (_0x45df4d[0x0] = _0x104601[0x0]);
    (_0x45df4d[0x0] === "-1" || _0x45df4d[0x0] === _0x3c35a1["foAnP"]) &&
      (_0x45df4d[0x0] = gui[_0x30cfbb(0xd9)][_0x30cfbb(0x117)]("\x20")[0x0]);
    let _0x39b097 = _0x45df4d[_0x30cfbb(0xcb)]("\x20"),
      _0x69f4d1 = gameDraw["colorCache"][_0x39b097];
    if (_0x69f4d1 != undefined) return _0x69f4d1;
    let _0x5590d6 = gameDraw[_0x30cfbb(0x9d)](
        gameDraw[_0x30cfbb(0x85)](_0x45df4d[0x0]) ?? _0x45df4d[0x0],
      ),
      _0x565514 = _0x3c35a1["LOpPA"](
        _0x3c35a1[_0x30cfbb(0xde)](parseFloat, _0x45df4d[0x1]),
        0x168,
      ),
      _0x24a940 = parseFloat(_0x45df4d[0x2]),
      _0x3bb32f = _0x3c35a1["LOpPA"](parseFloat(_0x45df4d[0x3]), 0x64),
      _0x536eba = _0x3c35a1["VhluO"](_0x45df4d[0x4], _0x30cfbb(0x17a)),
      _0xf0e2d4 = _0x3c35a1[_0x30cfbb(0xdf)](_0x5590d6[0x0] + _0x565514, 0x1),
      _0x4ddaff = gameDraw["clamp"](_0x5590d6[0x1] * _0x24a940, 0x0, 0x1),
      _0x5c25ee = _0x5590d6[0x2] + _0x3bb32f;
    _0x536eba &&
      (_0x5c25ee > 0x1 || _0x3c35a1["YCfqB"](_0x5c25ee, 0x0)) &&
      (_0x5c25ee -= _0x3c35a1[_0x30cfbb(0x76)](_0x3bb32f, 0x2));
    _0x5c25ee = gameDraw["clamp"](_0x5c25ee, 0x0, 0x1);
    let _0x5897e2 = gameDraw[_0x30cfbb(0x162)](_0xf0e2d4, _0x4ddaff, _0x5c25ee);
    if (!gameDraw[_0x30cfbb(0xce)][_0x45df4d[0x0]])
      gameDraw[_0x30cfbb(0x15c)][_0x39b097] = _0x5897e2;
    return _0x5897e2;
  },
  getRainbow: (_0x23b442, _0x382d4e, _0x5ef16a = 0.5) => {
    const _0xb4ff90 = _0x12a1f5,
      _0xdf81ed = {
        INPoZ: function (_0x52af8c, _0x18ce9a) {
          return _0x52af8c >= _0x18ce9a;
        },
        bUcjA: function (_0x355616, _0x28b83d) {
          return _0x355616 <= _0x28b83d;
        },
        mLcpU: function (_0x232856, _0x8e3216, _0x1fb8a0) {
          return _0x232856(_0x8e3216, _0x1fb8a0);
        },
        dFTcq: function (_0x37faec, _0x16efbd) {
          return _0x37faec + _0x16efbd;
        },
        zSccc: function (_0x511144, _0x4d74de) {
          return _0x511144 | _0x4d74de;
        },
        tkixB: function (_0x17cd1c, _0x446885) {
          return _0x17cd1c & _0x446885;
        },
        TvCZt: function (_0x1566c1, _0x52c106) {
          return _0x1566c1 * _0x52c106;
        },
        tzEWR: function (_0x55e874, _0x1b8cab) {
          return _0x55e874 + _0x1b8cab;
        },
        ZNLhn: function (_0x98b8cf, _0x3a97cd) {
          return _0x98b8cf * _0x3a97cd;
        },
      };
    if (_0xdf81ed[_0xb4ff90(0xca)](0x0, _0x5ef16a)) return _0x23b442;
    if (_0xdf81ed[_0xb4ff90(0x101)](0x1, _0x5ef16a)) return _0x382d4e;
    let _0x4e00fd = 0x1 - _0x5ef16a;
    return (
      (_0x23b442 = _0xdf81ed[_0xb4ff90(0xe3)](
        parseInt,
        _0x23b442[_0xb4ff90(0x7a)](0x1, 0x7),
        0x10,
      )),
      (_0x382d4e = parseInt(_0x382d4e[_0xb4ff90(0x7a)](0x1, 0x7), 0x10)),
      _0xdf81ed[_0xb4ff90(0xfc)](
        "#",
        _0xdf81ed[_0xb4ff90(0x69)](
          _0xdf81ed[_0xb4ff90(0x79)](
            _0xdf81ed[_0xb4ff90(0xfc)](
              _0xdf81ed["tkixB"](_0x23b442, 0xff0000) * _0x4e00fd,
              _0xdf81ed[_0xb4ff90(0xe9)](_0x382d4e & 0xff0000, _0x5ef16a),
            ),
            0xff0000,
          ) |
            (_0xdf81ed[_0xb4ff90(0x152)](
              _0xdf81ed["ZNLhn"](_0x23b442 & 0xff00, _0x4e00fd),
              _0xdf81ed[_0xb4ff90(0x79)](_0x382d4e, 0xff00) * _0x5ef16a,
            ) &
              0xff00),
          _0xdf81ed[_0xb4ff90(0x79)](
            _0xdf81ed[_0xb4ff90(0x79)](_0x23b442, 0xff) * _0x4e00fd +
              _0xdf81ed[_0xb4ff90(0x174)](_0x382d4e & 0xff, _0x5ef16a),
            0xff,
          ),
        )
          [_0xb4ff90(0x15f)](0x10)
          [_0xb4ff90(0x16a)](0x6, "0"),
      )
    );
  },
  animatedColor: {
    lesbian: "",
    gay: "",
    bi: "",
    trans: "",
    magenta: "",
    blue_red: "",
    blue_grey: "",
    grey_blue: "",
    red_grey: "",
    grey_red: "",
    monochrome: "",
    heavenly: "",
    reef: "",
    cosmic: "",
  },
  reanimateColors: () => {
    const _0x1c34aa = _0x12a1f5,
      _0xf34904 = {
        LcGfy: function (_0x5ef6da, _0x4ef6c3) {
          return _0x5ef6da / _0x4ef6c3;
        },
        BwiWR: function (_0x13020e, _0x449ab7) {
          return _0x13020e % _0x449ab7;
        },
        xGPHU: _0x1c34aa(0x16d),
        dXjxP: function (_0x4190c1, _0x3ffd3f) {
          return _0x4190c1 < _0x3ffd3f;
        },
        guWFr: function (_0x4c4aa5, _0xeebb54) {
          return _0x4c4aa5 / _0xeebb54;
        },
        CsAZO: function (_0x3c9075, _0x486490) {
          return _0x3c9075 / _0x486490;
        },
        pvUHP: function (_0x9a2961, _0x6fa657) {
          return _0x9a2961 / _0x6fa657;
        },
        DhdXV: _0x1c34aa(0xfa),
        xCZJc: _0x1c34aa(0x16c),
        jDQFt: _0x1c34aa(0x6e),
        zMKtF: function (_0xf395a7, _0x590740) {
          return _0xf395a7 - _0x590740;
        },
        xzAxj: function (_0x153498, _0xacfd9f) {
          return _0x153498 > _0xacfd9f;
        },
        OgBAz: function (_0x3ccc3e, _0x49d81f) {
          return _0x3ccc3e * _0x49d81f;
        },
        HPQjk: function (_0x4e2492, _0x5b89f0) {
          return _0x4e2492 * _0x5b89f0;
        },
        Mdqmf: function (_0x55a480, _0xace01e) {
          return _0x55a480 % _0xace01e;
        },
        KgIgq: function (_0x3d5b7d, _0x4e9bf0) {
          return _0x3d5b7d - _0x4e9bf0;
        },
        OzQlx: function (_0x817248, _0x415ddb) {
          return _0x817248 * _0x415ddb;
        },
        XmKFd: function (_0x468356, _0x3fffa6) {
          return _0x468356 / _0x3fffa6;
        },
        uzqiy: _0x1c34aa(0xef),
        afkNz: _0x1c34aa(0x13d),
        fMKlW: _0x1c34aa(0x8c),
      };
    let _0x195811 = Date["now"](),
      _0x18b101 = Math[_0x1c34aa(0x12d)](
        _0xf34904[_0x1c34aa(0x10e)](
          _0xf34904[_0x1c34aa(0x120)](_0x195811, 0x7d0),
          0x190,
        ),
      ),
      _0x566ee4 = Math[_0x1c34aa(0x12d)](((_0x195811 % 0x7d0) * 0x3) / 0x7d0),
      _0x2f7c28 = 0x96 > _0x195811 % 0x12c,
      _0x142d06 = "#a50062",
      _0x370ac7 = _0xf34904["xGPHU"],
      _0x385e16 = _0x1c34aa(0x6e),
      _0x242729 = _0xf34904[_0x1c34aa(0x167)](_0x18b101, 0x2),
      _0x440a28 = _0xf34904[_0x1c34aa(0x120)](_0x195811 / 0x7d0, 0x1),
      _0x545083 =
        _0xf34904[_0x1c34aa(0x10e)](
          Math["sin"](
            _0xf34904[_0x1c34aa(0x178)](_0x195811, 0x7d0) * Math["PI"],
          ),
          0x2,
        ) + 0.5,
      _0x337fe7 = { h: _0xf34904["CsAZO"](0x102, 0x168), s: 0x1, l: 0.84 },
      _0x2850c7 = {
        h: _0xf34904[_0x1c34aa(0x11e)](0x109, 0x168),
        s: 0.69,
        l: 0.47,
      },
      _0xd8d81b = _0xf34904[_0x1c34aa(0x90)],
      _0x225b7a = _0xf34904[_0x1c34aa(0x82)],
      _0x493446 = _0xf34904[_0x1c34aa(0xb7)];
    ((gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0x7e)] = gameDraw["getRainbow"](
      _0x242729 ? _0x370ac7 : _0x385e16,
      _0x242729 ? _0x385e16 : _0x142d06,
      _0xf34904[_0x1c34aa(0x178)](
        _0x242729 ? _0x18b101 : _0xf34904["zMKtF"](_0x18b101, 0x3),
        0x2,
      ),
    )),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0x9c)] = gameDraw[_0x1c34aa(0x162)](
        _0x440a28,
        0.75,
        0.5,
      )),
      (gameDraw["animatedColor"]["trans"] = gameDraw["mixColors"](
        _0x493446,
        _0xf34904[_0x1c34aa(0xda)](0x7d0, _0x195811 % 0xfa0)
          ? _0x225b7a
          : _0xd8d81b,
        Math["max"](
          Math["min"](
            _0xf34904[_0x1c34aa(0x105)](
              0x5,
              Math[_0x1c34aa(0x161)](
                _0xf34904[_0x1c34aa(0x122)](
                  _0xf34904[_0x1c34aa(0xdd)](_0x195811, 0x7d0) / 0x7d0,
                  Math["PI"],
                ),
              ),
            ) - 0x2,
            0x1,
          ),
          0x0,
        ),
      )),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0x8b)] = [
        _0x225b7a,
        _0xd8d81b,
        _0x493446,
        _0xd8d81b,
        _0x225b7a,
      ][_0x18b101]),
      (gameDraw["animatedColor"][_0x1c34aa(0x154)] = gameDraw["hslToRgb"](
        _0x337fe7["h"] +
          _0xf34904["OgBAz"](_0x2850c7["h"] - _0x337fe7["h"], _0x545083),
        _0x337fe7["s"] +
          _0xf34904[_0x1c34aa(0x131)](_0x2850c7["s"], _0x337fe7["s"]) *
            _0x545083,
        _0x337fe7["l"] +
          _0xf34904[_0x1c34aa(0x166)](
            _0x2850c7["l"] - _0x337fe7["l"],
            _0x545083,
          ),
      )),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0xff)] = _0x2f7c28
        ? gameDraw[_0x1c34aa(0xd9)]["blue"]
        : gameDraw["color"][_0x1c34aa(0x103)]),
      (gameDraw[_0x1c34aa(0x17c)]["blue_grey"] = _0x2f7c28
        ? gameDraw[_0x1c34aa(0xd9)][_0x1c34aa(0xbb)]
        : gameDraw[_0x1c34aa(0xd9)][_0x1c34aa(0xf6)]),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0x134)] = _0x2f7c28
        ? gameDraw[_0x1c34aa(0xd9)]["grey"]
        : gameDraw["color"][_0x1c34aa(0xbb)]),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0xbe)] = _0x2f7c28
        ? gameDraw[_0x1c34aa(0xd9)]["red"]
        : gameDraw[_0x1c34aa(0xd9)][_0x1c34aa(0xf6)]),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0x9b)] = _0x2f7c28
        ? gameDraw["color"][_0x1c34aa(0xf6)]
        : gameDraw[_0x1c34aa(0xd9)][_0x1c34aa(0x103)]));
    const _0xb4fece = 0x7d0,
      _0x4c0f40 = _0xf34904[_0x1c34aa(0x178)](
        0x1 -
          Math[_0x1c34aa(0x74)](
            _0xf34904[_0x1c34aa(0x11e)](
              _0xf34904["BwiWR"](_0x195811, _0xb4fece),
              _0xb4fece,
            ) *
              Math["PI"] *
              0x2,
          ),
        0x2,
      ),
      _0x128221 = _0xf34904["XmKFd"](
        0x1 -
          Math[_0x1c34aa(0x74)](
            _0xf34904["LcGfy"](
              _0x195811 % (_0xb4fece * 1.75),
              _0xb4fece * 1.75,
            ) *
              Math["PI"] *
              0x2,
          ),
        0x2,
      );
    ((gameDraw["animatedColor"]["monochrome"] = gameDraw["mixColors"](
      _0x1c34aa(0x6e),
      "#000000",
      _0x4c0f40,
    )),
      (gameDraw[_0x1c34aa(0x17c)][_0x1c34aa(0xd8)] = gameDraw[_0x1c34aa(0xf1)](
        _0xf34904[_0x1c34aa(0x15a)],
        _0x1c34aa(0x91),
        _0x4c0f40,
      )),
      (gameDraw["animatedColor"]["reef"] = gameDraw[_0x1c34aa(0xf1)](
        _0xf34904[_0x1c34aa(0x128)],
        _0xf34904[_0x1c34aa(0xcd)],
        _0x128221,
      )),
      updateCosmicColor(_0x195811));
  },
  animatedColors: {
    0x14: !![],
    flashBlueRed: !![],
    0x15: !![],
    flashBlueGrey: !![],
    flashBlueGray: !![],
    0x16: !![],
    flashGreyBlue: !![],
    flashGrayBlue: !![],
    0x17: !![],
    flashRedGrey: !![],
    flashRedGray: !![],
    0x18: !![],
    flashGreyRed: !![],
    flashGrayRed: !![],
    lesbian: !![],
    0x24: !![],
    rainbow: !![],
    0x25: !![],
    trans: !![],
    trueTrans: !![],
    bi: !![],
    0x2a: !![],
    animatedMagenta: !![],
    0x26: !![],
    monochrome: !![],
    0x2d: !![],
    heavenly: !![],
    0x2e: !![],
    reef: !![],
    0x2f: !![],
    cosmic: !![],
  },
  getColor: (
    _0x33a549,
    _0x6fb65d,
    _0x48ead8,
    _0x3bbdb1,
    _0x3f061d,
    _0x25158d,
  ) => {
    const _0x98b4f4 = _0x12a1f5,
      _0xa43e06 = {
        galLQ: function (_0xf063e6, _0x46fcd4) {
          return _0xf063e6 == _0x46fcd4;
        },
        ruhjt: function (_0x1aa867, _0x5349f1) {
          return _0x1aa867 == _0x5349f1;
        },
        decbA: function (_0xdf1522, _0x3b1064) {
          return _0xdf1522(_0x3b1064);
        },
        mXJrF: function (_0x50bb58, _0x5648da) {
          return _0x50bb58 ?? _0x5648da;
        },
        HpyqS: function (_0x16fa95, _0x14273e) {
          return _0x16fa95 ?? _0x14273e;
        },
        gCSai: _0x98b4f4(0xe7),
        Mylqn: _0x98b4f4(0xc2),
        NQYti: _0x98b4f4(0xaa),
        xGJsE: _0x98b4f4(0x115),
        NOHrt: _0x98b4f4(0x6c),
        aHTmf: _0x98b4f4(0x96),
        Ihjju: _0x98b4f4(0x182),
        koPlN: "pureWhite",
        GSCkW: _0x98b4f4(0x7c),
        yCPmX: _0x98b4f4(0xbb),
        BDJLu: _0x98b4f4(0x148),
        nhMWh: _0x98b4f4(0x103),
        tvVGk: "magenta",
        HFKAp: _0x98b4f4(0xc0),
        aYlPY: _0x98b4f4(0xf0),
        SXHaE: "animatedBlueGrey",
        dNxLy: _0x98b4f4(0xd7),
        uGeIR: _0x98b4f4(0xa1),
        wZYRb: _0x98b4f4(0x7d),
        iRIao: _0x98b4f4(0x125),
        OShTn: _0x98b4f4(0x11b),
        MwhBm: _0x98b4f4(0x6b),
        oSQsH: "flashGreyRed",
        aSSis: _0x98b4f4(0xa0),
        dKHsr: _0x98b4f4(0xa6),
        FSykl: _0x98b4f4(0xb9),
        jcAEU: _0x98b4f4(0x9c),
        eArmI: "rainbow",
        HkqGD: _0x98b4f4(0x8d),
        SMiVl: _0x98b4f4(0x17b),
        UjHGr: "lcyan",
        HTSuG: _0x98b4f4(0x13f),
        LDleW: _0x98b4f4(0xdc),
        FIQok: "softAntiGrid",
        FhiFF: _0x98b4f4(0x11c),
        UKKgN: _0x98b4f4(0x83),
        KnCTe: _0x98b4f4(0x70),
        lVahZ: _0x98b4f4(0xab),
        bXYpp: _0x98b4f4(0xa7),
        pXaoG: _0x98b4f4(0xc7),
        VzAQH: _0x98b4f4(0xb4),
      };
    if (_0xa43e06["galLQ"](_0x33a549, undefined) || _0x33a549 == null)
      return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x7c)];
    if (_0xa43e06[_0x98b4f4(0x12a)](_0x33a549[0x0], "#")) return _0x33a549;
    if (util["isNumeric"](_0x33a549))
      _0x33a549 = _0xa43e06[_0x98b4f4(0x114)](parseInt, _0x33a549);
    if (_0x33a549["gradient"] && _0x6fb65d)
      try {
        const _0x31af84 = _0xa43e06[_0x98b4f4(0xd1)](_0x48ead8, 0x0),
          _0x522d94 = _0xa43e06[_0x98b4f4(0x180)](_0x3bbdb1, 0x0),
          _0x153eb4 = _0x3f061d ?? 0x0,
          _0x5daa53 = _0x25158d ?? 0x0;
        let _0x5beaf2 = _0x6fb65d[_0x98b4f4(0x181)](
          _0x31af84,
          _0x522d94,
          _0x153eb4,
          _0x5daa53,
        );
        for (
          let _0x8882bd = 0x0;
          _0x8882bd < _0x33a549[_0x98b4f4(0xf5)][_0x98b4f4(0x14c)];
          _0x8882bd++
        ) {
          _0x5beaf2[_0x98b4f4(0x81)](
            _0x8882bd,
            gameDraw["getColor"](
              _0x33a549[_0x98b4f4(0xf5)][_0x8882bd][_0x98b4f4(0xd9)],
            ),
          );
        }
        return _0x5beaf2;
      } catch (_0x5f0f67) {
        return gameDraw["color"][_0x98b4f4(0x7c)];
      }
    switch (_0x33a549) {
      case 0x0:
      case _0x98b4f4(0xf3):
      case _0xa43e06[_0x98b4f4(0x8f)]:
        return gameDraw[_0x98b4f4(0xd9)]["teal"];
      case 0x1:
      case _0xa43e06[_0x98b4f4(0x119)]:
      case _0x98b4f4(0x104):
      case _0xa43e06[_0x98b4f4(0x12c)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x10a)];
      case 0x2:
      case _0x98b4f4(0x160):
      case _0xa43e06[_0x98b4f4(0x71)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x115)];
      case 0x3:
      case _0xa43e06["NOHrt"]:
      case _0x98b4f4(0xe1):
        return gameDraw[_0x98b4f4(0xd9)]["yellow"];
      case _0x98b4f4(0xa5):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xa5)];
      case 0x4:
      case "hexagon":
      case "aqua":
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xfb)];
      case 0x5:
      case _0xa43e06[_0x98b4f4(0xd2)]:
      case _0x98b4f4(0xb2):
        return gameDraw["color"][_0x98b4f4(0xb2)];
      case 0x6:
      case _0x98b4f4(0x144):
      case _0x98b4f4(0x151):
      case _0x98b4f4(0x158):
      case _0xa43e06[_0x98b4f4(0x9e)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x95)];
      case 0x7:
      case _0x98b4f4(0x116):
      case _0x98b4f4(0x173):
      case _0x98b4f4(0x107):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x16b)];
      case 0x8:
      case _0xa43e06[_0x98b4f4(0x137)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xa9)];
      case 0x9:
      case _0xa43e06[_0x98b4f4(0x157)]:
        return gameDraw["color"][_0x98b4f4(0x7c)];
      case 0xa:
      case _0xa43e06[_0x98b4f4(0x14b)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xbb)];
      case 0xb:
      case _0xa43e06[_0x98b4f4(0x13b)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x148)];
      case 0xc:
      case _0xa43e06["nhMWh"]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x103)];
      case 0xd:
      case "triangle":
      case _0x98b4f4(0x184):
        return gameDraw[_0x98b4f4(0xd9)]["gold"];
      case 0xe:
      case _0x98b4f4(0x183):
      case _0x98b4f4(0xee):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xee)];
      case 0xf:
      case "pentagon":
      case _0xa43e06[_0x98b4f4(0x12b)]:
        return gameDraw[_0x98b4f4(0xd9)]["magenta"];
      case 0x10:
      case _0x98b4f4(0xf6):
      case _0x98b4f4(0x185):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xf6)];
      case 0x11:
      case _0x98b4f4(0xb5):
      case "darkGrey":
      case _0x98b4f4(0x130):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x175)];
      case 0x12:
      case _0xa43e06[_0x98b4f4(0xcf)]:
        return gameDraw["color"][_0x98b4f4(0xc0)];
      case 0x13:
      case _0xa43e06[_0x98b4f4(0x93)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x98)];
      case 0x14:
      case "animatedBlueRed":
      case _0x98b4f4(0x147):
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0xff)];
      case 0x15:
      case _0xa43e06[_0x98b4f4(0xed)]:
      case _0x98b4f4(0x10b):
      case _0x98b4f4(0x72):
      case _0xa43e06[_0x98b4f4(0xac)]:
        return gameDraw["animatedColor"][_0x98b4f4(0x73)];
      case 0x16:
      case _0xa43e06["uGeIR"]:
      case "animatedGrayBlue":
      case _0xa43e06["wZYRb"]:
      case _0x98b4f4(0x68):
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x134)];
      case 0x17:
      case _0x98b4f4(0x155):
      case _0xa43e06[_0x98b4f4(0x143)]:
      case _0x98b4f4(0x163):
      case _0x98b4f4(0xcc):
        return gameDraw[_0x98b4f4(0x17c)]["red_grey"];
      case 0x18:
      case _0xa43e06[_0x98b4f4(0xb3)]:
      case _0xa43e06[_0x98b4f4(0x156)]:
      case _0xa43e06[_0x98b4f4(0x13c)]:
      case _0xa43e06[_0x98b4f4(0x129)]:
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x9b)];
      case 0x19:
      case _0xa43e06[_0x98b4f4(0x12f)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xa6)];
      case 0x1a:
      case "tangerine":
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x84)];
      case 0x1b:
      case _0xa43e06[_0x98b4f4(0x10f)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xb9)];
      case 0x1c:
      case _0x98b4f4(0x109):
      case _0x98b4f4(0x14e):
        return gameDraw["color"][_0x98b4f4(0x109)];
      case _0x98b4f4(0x7e):
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x7e)];
      case 0x24:
      case _0xa43e06["jcAEU"]:
      case _0xa43e06[_0x98b4f4(0x11a)]:
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x9c)];
      case 0x25:
      case _0xa43e06[_0x98b4f4(0x15e)]:
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x8d)];
      case 0x26:
      case _0x98b4f4(0x141):
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x141)];
      case 0x27:
      case _0x98b4f4(0x113):
        return gameDraw["color"][_0x98b4f4(0x113)];
      case 0x28:
      case _0xa43e06[_0x98b4f4(0x92)]:
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x17b)];
      case 0x29:
      case _0x98b4f4(0x133):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x133)];
      case 0x2b:
      case _0xa43e06[_0x98b4f4(0x139)]:
      case _0xa43e06[_0x98b4f4(0x80)]:
        return gameDraw["color"][_0x98b4f4(0x13f)];
      case 0x2d:
      case _0xa43e06[_0x98b4f4(0x7f)]:
        return gameDraw["color"]["smasher"];
      case "trueTrans":
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x8b)];
      case "bi":
        return gameDraw[_0x98b4f4(0x17c)]["bi"];
      case 0x2a:
      case _0x98b4f4(0x17e):
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x154)];
      case 0x2c:
      case _0xa43e06["FIQok"]:
        return gameDraw[_0x98b4f4(0xd9)]["softAntiGrid"];
      case "heavenly":
      case _0xa43e06[_0x98b4f4(0x164)]:
        return gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0xd8)];
      case 0x2e:
      case _0x98b4f4(0xf9):
      case _0xa43e06[_0x98b4f4(0x150)]:
        return gameDraw["animatedColor"][_0x98b4f4(0xf9)];
      case 0x2f:
      case _0x98b4f4(0x77):
      case _0xa43e06[_0x98b4f4(0xc9)]:
      case _0x98b4f4(0x108):
      case _0x98b4f4(0x121):
        return (
          gameDraw[_0x98b4f4(0x17c)][_0x98b4f4(0x77)] ||
          gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x7c)]
        );
      case 0x1fc9:
      case _0xa43e06[_0x98b4f4(0xd3)]:
      case "notwz":
        return gameDraw["color"]["wither"];
      case 0x44:
      case _0xa43e06[_0x98b4f4(0xf2)]:
      case _0x98b4f4(0xe6):
        return gameDraw["color"]["witherDarkPurple"];
      case 0x45:
      case _0x98b4f4(0xc5):
      case _0x98b4f4(0xf4):
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xf4)];
      case 0x46:
      case _0xa43e06[_0x98b4f4(0x15b)]:
      case "witherLightPurple":
        return gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0xf7)];
      case _0xa43e06["VzAQH"]:
        return config[_0x98b4f4(0x124)][_0x98b4f4(0xeb)]
          ? gameDraw["color"]["lavender"]
          : gameDraw[_0x98b4f4(0xd9)]["white"];
      case _0x98b4f4(0x16e):
        return gameDraw[_0x98b4f4(0xf1)](
          gameDraw["color"][_0x98b4f4(0xc0)],
          gameDraw[_0x98b4f4(0xd9)][_0x98b4f4(0x98)],
          0x1 / 0x3,
        );
    }
  },
  getColorDark: (_0x2f7f33) => {
    const _0x32165c = _0x12a1f5,
      _0x45dbce = {
        mJGZS: "string",
        dtYig: function (_0x4c641f, _0x4038d1) {
          return _0x4c641f !== _0x4038d1;
        },
      };
    let _0x2f161f = config["graphical"][_0x32165c(0x187)]
      ? gameDraw[_0x32165c(0xd9)]["white"]
      : gameDraw[_0x32165c(0xd9)][_0x32165c(0x7c)];
    if (config[_0x32165c(0x124)][_0x32165c(0xc6)]) return _0x2f161f;
    if (
      typeof _0x2f7f33 !== "string" ||
      !_0x2f7f33[_0x32165c(0x17d)]("#") ||
      _0x2f7f33[_0x32165c(0x14c)] !== 0x7
    ) {
      _0x2f7f33 = gameDraw[_0x32165c(0x85)](_0x2f7f33);
      if (
        typeof _0x2f7f33 !== _0x45dbce[_0x32165c(0xb6)] ||
        !_0x2f7f33[_0x32165c(0x17d)]("#") ||
        _0x45dbce[_0x32165c(0x106)](_0x2f7f33[_0x32165c(0x14c)], 0x7)
      )
        return "#000000";
    }
    return gameDraw[_0x32165c(0xf1)](
      _0x2f7f33,
      _0x2f161f,
      gameDraw[_0x32165c(0xd9)][_0x32165c(0x16e)],
    );
  },
  getBorderColor: (_0x234700) => {
    const _0x48dd21 = _0x12a1f5,
      _0x3ff48e = {
        pTQEc: function (_0x2c8596, _0x58e76e) {
          return _0x2c8596 !== _0x58e76e;
        },
        lJLKj: function (_0x5bdc62, _0x37aeb8) {
          return _0x5bdc62 !== _0x37aeb8;
        },
        aJcKH: function (_0x819c9e, _0x280cc7) {
          return _0x819c9e !== _0x280cc7;
        },
        QCmnY: _0x48dd21(0x123),
      };
    if (
      _0x3ff48e[_0x48dd21(0x118)](typeof _0x234700, _0x48dd21(0xea)) ||
      !_0x234700["startsWith"]("#") ||
      _0x3ff48e[_0x48dd21(0xe0)](_0x234700[_0x48dd21(0x14c)], 0x7)
    ) {
      _0x234700 = gameDraw[_0x48dd21(0x85)](_0x234700);
      if (
        _0x3ff48e[_0x48dd21(0x149)](typeof _0x234700, _0x48dd21(0xea)) ||
        !_0x234700[_0x48dd21(0x17d)]("#") ||
        _0x3ff48e[_0x48dd21(0xe0)](_0x234700[_0x48dd21(0x14c)], 0x7)
      )
        return _0x3ff48e[_0x48dd21(0x97)];
    }
    return gameDraw[_0x48dd21(0x165)](_0x234700);
  },
  setColor: (_0x2fde7c, _0x2dfd86) => {
    const _0x640846 = _0x12a1f5;
    config[_0x640846(0x124)]["neon"]
      ? ((_0x2fde7c["fillStyle"] = gameDraw["getColorDark"](_0x2dfd86)),
        (_0x2fde7c[_0x640846(0x171)] = _0x2dfd86))
      : ((_0x2fde7c[_0x640846(0x126)] = _0x2dfd86),
        (_0x2fde7c["strokeStyle"] = gameDraw[_0x640846(0x165)](_0x2dfd86)));
  },
};
export { gameDraw };

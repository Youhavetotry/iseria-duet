(function () {
  var SELF_BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^\/?#]+([?#].*)?$/, "") : "https://cdn.jsdelivr.net/gh/Youhavetotry/iseria-duet@main/";
  })();
  var BEAST_BASE = "https://cdn.jsdelivr.net/gh/ayunsama/iseria-avatars@main/beasts/";
  var CUSTOM_BEAST_BASE = SELF_BASE + "beasts/";
  var BEAST_BOSSES = [
    ["jun_shen_core.jpg", "軍神核心", "军神核心"],
    ["yuan_shi_mu_ti.jpg", "淵蝕母體", "渊蚀母体"],
    ["duan_lie_mai_dong.jpg", "斷裂的脈動", "断裂的脉动"],
    ["dian_zhong_shu.jpg", "殿中樞管理核心", "殿中枢管理核心", "殿中樞", "殿中枢"],
    ["zhong_li_ju_he.jpg", "重力聚合體", "重力聚合体"],
    ["chen_zhong_zhi_ling.jpg", "沉鐘之靈", "沉钟之灵"],
    ["shou_ling_sheng_tu.jpg", "守陵聖徒殘響", "守陵圣徒残响", "守陵聖徒", "守陵圣徒"],
    ["dang_an_zhu_guan.jpg", "檔案主管", "档案主管"],
    ["wu_guang_dao_ying.jpg", "無光倒影之噬", "无光倒影之噬", "倒影之噬"],
    ["mu_ying.jpg", "艾爾洛維安的暮影", "艾尔洛维安的暮影", "暮影"],
    ["shuang_xue_jiu_tou.jpg", "霜血九頭蛇", "霜血九头蛇", "九頭蛇", "九头蛇"],
    ["a_zi_tai_la.jpg", "阿茲·泰拉", "阿兹·泰拉", "阿茲泰拉", "阿兹泰拉"],
    ["shi_jia.jpg", "蝕甲", "蚀甲"],
    ["wu_hao.jpg", "霧嚎", "雾嚎"],
    ["xiu_long.jpg", "朽龍", "朽龙"],
    ["zhen_di_yu_she.jpg", "震地羽蛇"],
    ["chi_yan_tian_xing.jpg", "赤岩天星"],
    ["yuan_xue_gu_shu.jpg", "源血古樹", "源血古树"],
    ["yuan_ni_tun_shi.jpg", "淵泥吞噬者", "渊泥吞噬者"]
  ];
  var CUSTOM_BEAST_AVATARS = [
    ["crocodile.jpg", "鱷", "鳄", "鰐"],
    ["bat.jpg", "蝠"],
    ["marten.jpg", "夜貂", "貂", "鼬", "狐"],
    ["turtle.jpg", "龜", "龟", "石殼獸", "石壳兽", "巨蟹", "甲殼獸", "甲壳兽"],
    ["golem.jpg", "魔像", "構裝", "构装", "傀儡", "石像", "守衛機", "守卫机"],
    ["plant.jpg", "食人花", "樹精", "树精", "絞藤", "绞藤", "魔花", "樹魔", "树魔"]
  ];
  var BEAST_GENERIC = [
    ["direwolf.jpg", "魔狼", "恐狼", "影狼", "血狼"],
    ["wolf.jpg", "狼"],
    ["bear.jpg", "熊"],
    ["tiger.jpg", "虎"],
    ["leopard.jpg", "豹"],
    ["boar.jpg", "野豬", "野猪", "獠豬", "獠猪", "豕"],
    ["serpent.jpg", "巨蛇", "大蛇", "蛇"],
    ["centipede.jpg", "蜈蚣", "百足"],
    ["spider.jpg", "蜘蛛", "蛛"],
    ["lizard.jpg", "蜥"],
    ["eagle.jpg", "鷹", "鹰", "隼", "鷲", "鹫"],
    ["goblin.jpg", "哥布林", "地精"],
    ["skeleton.jpg", "骷髏", "骷髅", "骸骨", "白骨"],
    ["undead.jpg", "亡靈", "亡灵", "亡魂", "屍妖", "尸妖"],
    ["ghost.jpg", "幽靈", "幽灵", "幽魂", "怨靈", "怨灵", "鬼魂"],
    ["slime.jpg", "史萊姆", "史莱姆", "軟泥", "软泥", "黏液怪", "粘液怪"]
  ];

  var TYPE_META = [
    [/符文/, "#3a5a4a", "✳"],
    [/塑能|純能|纯能|力場|力场/, "#4a3a6a", "✹"],
    [/死靈|死灵|屍術|尸术|靈術|灵术|亡靈|亡灵/, "#5a3a4a", "💀"],
    [/召喚|召唤/, "#4a3a6a", "✶"],
    [/暗能|暗影/, "#3a2a3a", "🌑"],
    [/火|焰|炎|爆燃/, "#c0392b", "🔥"],
    [/水|潮/, "#1f5fa8", "💧"],
    [/風|风|氣流|气流/, "#2e8b74", "🌪"],
    [/雷|電|电/, "#c9a227", "⚡"],
    [/冰|寒|霜/, "#4a7ea8", "❄"],
    [/土|岩|石/, "#9a7a3a", "⛰"],
    [/神術|神术|聖光|圣光/, "#b8892a", "☀"],
    [/武技|近戰|近战|物理|劈|斬|斩|刺/, "#9a3b2a", "⚔"],
    [/戰技|战技/, "#a06020", "⚒"],
    [/鍛造|锻造/, "#8a4a1a", "🔨"],
    [/煉金|炼金/, "#2f6a4a", "⚗"],
    [/工藝|工艺/, "#7a5a2a", "🛠"],
    [/魔法|奧術|奥术/, "#2a4a8a", "✧"]
  ];

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hexAlpha(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  function parseTagPairs(raw) {
    var out = [];
    var s = String(raw || "");
    var i = 0;
    while (i < s.length) {
      var start = s.indexOf("[", i);
      if (start === -1) break;
      var pipe = s.indexOf("|", start + 1);
      if (pipe === -1) break;
      var closeNext = s.indexOf("]", start + 1);
      if (closeNext !== -1 && closeNext < pipe) {
        i = closeNext + 1;
        continue;
      }
      var depth = 1;
      var j = pipe + 1;
      while (j < s.length && depth > 0) {
        var ch = s.charAt(j);
        if (ch === "[") depth++;
        else if (ch === "]") depth--;
        j++;
      }
      if (depth !== 0) break;
      var k = s.slice(start + 1, pipe).trim();
      var body = s.slice(pipe + 1, j - 1);
      var parts = body.split("|").map(function (x) { return x.trim(); });
      out.push({ k: k, v: parts.join("|"), parts: parts });
      i = j;
    }
    return out;
  }

  function hasKey(k, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (k === keys[i]) return true;
    }
    return false;
  }

  function firstVal(entries, keys) {
    for (var i = 0; i < entries.length; i++) {
      if (hasKey(entries[i].k, keys)) return entries[i].v;
    }
    return "";
  }

  function allEntries(entries, keys) {
    var out = [];
    for (var i = 0; i < entries.length; i++) {
      if (hasKey(entries[i].k, keys)) out.push(entries[i]);
    }
    return out;
  }

  function matchAvatarList(hay, list, base) {
    for (var i = 0; i < list.length; i++) {
      var row = list[i];
      for (var j = 1; j < row.length; j++) {
        if (hay.indexOf(row[j]) !== -1) return base + row[0];
      }
    }
    return "";
  }

  function resolveBeastAvatar(name, race, explicitUrl) {
    if (explicitUrl && /^https?:\/\//i.test(explicitUrl)) return explicitUrl;
    var hay = (name || "") + " " + (race || "");
    return matchAvatarList(hay, BEAST_BOSSES, BEAST_BASE) ||
      matchAvatarList(hay, CUSTOM_BEAST_AVATARS, CUSTOM_BEAST_BASE) ||
      matchAvatarList(hay, BEAST_GENERIC, BEAST_BASE);
  }

  function getTypeMeta(text) {
    var t = text || "";
    for (var i = 0; i < TYPE_META.length; i++) {
      if (TYPE_META[i][0].test(t)) {
        return { c: TYPE_META[i][1], i: TYPE_META[i][2] };
      }
    }
    return { c: "#4a3a6a", i: "✦" };
  }

  function mapRarityClass(label) {
    var t = label || "";
    if (/唯一/.test(t)) return "yg-r-unique";
    if (/神話|神话|^S$/i.test(t)) return "yg-r-myth";
    if (/傳說|传说|^A$/i.test(t)) return "yg-r-legend";
    if (/史詩|史诗|^B$/i.test(t)) return "yg-r-epic";
    if (/稀有|^C$|^D$/i.test(t)) return "yg-r-rare";
    if (/精良|^E$/i.test(t)) return "yg-r-fine";
    return "yg-r-common";
  }

  function mapEnemyRankClass(rank) {
    var t = rank || "";
    if (/神話|神话|傳說|传说/.test(t)) return "rk-legend";
    if (/史詩|史诗/.test(t)) return "rk-epic";
    if (/精英/.test(t)) return "rk-elite";
    if (/普通/.test(t)) return "rk-common";
    return "";
  }

  function parseHp(hpStr) {
    var s = String(hpStr || "").trim();
    var m = s.match(/(\d+)\s*\/\s*(\d+)/);
    if (m) {
      var cur = parseInt(m[1], 10);
      var max = Math.max(1, parseInt(m[2], 10));
      return { cur: cur, max: max, pct: Math.max(0, Math.min(100, (cur / max) * 100)), text: cur + " / " + max };
    }
    var n = s.match(/\d+/);
    if (n) return { cur: +n[0], max: +n[0], pct: 100, text: n[0] + " / " + n[0] };
    return { cur: 0, max: 0, pct: 0, text: s || "—" };
  }

  function buildEnemyHtml(raw) {
    var e = parseTagPairs(raw);
    if (!e.length) return "";
    var name = firstVal(e, ["名稱", "名称"]) || "未知敵人";
    var url = resolveBeastAvatar(name, firstVal(e, ["種族", "种族"]), firstVal(e, ["圖鏈", "图链"]));
    var kind = firstVal(e, ["種類", "种类"]);
    var race = firstVal(e, ["種族", "种族"]);
    var lv = firstVal(e, ["等級", "等级"]);
    var rank = firstVal(e, ["位階", "位阶", "等階", "等阶"]) || "普通";
    var count = firstVal(e, ["個體", "个体"]);
    var unitHp = firstVal(e, ["個體生命", "个体生命"]);
    var wisdom = firstVal(e, ["智慧", "特徵", "特征"]);
    var isSwarm = !!(firstVal(e, ["集群", "群體", "群体"]) || count || /集群/.test(rank));

    var subParts = [];
    if (kind) subParts.push(kind);
    if (race) subParts.push(race);
    if (isSwarm && count) {
      var cntNum = count.split("/")[0].trim();
      subParts.push("×" + cntNum.replace(/體|体/g, "") + "體");
    } else if (lv) {
      subParts.push(/^Lv/i.test(lv) ? lv : "Lv." + lv);
    }
    if (wisdom) subParts.push(wisdom);

    var hpRaw = firstVal(e, ["HP", "血量", "集群HP"]);
    var hp = parseHp(hpRaw);
    var ac = firstVal(e, ["防禦值", "防御值", "AC"]) || "—";
    var spd = firstVal(e, ["速度"]) || "30尺";
    var init = firstVal(e, ["先攻"]) || "+0";
    var tier = firstVal(e, ["階級", "阶级", "等階", "等阶"]) || rank.replace(/\s*集群/, "");

    var html = '<div class="ye-panel' + (isSwarm ? " ye-swarm" : "") + '"><div class="ye-border"><div class="ye-inner">';
    html += '<span class="ye-c tl"></span><span class="ye-c tr"></span><span class="ye-c bl"></span><span class="ye-c br"></span>';
    html += '<div class="ye-hd">';
    if (url) {
      html += '<img class="ye-ava" src="' + escHtml(url) + '" alt="' + escHtml(name) + '">';
    } else {
      html += '<div class="ye-ava" style="display:flex;align-items:center;justify-content:center;color:#e7cfa0;font-size:1.4rem;">⚔</div>';
    }
    html += '<div class="ye-name">' + escHtml(name) + '</div>';
    if (subParts.length) html += '<div class="ye-sub">' + escHtml(subParts.join("・")) + '</div>';
    html += '<span class="ye-rank ' + mapEnemyRankClass(rank) + '">' + escHtml(rank) + '</span>';
    html += '</div>';
    html += '<div class="ye-div">— ✦ —</div>';

    html += '<div class="ye-hp-row"><span class="ye-hp-lbl">❤ ' + (isSwarm ? "集群HP" : "HP") + '</span><span class="ye-hp-val">' + escHtml(hp.text) + '</span></div>';
    html += '<div class="ye-hpbar"><div class="ye-hpfill" style="width:' + hp.pct.toFixed(1) + '%"></div></div>';

    var tagRaw = firstVal(e, ["標籤", "标签", "特性標籤", "特性标签"]);
    if (tagRaw) {
      var tags = tagRaw.split(/[,，、/]/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (tags.length) {
        html += '<div class="ye-tags">';
        for (var ti = 0; ti < tags.length; ti++) {
          var isRed = /脆弱|弱點|弱点|畏|易傷|易伤|潰|溃/.test(tags[ti]);
          html += '<span class="ye-tag' + (isRed ? "" : " blue") + '">' + escHtml(tags[ti]) + '</span>';
        }
        html += '</div>';
      }
    }

    if (isSwarm) {
      html += '<div class="ye-grid3">' +
        '<div class="ye-box"><div class="ye-bk">個體</div><div class="ye-bv">' + escHtml(count || "—") + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">個體生命</div><div class="ye-bv">' + escHtml(unitHp || "—") + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">防禦值</div><div class="ye-bv">' + escHtml(ac) + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">速度</div><div class="ye-bv">' + escHtml(spd) + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">先攻</div><div class="ye-bv">' + escHtml(init) + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">等階</div><div class="ye-bv">' + escHtml(tier) + '</div></div>' +
        '</div>';
    } else {
      html += '<div class="ye-grid3">' +
        '<div class="ye-box"><div class="ye-bk">防禦值</div><div class="ye-bv">' + escHtml(ac) + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">速度</div><div class="ye-bv">' + escHtml(spd) + '</div></div>' +
        '<div class="ye-box"><div class="ye-bk">先攻</div><div class="ye-bv">' + escHtml(init) + '</div></div>' +
        '</div>';
    }

    var statRaw = firstVal(e, ["屬性", "属性"]);
    if (statRaw) {
      var stItems = statRaw.split(/[,，、;；]/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (stItems.length) {
        html += '<div class="ye-sec">◆ 屬性修正</div><div class="ye-stats6">';
        for (var si = 0; si < stItems.length; si++) {
          var sm = stItems[si].match(/^([^\s+\-\d]+)[\s:：]*([+\-]?\d+.*)$/);
          var sk = sm ? sm[1] : stItems[si];
          var sv = sm ? sm[2] : "";
          html += '<div class="ye-st"><div class="ye-sk">' + escHtml(sk) + '</div><div class="ye-sv">' + escHtml(sv) + '</div></div>';
        }
        html += '</div>';
      }
    }

    var atks = allEntries(e, ["攻擊", "攻击"]);
    if (atks.length) {
      html += '<div class="ye-sec">◆ ' + (isSwarm ? "集群攻擊" : "攻擊方式") + '</div>';
      for (var ai = 0; ai < atks.length; ai++) {
        var ap = atks[ai].parts;
        var aName = ap[0] || "";
        var aType = ap[1] || "";
        var aHit = ap[2] || "";
        var aDmg = ap[3] || "";
        var aFx = ap.slice(4).join("｜");
        html += '<div class="ye-atk"><div class="ye-atk-hd"><span class="ye-atk-nm">' + escHtml(aName) + '</span>' +
          (aType ? '<span class="ye-atk-tp">' + escHtml(aType) + '</span>' : '') + '</div>';
        if (aHit || aDmg) {
          html += '<div class="ye-atk-mt">' +
            (aHit ? '<span>命中 <b>' + escHtml(aHit) + '</b></span>' : '') +
            (aDmg ? '<span>傷害 <b>' + escHtml(aDmg) + '</b></span>' : '') + '</div>';
        }
        if (aFx) html += '<div class="ye-atk-fx">' + escHtml(aFx) + '</div>';
        html += '</div>';
      }
    }

    var tacs = allEntries(e, ["戰術", "战术"]);
    if (tacs.length) {
      html += '<div class="ye-sec">◆ 戰術</div>';
      for (var ci = 0; ci < tacs.length; ci++) {
        var tp = tacs[ci].parts;
        html += '<div class="ye-abil"><div class="ye-abil-nm">🛡 ' + escHtml(tp[0] || "戰術") + '</div>' +
          (tp.length > 1 ? '<div class="ye-abil-ds">' + escHtml(tp.slice(1).join("｜")) + '</div>' : '') + '</div>';
      }
    }

    var abils = allEntries(e, ["能力", "特殊能力"]);
    if (abils.length) {
      html += '<div class="ye-sec">◆ 特殊能力</div>';
      for (var bi = 0; bi < abils.length; bi++) {
        var bp = abils[bi].parts;
        html += '<div class="ye-abil"><div class="ye-abil-nm">✦ ' + escHtml(bp[0] || "能力") + '</div>' +
          (bp.length > 1 ? '<div class="ye-abil-ds">' + escHtml(bp.slice(1).join("｜")) + '</div>' : '') + '</div>';
      }
    }

    var wk = firstVal(e, ["弱點", "弱点"]);
    var rs = firstVal(e, ["抗性"]);
    if (wk || rs) {
      html += '<div class="ye-sec">◆ 弱點與抗性</div><div class="ye-pills">';
      if (wk) html += '<div class="ye-pill wk"><b>弱點：</b>' + escHtml(wk) + '</div>';
      if (rs) html += '<div class="ye-pill rs"><b>抗性：</b>' + escHtml(rs) + '</div>';
      html += '</div>';
    }

    var loot = allEntries(e, ["戰利品", "战利品"]);
    if (loot.length) {
      html += '<div class="ye-sec">◆ 戰利品</div><div class="ye-loot">';
      for (var li = 0; li < loot.length; li++) {
        var lp = loot[li].parts;
        html += '<div class="ye-lr"><span>' + escHtml(lp[0] || "") + '</span>' +
          (lp[1] ? '<span class="ye-lp">' + escHtml(lp[1]) + '</span>' : '') + '</div>';
      }
      html += '</div>';
    }

    var mechs = allEntries(e, ["機制", "机制"]);
    if (mechs.length) {
      html += '<div class="ye-sec">⚠ 機制</div>';
      for (var mi = 0; mi < mechs.length; mi++) {
        var mp = mechs[mi].parts;
        html += '<div class="ye-mech"><div class="ye-mech-t">⚡ ' + escHtml(mp.length > 1 ? mp[0] : "特殊機制") + '</div>' +
          '<div class="ye-mech-d">' + escHtml(mp.length > 1 ? mp.slice(1).join("｜") : mp[0]) + '</div></div>';
      }
    }

    var st = firstVal(e, ["狀態", "状态"]);
    if (st) {
      html += '<div class="ye-status"><div class="ye-status-t">⚠ 狀態效果</div><div class="ye-status-d">' + escHtml(st) + '</div></div>';
    }

    var exp = firstVal(e, ["EXP", "經驗", "经验"]);
    var desc = firstVal(e, ["描述"]);
    if (exp || desc) {
      html += '<div class="ye-foot">' +
        '<span class="ye-exp">' + (exp ? "✧ " + escHtml(/EXP/i.test(exp) ? exp : exp + " EXP") : "") + '</span>' +
        '<span class="ye-desc">' + escHtml(desc) + '</span></div>';
    }

    html += '</div></div></div>';
    return html;
  }

  function buildBattleHtml(raw) {
    var e = parseTagPairs(raw);
    if (!e.length) return "";
    var sub = firstVal(e, ["副標", "副标"]) || "聖光曆・阿爾比恩王國・冒險者公會筆錄";
    var title = firstVal(e, ["標題", "标题", "招式"]) || "戰鬥結算";
    var type = firstVal(e, ["類型", "类型"]) || "";
    var meta = getTypeMeta(type + " " + title);

    var actor = firstVal(e, ["角色", "攻擊者", "攻击者"]);
    var target = firstVal(e, ["目標", "目标"]);
    var action = firstVal(e, ["動作", "动作"]);
    var part = firstVal(e, ["瞄準部位", "瞄准部位", "部位"]);
    var terrain = firstVal(e, ["地形修正", "修正"]);
    var cost = firstVal(e, ["資源消耗", "资源消耗", "消耗"]);
    var src = firstVal(e, ["來源", "来源"]);
    var rollTxt = firstVal(e, ["擲骰", "掷骰"]);
    var resultTxt = firstVal(e, ["判定結果", "判定结果", "判定"]);
    var dmgCalc = firstVal(e, ["傷害計算", "伤害计算", "傷害", "伤害"]);
    var wr = firstVal(e, ["弱點抗性", "弱点抗性", "弱點", "弱点"]);
    var finalDmg = firstVal(e, ["最終傷害", "最终伤害"]);
    var stateChg = firstVal(e, ["狀態變更", "状态变更"]);
    var addSt = firstVal(e, ["附加狀態", "附加状态"]);
    var resLeft = firstVal(e, ["資源剩餘", "资源剩余"]);
    var nextTurn = firstVal(e, ["下一回合"]);

    var boxStyle = "--yb-c:" + meta.c + ";border-left-color:" + meta.c + ";";
    var titleStyle = "border-color:" + meta.c + ";color:" + meta.c + ";background:" + hexAlpha(meta.c, 0.09) + ";";

    var html = '<div class="yb-frame"><div class="yb-rod"></div><div class="yb-scroll">';
    html += '<div class="yb-hd"><div class="yb-hd-deco">❦ — — — ✦ — — — ❦</div>' +
      '<div class="yb-hd-t">戰鬥記錄</div>' +
      '<div class="yb-hd-sub">' + escHtml(sub) + '</div></div>';
    html += '<div class="yb-box" style="' + boxStyle + '">';
    html += '<div class="yb-banner"><span class="yb-title" style="' + titleStyle + '">' + meta.i + ' ' + escHtml(title) + ' ' + meta.i + '</span></div>';

    if (actor || target || action) {
      html += '<div class="yb-row">' +
        (actor ? '<span class="yb-kv"><span class="yb-k">⚔ 角色：</span><span class="yb-chip">' + escHtml(actor) + '</span></span>' : '') +
        (target ? '<span class="yb-kv"><span class="yb-k">目標：</span><span class="yb-chip">' + escHtml(target) + '</span></span>' : '') +
        (action ? '<span class="yb-kv"><span class="yb-k">動作：</span><span class="yb-chip act">' + escHtml(action) + '</span></span>' : '') +
        '</div>';
    }
    if (type || part || terrain) {
      html += '<div class="yb-row">' +
        (type ? '<span class="yb-kv"><span class="yb-k">類型：</span><span class="yb-chip tp" style="' + titleStyle + '">' + meta.i + ' ' + escHtml(type) + '</span></span>' : '') +
        (part ? '<span class="yb-kv"><span class="yb-k">瞄準部位：</span><span class="yb-chip">' + escHtml(part) + '</span></span>' : '') +
        (terrain ? '<span class="yb-kv"><span class="yb-k">地形修正：</span><span class="yb-chip">' + escHtml(terrain) + '</span></span>' : '') +
        '</div>';
    }
    if (cost || src) {
      html += '<div class="yb-row">' +
        (cost ? '<span class="yb-kv"><span class="yb-k">資源消耗：</span><span class="yb-chip cost">' + escHtml(cost) + '</span></span>' : '') +
        (src ? '<span class="yb-kv"><span class="yb-k">來源：</span><span class="yb-chip">' + escHtml(src) + '</span></span>' : '') +
        '</div>';
    }

    if (rollTxt) html += '<div class="yb-calc" style="border-left-color:' + meta.c + '">擲骰：' + escHtml(rollTxt) + '</div>';
    if (resultTxt) html += '<div class="yb-calc" style="border-left-color:' + meta.c + '">判定結果：' + escHtml(resultTxt) + '</div>';
    if (dmgCalc) html += '<div class="yb-calc" style="border-left-color:' + meta.c + '">傷害計算：' + escHtml(dmgCalc) + '</div>';

    if (wr || finalDmg) {
      html += '<div class="yb-row">' +
        (wr ? '<span class="yb-kv"><span class="yb-k">弱點/抗性：</span><span class="yb-chip">' + escHtml(wr) + '</span></span>' : '') +
        (finalDmg ? '<span class="yb-kv"><span class="yb-k">最終傷害：</span><span class="yb-chip dmg">' + escHtml(finalDmg) + '</span></span>' : '') +
        '</div>';
    }
    if (stateChg || addSt) {
      html += '<div class="yb-row">' +
        (stateChg ? '<span class="yb-kv"><span class="yb-k">狀態變更：</span><span class="yb-chip">' + escHtml(stateChg) + '</span></span>' : '') +
        (addSt ? '<span class="yb-kv"><span class="yb-k">附加狀態：</span><span class="yb-chip">' + escHtml(addSt) + '</span></span>' : '') +
        '</div>';
    }
    if (resLeft) {
      html += '<div class="yb-res"><span class="yb-k">資源剩餘：</span><span class="yb-chip cost">' + escHtml(resLeft) + '</span></div>';
    }
    if (nextTurn) {
      html += '<div class="yb-next">⏭ 下一回合 → ' + escHtml(nextTurn) + '</div>';
    }

    html += '</div>';
    html += '<div class="yb-ft"><span>— ✦ — 記錄至此・冒險者公會 — ✦ —</span><span class="yb-seal">印</span></div>';
    html += '</div><div class="yb-rod"></div></div>';
    return html;
  }

  function buildItemHtml(raw) {
    var e = parseTagPairs(raw);
    if (!e.length) return "";
    var name = firstVal(e, ["名稱", "名称"]) || "未命名物品";
    var rarity = firstVal(e, ["品階", "品阶", "稀有度"]) || "普通";
    var icon = firstVal(e, ["圖標", "图标"]) || "◇";
    var cat = firstVal(e, ["類別", "类别"]);
    var src = firstVal(e, ["來源", "来源"]);
    var sub = firstVal(e, ["副標", "副标"]) || [cat, src].filter(Boolean).join("・");
    var price = firstVal(e, ["價格", "价格", "價值", "价值"]);
    var stack = firstVal(e, ["堆疊", "堆叠", "備註", "备注"]);
    var desc = firstVal(e, ["描述"]);

    var reserved = ["名稱", "名称", "品階", "品阶", "稀有度", "圖標", "图标", "類別", "类别", "來源", "来源", "副標", "副标", "價格", "价格", "價值", "价值", "堆疊", "堆叠", "備註", "备注", "描述"];
    var rows = [];
    for (var i = 0; i < e.length; i++) {
      var en = e[i];
      if (hasKey(en.k, ["屬性", "属性"])) {
        if (en.parts.length >= 2) rows.push([en.parts[0], en.parts.slice(1).join("｜")]);
      } else if (!hasKey(en.k, reserved)) {
        rows.push([en.k, en.v]);
      }
    }

    var html = '<div class="yg-card ' + mapRarityClass(rarity) + '"><div class="yg-crown"></div><div class="yg-body">';
    html += '<div class="yg-hd">' +
      '<div class="yg-emblem">' + escHtml(icon) + '</div>' +
      '<div class="yg-hinfo"><div class="yg-title">' + escHtml(name) + '</div>' +
      (sub ? '<div class="yg-sub">' + escHtml(sub) + '</div>' : '') + '</div>' +
      '<div class="yg-badge-wrap"><span class="yg-spark">✦</span><span class="yg-badge">' + escHtml(rarity) + '</span></div>' +
      '</div>';
    html += '<div class="yg-div"></div>';

    if (rows.length) {
      html += '<div class="yg-rows">';
      for (var ri = 0; ri < rows.length; ri++) {
        html += '<div class="yg-row"><span class="yg-rk">' + escHtml(rows[ri][0]) + '</span><span class="yg-rv">' + escHtml(rows[ri][1]) + '</span></div>';
      }
      html += '</div>';
    }

    if (price || stack) {
      html += '<div class="yg-pricebar">' +
        '<span class="yg-price">' + (price ? "❖ " + escHtml(price) : "") + '</span>' +
        '<span class="yg-stack">' + escHtml(stack) + '</span></div>';
    }
    if (desc) {
      html += '<div class="yg-quote">' + escHtml(desc) + '</div>';
    }
    html += '</div></div>';
    return html;
  }

  function buildQuestHtml(raw) {
    var e = parseTagPairs(raw);
    if (!e.length) return "";
    var name = firstVal(e, ["名稱", "名称", "標題", "标题"]) || "未命名委託";
    var rank = (firstVal(e, ["等級", "等级", "階級", "阶级"]) || "D").replace(/級|级/g, "").trim();
    var qType = firstVal(e, ["類型", "类型"]);
    var issuer = firstVal(e, ["發布方", "发布方", "發佈方", "來源", "来源"]);
    var sub = firstVal(e, ["副標", "副标"]) || [qType, issuer].filter(Boolean).join("・");
    var status = firstVal(e, ["狀態", "状态"]) || "進行中";
    var gold = firstVal(e, ["金錢", "金钱", "賞金", "赏金", "報酬", "报酬"]);
    var exp = firstVal(e, ["經驗值", "经验值", "經驗", "经验", "EXP"]);
    var extra = firstVal(e, ["額外", "额外", "額外報酬", "额外报酬"]);
    var objs = allEntries(e, ["目標", "目标"]);
    var note = firstVal(e, ["備註", "备注", "註記", "注记"]);
    var qid = firstVal(e, ["編號", "编号"]);
    var deadline = firstVal(e, ["期限", "時限", "时限"]);

    var html = '<div class="yg-card yg-quest ' + mapRarityClass(rank) + '"><div class="yg-crown"></div><div class="yg-body">';
    html += '<div class="yg-hd">' +
      '<div class="yg-emblem">' + escHtml(rank) + '</div>' +
      '<div class="yg-hinfo"><div class="yg-title">' + escHtml(name) + '</div>' +
      (sub ? '<div class="yg-sub">' + escHtml(sub) + '</div>' : '') + '</div>' +
      '<div class="yg-badge-wrap"><span class="yg-spark">✦</span><span class="yg-badge">' + escHtml(status) + '</span></div>' +
      '</div>';
    html += '<div class="yg-div"></div>';

    if (gold || exp || extra) {
      html += '<div class="yg-sec">✦ 懸賞報酬 ✦</div><div class="yg-rows">';
      if (gold) html += '<div class="yg-row"><span class="yg-rk">金錢</span><span class="yg-rv">' + escHtml(gold) + '</span></div>';
      if (exp) html += '<div class="yg-row"><span class="yg-rk">經驗值</span><span class="yg-rv">' + escHtml(exp) + '</span></div>';
      if (extra) html += '<div class="yg-row"><span class="yg-rk">額外</span><span class="yg-rv">' + escHtml(extra) + '</span></div>';
      html += '</div>';
    }

    if (objs.length) {
      html += '<div class="yg-sec">✦ 委託目標 ✦</div><div class="yg-objs">';
      for (var oi = 0; oi < objs.length; oi++) {
        var txt = objs[oi].v;
        var done = /^\s*\[?(已完成|完成)\]?/.test(txt);
        html += '<div class="yg-obj' + (done ? " done" : "") + '"><span class="yg-obj-mk">' + (done ? "◆" : "◇") + '</span><span>' + escHtml(txt) + '</span></div>';
      }
      html += '</div>';
    }

    if (note) {
      html += '<div class="yg-sec">✦ 委託備註 ✦</div><div class="yg-note">' + escHtml(note) + '</div>';
    }

    if (qid || deadline) {
      html += '<div class="yg-qfoot">' +
        '<span>' + (qid ? "編號：" + escHtml(qid) : "") + '</span>' +
        '<span>' + (deadline ? "期限：" + escHtml(deadline) : "") + '</span></div>';
    }
    html += '</div></div>';
    return html;
  }

  function renderCards(selector, builder, afterFn) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.getAttribute("data-rendered")) continue;
      var raw = el.textContent || "";
      var html = builder(raw);
      if (html) {
        el.innerHTML = html;
        el.setAttribute("data-rendered", "1");
        if (afterFn) afterFn(el);
      }
    }
  }

  function renderAllCards() {
    renderCards(".ys .ys-enemy", buildEnemyHtml, function (el) {
      var img = el.querySelector("img.ye-ava");
      if (img) {
        img.onerror = function () {
          var fb = document.createElement("div");
          fb.className = "ye-ava";
          fb.style.cssText = "display:flex;align-items:center;justify-content:center;color:#e7cfa0;font-size:1.4rem;";
          fb.textContent = "⚔";
          if (img.parentNode) img.parentNode.replaceChild(fb, img);
        };
      }
    });
    renderCards(".ys .ys-battle", buildBattleHtml);
    renderCards(".ys .ys-item", buildItemHtml);
    renderCards(".ys .ys-quest", buildQuestHtml);
  }

  function init() {
    renderAllCards();
    var t = document.getElementById("ot");
    var bs = document.querySelectorAll(".ys .ob");
    function go(x, ok, cp) {
      if (typeof window.sendPrompt === "function") {
        try {
          window.sendPrompt(x);
          if (t) t.textContent = ok;
          return;
        } catch (e) {}
      }
      var fb = function () {
        var a = document.createElement("textarea");
        a.value = x;
        a.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(a);
        a.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(a);
        if (t) t.textContent = cp;
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(x).then(function () {
          if (t) t.textContent = cp;
        }).catch(fb);
      } else {
        fb();
      }
    }
    bs.forEach(function (b) {
      b.onclick = function () {
        bs.forEach(function (x) { x.classList.remove("pk"); });
        b.classList.add("pk");
        var n = b.dataset.o || "";
        var x = b.dataset.t || b.textContent.trim();
        go(x, "已送出選項 " + n, "已複製選項 " + n);
      };
    });
    var p = document.getElementById("opb");
    if (p) {
      p.onclick = function () { go("打開面板", "已送出打開面板", "已複製打開面板"); };
    }
    document.querySelectorAll(".ys .cg img").forEach(function (i) {
      i.onerror = function () {
        var f = i.closest(".cg");
        if (f) f.style.display = "none";
      };
    });
  }

  window.__ysBuilders = {
    enemy: buildEnemyHtml,
    battle: buildBattleHtml,
    item: buildItemHtml,
    quest: buildQuestHtml,
    parseTagPairs: parseTagPairs,
    resolveBeastAvatar: resolveBeastAvatar
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

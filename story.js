// 剧情数据：想让哪一页变样，直接改下面的文字和跳转。
// 每页字段：title 标题 / sanity 理智变化 / body 正文段落数组 /
//   options 选项（key 字母, text 文字, to 去第几页, need 需要道具, consume 消耗道具, give 赠予道具）
//   grant 到达本页赠予道具 / ending 结局名（有它就没有选项）
window.ITEMS = {
  "two": {
    "name": "写着「2」的钥匙",
    "type": "key",
    "desc": "打开某些回忆的钥匙。原本属于第 7 页那面墙。"
  },
  "A": {
    "name": "钥匙 A",
    "type": "key",
    "desc": "电梯钥匙的零件之一。"
  },
  "B": {
    "name": "钥匙 B",
    "type": "key",
    "desc": "电梯钥匙的零件之一。也许能打开别的门。"
  },
  "C": {
    "name": "钥匙 C",
    "type": "key",
    "desc": "电梯钥匙的零件之一。"
  },
  "D": {
    "name": "钥匙 D",
    "type": "key",
    "desc": "电梯钥匙的零件之一。"
  },
  "almond": {
    "name": "杏仁水",
    "type": "use",
    "desc": "喝下回复 10 点理智。",
    "heal": 10
  },
  "shard": {
    "name": "残片",
    "type": "key",
    "desc": "不知道有什么用，但你觉得该留着。"
  }
};
window.STORY = {
  1: {"title":"Level 0 · 原点","sanity":0,"body":["前厅（地球）","这天你在厕所里阴暗地吃橘子，结果不小心吃掉了橘子皮，你被气晕了，然后脚底打滑摔晕了。","你起来后直接没绷住，因为这里就是后室 level 0。周围是一个巨大的迷宫，墙体和地面是单调的黄色，地上是潮湿的地毯，也是非常的丑陋。天花板也是个橘皮，上面有很多的白炽灯，发出的噪声能把人变成疯子。","反正周围也是十分的压抑。你周围有两条路可走，你必须要做出选择，不然你将会被饿死！！！"],"options":[{"key":"A","text":"往前走","to":2},{"key":"B","text":"往右走","to":3},{"key":"C","text":"喝地毯水","to":4},{"key":"D","text":"累了，睡觉","to":12,"need":"p7a"}]},
  2: {"title":"被安排的道路","sanity":-5,"body":["你果然是神人，你感觉这条路很顺，可以直通到底，于是你原路返回（孩子你开挂了，牛！神！）笑的，有种被安排的感觉。","你也是猛人，回头发现后面已经变成死路，便大骂三十六计。你也是开始觉得往前走也有点异样，你往左走，却发现里面是一片黑暗。选择一条道路。"],"options":[{"key":"A","text":"往左走","to":5},{"key":"B","text":"往前走","to":6}]},
  3: {"title":"闪烁的灯光","sanity":-5,"body":["你走到这里就感觉有点异常了，这里的白炽灯一直在一个劲儿地闪烁，你感觉自己走错路了！！！"],"options":[{"key":"A","text":"往回走","to":6},{"key":"B","text":"往前走","to":7},{"key":"C","text":"往旁边走","to":5},{"key":"D","text":"收集钥匙 A（之后选择方向）","to":3,"need":"quest","give":"A"}]},
  4: {"title":"地毯水","sanity":-20,"body":["你喝了一口地毯水，感觉很糟糕。","（最该死的事情！）"],"options":[{"key":"A","text":"回到原点","to":1}]},
  5: {"title":"黑暗中的笑脸","sanity":-10,"body":["你进入了这里，白炽灯已经停止照明，你不免也有一点害怕。此时你望见一个诡异的白色笑脸在远处望着你，并似乎想要靠近你。","此时灯亮了，什么也没发生。"],"options":[{"key":"A","text":"继续深入","to":8},{"key":"B","text":"往回走","to":9},{"key":"C","text":"往左走","to":10},{"key":"D","text":"往右走","to":11},{"key":"E","text":"收集钥匙 B（之后选择方向）","to":5,"need":"quest","give":"B"},{"key":"F","text":"使用手电筒，前往最黑暗的地方","to":43,"need":"flashlight"}]},
  6: {"title":"死路","sanity":-5,"body":["这是一条死路。"],"options":[{"key":"A","text":"返回","to":9},{"key":"B","text":"收集钥匙 C，进入右边出现的通道","to":8,"need":"quest","give":"C"}]},
  7: {"title":"写着「2」的钥匙","sanity":-20,"body":["你回到了原点，你感觉自己状态很不好，去墙上诡异攀爬，找到了一把写着「2」的钥匙。","剧情道具只能领取一次。"],"grant":"two","options":[{"key":"A","text":"回到原点","to":1,"flag":"p7a"}]},
  8: {"title":"墙角","sanity":-15,"body":["你在墙角发现了一个电线杆子，你意识到危险后离开了。"],"options":[{"key":"A","text":"离开","to":3},{"key":"B","text":"收集钥匙 D，然后离开","to":3,"need":"quest","give":"D"},{"key":"C","text":"收集钥匙 D，进入密道","to":9,"need":"quest","give":"D"}]},
  9: {"title":"电梯","sanity":-5,"body":["你发现了一处电梯门，你需要收集到 level 0 中 A、B、C、D 四把钥匙才能开启。"],"options":[{"key":"A","text":"开始收集","to":1,"give":"quest"},{"key":"B","text":"离开","to":3},{"key":"C","text":"开启！！！","to":13,"need":"all"}]},
  10: {"title":"它也发现了你","sanity":-20,"body":["你发现了个电线杆子，同时它也发现了你，一边苟叫一边冲向你。接绕后，发现了后面的门直接开启！！！！！！！！！"],"options":[{"key":"A","text":"进入吧","to":14}]},
  11: {"title":"脚底一滑","sanity":-15,"body":["你走在潮湿的地毯上，脚底一滑，飞流直下三千尺，这让你想到了前厅的经历。"],"options":[{"key":"A","text":"摔下去，落进一条走廊里","to":248}]},
  12: {"title":"这不是原点","sanity":-15,"body":["睡眠后，你感觉自己有点忧虑，想睡觉。","（这不是原点）"],"options":[{"key":"A","text":"继续睡觉","to":247},{"key":"B","text":"走开","to":11}]},
  13: {"title":"电梯启动","sanity":-5,"body":["你成功打开了电梯门，里面发现了一瓶杏仁水。你刚把杏仁水带在身上，电梯就已经启动了。","电梯只有两层。","本页理智变化：−5（杏仁水放进背包，使用可回复 10 点理智）。"],"grant":"almond","options":[{"key":"A","text":"到达 Level 1","to":15}]},
  14: {"title":"马尼拉房间","sanity":5,"body":["你来到了一处房间，桌上有一瓶杏仁水和一本 MEG 手册，上面写着很多神秘的东西。","层级：Level 0 · 教学关卡；Level 1 · 宜居地带；Level 2 · 管道噩梦（现为办公层）；Level 3 · 发电站。","Level 0 存在孤立效应，无法看到除自己以外的其他人。马尼拉房间不存在孤立效应。手册还提到了笑魇、细菌等实体。一般可以使用杏仁水来驱赶实体。","实体：窃皮者可以伪装成人类。猎犬、肢团、窗户、无面灵、死亡飞蛾的说明已经看不清了。","你直接出去了。","本页理智变化：+5（杏仁水放进背包，使用可回复 10 点理智）。"],"grant":"almond","options":[{"key":"A","text":"我出去了。","to":245}]},
  245: {"title":"游荡","sanity":-10,"body":["深陷 level 0，游荡着，你快死了。"],"options":[{"key":"A","text":"向前走","to":246},{"key":"B","text":"向左走","to":247}]},
  246: {"title":"一扇门","sanity":-5,"body":["你看见了一扇门，需要钥匙才能进。"],"options":[{"key":"A","text":"返回","to":248},{"key":"B","text":"前进","to":247},{"key":"C","text":"使用钥匙 B，进入","to":250,"need":"B","consume":"B"}]},
  247: {"title":"红与蓝","sanity":-5,"body":["前方有两个区域，一半红一半蓝。"],"options":[{"key":"A","text":"去红","to":251},{"key":"B","text":"去蓝","to":321},{"key":"C","text":"直接跑","to":249}]},
  248: {"title":"艰难的行走","sanity":-5,"body":["你艰难的行走着。"],"options":[{"key":"A","text":"继续走","to":6},{"key":"B","text":"回去","to":10},{"key":"C","text":"向右走","to":245}]},
  249: {"title":"走到这里","sanity":-5,"body":["你走到这里了。"],"options":[{"key":"A","text":"好的","to":246},{"key":"B","text":"后退","to":6},{"key":"C","text":"跳一下","to":5}]},
  250: {"title":"门后","sanity":-5,"body":["你来到了门后，后面有一堵墙很特殊。"],"options":[{"key":"A","text":"切入","to":15},{"key":"B","text":"返回","to":11}]},
  251: {"title":"红室","sanity":-35,"body":["这里似乎是 level 0 的子层级，但是是红色的。你要死了。"],"options":[{"key":"A","text":"向前走","to":252},{"key":"B","text":"向左走","to":253}]},
  252: {"title":"惨死","sanity":0,"body":["你被实体杀死了，你死得很惨。"],"ending":"结局十八 · 惨死"},
  253: {"title":"一个小时","sanity":-25,"body":["你只能活一个小时，你悲伤不已。"],"options":[{"key":"A","text":"跑","to":254}]},
  254: {"title":"逼杀","sanity":-20,"body":["你被实体逼杀了。"],"options":[{"key":"A","text":"跑","to":255},{"key":"B","text":"不再抵抗","to":252}]},
  255: {"title":"你与死亡","sanity":0,"body":["「小哈，你死了。」"],"ending":"结局十九 · 你与死亡"},
  321: {"title":"Level 0.1 · 天顶站","sanity":0,"body":["这里是 level 0.1——天顶站。根据你的观察，这个层级本身应为一个巨大的壳状建筑，且建筑的中心为一片空间。","你发现这里完全没有深入探索的理由，你应该返回。"],"options":[{"key":"A","text":"原路返回","to":247},{"key":"B","text":"前进","to":322}]},
  322: {"title":"残片","sanity":-5,"grant":"shard","body":["你在这里捡到了 1 块残片（不知有什么用）。"],"options":[{"key":"A","text":"原地切出","to":14},{"key":"B","text":"再走走","to":323}]},
  323: {"title":"绝对零度","sanity":0,"body":["你被冻死了。"],"ending":"结局二十六 · 绝对零度"},
};

/* ---------------------------------------------------------------------------
   自动攻略分析 —— 全部从上面的 STORY / ITEMS 现算，改剧情攻略自动跟着变。
   玩法：P1 出发 → 捡道具 / 拿标记 → 打开条件 → 走到结局。
   --------------------------------------------------------------------------- */
window.ANALYZE = (function () {
  var ITEMS = window.ITEMS || {};
  var STORY = window.STORY || {};

  function pages() {
    return Object.keys(STORY).map(Number).sort(function (a, b) { return a - b; });
  }
  function itemName(k) {
    var it = ITEMS[k];
    return it ? it.name : k;
  }
  function needLabel(need) {
    if (!need) return '';
    if (need === 'all') return '集齐钥匙 A、B、C、D';
    if (need === 'quest') return '先在 P9 选 A「开始收集」';
    if (need === 'p7a') return '先选过 P7 的 A「回到原点」';
    if (need === 'flashlight') return '持有手电筒（剧情里还没有获取途径）';
    return '持有' + itemName(need);
  }
  function sourcesOf(need) {
    if (!need) return [];
    if (need === 'all') {
      return ['A', 'B', 'C', 'D'].reduce(function (acc, k) { return acc.concat(sourcesOf(k)); }, []);
    }
    if (need === 'quest') return [{ page: 9, via: 'P9 选 A「开始收集」' }];
    if (need === 'p7a') return [{ page: 7, via: 'P7 选 A「回到原点」' }];
    var out = [];
    pages().forEach(function (p) {
      var d = STORY[p];
      if (d.grant === need) out.push({ page: p, via: '到达 P' + p + ' 自动获得' });
      (d.options || []).forEach(function (op) {
        if (op.give === need) out.push({ page: p, via: 'P' + p + ' 选 ' + op.key + '「' + op.text + '」' });
      });
    });
    return out;
  }
  function conditions() {
    var seen = {}, list = [];
    pages().forEach(function (p) {
      (STORY[p].options || []).forEach(function (op) {
        if (op.need && !seen[op.need]) {
          seen[op.need] = true;
          list.push({ need: op.need, label: needLabel(op.need), sources: sourcesOf(op.need) });
        }
      });
    });
    return list;
  }
  function endings() {
    return pages().filter(function (p) { return !!STORY[p].ending; });
  }
  function missing() {
    var seen = {}, list = [];
    pages().forEach(function (p) {
      (STORY[p].options || []).forEach(function (op) {
        if (!STORY[op.to] && !seen[op.to]) { seen[op.to] = true; list.push(op.to); }
      });
    });
    return list.sort(function (a, b) { return a - b; });
  }

  /* 广搜：状态 = 页 + 道具 + 标记 + 已领过奖励的页。第一次到某页就是最短路线。 */
  function search() {
    var ITEM = Object.keys(ITEMS);
    var FLAGS = ['quest', 'p7a'];
    var GRANT = pages().filter(function (p) { return STORY[p].grant; });
    var im = {}, fm = {}, gm = {};
    ITEM.forEach(function (k, i) { im[k] = i; });
    FLAGS.forEach(function (k, i) { fm[k] = i; });
    GRANT.forEach(function (p, i) { gm[String(p)] = i; });

    function bit(map, k) { return map[k] === undefined ? 0 : (1 << map[k]); }
    function hasItem(st, k) { return !!(st.i & bit(im, k)); }
    function hasFlag(st, f) { return !!(st.f & bit(fm, f)); }
    function can(st, need) {
      if (!need) return true;
      if (need === 'all') return ['A', 'B', 'C', 'D'].every(function (k) { return hasItem(st, k); });
      if (need === 'quest') return hasFlag(st, 'quest');
      if (need === 'p7a') return hasFlag(st, 'p7a');
      return hasItem(st, need);
    }

    function skey(st) { return st.p + '|' + st.i + '|' + st.f + '|' + st.t; }

    var start = { p: 1, i: 0, f: 0, t: 0 };
    var seen = {}, prev = {}, dist = {};
    seen[skey(start)] = true;
    dist[skey(start)] = 0;
    var queue = [start], head = 0;
    var first = {};          // page -> { key, steps }
    first[1] = { key: skey(start), steps: 0 };

    while (head < queue.length) {
      var st = queue[head++];
      var d = STORY[st.p];
      if (!d || !d.options) continue;

      d.options.forEach(function (op, oi) {
        if (op.give === 'quest' ? hasFlag(st, 'quest') : (op.give && hasItem(st, op.give))) return;
        if (!can(st, op.need)) return;

        var ni = st.i, nf = st.f, nt = st.t;

        if (op.to === st.p) {          // 原地领取：不跳页
          if (op.give === 'quest') nf |= bit(fm, 'quest');
          else if (op.give) ni |= bit(im, op.give);
          var self = { p: st.p, i: ni, f: nf, t: nt };
          var sk = skey(self);
          if (!seen[sk]) { seen[sk] = true; prev[sk] = { from: skey(st), opt: oi }; dist[sk] = dist[skey(st)] + 1; queue.push(self); }
          return;
        }

        if (op.consume && hasItem(st, op.consume)) ni &= ~bit(im, op.consume);
        if (op.give === 'quest') nf |= bit(fm, 'quest');
        else if (op.give) ni |= bit(im, op.give);
        if (op.flag) nf |= bit(fm, op.flag);

        var nd = STORY[op.to];
        if (nd && nd.grant && !(st.t & bit(gm, String(op.to)))) {
          nt |= bit(gm, String(op.to));
          ni |= bit(im, nd.grant);
        }
        var ns = { p: op.to, i: ni, f: nf, t: nt };
        var nk = skey(ns);
        if (!seen[nk]) {
          seen[nk] = true;
          prev[nk] = { from: skey(st), opt: oi };
          dist[nk] = dist[skey(st)] + 1;
          queue.push(ns);
          if (!first[op.to]) first[op.to] = { key: nk, steps: dist[nk] };
        }
      });
    }

    function actionsOf(k) {
      var acts = [];
      while (prev[k]) {
        var pr = prev[k];
        acts.unshift({ page: +pr.from.split('|')[0], opt: pr.opt });
        k = pr.from;
      }
      return acts;
    }

    /* 按引擎同样的规则把一条路线重放一遍，得到真实理智值 */
    function replay(acts) {
      var st = { page: 1, sanity: 100, items: {}, flags: {}, taken: {} };
      acts.forEach(function (a) {
        var op = STORY[st.page].options[a.opt];
        if (op.consume && st.items[op.consume]) { st.items[op.consume] -= 1; if (!st.items[op.consume]) delete st.items[op.consume]; }
        if (op.give === 'quest') st.flags.quest = true;
        else if (op.give) st.items[op.give] = (st.items[op.give] || 0) + 1;
        if (op.flag) st.flags[op.flag] = true;
        if (op.to === st.page) return;
        st.page = op.to;
        var d = STORY[st.page];
        if (!d) return;
        var gave = false;
        if (d.grant && !st.taken[st.page]) { st.taken[st.page] = true; st.items[d.grant] = (st.items[d.grant] || 0) + 1; gave = true; }
        if (typeof d.sanity === 'number' && d.sanity !== 0) {
          if (!(d.sanity > 0 && st.taken[st.page] && !gave)) {
            st.sanity = Math.max(0, Math.min(100, st.sanity + d.sanity));
          }
        }
      });
      return st.sanity;
    }

    function routeTo(page, label) {
      var f = first[page];
      if (!f) return null;
      var acts = actionsOf(f.key);
      var steps = [1];
      var keys = [];
      acts.forEach(function (a) {
        var op = STORY[a.page].options[a.opt];
        keys.push(op.key);
        steps.push(op.to);
      });
      return { page: page, label: label, path: steps, keys: keys, sanity: replay(acts) };
    }

    var routes = [];
    endings().forEach(function (p) { var r = routeTo(p, '结局'); if (r) routes.push(r); });
    missing().forEach(function (p) { var r = routeTo(p, '待续'); if (r) routes.push(r); });

    var reached = pages().filter(function (p) { return first[p]; });
    return { routes: routes, reached: reached, total: pages().length };
  }

  return {
    pages: pages,
    itemName: itemName,
    needLabel: needLabel,
    conditions: conditions,
    endings: endings,
    missing: missing,
    search: search
  };
})();


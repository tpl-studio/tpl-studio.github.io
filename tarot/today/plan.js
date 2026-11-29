/* 설이네 점집 '오늘의 해설' — 매일 릴스와 똑같은 카드·번호·해설을 계산한다.
   (tpl-factory cardnews/tarot/seol_pick4_reel.py 의 plan()·answers()·P 와 한 줄씩 같은 계산. 고치면 둘 다 고칠 것) */
(function (G) {
  function P(seed) {
    let a = seed >>> 0;
    const random = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a) >>> 0;
      t = (((t + (Math.imul(t ^ (t >>> 7), 61 | t) >>> 0)) >>> 0) ^ t) >>> 0;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const idx = n => Math.floor(random() * n);
    return {
      random, idx,
      choice: xs => xs[idx(xs.length)],
      sample: (xs, k) => { xs = [...xs]; for (let i = 0; i < k; i++) { const j = i + idx(xs.length - i); [xs[i], xs[j]] = [xs[j], xs[i]]; } return xs.slice(0, k); },
      shuffle: xs => { for (let i = xs.length - 1; i > 0; i--) { const j = idx(i + 1); [xs[i], xs[j]] = [xs[j], xs[i]]; } },
    };
  }
  const ordinal = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 86400000) + 719163;
  const pad = n => String(n).padStart(2, '0');

  function eventOf(D, y, m, d) {
    const md = `${pad(m)}-${pad(d)}`;
    for (const [e, a, b] of D.events.concat(D.events_y[String(y)] || [])) {
      if (a <= b ? (a <= md && md <= b) : (md >= a || md <= b)) return e;
    }
    return null;
  }

  function answers(D, kind, cards, revs, rnd) {
    const Q = D.pools, out = [];
    const pool = { job: rnd.sample(Q.JOBS, 4), who: rnd.sample(Q.WHO, 4), month: rnd.sample(Q.MONTH, 4), news: rnd.sample(Q.NEWS, 4),
      trait: rnd.sample(Q.TRAIT, 4), place: rnd.sample(Q.PLACE, 4), when: rnd.sample(Q.WHEN, 4), item: rnd.sample(Q.ITEM, 4),
      money: rnd.sample(Q.MONEYWAY, 4), color: rnd.sample(Q.COLOR, 4), animal: rnd.sample(Q.ANIMAL, 4) };
    cards.forEach((c, i) => {
      const rev = revs[i];
      const nm = c.name + (rev ? ' (역방향)' : '');
      const love = rev ? c.rev : c.love, up = rev ? c.rev : c.up, work = rev ? c.rev : c.work;
      const y = rev ? -1 : c.yes;
      let body;
      if (kind === 'cho') { const [a, b] = rnd.sample(Q.CHO, 2); body = `초성 「${a}${b}」 — ${love}`; }
      else if (kind === 'job') body = `「${pool.job[i]}」 — ${work}`;
      else if (kind === 'who') body = `「${pool.who[i]}」 — ${love}`;
      else if (kind === 'month') body = `「${pool.month[i]}」 — ${up}`;
      else if (kind === 'news') body = `「${pool.news[i]}」 — ${up}`;
      else if (kind === 'yes') body = (y >= 1 ? '⭕ 예스 쪽! ' : (y === 0 ? '🔺 반반. ' : '✖ 아직은 노 쪽. ')) + love;
      else if (kind === 'again') body = (y >= 1 ? '💞 다시 이어질 흐름이 보여요. ' : (y === 0 ? '🌗 아직 반반이에요. ' : '🌑 지금은 서로 시간이 필요해요. ')) + love;
      else if (['trait', 'place', 'when', 'item', 'money', 'color', 'animal'].includes(kind)) body = `「${pool[kind][i]}」 — ${['trait', 'place', 'when'].includes(kind) ? love : up}`;
      else if (kind === 'inner') body = love;
      else if (kind === 'advice') body = up;
      else if (kind === 'past') {
        const job = c.arc === 'major' ? D.past_maj[c.num] : (D.past_suit[c.suit] || ['나그네'])[(c.num - 1) % 4];
        body = `전생에 「${job}」 — ${up}`;
      } else body = up;
      out.push(`${nm} · ${body} ${c.advice}`.trim());
    });
    return out;
  }

  function enName(D, c) { return c.arc === 'major' ? D.maj_en[c.num] : `${D.rank_en[c.num - 1]} of ${D.suit_en[c.suit] || c.suit}`; }

  /** y,m,d(한국 날짜) → {title, key, en, tag, items:[{n, card, rev, text, en}]} */
  function plan(D, y, m, d) {
    const ord = ordinal(y, m, d);
    const ev = eventOf(D, y, m, d);
    const bank = ev && ord % 2 === 0 ? D.ev_topics[ev] : null;
    let t;
    if (bank && bank.length) t = bank[Math.floor(ord / 2) % bank.length];
    else {
      const N = D.topics.length, lap = Math.floor(ord / N), i = ord % N, order = [...Array(N).keys()];
      P(7777 + lap).shuffle(order);
      t = D.topics[order[i]];
    }
    let [pre, key, post, kind, tag] = t;
    const nxt = m % 12 + 1, yr = m === 12 ? `${y + 1}년` : `${y}년`;
    const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const en = (D.en[pre + key + post] || '').replace('{M}', MON[m - 1]).replace('{N}', MON[nxt - 1]).replace('{Y}', String(m === 12 ? y + 1 : y)).replace('{D}', String(d));
    const fill = x => x.replace('{m}', String(m)).replace('{n}', String(nxt)).replace('{y}', yr).replace('{d}', String(d));
    pre = fill(pre); key = fill(key); post = fill(post);
    const rnd = P(Number(`${y}${pad(m)}${pad(d)}`) * 13);
    const good = D.deck.filter(c => c.yes >= 0), bad = D.deck.filter(c => c.yes < 0);
    let cards = rnd.sample(good, 3).concat([rnd.choice(bad.length ? bad : D.deck)]);
    let revs = [false, false, false, rnd.random() < 0.4];
    const order = [0, 1, 2, 3];
    rnd.shuffle(order);
    cards = order.map(i => cards[i]); revs = order.map(i => revs[i]);
    const nums = [1, 2, 3, 4];
    rnd.shuffle(nums);
    const ans = answers(D, kind, cards, revs, rnd);
    const items = [1, 2, 3, 4].map(n => { const k = nums.indexOf(n); return { n, card: cards[k], rev: revs[k], text: ans[k], en: enName(D, cards[k]) + (revs[k] ? ' (reversed)' : '') }; });
    return { title: pre + key + post, pre, key, post, en, tag, kind, ev, items };
  }

  G.SeolToday = { plan, P };
  if (typeof module !== 'undefined') module.exports = G.SeolToday;
})(typeof window !== 'undefined' ? window : globalThis);

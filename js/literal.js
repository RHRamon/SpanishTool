// Letterlijke vertaling van een vervoeging: literal('hablar', 'indefinido', 1, 'nl') → "jij praatte / jij sprak"
// Gegevens staan in data/verbs.lit.js.
(function (root) {
  const D = root.VERB_LIT || (typeof require !== 'undefined' ? require('../data/verbs.lit.js') : null);

  // ---------- Nederlands ----------
  const NL_SUBJ = ['ik', 'jij', 'hij/zij', 'wij', 'jullie', 'zij'];
  const NL_REFL = ['me', 'je', 'zich', 'ons', 'je', 'zich'];
  const NL_POSS = ['mijn', 'je', 'zijn/haar', 'onze', 'jullie', 'hun'];

  function nlVerb(inf) {
    const [stem, pastSg, pastPl, part, aux, pres] = D.NL_VERBS[inf].split(',');
    // jij/hij: stam + t (zit → zit, ga → gaat)
    const t = /t$/.test(stem) ? stem : /[^aeiou][aou]$/.test(stem) ? stem + stem.slice(-1) + 't' : stem + 't';
    const p3 = pres ? pres.split('/') : [stem, t, t];
    return { inf, part, aux, pres: [p3[0], p3[1], p3[2], inf, inf, inf], past: [pastSg, pastSg, pastSg, pastPl, pastPl, pastPl] };
  }
  const NL_AUX = { h: nlVerb('hebben').pres, z: nlVerb('zijn').pres };
  const NL_ZAL = ['zal', 'zult', 'zal', 'zullen', 'zullen', 'zullen'];
  const NL_ZOU = ['zou', 'zou', 'zou', 'zouden', 'zouden', 'zouden'];
  const NL_GA = nlVerb('gaan').pres;

  // "zich zorgen maken" → { refl, loose: 'zorgen', particle: '', verb, tail: '' }
  function nlParse(phrase) {
    let [words, auxOv] = phrase.split(':');
    words = words.trim().split(/\s+/);
    let refl = false;
    if (words[0] === 'zich') { refl = true; words.shift(); }
    let vi = words.findIndex(w => w.endsWith('*'));
    if (vi < 0) vi = words.length - 1;
    const [particle, inf] = words[vi].replace('*', '').includes('+') ? words[vi].replace('*', '').split('+') : ['', words[vi].replace('*', '')];
    const verb = nlVerb(inf);
    return { refl, loose: words.slice(0, vi).join(' '), particle, verb, tail: words.slice(vi + 1).join(' '), aux: auxOv || verb.aux };
  }

  function nlClause(ph, tense, p) {
    const fill = s => s.replace('{p}', NL_POSS[p]);
    const mid = [ph.refl ? NL_REFL[p] : '', fill(ph.loose)];
    const inf = ph.particle + ph.verb.inf;
    // bij "gaan zitten": ik ben gaan zitten (infinitief i.p.v. deelwoord)
    const part = ph.tail ? ph.verb.inf : ph.particle + ph.verb.part;
    let words;
    switch (tense) {
      case 'presente':    words = [ph.verb.pres[p], ...mid, ph.particle]; break;
      case 'indefinido':
      case 'imperfecto':  words = [ph.verb.past[p], ...mid, ph.particle]; break;
      case 'perfecto':    words = [NL_AUX[ph.aux][p], ...mid, part]; break;
      case 'futuro':      words = [NL_ZAL[p], ...mid, inf]; break;
      case 'condicional': words = [NL_ZOU[p], ...mid, inf]; break;
      case 'proximo':     words = [NL_GA[p], ...mid, inf]; break;
      case 'progresivo':  words = [NL_AUX.z[p], ...mid, 'aan het', inf]; break;
      default: return '';
    }
    return [NL_SUBJ[p], ...words, ph.tail].filter(Boolean).join(' ');
  }

  // ---------- English ----------
  const EN_SUBJ = ['I', 'you', 'he/she', 'we', 'you', 'they'];
  const EN_SELF = ['myself', 'yourself', 'himself/herself', 'ourselves', 'yourselves', 'themselves'];
  const EN_POSS = ['my', 'your', 'his/her', 'our', 'your', 'their'];
  const BE = ['am', 'are', 'is', 'are', 'are', 'are'];
  const WAS = ['was', 'were', 'was', 'were', 'were', 'were'];

  function enVerb(base) {
    if (base === 'be') return { base, pres: BE, past: WAS, part: 'been', ing: 'being' };
    const irr = D.EN_VERBS[base] ? D.EN_VERBS[base].split(',') : [];
    const cy = /[^aeiou]y$/.test(base);
    const past = irr[0] || (cy ? base.slice(0, -1) + 'ied' : /e$/.test(base) ? base + 'd' : base + 'ed');
    const s3 = base === 'have' ? 'has' : cy ? base.slice(0, -1) + 'ies' : /(s|sh|ch|x|z|o)$/.test(base) ? base + 'es' : base + 's';
    const ing = irr[2] || (/ie$/.test(base) ? base.slice(0, -2) + 'ying' : /[^eoy]e$/.test(base) ? base.slice(0, -1) + 'ing' : base + 'ing');
    return { base, pres: [base, base, s3, base, base, base], past: Array(6).fill(past), part: irr[1] || past, ing };
  }

  function enClause(phrase, tense, p) {
    const words = phrase.split(/\s+/), v = enVerb(words[0]);
    const tail = words.slice(1).join(' ').replace('{self}', EN_SELF[p]).replace('{poss}', EN_POSS[p]);
    let vp;
    switch (tense) {
      case 'presente':    vp = v.pres[p]; break;
      case 'indefinido':  vp = v.past[p]; break;
      case 'imperfecto':  vp = 'used to ' + v.base; break;
      case 'perfecto':    vp = (p === 2 ? 'has ' : 'have ') + v.part; break;
      case 'futuro':      vp = 'will ' + v.base; break;
      case 'condicional': vp = 'would ' + v.base; break;
      case 'proximo':     vp = BE[p] + ' going to ' + v.base; break;
      case 'progresivo':  vp = BE[p] + ' ' + v.ing; break;
      default: return '';
    }
    return [EN_SUBJ[p], vp, tail].filter(Boolean).join(' ');
  }

  function literal(verb, tense, p, lang) {
    const en = lang === 'en', src = en ? D.LIT_EN[verb] : D.LIT_NL[verb];
    if (!src) return '';
    return src.split(' / ').map(m => en ? enClause(m, tense, p) : nlClause(nlParse(m), tense, p)).join(' / ');
  }

  const api = { literal };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Literal = api;
})(this);

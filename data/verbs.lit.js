// Letterlijke vertaling van de werkwoorden (bijv. "tú hablaste" → "jij praatte / jij sprak").
// Gebruikt door js/literal.js.
//
// LIT_NL / LIT_EN: per Spaans werkwoord de betekenis(sen), gescheiden door " / ".
//   Nederlands:  op+staan     = scheidbaar (ik sta op, ik ben opgestaan)
//                zich wassen  = wederkerend (ik was me)
//                nodig hebben = losse woorden vóór het werkwoord (ik heb nodig, ik heb nodig gehad)
//                gaan* zitten = * markeert het werkwoord, woorden erna komen achteraan (ik ben gaan zitten)
//                :z / :h      = ander hulpwerkwoord dan bij het grondwerkwoord
//                {p}          = mijn/je/zijn/onze/jullie/hun
//   Engels:      eerste woord = werkwoord, de rest komt erachter; {self} = myself…, {poss} = my…
//
// NL_VERBS: hele werkwoord → 'stam,verleden enkelvoud,verleden meervoud,voltooid deelwoord,hulpwerkwoord[,ik/jij/hij]'
// EN_VERBS: alleen onregelmatige → 'past,participle[,ing]' (de rest volgt de gewone regels)
(function (root) {
  const LIT_NL = {
    ser: 'zijn', estar: 'zijn', tener: 'hebben', hacer: 'doen / maken', ir: 'gaan',
    poder: 'kunnen', decir: 'zeggen', querer: 'willen', saber: 'weten', ver: 'zien',
    dar: 'geven', venir: 'komen', hablar: 'praten / spreken', comer: 'eten', vivir: 'wonen / leven',
    poner: 'leggen / zetten', salir: 'weg+gaan / uit+gaan', trabajar: 'werken', estudiar: 'studeren',
    llegar: 'aan+komen', buscar: 'zoeken', pagar: 'betalen', empezar: 'beginnen', pensar: 'denken',
    entender: 'begrijpen', cerrar: 'sluiten', perder: 'verliezen', preferir: 'liever hebben',
    sentir: 'voelen', dormir: 'slapen', volver: 'terug+komen', encontrar: 'vinden',
    recordar: 'zich herinneren', costar: 'kosten', almorzar: 'lunchen', morir: 'sterven',
    jugar: 'spelen', pedir: 'vragen / bestellen', servir: 'serveren / dienen', repetir: 'herhalen',
    seguir: 'volgen / door+gaan', conocer: 'kennen', conducir: 'rijden', traducir: 'vertalen',
    traer: 'brengen', caer: 'vallen', leer: 'lezen', creer: 'geloven', 'oír': 'horen',
    escribir: 'schrijven', abrir: 'openen', beber: 'drinken', aprender: 'leren', comprender: 'begrijpen',
    correr: 'rennen', vender: 'verkopen', subir: 'omhoog+gaan / uploaden', recibir: 'ontvangen',
    decidir: 'beslissen', comprar: 'kopen', llamar: 'bellen / roepen', llevar: 'dragen / mee+nemen',
    tomar: 'nemen / drinken', necesitar: 'nodig hebben', esperar: 'wachten / hopen', viajar: 'reizen',
    escuchar: 'luisteren', mirar: 'kijken', cocinar: 'koken', caminar: 'lopen / wandelen',
    ayudar: 'helpen', terminar: 'af+maken / eindigen', cambiar: 'veranderen', olvidar: 'vergeten',
    usar: 'gebruiken', ganar: 'winnen / verdienen', practicar: 'oefenen', bailar: 'dansen',
    cantar: 'zingen', visitar: 'bezoeken',
    // wederkerend
    levantarse: 'op+staan:z', llamarse: 'heten', ducharse: 'douchen', lavarse: 'zich wassen',
    acostarse: 'naar bed gaan', despertarse: 'wakker worden', irse: 'weg+gaan / vertrekken',
    sentirse: 'zich voelen', quedarse: 'blijven', sentarse: 'gaan* zitten', vestirse: 'zich aan+kleden',
    ponerse: 'aan+trekken / worden', dormirse: 'in slaap vallen', preocuparse: 'zich zorgen maken',
    divertirse: 'plezier hebben', casarse: 'trouwen', acordarse: 'zich herinneren', olvidarse: 'vergeten',
    equivocarse: 'zich vergissen', relajarse: 'ontspannen', enamorarse: 'verliefd worden',
    mudarse: 'verhuizen', quejarse: 'klagen', 'bañarse': 'in bad gaan / zwemmen',
    afeitarse: 'zich scheren', peinarse: 'zich kammen', cepillarse: 'zich borstelen / {p} tanden poetsen',
  };

  const NL_VERBS = {
    zijn: 'ben,was,waren,geweest,z,ben/bent/is', hebben: 'heb,had,hadden,gehad,h,heb/hebt/heeft',
    kunnen: 'kan,kon,konden,gekund,h,kan/kunt/kan', willen: 'wil,wilde,wilden,gewild,h,wil/wilt/wil',
    douchen: 'douch,douchte,douchten,gedoucht,h,douche/doucht/doucht',
    doen: 'doe,deed,deden,gedaan,h', maken: 'maak,maakte,maakten,gemaakt,h', gaan: 'ga,ging,gingen,gegaan,z',
    zeggen: 'zeg,zei,zeiden,gezegd,h', weten: 'weet,wist,wisten,geweten,h', zien: 'zie,zag,zagen,gezien,h',
    geven: 'geef,gaf,gaven,gegeven,h', komen: 'kom,kwam,kwamen,gekomen,z',
    praten: 'praat,praatte,praatten,gepraat,h', spreken: 'spreek,sprak,spraken,gesproken,h',
    eten: 'eet,at,aten,gegeten,h', wonen: 'woon,woonde,woonden,gewoond,h', leven: 'leef,leefde,leefden,geleefd,h',
    leggen: 'leg,legde,legden,gelegd,h', zetten: 'zet,zette,zetten,gezet,h', werken: 'werk,werkte,werkten,gewerkt,h',
    studeren: 'studeer,studeerde,studeerden,gestudeerd,h', zoeken: 'zoek,zocht,zochten,gezocht,h',
    betalen: 'betaal,betaalde,betaalden,betaald,h', beginnen: 'begin,begon,begonnen,begonnen,z',
    denken: 'denk,dacht,dachten,gedacht,h', begrijpen: 'begrijp,begreep,begrepen,begrepen,h',
    sluiten: 'sluit,sloot,sloten,gesloten,h', verliezen: 'verlies,verloor,verloren,verloren,h',
    voelen: 'voel,voelde,voelden,gevoeld,h', slapen: 'slaap,sliep,sliepen,geslapen,h',
    vinden: 'vind,vond,vonden,gevonden,h', herinneren: 'herinner,herinnerde,herinnerden,herinnerd,h',
    kosten: 'kost,kostte,kostten,gekost,h', lunchen: 'lunch,lunchte,lunchten,geluncht,h',
    sterven: 'sterf,stierf,stierven,gestorven,z', spelen: 'speel,speelde,speelden,gespeeld,h',
    vragen: 'vraag,vroeg,vroegen,gevraagd,h', bestellen: 'bestel,bestelde,bestelden,besteld,h',
    serveren: 'serveer,serveerde,serveerden,geserveerd,h', dienen: 'dien,diende,dienden,gediend,h',
    herhalen: 'herhaal,herhaalde,herhaalden,herhaald,h', volgen: 'volg,volgde,volgden,gevolgd,h',
    kennen: 'ken,kende,kenden,gekend,h', rijden: 'rijd,reed,reden,gereden,h',
    vertalen: 'vertaal,vertaalde,vertaalden,vertaald,h', brengen: 'breng,bracht,brachten,gebracht,h',
    vallen: 'val,viel,vielen,gevallen,z', lezen: 'lees,las,lazen,gelezen,h',
    geloven: 'geloof,geloofde,geloofden,geloofd,h', horen: 'hoor,hoorde,hoorden,gehoord,h',
    schrijven: 'schrijf,schreef,schreven,geschreven,h', openen: 'open,opende,openden,geopend,h',
    drinken: 'drink,dronk,dronken,gedronken,h', leren: 'leer,leerde,leerden,geleerd,h',
    rennen: 'ren,rende,renden,gerend,h', verkopen: 'verkoop,verkocht,verkochten,verkocht,h',
    uploaden: 'upload,uploadde,uploadden,geüpload,h', ontvangen: 'ontvang,ontving,ontvingen,ontvangen,h',
    beslissen: 'beslis,besliste,beslisten,beslist,h', kopen: 'koop,kocht,kochten,gekocht,h',
    bellen: 'bel,belde,belden,gebeld,h', roepen: 'roep,riep,riepen,geroepen,h',
    dragen: 'draag,droeg,droegen,gedragen,h', nemen: 'neem,nam,namen,genomen,h',
    wachten: 'wacht,wachtte,wachtten,gewacht,h', hopen: 'hoop,hoopte,hoopten,gehoopt,h',
    reizen: 'reis,reisde,reisden,gereisd,h', luisteren: 'luister,luisterde,luisterden,geluisterd,h',
    kijken: 'kijk,keek,keken,gekeken,h', koken: 'kook,kookte,kookten,gekookt,h',
    lopen: 'loop,liep,liepen,gelopen,h', wandelen: 'wandel,wandelde,wandelden,gewandeld,h',
    helpen: 'help,hielp,hielpen,geholpen,h', eindigen: 'eindig,eindigde,eindigden,geëindigd,z',
    veranderen: 'verander,veranderde,veranderden,veranderd,h', vergeten: 'vergeet,vergat,vergaten,vergeten,h',
    gebruiken: 'gebruik,gebruikte,gebruikten,gebruikt,h', winnen: 'win,won,wonnen,gewonnen,h',
    verdienen: 'verdien,verdiende,verdienden,verdiend,h', oefenen: 'oefen,oefende,oefenden,geoefend,h',
    dansen: 'dans,danste,dansten,gedanst,h', zingen: 'zing,zong,zongen,gezongen,h',
    bezoeken: 'bezoek,bezocht,bezochten,bezocht,h', staan: 'sta,stond,stonden,gestaan,h',
    heten: 'heet,heette,heetten,geheten,h', wassen: 'was,waste,wasten,gewassen,h',
    worden: 'word,werd,werden,geworden,z', vertrekken: 'vertrek,vertrok,vertrokken,vertrokken,z',
    blijven: 'blijf,bleef,bleven,gebleven,z', kleden: 'kleed,kleedde,kleedden,gekleed,h',
    trekken: 'trek,trok,trokken,getrokken,h', trouwen: 'trouw,trouwde,trouwden,getrouwd,z',
    vergissen: 'vergis,vergiste,vergisten,vergist,h', ontspannen: 'ontspan,ontspande,ontspanden,ontspannen,h',
    verhuizen: 'verhuis,verhuisde,verhuisden,verhuisd,z', klagen: 'klaag,klaagde,klaagden,geklaagd,h',
    zwemmen: 'zwem,zwom,zwommen,gezwommen,h', scheren: 'scheer,schoor,schoren,geschoren,h',
    kammen: 'kam,kamde,kamden,gekamd,h', borstelen: 'borstel,borstelde,borstelden,geborsteld,h',
    poetsen: 'poets,poetste,poetsten,gepoetst,h',
  };

  const LIT_EN = {
    ser: 'be', estar: 'be', tener: 'have', hacer: 'do / make', ir: 'go',
    poder: 'be able to', decir: 'say', querer: 'want', saber: 'know', ver: 'see',
    dar: 'give', venir: 'come', hablar: 'speak / talk', comer: 'eat', vivir: 'live',
    poner: 'put', salir: 'go out / leave', trabajar: 'work', estudiar: 'study', llegar: 'arrive',
    buscar: 'look for', pagar: 'pay', empezar: 'begin / start', pensar: 'think',
    entender: 'understand', cerrar: 'close', perder: 'lose', preferir: 'prefer', sentir: 'feel',
    dormir: 'sleep', volver: 'return / come back', encontrar: 'find', recordar: 'remember',
    costar: 'cost', almorzar: 'have lunch', morir: 'die', jugar: 'play', pedir: 'ask for / order',
    servir: 'serve', repetir: 'repeat', seguir: 'follow / continue', conocer: 'know',
    conducir: 'drive', traducir: 'translate', traer: 'bring', caer: 'fall', leer: 'read',
    creer: 'believe', 'oír': 'hear', escribir: 'write', abrir: 'open', beber: 'drink',
    aprender: 'learn', comprender: 'understand', correr: 'run', vender: 'sell',
    subir: 'go up / upload', recibir: 'receive', decidir: 'decide', comprar: 'buy', llamar: 'call',
    llevar: 'carry / wear', tomar: 'take / drink', necesitar: 'need', esperar: 'wait / hope',
    viajar: 'travel', escuchar: 'listen', mirar: 'look / watch', cocinar: 'cook', caminar: 'walk',
    ayudar: 'help', terminar: 'finish / end', cambiar: 'change', olvidar: 'forget',
    usar: 'use', ganar: 'win / earn', practicar: 'practise', bailar: 'dance', cantar: 'sing',
    visitar: 'visit',
    // reflexive
    levantarse: 'get up', llamarse: 'be called', ducharse: 'shower', lavarse: 'wash {self}',
    acostarse: 'go to bed', despertarse: 'wake up', irse: 'leave / go away', sentirse: 'feel',
    quedarse: 'stay', sentarse: 'sit down', vestirse: 'get dressed', ponerse: 'put on / become',
    dormirse: 'fall asleep', preocuparse: 'worry', divertirse: 'have fun', casarse: 'get married',
    acordarse: 'remember', olvidarse: 'forget', equivocarse: 'make a mistake', relajarse: 'relax',
    enamorarse: 'fall in love', mudarse: 'move house', quejarse: 'complain',
    'bañarse': 'take a bath / swim', afeitarse: 'shave', peinarse: 'comb {poss} hair',
    cepillarse: 'brush {poss} teeth',
  };

  const EN_VERBS = {
    have: 'had,had', do: 'did,done', make: 'made,made', go: 'went,gone', say: 'said,said',
    know: 'knew,known', see: 'saw,seen', give: 'gave,given', come: 'came,come', speak: 'spoke,spoken',
    eat: 'ate,eaten', put: 'put,put,putting', leave: 'left,left', pay: 'paid,paid',
    begin: 'began,begun,beginning', think: 'thought,thought', understand: 'understood,understood',
    lose: 'lost,lost', prefer: 'preferred,preferred,preferring', feel: 'felt,felt', sleep: 'slept,slept',
    find: 'found,found', cost: 'cost,cost', drive: 'drove,driven', bring: 'brought,brought',
    fall: 'fell,fallen', read: 'read,read', hear: 'heard,heard', write: 'wrote,written',
    drink: 'drank,drunk', run: 'ran,run,running', sell: 'sold,sold', buy: 'bought,bought',
    wear: 'wore,worn', take: 'took,taken', travel: 'travelled,travelled,travelling',
    forget: 'forgot,forgotten,forgetting', win: 'won,won,winning', sing: 'sang,sung',
    get: 'got,got,getting', wake: 'woke,woken', sit: 'sat,sat,sitting', become: 'became,become',
    swim: 'swam,swum,swimming',
  };

  const api = { LIT_NL, NL_VERBS, LIT_EN, EN_VERBS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VERB_LIT = api;
})(this);

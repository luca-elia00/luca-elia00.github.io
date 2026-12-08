/* ============================================================
   FUNZIONAMENTO DEL SITO — non serve modificarlo per i testi:
   quelli sono tutti in contenuti.js
   ============================================================ */
(function () {
  'use strict';
  var C = window.CONTENUTI;
  var lingua = 'it';
  var esperienzaScelta = C.esperienze[0] ? C.esperienze[0].id : null;
  var formazioneScelta = C.formazione[0] ? C.formazione[0].id : null;
  var rottaAnimata = false;

  /* ---------- Utilità ---------- */
  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    if (Array.isArray(v)) return v;
    return v[lingua] != null ? v[lingua] : (v.it != null ? v.it : '');
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function eSegnaposto(s) { return /^\s*\[/.test(s || ''); }
  // Testo con eventuale stile "segnaposto" se inizia con [
  function testo(v) {
    var s = t(v);
    return eSegnaposto(s) ? '<span class="segnaposto">' + esc(s) + '</span>' : esc(s);
  }
  function virgolette(v) {
    var s = t(v);
    if (!s) return '';
    return eSegnaposto(s) ? '<span class="segnaposto">' + esc(s) + '</span>' : '“' + esc(s) + '”';
  }
  function $(id) { return document.getElementById(id); }
  function competenza(id) {
    for (var i = 0; i < C.competenze.length; i++) if (C.competenze[i].id === id) return C.competenze[i];
    return null;
  }
  function doveSviluppata(id) {
    var dove = C.esperienze.filter(function (e) { return (e.competenze || []).indexOf(id) !== -1; })
      .map(function (e) { return e.azienda; });
    C.formazione.forEach(function (f) {
      if ((f.competenze || []).indexOf(id) !== -1) dove.push(t(f.scuola) + ', ' + t(f.titolo));
    });
    (C.progetti || []).forEach(function (pr) {
      if ((pr.competenze || []).indexOf(id) !== -1) dove.push(t(pr.titolo));
    });
    (C.certificazioni || []).forEach(function (c) {
      if ((c.competenze || []).indexOf(id) !== -1) dove.push(t(c.nome));
    });
    return dove;
  }
  var stellaSvg = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="gradStella" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F9CCA8"/><stop offset="1" stop-color="#F4A261"/></linearGradient></defs><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="url(#gradStella)" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  var stellaPiccola = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="#F4A261"/></svg>';

  /* ---------- Menu ---------- */
  var ordineMenu = ['chi', 'formazione', 'esperienze', 'progetti', 'competenze', 'oltre', 'contatti'];
  function disegnaMenu() {
    $('menu').innerHTML = ordineMenu.map(function (k) {
      return '<a href="#' + k + '" data-voce="' + k + '">' + esc(t(C.ui.menu[k])) + '</a>';
    }).join('');
  }

  /* ---------- Intestazioni delle sezioni ---------- */
  function disegnaIntestazioni() {
    var blocchi = document.querySelectorAll('.intestazione[data-sezione]');
    for (var i = 0; i < blocchi.length; i++) {
      var k = blocchi[i].getAttribute('data-sezione');
      var s = C.sezioni[k];
      var html = '<h2>' + esc(t(s.titolo)) + '</h2>';
      if (s.sottotitolo) html += '<p class="sottotitolo">' + testo(s.sottotitolo) + '</p>';
      if (t(s.citazione)) html += '<p class="citazione">' + virgolette(s.citazione) + '</p>';
      blocchi[i].innerHTML = html;
    }
  }

  /* ---------- Presentazione ---------- */
  function disegnaHero() {
    var p = C.presentazione;
    $('heroNome').textContent = C.nome;
    $('heroMotto').innerHTML = virgolette(p.motto);
    $('heroMotto').hidden = !t(p.motto);
    $('heroChiusura').hidden = !t(p.chiusura);
    $('heroIntro').innerHTML = testo(p.testo);
    $('heroChiusura').innerHTML = virgolette(p.chiusura);
    var cv = $('heroCv');
    cv.textContent = t(C.ui.scaricaCv);
    cv.href = t(C.cv);
    $('heroScrivimi').textContent = t(C.ui.scrivimi);
    var foto = $('heroFoto');
    if (C.foto) {
      foto.innerHTML = '<img src="' + esc(C.foto) + '" alt="' + esc(C.nome) + '">';
    } else {
      foto.innerHTML = '<div class="foto-vuota" role="img" aria-label="' + esc(t(C.ui.fotoMancante)) + '"><strong>LE</strong><span>' + esc(t(C.ui.fotoMancante)) + '</span></div>';
    }
  }

  /* ---------- Roadmap ---------- */
  function datiTappa(s) {
    var anno = s.anno || '';
    var luogo = t(s.luogo);
    var ruolo = t(s.ruolo);
    if (s.tipo === 'speciale') { luogo = t(C.ui.eventoSpeciale); ruolo = ''; }
    if (s.tipo === 'prossima') { anno = t(C.ui.prossimaTappa); luogo = ''; ruolo = ''; }
    return { anno: anno, luogo: luogo, ruolo: ruolo };
  }
  function contenutoBox(s) {
    var d = datiTappa(s);
    if (s.tipo === 'prossima') return '<strong class="colore-accento">' + esc(d.anno) + '</strong>';
    if (s.tipo === 'speciale') return '<strong>' + esc(d.anno) + '</strong><span class="luogo colore-umano">' + esc(d.luogo) + '</span>';
    return '<strong>' + esc(d.anno) + '</strong><span class="luogo">' + esc(d.luogo) + '</span><span class="ruolo">' + esc(d.ruolo) + '</span>';
  }
  function disegnaRotta() {
    var tappe = C.roadmap;
    var n = tappe.length;
    var H = 600, x0 = 80, x1 = 955, y0 = 450, y1 = 135;
    var punti = tappe.map(function (s, i) {
      var f = n > 1 ? i / (n - 1) : 0;
      return { x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f };
    });
    var d = 'M' + punti[0].x + ' ' + punti[0].y;
    for (var i = 1; i < n - 1; i++) {
      var m = (punti[i - 1].x + punti[i].x) / 2;
      d += ' C' + m + ' ' + punti[i - 1].y + ' ' + m + ' ' + punti[i].y + ' ' + punti[i].x + ' ' + punti[i].y;
    }
    var a = punti[n - 2], b = punti[n - 1], mm = (a.x + b.x) / 2;
    var d2 = 'M' + a.x + ' ' + a.y + ' C' + mm + ' ' + a.y + ' ' + mm + ' ' + b.y + ' ' + b.x + ' ' + b.y;

    var svg = '<svg viewBox="0 0 1000 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="gradRotta" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#4C63D9"/><stop offset="0.7" stop-color="#4C63D9"/><stop offset="1" stop-color="#895CF2"/>' +
      '</linearGradient></defs>' +
      '<g class="rotta-traccia">' +
      '<path d="' + d + '" fill="none" stroke="url(#gradRotta)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
      '<path d="' + d2 + '" fill="none" stroke="#895CF2" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
      '</g></svg>';

    var html = tappe.map(function (s, i) {
      var p = punti[i];
      var lato = i % 2 === 0 ? 'sotto' : 'sopra';
      var ritardo = (0.15 + (p.x / 1000) * 1.8).toFixed(2) + 's';
      var stileRit = ' style="transition-delay:' + ritardo + '"';
      var segno, alone = '';
      if (s.tipo === 'attuale') { segno = '<span class="tappa-segno attuale"' + stileRit + '></span>'; alone = '<span class="tappa-alone attuale"' + stileRit + '></span>'; }
      else if (s.tipo === 'prossima') { segno = '<span class="tappa-segno prossima"' + stileRit + '></span>'; alone = '<span class="tappa-alone prossima"' + stileRit + '></span>'; }
      else if (s.tipo === 'speciale') { segno = '<span class="tappa-segno stella"' + stileRit + '>' + stellaSvg + '</span>'; alone = '<span class="tappa-alone stella"' + stileRit + '></span>'; }
      else { segno = '<span class="tappa-segno punto"' + stileRit + '></span>'; }
      var classeFilo = s.tipo === 'prossima' ? ' prossima' : (s.tipo === 'speciale' ? ' stella' : '');
      return '<div class="tappa" style="left:' + (p.x / 10) + '%;top:' + (p.y / H * 100) + '%">' +
        alone +
        '<span class="tappa-filo ' + lato + classeFilo + '"' + stileRit + '></span>' +
        segno +
        '<a class="tappa-box ' + lato + '" href="#' + esc(s.vaiA) + '" data-vai="' + esc(s.vaiA) + '"' + stileRit + '>' + contenutoBox(s) + '</a>' +
        '</div>';
    }).join('');

    var rotta = $('rotta');
    rotta.innerHTML = svg + html;
    if (rottaAnimata) rotta.classList.add('parti');

    // Versione per telefono: elenco verticale
    $('rottaLista').innerHTML = tappe.map(function (s) {
      var dd = datiTappa(s);
      var cls = s.tipo === 'attuale' ? 'attuale' : (s.tipo === 'prossima' ? 'prossima' : (s.tipo === 'speciale' ? 'stella' : ''));
      var corpo = '<strong>' + esc(dd.anno) + '</strong>';
      if (dd.luogo) corpo += ' <span class="luogo">' + esc(dd.luogo) + '</span>';
      if (dd.ruolo) corpo += '<br><span class="ruolo">' + esc(dd.ruolo) + '</span>';
      return '<li class="' + cls + '"><a href="#' + esc(s.vaiA) + '" data-vai="' + esc(s.vaiA) + '">' + corpo + '</a></li>';
    }).join('');

    $('rottaAiuto').textContent = t(C.ui.toccaTappa);
  }

  function avviaAnimazioneRotta() {
    var rotta = $('rotta');
    var ridotto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ridotto || !('IntersectionObserver' in window)) { rottaAnimata = true; return; }
    rotta.classList.add('pronta');
    var oss = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) {
          requestAnimationFrame(function () { rotta.classList.add('parti'); });
          rottaAnimata = true;
          oss.disconnect();
        }
      });
    }, { threshold: 0.25 });
    oss.observe(rotta);
  }

  /* ---------- Formazione (stessa impostazione delle esperienze) ---------- */
  function disegnaFormazione() {
    $('formazioneElenco').innerHTML = C.formazione.map(function (f) {
      var scelta = f.id === formazioneScelta;
      return '<button type="button" class="voce-esperienza" id="' + esc(f.id) + '" data-formazione="' + esc(f.id) + '" aria-pressed="' + scelta + '" aria-controls="formazioneDettaglio">' +
        '<span class="periodo"><span class="pallino" aria-hidden="true"></span>' + esc(t(f.periodo)) + '</span>' +
        '<span class="azienda">' + esc(t(f.titolo)) + '</span>' +
        '<span class="ruolo">' + esc(t(f.scuola)) + '</span></button>';
    }).join('');
    disegnaDettaglioFormazione();
    if (C.certificazioni && C.certificazioni.length) {
      $('certificazioni').innerHTML = '<h3 class="sottosezione">' + esc(t(C.ui.certificazioni)) + '</h3>' +
        '<div class="tre-colonne">' + C.certificazioni.map(function (c) {
          return '<article class="scheda certificato">' +
            '<p class="periodo">' + testo(c.data) + (c.inCorso ? '<span class="in-corso">' + esc(t(C.ui.inCorso)) + '</span>' : '') + '</p>' +
            '<h4>' + testo(c.nome) + '</h4>' +
            '<p class="ente">' + testo(c.ente) + '</p>' +
            (c.competenze && c.competenze.length ? '<div class="sviluppate">' + capsuleCompetenze(c.competenze, false) + '</div>' : '') +
            '</article>';
        }).join('') + '</div>';
    }
  }
  function disegnaDettaglioFormazione() {
    var f = C.formazione.filter(function (x) { return x.id === formazioneScelta; })[0];
    if (!f) return;
    var etichette = '';
    if (f.indirizzo) etichette += '<p class="indirizzo"><span>' + esc(t(C.ui.indirizzo)) + '</span>' + esc(t(f.indirizzo)) + '</p>';
    if (f.lingua) etichette += '<p class="lingua-corso">' + esc(t(f.lingua)) + '</p>';
    var righe = '';
    if (f.tesi) righe += '<div><dt>' + esc(t(C.ui.tesi)) + '</dt><dd>' + testo(f.tesi) + '</dd></div>';
    if (f.corsi) righe += '<div><dt>' + esc(t(C.ui.corsi)) + '</dt><dd>' + testo(f.corsi) + '</dd></div>';
    var comp = (f.competenze && f.competenze.length)
      ? '<div class="sviluppate"><p>' + esc(t(C.ui.competenzeSviluppate)) + '</p>' + capsuleCompetenze(f.competenze, false) + '</div>'
      : '';
    $('formazioneDettaglio').innerHTML = '<div class="dettaglio-contenuto">' +
      '<p class="periodo">' + esc(t(f.scuola)) + ', ' + esc(t(f.periodo)) + '</p>' +
      '<h3>' + esc(t(f.titolo)) + '</h3>' +
      (etichette ? '<div class="etichette-formazione">' + etichette + '</div>' : '') +
      (righe ? '<dl class="dati-formazione">' + righe + '</dl>' : '') +
      comp + '</div>';
  }
  function scegliFormazione(id, evidenzia) {
    formazioneScelta = id;
    var voci = document.querySelectorAll('[data-formazione]');
    for (var i = 0; i < voci.length; i++) voci[i].setAttribute('aria-pressed', String(voci[i].getAttribute('data-formazione') === id));
    disegnaDettaglioFormazione();
    if (evidenzia) {
      var det = $('formazioneDettaglio');
      det.classList.remove('evidenzia'); void det.offsetWidth; det.classList.add('evidenzia');
    }
  }

  /* ---------- Esperienze ---------- */
  function capsuleCompetenze(ids, conSuggerimento) {
    return '<ul class="capsule">' + ids.map(function (id) {
      var c = competenza(id);
      if (!c) return '';
      var sugg = '';
      if (conSuggerimento) {
        var dove = doveSviluppata(id);
        if (dove.length) sugg = ' tabindex="0" data-suggerimento="' + esc(t(C.ui.sviluppataIn) + ': ' + dove.join(', ')) + '"';
      }
      return '<li class="capsula"' + sugg + '>' + esc(t(c.nome)) + '</li>';
    }).join('') + '</ul>';
  }
  function disegnaEsperienze() {
    $('esperienzeElenco').innerHTML = C.esperienze.map(function (e) {
      var scelta = e.id === esperienzaScelta;
      return '<button type="button" class="voce-esperienza" data-esperienza="' + esc(e.id) + '" aria-pressed="' + scelta + '" aria-controls="esperienzeDettaglio">' +
        '<span class="periodo"><span class="pallino" aria-hidden="true"></span>' + esc(t(e.periodo)) + '</span>' +
        '<span class="azienda">' + esc(e.azienda) + '</span>' +
        '<span class="ruolo">' + esc(e.ruolo) + '</span></button>';
    }).join('');
    disegnaDettaglio();
  }
  function disegnaDettaglio() {
    var e = C.esperienze.filter(function (x) { return x.id === esperienzaScelta; })[0];
    if (!e) return;
    var punti = t(e.punti) || [];
    $('esperienzeDettaglio').innerHTML = '<div class="dettaglio-contenuto">' +
      '<p class="periodo">' + esc(e.azienda) + ', ' + esc(t(e.periodo)) + '</p>' +
      '<h3>' + esc(e.ruolo) + '</h3>' +
      (e.intro ? '<p class="intro-esperienza">' + testo(e.intro) + '</p>' : '') +
      '<ul class="punti">' + punti.map(function (p) { return '<li>' + (eSegnaposto(p) ? '<span class="segnaposto">' + esc(p) + '</span>' : esc(p)) + '</li>'; }).join('') + '</ul>' +
      '<div class="sviluppate"><p>' + esc(t(C.ui.competenzeSviluppate)) + '</p>' + capsuleCompetenze(e.competenze, false) + '</div>' +
      '</div>';
  }
  function scegliEsperienza(id, evidenzia) {
    esperienzaScelta = id;
    var voci = document.querySelectorAll('[data-esperienza]');
    for (var i = 0; i < voci.length; i++) voci[i].setAttribute('aria-pressed', String(voci[i].getAttribute('data-esperienza') === id));
    disegnaDettaglio();
    if (evidenzia) {
      var det = $('esperienzeDettaglio');
      det.classList.remove('evidenzia'); void det.offsetWidth; det.classList.add('evidenzia');
    }
  }

  /* ---------- Progetti ---------- */
  function voceProgetto(x) {
    if (typeof x === 'string') return '<li>' + (eSegnaposto(x) ? '<span class="segnaposto">' + esc(x) + '</span>' : esc(x)) + '</li>';
    return '<li>' + esc(x.testo) + (x.sotto && x.sotto.length ? '<ul class="sotto-punti">' + x.sotto.map(function (y) { var i = y.indexOf(': '); return '<li>' + (i > 0 ? '<strong>' + esc(y.slice(0, i)) + '</strong>' + esc(y.slice(i)) : esc(y)) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
  }
  function disegnaProgetti() {
    $('progettiGriglia').innerHTML = C.progetti.map(function (p) {
      return '<article class="scheda progetto" id="' + esc(p.id || '') + '">' +
        (p.periodo ? '<p class="periodo">' + testo(p.periodo) + '</p>' : '') +
        '<h3>' + testo(p.titolo) + '</h3>' +
        (p.contesto ? '<p class="contesto">' + testo(p.contesto) + '</p>' : '') +
        '<p class="descrizione">' + testo(p.testo) + '</p>' +
        (p.punti && t(p.punti).length ? '<ul class="punti-progetto">' + t(p.punti).map(voceProgetto).join('') + '</ul>' : '') +
        (p.competenze && p.competenze.length ? '<div class="sviluppate">' + capsuleCompetenze(p.competenze, false) + '</div>' : '') +
        (p.link ? '<a class="link-progetto" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(t(C.ui.vediProgetto)) + '</a>' : '') +
        '</article>';
    }).join('');
  }

  /* ---------- Competenze (raggruppate per categoria) ---------- */
  function disegnaCompetenze() {
    $('competenzeGriglia').innerHTML = C.categorie.map(function (cat) {
      var ids = C.competenze.filter(function (c) { return c.categoria === cat.id; }).map(function (c) { return c.id; });
      if (!ids.length) return '';
      return '<div class="scheda"><h3><span class="pallino" aria-hidden="true"></span>' + esc(t(cat.nome)) + '</h3>' + capsuleCompetenze(ids, true) + '</div>';
    }).join('');
  }

  /* ---------- Fuori dall'ufficio ---------- */
  var icone = {
    healthcare: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M20.8 8.6c0 5.2-8.8 10.9-8.8 10.9S3.2 13.8 3.2 8.6A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.8 2.3z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/></svg>',
    aerospazio: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M12 2.5c3 2.4 4.5 5.7 4.5 9.5v4h-9v-4c0-3.8 1.5-7.1 4.5-9.5z"/><circle cx="12" cy="10" r="1.8"/><path d="M7.5 13.5 5 16.5v2.5l2.5-1.5M16.5 13.5l2.5 3v2.5l-2.5-1.5M10 19.5c.6 1.3 1.2 2 2 2s1.4-.7 2-2"/></svg>',
    automotive: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3.5 16v-3.5l2-5A2 2 0 0 1 7.4 6h9.2a2 2 0 0 1 1.9 1.5l2 5V16"/><path d="M3.5 12.5h17M3.5 16h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/></svg>',
    ai: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 15l1.6-6h1.8l1.6 6M10.2 12.8h3.6M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
    podcast: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
    pallanuoto: '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><defs><linearGradient id="gradPalla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE3C9"/><stop offset="1" stop-color="#F4A261"/></linearGradient></defs><circle cx="24" cy="20" r="13" fill="url(#gradPalla)" stroke="#A8521A" stroke-width="1.6"/><path d="M11.5 16.5c6 2 19 2 25 0M13 26c5-3 17-3 22 0M24 7c-4 4-5.5 21 0 26M24 7c4 4 5.5 21 0 26" fill="none" stroke="#A8521A" stroke-width="1.4" stroke-linecap="round"/><path d="M4 39c4-3 8-3 12 0s8 3 12 0 8-3 12 0 4 2 4 2" fill="none" stroke="#4C63D9" stroke-width="2.2" stroke-linecap="round"/><path d="M4 45c4-3 8-3 12 0s8 3 12 0 8-3 12 0 4 2 4 2" fill="none" stroke="#7D92FF" stroke-width="2.2" stroke-linecap="round"/></svg>'
  };
  function testoConLink(v, link) {
    var s = testo(v);
    return s.replace(/\[\[([^\]]+)\]\]/g, function (m, nome) {
      return link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">' + nome + '</a>' : nome;
    });
  }
  function disegnaOltre() {
    var o = C.oltre;
    var sport = '<div class="scheda"><h3><span class="pallino pallino-umano" aria-hidden="true"></span>' + esc(t(o.sport.titolo)) + '</h3>' +
      '<ul class="voci-sport">' + o.sport.voci.map(function (v) {
        return '<li>' + (icone[v.icona] || '') + '<span>' + esc(t(v.nome)) + '</span></li>';
      }).join('') + '</ul></div>';
    var ii = o.interessi;
    var interessi = '<div class="scheda"><h3><span class="pallino pallino-umano" aria-hidden="true"></span>' + esc(t(ii.titolo)) + '</h3>' +
      '<ul class="voci-interessi">' + ii.voci.map(function (v) {
        return '<li>' + (icone[v.icona] || '') + '<span>' + esc(t(v.nome)) + '</span></li>';
      }).join('') + '</ul>' +
      (ii.podcast && ii.podcast.voci.length ? '<div class="podcast"><p>' + esc(t(ii.podcast.titolo)) + '</p><ul>' +
        ii.podcast.voci.map(function (p) {
          return '<li><a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + icone.podcast + '<span>' + esc(p.nome) + '</span></a></li>';
        }).join('') + '</ul></div>' : '') +
      '</div>';
    $('oltreGriglia').innerHTML = sport + interessi;
    var ev = o.evento;
    var foto = ev.foto
      ? '<img src="' + esc(ev.foto) + '" alt="' + esc(t(ev.titolo)) + '">'
      : '<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="#F4A261"/></svg>';
    $('evento-speciale').innerHTML = '<div>' +
      '<p class="data">' + stellaPiccola + esc(t(ev.etichetta)) + '</p>' +
      '<h3>' + esc(t(ev.titolo)) + '</h3>' +
      '<p class="racconto">' + testoConLink(ev.testo, ev.link) + '</p></div>' +
      '<figure class="evento-figura"><div class="evento-foto">' + foto + '</div>' +
      (ev.foto && ev.crediti ? '<figcaption>' + esc(t(ev.crediti)) + '</figcaption>' : '') + '</figure>';
  }

  /* ---------- Contatti ---------- */
  function disegnaContatti() {
    $('contattiTesto').innerHTML = testo(C.sezioni.contatti.testo);
    $('contattiTesto').hidden = !t(C.sezioni.contatti.testo);
    var az = '<a class="bottone bottone-pieno" href="mailto:' + esc(C.email) + '">' + esc(t(C.ui.scriviEmail)) + '</a>';
    if (C.linkedin) az += '<a class="bottone bottone-vetro" href="' + esc(C.linkedin) + '" target="_blank" rel="noopener">' + esc(t(C.ui.profiloLinkedin)) + '</a>';
    if (C.cv.it) az += '<a class="bottone bottone-vetro" href="' + esc(C.cv.it) + '" target="_blank" rel="noopener">' + esc(t(C.ui.cvItaliano)) + '</a>';
    if (C.cv.en) az += '<a class="bottone bottone-vetro" href="' + esc(C.cv.en) + '" target="_blank" rel="noopener">' + esc(t(C.ui.cvInglese)) + '</a>';
    $('contattiAzioni').innerHTML = az;
    var mail = document.querySelector('.contatti-email');
    if (!mail) {
      mail = document.createElement('p');
      mail.className = 'contatti-email';
      $('contattiAzioni').insertAdjacentElement('afterend', mail);
    }
    mail.textContent = C.email;
  }

  /* ---------- Lingua ---------- */
  function disegnaTutto() {
    document.documentElement.lang = lingua;
    disegnaMenu();
    disegnaIntestazioni();
    disegnaHero();
    disegnaRotta();
    disegnaFormazione();
    disegnaEsperienze();
    disegnaProgetti();
    disegnaCompetenze();
    disegnaOltre();
    disegnaContatti();
    $('apriMenuTesto').textContent = t(C.ui.apriMenu);
    var bottoni = document.querySelectorAll('.lingua button');
    for (var i = 0; i < bottoni.length; i++) bottoni[i].setAttribute('aria-pressed', String(bottoni[i].getAttribute('data-lingua') === lingua));
    aggiornaVoceAttiva();
  }
  function impostaLingua(l) {
    lingua = l;
    try { localStorage.setItem('lingua', l); } catch (e) { /* nessun problema */ }
    disegnaTutto();
  }

  /* ---------- Voce del menu attiva durante lo scorrimento ---------- */
  var sezioneAttiva = 'chi';
  function aggiornaVoceAttiva() {
    var voci = document.querySelectorAll('#menu a');
    for (var i = 0; i < voci.length; i++) {
      if (voci[i].getAttribute('data-voce') === sezioneAttiva) voci[i].setAttribute('aria-current', 'true');
      else voci[i].removeAttribute('aria-current');
    }
  }
  function osservaSezioni() {
    if (!('IntersectionObserver' in window)) return;
    var oss = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) { sezioneAttiva = v.target.id; aggiornaVoceAttiva(); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ordineMenu.forEach(function (id) { var el = $(id); if (el) oss.observe(el); });
  }

  /* ---------- Clic ---------- */
  function chiudiMenu() {
    $('menu').classList.remove('aperto');
    $('apriMenu').setAttribute('aria-expanded', 'false');
    $('apriMenuTesto').textContent = t(C.ui.apriMenu);
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target;
    var lang = el.closest('[data-lingua]');
    if (lang) { impostaLingua(lang.getAttribute('data-lingua')); return; }

    var voceF = el.closest('[data-formazione]');
    if (voceF) { scegliFormazione(voceF.getAttribute('data-formazione'), false); return; }
    var voce = el.closest('[data-esperienza]');
    if (voce) { scegliEsperienza(voce.getAttribute('data-esperienza'), false); return; }

    var vai = el.closest('[data-vai]');
    if (vai) {
      var id = vai.getAttribute('data-vai');
      if (id.indexOf('form-') === 0) {
        ev.preventDefault();
        scegliFormazione(id, true);
        $('formazione').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (id.indexOf('esp-') === 0) {
        ev.preventDefault();
        scegliEsperienza(id, true);
        $('esperienze').scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (el.closest('#apriMenu')) {
      var menu = $('menu');
      var aperto = menu.classList.toggle('aperto');
      $('apriMenu').setAttribute('aria-expanded', String(aperto));
      $('apriMenuTesto').textContent = t(aperto ? C.ui.chiudiMenu : C.ui.apriMenu);
      return;
    }
    if (el.closest('#menu a')) chiudiMenu();
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') chiudiMenu(); });

  /* ---------- Testata che cambia allo scorrimento ---------- */
  window.addEventListener('scroll', function () {
    $('testata').classList.toggle('scorsa', window.scrollY > 20);
  }, { passive: true });

  /* ---------- Avvio ---------- */
  try {
    var salvata = localStorage.getItem('lingua');
    if (salvata === 'it' || salvata === 'en') lingua = salvata;
    else if (navigator.language && navigator.language.toLowerCase().indexOf('it') !== 0) lingua = 'en';
  } catch (e) { /* resta l'italiano */ }
  $('anno').textContent = new Date().getFullYear();
  disegnaTutto();
  avviaAnimazioneRotta();
  osservaSezioni();
})();

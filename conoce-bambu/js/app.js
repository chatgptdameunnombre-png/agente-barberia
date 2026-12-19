(() => {
  const R = document.documentElement, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)]
  const calmado = matchMedia('(prefers-reduced-motion: reduce)').matches, dedo = !calmado && matchMedia('(pointer: coarse)').matches
  const G = window.gsap, ST = window.ScrollTrigger
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, tramo = (p, a, b) => lim((p - a) / (b - a))
  const pon = (el, t) => { if (el && el.textContent !== t) el.textContent = t }
  const estilo = () => R.dataset.estilo
  const ABRIR = { kiki: 'https://tuagentedeia.com/bambu/', gael: 'https://bambu-personal-gael.vercel.app/', mini: 'https://tuagentedeia.com/bambu/' }
  const arte = () => estilo() === 'gael' ? 'gael' : 'kiki'

  const azar = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(8131)
  const estrellas = $('.estrellas')
  for (let i = 0; i < 80; i++) {
    const e = document.createElement('i'), t = 1 + azar() * 2
    e.style.cssText = `left:${azar() * 100}%;top:${azar() * 100}%;width:${t}px;height:${t}px;opacity:${.35 + azar() * .65};animation-delay:${-azar() * 4}s`
    if (i % 5 === 0) e.className = 'viva'
    estrellas.append(e)
  }
  const bosque = $('.bosque'), CANAS = 18
  for (let i = 0; i < CANAS; i++) {
    const e = document.createElement('span'), izq = i % 2, lado = azar(), medio = i > 13, g = 12 + azar() * 16
    const chico = innerWidth < 861, orilla = chico ? 8 : 5, x = medio ? 24 + azar() * 52 : izq ? lado * orilla - (chico ? 4 : 1.6) : 101 - orilla + lado * orilla
    const alto = medio ? 14 + azar() * 12 : 42 + azar() * 56
    e.style.cssText = `left:${x}%;width:${g}px;height:${alto}%;--nudo:${46 + azar() * 34}px`
    e.innerHTML = [.2, .46, .7].map((y, k) => `<i style="top:${y * 100}%;${(k + i) % 2 ? 'left:92%;transform:rotate(-24deg)' : 'right:92%;transform:scaleX(-1) rotate(-24deg)'}"></i>`).join('')
    e.dataset.en = (i * 7 % CANAS) / CANAS * .82; if (medio) e.className = 'medio'
    bosque.append(e)
  }

  const PIEZAS = {
    feliz: { hojas: [217, 26, 199, 127, 312, 150], cola: [132, 192, 94, 112, 213, 229], izq: [141, 286, 72, 119, 209, 392], der: [420, 283, 61, 118, 422, 392], ojos: [[268.5, 305.5, 22, 25, '#82f496', '#6aee8a'], [360, 303, 21.5, 24.5, '#56e57c', '#2dc153']] },
    sueno: { hojas: [212, 31, 194, 122, 308, 150], cola: [122, 190, 104, 119, 209, 229] },
    animo: { hojas: [238, 21, 214, 122, 338, 140], cola: [143, 165, 101, 107, 229, 206], izq: [135, 264, 82, 116, 209, 368], der: [396, 330, 75, 131, 404, 398] },
    orgulloso: { hojas: [201, 28, 191, 125, 295, 150], izq: [132, 294, 80, 115, 208, 398], der: [414, 278, 69, 122, 415, 398] },
    susto: { hojas: [224, 23, 190, 130, 315, 150], cola: [145, 180, 103, 113, 230, 214] }
  }
  let serie = 0
  const broteKiki = m => {
    const P = PIEZAS[m], id = `ojo${++serie}`
    const pieza = (c, f) => P[c] ? `<image class="${c === 'hojas' ? 'brote-hojas' : c}" href="assets/brote/${m}-${f}.webp" x="${P[c][0]}" y="${P[c][1]}" width="${P[c][2]}" height="${P[c][3]}" style="transform-origin:${P[c][4]}px ${P[c][5]}px"/>` : ''
    return `<svg class="bv m-${m}" viewBox="0 0 600 600" aria-hidden="true"><defs>${(P.ojos ?? []).map((o, i) => `<linearGradient id="${id}${i}" x1="0" x2="1"><stop stop-color="${o[4]}"/><stop offset="1" stop-color="${o[5]}"/></linearGradient>`).join('')}</defs><ellipse class="sombra" cx="300" cy="584" rx="132" ry="13"/><g class="todo"><g class="respira">${pieza('cola', 'cola')}${pieza('izq', 'izq')}${pieza('der', 'der')}${pieza('hojas', 'brote')}<image href="assets/brote/${m}.webp" width="600" height="600"/>${(P.ojos ?? []).map((o, i) => `<ellipse class="parpado" cx="${o[0]}" cy="${o[1]}" rx="${o[2]}" ry="${o[3]}" fill="url(#${id}${i})" style="transform-origin:${o[0]}px ${o[1] - o[3]}px"/>`).join('')}</g></g></svg>`
  }
  const GAEL = { sueno: 'sueno', susto: 'calma', feliz: 'animo', animo: 'animo', orgulloso: 'listo' }
  const CAPAS = { cola: [8, 290, 178, 201], cana: [116, 159, 371, 650], 'hoja-izq': [82, 94, 170, 106], 'hoja-der': [232, 7, 155, 184] }
  const logoKiki = luna => `<svg class="lg" viewBox="0 0 630 816" aria-hidden="true">${luna ? '<g class="lg-luna"><circle cx="428.5" cy="330.5" r="193.5" fill="#f4ecd0"/><g fill="#e0d5b0"><circle cx="520" cy="268" r="27"/><circle cx="566" cy="364" r="16"/><circle cx="498" cy="416" r="13"/></g></g>' : ''}<g class="lg-salto"><g class="lg-todo">${Object.entries(CAPAS).map(([n, [x, y, w, h]]) => `<image class="lg-${n}" href="assets/logo/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g></g></svg>`
  const pinta = (b, m) => { if (!b) return; b.dataset.m = m; if (estilo() === 'kiki' && b.closest('#inicio, #duerme')) { if (!$('.lg', b)) b.innerHTML = logoKiki(b.id === 'brote-final'); return } b.innerHTML = `<span>${estilo() === 'gael' ? window.ARTE?.[GAEL[m]] ?? '' : broteKiki(m)}</span>` }
  const gesto = (b, c) => { const s = $('svg', b); if (!s || calmado) return; s.classList.remove(c); void s.getBoundingClientRect(); s.classList.add(c); setTimeout(() => s.classList.remove(c), 760) }

  const hojas = (x, y, n = 14) => {
    if (calmado || !G) return
    for (let i = 0; i < n; i++) {
      const h = document.createElement('i'); h.className = 'hoja-suelta'; document.body.append(h)
      const a = Math.PI * (1.12 + Math.random() * .76), f = 90 + Math.random() * 150
      G.set(h, { x, y, scale: .6 + Math.random() * .8, rotation: Math.random() * 360 })
      G.timeline({ onComplete: () => h.remove() })
        .to(h, { x: x + Math.cos(a) * f, y: y + Math.sin(a) * f, duration: .55, ease: 'power3.out' })
        .to(h, { y: '+=190', x: `+=${Math.random() * 90 - 45}`, rotation: `+=${Math.random() * 400 - 200}`, opacity: 0, duration: 1.5 + Math.random() * .7, ease: 'sine.in' }, '>-.06')
    }
  }
  const desde = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .3] }

  const inicio = $('#brote-inicio'), final = $('#brote-final'), globo = $('#globo')
  let despierto = false, frase = 0, turno = 0, solo = 0, lejos = false
  const dice = t => { if (!t || estilo() === 'kiki') return globo.classList.add('fuera'); globo.classList.remove('fuera'); pon(globo, t) }
  const FRASES = ['¡Vamos por un día más!', '¿Ya tomaste agua?', 'Cinco minutos ya cuentan.', 'Hoy entrenas, ¿verdad?', 'Anota lo que comiste.']
  const nombra = () => { const k = estilo() === 'kiki'; inicio.setAttribute('aria-label', k ? 'Mover el logo de Bambú' : despierto ? 'Saludar a Brote' : 'Despertar a Brote'); final.setAttribute('aria-label', k ? 'Mover el logo de Bambú' : 'Tocar a Brote') }
  const programa = () => { clearTimeout(solo); if (estilo() === 'kiki' && !despierto && scrollY < 40) solo = setTimeout(() => despierta(true), calmado ? 0 : 1900) }
  const duerme = () => {
    turno++; despierto = false; R.classList.remove('despierto', 'amanece'); nombra()
    const p = $('#inicio'); p.classList.remove('nace'); void p.offsetWidth; p.classList.add('nace')
    pinta(inicio, 'sueno'); dice('Tócalo para despertarlo'); if (estilo() === 'mini') { pinta(gBrote, 'sueno'); gHabla('Tócalo para despertarlo') }
    marca(); programa()
  }
  const despierta = sereno => {
    if (despierto) return
    const t = ++turno; clearTimeout(solo); despierto = true; R.classList.add('despierto'); nombra()
    R.classList.add('amanece'); setTimeout(() => R.classList.remove('amanece'), 1900)
    if (sereno !== true) { pinta(inicio, 'susto'); gesto(inicio, 'susto-ya'); dice('¡Ay!') } marca(); alRodar(); if (estilo() === 'mini') { pinta(gBrote, 'susto'); gesto(gBrote, 'susto-ya'); gHabla('¡Ay!') }
    setTimeout(() => { if (t !== turno) return; pinta(inicio, 'feliz'); gesto(inicio, 'salta'); dice('¡Buenos días! ¿Empezamos?'); if (estilo() === 'mini' && (!actual || actual.id === 'inicio')) { pinta(gBrote, 'feliz'); gesto(gBrote, 'salta'); gHabla('¡Buenos días! ¿Empezamos?', 3600) } }, calmado || sereno === true ? 0 : 850)
  }
  inicio.addEventListener('click', () => {
    if (!despierto) return despierta()
    if (inicio.dataset.m === 'susto' && estilo() !== 'kiki') return
    gesto(inicio, 'salta'); hojas(...desde(inicio), 9); dice(FRASES[frase++ % FRASES.length])
  })
  final.addEventListener('click', () => { gesto(final, 'salta'); hojas(...desde(final), 9) })
  $$('.portada-k .lk-letra').forEach(l => l.addEventListener('pointerenter', () => { if (G && !calmado && !G.isTweening(l)) G.timeline().to(l, { y: -16, scaleY: 1.06, duration: .16, ease: 'power2.out' }).to(l, { y: 0, scaleY: 1, duration: .55, ease: 'bounce.out' }) }))
  if (matchMedia('(hover: hover)').matches && !calmado) addEventListener('pointermove', e => {
    const v = (e.clientX / innerWidth - .5)
    const t = e.target.closest?.('.juego, .liga'); if (t && estilo() === 'mini') { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`) }
    R.style.setProperty('--mira', `${(v * 5).toFixed(2)}deg`); R.style.setProperty('--mirax', `${(v * 14).toFixed(1)}px`)
  }, { passive: true })

  const guia = $('#guia'), gBrote = $('.brote', guia), gDice = $('#guia-dice'), gCaja = gDice.parentElement, logoK = $('.portada-k .logo-kiki')
  let gLogo = null, gFin = null, gCalla = 0
  const gHabla = (t, ms) => { clearTimeout(gCalla); if (!t) return gDice.classList.add('fuera'); pon(gDice, t); gDice.classList.remove('fuera'); if (ms) gCalla = setTimeout(() => gDice.classList.add('fuera'), ms) }
  const gAnimo = m => { if (estilo() !== 'mini' || gBrote.dataset.m === m && gBrote.firstChild) return; pinta(gBrote, m); if (m !== 'sueno') gesto(gBrote, 'salta') }
  const gMide = () => { if (estilo() !== 'mini') return; const r = logoK.getBoundingClientRect(); gLogo = { x: r.left + r.width * .512, y: r.top + scrollY + r.height * .39, w: r.width }; const f = $('.gigante img').getBoundingClientRect(); gFin = { x: f.left + f.width * .512, y: f.top + scrollY + f.height * .39, w: f.width } }
  const gMueve = () => {
    if (estilo() !== 'mini' || !gLogo) return
    const w = innerWidth, h = innerHeight, chico = w < 861, t = lim(scrollY / (h * .62)), e = t * t * (3 - 2 * t)
    const tope = document.body.scrollHeight - h, z = lim((scrollY - tope + h * .42) / (h * .4)), u = z * z * (3 - 2 * z)
    const s0 = gLogo.w * .42, s1 = chico ? 62 : 104, s2 = Math.min(gFin.w * .3, h * .34, 270), s = mez(mez(s0, s1, e), s2, u), cx = mez(mez(gLogo.x, w - s1 / 2 - (chico ? 4 : 10), e), gFin.x, u)
    const pie = mez(mez(gLogo.y - scrollY, h - (chico ? 12 : 30), e) - Math.sin(t * Math.PI) * 34, gFin.y - scrollY, u) - Math.sin(z * Math.PI) * 46, junto = t < .4 || z > .6
    guia.style.transform = `translate3d(${(cx - s / 2).toFixed(1)}px,${(pie - s * .972).toFixed(1)}px,0) scale(${(s / 200).toFixed(4)})`
    gCaja.style.transform = junto ? `translate3d(${Math.min(cx + s * .24, w - gCaja.offsetWidth - 10).toFixed(1)}px,${(pie - s * .98).toFixed(1)}px,0)` : `translate3d(calc(${w - 14}px - 100%),calc(${(pie - s * .98).toFixed(1)}px - 100%),0)`
    gDice.style.borderRadius = junto ? '16px 16px 16px 4px' : '16px 16px 4px 16px'
  }
  const gSeccion = s => {
    if (estilo() !== 'mini') return
    if (s.id === 'inicio') { gAnimo(despierto ? 'feliz' : 'sueno'); return gHabla(despierto ? '' : 'Tócalo para despertarlo') }
    gAnimo(s.dataset.animo); if (innerWidth > 860 && s.id !== 'garmin') gHabla(s.dataset.dice, 4200); else gHabla('')
  }
  gBrote.addEventListener('click', () => {
    if (!despierto) return despierta()
    gesto(gBrote, 'salta'); hojas(...desde(gBrote), 6); gHabla(scrollY < innerHeight * .4 ? FRASES[frase++ % FRASES.length] : actual?.dataset.dice, 3200)
  })

  $$('[data-palabras]').forEach(p => {
    const parte = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 1) return parte(c)
      const f = document.createDocumentFragment()
      c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w ? ' ' : ''); const s = document.createElement('span'); s.className = 'p'; s.textContent = w; f.append(s) })
      c.replaceWith(f)
    })
    parte(p)
  })

  const secciones = $$('main > section')
  const nodos = secciones.filter(s => s.dataset.nombreHora), cana = $('.cana')
  cana.insertAdjacentHTML('afterbegin', '<div class="cana-hecho"></div>')
  nodos.forEach((s, i) => {
    const a = document.createElement('a'); a.href = `#${s.id}`; a.style.top = `${i / (nodos.length - 1) * 100}%`
    const t = document.createElement('span'); t.textContent = s.dataset.nombreHora; a.append(t); cana.append(a)
  })
  const escenario = $('.escenario'), vivos = $('.vivos'); let sembrado = 0
  vivos.innerHTML = '<svg class="pasto atras" preserveAspectRatio="none"></svg>' + Array.from({ length: 16 }, () => `<i style="left:${(azar() * 100).toFixed(1)}%;top:${(34 + azar() * 46).toFixed(1)}%;--x:${(azar() * 70 - 35).toFixed(0)}px;--t:${(5 + azar() * 6).toFixed(1)}s;--d:${(-azar() * 8).toFixed(1)}s"></i>`).join('')
  const siembra = () => {
    const w = Math.round(innerWidth * 1.04), k = lim(logoK.getBoundingClientRect().width / 1000, .44, 1), clave = `${w}/${k}`; if (clave === sembrado) return; sembrado = clave; R.style.setProperty('--kp', k)
    $$('.pasto').forEach((s, n) => {
      const atras = s.classList.contains('atras'), h = 80 * k, y = x => h - (atras ? 20 : 13) * k - Math.sin(x / w * 7 + n * 2.1) * 6 * k
      let d = `M-4 ${h + 2}L-4 ${y(0).toFixed(1)}`
      for (let x = 0; x < w;) {
        const a = (3 + azar() * 4) * k + 1, alto = (azar() < .16 ? 26 + azar() * 22 : 8 + azar() * 15) * k, ladea = (azar() - .42) * 16 * k, b = y(x)
        d += `L${x.toFixed(1)} ${b.toFixed(1)}Q${(x + a * .2 + ladea * .2).toFixed(1)} ${(b - alto * .6).toFixed(1)} ${(x + a / 2 + ladea).toFixed(1)} ${(b - alto).toFixed(1)}Q${(x + a * .9 + ladea * .3).toFixed(1)} ${(b - alto * .5).toFixed(1)} ${(x + a).toFixed(1)} ${y(x + a).toFixed(1)}`; x += a
      }
      s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = `<path d="${d}L${w + 4} ${h + 2}Z"/>`
    })
  }
  const enlaces = $$('a', cana), sol = $('.sol'), luna = $('.luna'), cuerdas = $$('span', bosque)
  let actual = null, tope = [], solK = null, ancho0 = innerWidth, alto0 = innerHeight, lugar = null
  const tramoDe = s => { const i = secciones.indexOf(s), t = tope[i], H = (tope[i + 1] ?? document.body.scrollHeight) - t; return [t, H, H - innerHeight] }
  const guarda = () => { const [t, H, r] = tramoDe(actual), d = scrollY - t; lugar = [actual, ...(r < innerHeight * .5 ? [3, d / H] : d < 0 ? [0, d / innerHeight] : d > r ? [2, (d - r) / innerHeight] : [1, d / r])] }
  const vuelve = ([s, z, v]) => { const [t, H, r] = tramoDe(s); scrollTo({ top: [t + v * innerHeight, t + v * Math.max(0, r), t + Math.max(0, r) + v * innerHeight, t + v * H][z], behavior: 'instant' }) }
  const firme = (s, top) => { const i = document.createElement('i'); i.className = 'parada'; i.style.top = top; s.append(i); return i }
  const largas = dedo ? ['#redes', '#dia', '#dudas'].map(q => ({ s: $(q), n: 0, marcas: [] })) : []
  const mide = () => {
    largas.forEach(o => { const v = $('.fijo').offsetHeight, sobra = o.s.offsetHeight - v, n = sobra > v * .13 ? Math.ceil(sobra / (v * .85)) : 0; if (n === o.n) return; o.n = n; o.s.classList.toggle('larga', n > 0); while (o.marcas.length < n) o.marcas.push(firme(o.s, 0)); o.marcas.forEach((m, i) => { m.style.top = `calc((100% - 100svh) * ${Math.min(1, (i + 1) / Math.max(1, n))})` }) })
    tope = secciones.map(s => s.getBoundingClientRect().top + scrollY); gMide(); if (estilo() !== 'kiki') return
    const p = escenario.style.getPropertyValue('--p'); escenario.style.setProperty('--p', 0)
    const r = inicio.getBoundingClientRect(), a = escenario.getBoundingClientRect(), e = r.width / 630
    solK = { x: r.left + 235 * e, y: r.top - a.top + 137 * e, d: 387 * e }; escenario.style.setProperty('--p', p || 0); siembra()
  }
  function marca () {
    const s = actual ?? secciones[0], c = s.id === 'inicio' && despierto ? 'alba' : s.dataset.cielo
    R.dataset.en = s.id; R.dataset.cielo = c; R.dataset.luz = s.dataset.luz ?? 'noche'; R.dataset.tono = s.dataset.tono
    $('meta[name=theme-color]').content = estilo() === 'mini' ? '#050706' : estilo() === 'gael' ? '#090e0b' : { noche: '#070b1c', alba: '#1d2459', manana: '#83cdf8', dia: '#5dbcf5', ocaso: '#221a4d' }[c]
  }
  const alRodar = () => {
    const y = scrollY, h = innerHeight, fin = document.body.scrollHeight - h, total = lim(y / fin)
    R.classList.toggle('paso', y > h * .6)
    if (y > 40) despierta()
    if (y > h * .9) lejos = true; else if (lejos && y < 4) { lejos = false; duerme() }
    let i = 0; while (i < tope.length - 1 && tope[i + 1] <= y + h * .5) i++
    if (secciones[i] !== actual) { actual = secciones[i]; marca(); gSeccion(actual) }
    if (innerWidth === ancho0) guarda()
    gMueve()
    const n = nodos.map(s => tope[secciones.indexOf(s)]); let q = 0; while (q < n.length - 1 && n[q + 1] <= y + 2) q++
    const t = q < n.length - 1 ? lim((y - n[q]) / (n[q + 1] - n[q])) : 1, v = q < n.length - 1 ? (q + t) / (n.length - 1) : 1
    cana.style.setProperty('--v', v); enlaces.forEach((a, j) => a.classList.toggle('ya', v >= j / (n.length - 1) - .004))
    cuerdas.forEach(c => c.style.setProperty('--c', tramo(total, +c.dataset.en, +c.dataset.en + .2).toFixed(3)))
    const ic = secciones.findIndex(s => s.id === 'garmin'), w = innerWidth, d = tramo(y, h * .2, tope[ic] - h * .5), d2 = tramo(y, tope[ic] - h * .5, tope[ic + 1] - h * .7)
    const k = estilo() === 'kiki' && solK, [x0, y0] = k ? [.66, .14] : [.1, .56], x = mez(w * x0, w * .8, d) + d2 * w * .12, alto = h * (y0 - (y0 + .04) * (1 - (1 - lim(d / .3)) ** 2) + (w < 861 ? 1 - (1 - d2) ** 4 : d2) * 1.15)
    if (k) {
      const a = tramo(y, 0, h * .95), e = a * a * (3 - 2 * a), s = mez(solK.d, w < 861 ? 78 : 108, e) / 240, b = tramo(y, 0, h * .78); escenario.style.setProperty('--p', (calmado ? 0 : b * (.35 + .65 * b)).toFixed(4))
      R.style.setProperty('--halo', e.toFixed(3)); sol.style.transform = `translate3d(${mez(solK.x, x, e).toFixed(1)}px,${(despierto ? mez(calmado ? solK.y - y : solK.y, alto, e) : h * 1.02).toFixed(1)}px,0) scale(${s.toFixed(4)})`
    } else sol.style.transform = `translate3d(${x.toFixed(1)}px,${(despierto ? alto : h).toFixed(1)}px,0)`
    luna.style.transform = w < 861 ? `translate3d(${(w * .68).toFixed(0)}px,${(h * .2 - y * .5).toFixed(0)}px,0)` : `translate3d(${(w * .86 - 37).toFixed(0)}px,${(h * .13).toFixed(0)}px,0)`
  }

  const rad = g => g * Math.PI / 180, cam = $('#camara'), capas = ['.cuerpo-sombra', '.cuerpo-linea', '.cuerpo-punto'].map(s => $(s, cam))
  const pose = (d, ox = 0, oy = 0) => {
    const f = [190 + ox, 650 + oy], sh = rad(mez(4, 30, d)), th = rad(mez(2, 90, d)), to = rad(mez(3, 35, d)), b1 = rad(mez(14, 66, d)), b2 = rad(mez(24, 148, d))
    const r = [f[0] + 126 * Math.sin(sh), f[1] - 126 * Math.cos(sh)], c = [r[0] - 132 * Math.sin(th), r[1] - 132 * Math.cos(th)]
    const s = [c[0] + 150 * Math.sin(to), c[1] - 150 * Math.cos(to)], e = [s[0] + 80 * Math.sin(b1), s[1] + 80 * Math.cos(b1)], m = [e[0] + 74 * Math.sin(b2), e[1] + 74 * Math.cos(b2)]
    const q = [s[0] + 62 * Math.sin(to * .5), s[1] - 62 * Math.cos(to * .5)]
    return { f, p: [f[0] + 44, f[1] + 8], r, c, s, e, m, q }
  }
  const li = (...p) => `M${p.map(v => v.map(n => n.toFixed(1)).join(' ')).join('L')}`
  const LAGARTIJA = [{ f: [46, 624], p: [58, 648], r: [112, 602], c: [178, 578], s: [282, 542], e: [290, 596], m: [294, 648], q: [336, 520] }, { f: [46, 626], p: [58, 648], r: [112, 622], c: [180, 616], s: [286, 606], e: [240, 576], m: [294, 648], q: [342, 596] }]
  const PLANCHA = { f: [46, 626], p: [58, 648], r: [112, 610], c: [178, 594], s: [282, 572], e: [286, 642], m: [340, 648], q: [336, 556] }
  const DOMINADA = [{ f: [134, 612], p: [112, 638], r: [204, 580], c: [194, 474], s: [206, 350], e: [212, 284], m: [214, 218], q: [218, 300] }, { f: [128, 502], p: [104, 526], r: [200, 476], c: [188, 372], s: [196, 252], e: [246, 298], m: [214, 218], q: [208, 198] }]
  const JUNTAS = ['f', 'p', 'r', 'c', 's', 'e', 'm', 'q'], entre = (a, b, t) => Object.fromEntries(JUNTAS.map(k => [k, [mez(a[k][0], b[k][0], t), mez(a[k][1], b[k][1], t)]]))
  const suave = t => t * t * (3 - 2 * t), onda = t => (1 - Math.cos(2 * Math.PI * t)) / 2
  const MUESTRA = [[d => entre(...LAGARTIJA, d), .66, 12, -8, 1], [d => entre(...DOMINADA, d), .74, 16, -6, .88], [() => PLANCHA, .66, 12, -8, 1], [pose, 1, 30, -16, .86]]
  const dibuja = (A, g, lx, ly) => {
    const n = v => (v * g).toFixed(1), B = Object.fromEntries(['f', 'p', 'r', 'c'].map(k => [k, [A[k][0] + lx, A[k][1] + ly]]))
    capas[0].innerHTML = `<path stroke-width="${n(46)}" d="${li(B.c, B.r, B.f)}"/><path stroke-width="${n(34)}" d="${li(B.f, B.p)}"/><path stroke-width="${n(52)}" d="${li(A.c, A.r, A.f)}"/><path stroke-width="${n(34)}" d="${li(A.f, A.p)}"/><path stroke-width="${n(84)}" d="${li(A.c, A.s)}"/><path stroke-width="${n(32)}" d="${li(A.s, A.e, A.m)}"/><path stroke-width="${n(66)}" d="${li(A.q, [A.q[0] + 3, A.q[1] - 8 * g])}"/>`
    capas[1].innerHTML = `<path class="lejos-l" d="${li(B.c, B.r, B.f, B.p)}"/><path d="${li(A.c, A.r, A.f, A.p)}"/><path d="${li(A.q, A.s, A.c)}"/><path d="${li(A.s, A.e, A.m)}"/>`
    capas[2].innerHTML = [A.q, A.s, A.e, A.m, A.c, A.r, A.f].map(v => `<circle cx="${v[0].toFixed(1)}" cy="${v[1].toFixed(1)}" r="${n(9)}"/>`).join('')
  }
  const REPS = [1, 1, .7, 1, 1], FASES = [0, .27, .42, .88, 1], ePasos = $$('#e-pasos li'), elige = $$('#cam-elige b'), cuerpo = $('.cam-cuerpo', cam), barra = $('.cam-barra', cam)
  const entrena = p => {
    const k = p < FASES[1] ? 0 : p < FASES[2] ? 1 : p < FASES[3] ? 2 : 3, u = tramo(p, FASES[k], FASES[k + 1])
    ePasos.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ya', i < k) }); cam.dataset.paso = k
    const lejosC = innerWidth < 861 ? .86 : 1
    let zoom = lejosC, d = 0, malo = false, hechas = k === 3 ? 4 : 0
    if (k === 0) {
      const x = u * 3.75, n = Math.min(3, Math.floor(x)), t = x - n, m = n ? suave(lim(t / .3)) : 1, [fig, g, lx, ly] = MUESTRA[n], antes = MUESTRA[Math.max(0, n - 1)]
      const A = fig(onda(tramo(t, n ? .3 : 0, 1)) * (n === 3 ? 0 : 1)), Z = n ? entre(antes[0](0), A, m) : A
      dibuja(Z, mez(antes[1], g, m), mez(antes[2], lx, m), mez(antes[3], ly, m)); barra.style.opacity = n === 1 ? m : n === 2 ? 1 - m : 0; zoom = mez(antes[4], MUESTRA[n][4], m)
      elige.forEach((e, i) => e.classList.toggle('on', i === n)); cam.style.setProperty('--cual', n)
    } else {
      barra.style.opacity = 0; elige.forEach((e, i) => e.classList.toggle('on', i === 3)); cam.style.setProperty('--cual', 3)
      let t = 0
      if (k === 1) zoom = u < .34 ? mez(.86, 1.5, suave(u / .34)) : mez(1.5, lejosC, suave(lim((u - .34) / .4)))
      if (k === 2) {
        const x = tramo(u, 0, .96) * REPS.length, n = Math.min(REPS.length - 1, Math.floor(x)), pico = REPS[n]; t = x >= REPS.length ? 1 : x - n
        d = pico * onda(t); hechas = REPS.filter((r, i) => r === 1 && (i < n || (i === n && t > .88))).length; malo = pico < 1 && t > .46
      }
      dibuja(pose(d), 1, 30, -16)
      pon($('#cam-voz'), k === 1 ? zoom > 1.04 ? 'No te veo completo. Aléjate un poco.' : u > .74 ? '¡Listo!' : 'Ponte en posición.' : hechas === 4 ? '¡Cuatro!' : malo ? 'Te faltó bajar. No cuenta.' : t > .88 ? `¡Así! Llevas ${hechas}.` : d > .95 ? '¡Abajo! Ahora sube.' : t > .5 ? 'Sube completo.' : 'Baja despacio.')
    }
    { const s = zoom.toFixed(3), y = zoom > 1 ? 650 + (zoom - 1) * 200 : 650; cuerpo.setAttribute('transform', `translate(195 ${y.toFixed(1)}) scale(${s}) translate(-195 -650)`) }
    cam.classList.toggle('cabe', k > 1 || (k === 1 && u > .74)); cam.classList.toggle('mal', malo); cam.style.setProperty('--h', d.toFixed(3)); pon($('#cam-pct'), `${Math.round(d * 100)}%`)
    if ($('#cam-num').textContent !== String(hechas)) { const b = $('#cam-num'); pon(b, String(hechas)); if (G && !calmado && hechas) G.fromTo(b, { scale: 1.3 }, { scale: 1, duration: .5, ease: 'back.out(3)', transformOrigin: '0 60%' }) }
    pon($('#cam-falta'), hechas < 4 ? `Meta 4 · ${hechas === 3 ? 'falta 1' : `faltan ${4 - hechas}`}` : '¡Meta cumplida!')
    pon($('#cam-min b'), hechas === 4 ? '+1 min' : '+0 min')
  }

  const cortina = $('#cortina'), feed = $('.ct-feed'), cortinas = $$('.ct-canas i'), pasos = $$('#pasos li'), avisoC = $('#ct-aviso')
  const pantallas = p => {
    const a = tramo(p, .03, .27), b = tramo(p, .28, .4), c = tramo(p, .5, .72), d = tramo(p, .76, .87), e = tramo(p, .88, .97), reps = Math.floor(c * 10.99), cierra = b * (1 - d)
    feed.style.setProperty('--y', (a * .62 + e * .14).toFixed(4))
    cortinas.forEach(i => i.style.setProperty('--c', tramo(cierra, +i.style.getPropertyValue('--i') * .07, +i.style.getPropertyValue('--i') * .07 + .56).toFixed(3)))
    avisoC.classList.toggle('on', b > .75 && d < .16); avisoC.classList.toggle('listo', reps >= 10)
    pon($('#ct-titulo'), reps >= 10 ? '¡Cinco minutos!' : 'Se acabó tu tiempo'); pon($('#ct-reps'), String(reps)); pon($('#ct-gana'), reps ? `+${Math.floor(reps / 2)} min` : 'Haz 10 y abre 5 minutos')
    const abre = d > .4, quedan = 300 - Math.round(e * 120)
    pon($('#ct-min'), abre ? `${Math.floor(quedan / 60)}:${String(quedan % 60).padStart(2, '0')}` : String(p < .5 ? Math.round(60 * (1 - a)) : Math.floor(reps / 2)))
    pon($('#ct-que'), !abre ? 'min para hoy' : p > .975 ? 'vuelven a tu saldo' : 'y se cierra')
    cortina.classList.toggle('poco', p < .5 && a > .8); cortina.classList.toggle('vuelve', p > .975)
    const k = p < .28 ? 0 : p < .48 ? 1 : p < .76 ? 2 : 3; pasos.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ya', i < k) })
  }

  const FALLAS = [9, 17, 31], LARGO = [86, 100, 84, 92, 100, 88, 96, 82, 100, 0, 90, 100, 86, 94, 88, 100, 92, 0, 84, 98, 100, 90, 86, 100, 94, 88, 100, 92, 96, 84, 100, 0, 90, 100, 100]
  const dias = $('#dias'), cartas = $$('#cartas li')
  dias.innerHTML = [0, 1, 2, 3, 4].map(s => `<div><span>${LARGO.slice(s * 7, s * 7 + 7).map(v => v ? `<i class="${v === 100 ? 'flor' : ''}" style="--a:${v}"></i>` : '<i class="falla" style="--a:24"></i>').join('')}</span><small>Semana ${s + 1}</small></div>`).join('')
  const tallos = $$('i', dias), cuentaR = $('.racha-cuenta'); let rachaAntes = 0
  const racha = p => {
    const n = tramo(p, .05, .93) * LARGO.length, hoy = Math.min(LARGO.length, Math.floor(n + .35)), va = LARGO.slice(0, hoy).filter(Boolean).length, falla = FALLAS.includes(hoy - 1)
    tallos.forEach((t, i) => t.style.setProperty('--g', lim(n - i).toFixed(3)))
    pon($('#racha-n'), String(va)); cuentaR.classList.toggle('falla', falla)
    pon($('#racha-dia'), !hoy ? 'Hoy empiezas' : falla ? `Día ${hoy}: fallaste. Se perdona.` : LARGO[hoy - 1] === 100 ? `Día ${hoy}: al 100%` : `Día ${hoy}: cumplido`)
    cartas.forEach(l => { const ya = va >= +l.dataset.d; if (ya && !l.classList.contains('on') && va > rachaAntes && !calmado) { const r = l.getBoundingClientRect(); if (r.top > 0 && r.top < innerHeight) hojas(...desde(l), 9) } l.classList.toggle('on', ya) })
    if (va !== rachaAntes && G && !calmado && va > rachaAntes) G.fromTo('#racha-n', { scale: 1.14 }, { scale: 1, duration: .35, ease: 'back.out(3)', overwrite: true })
    rachaAntes = va
  }

  const ruta = $('#ruta'), punto = $('#punto'), largo = ruta.getTotalLength?.() ?? 0, caras = $$('.reloj-caja > *'), llego = $('#llego'), muneca = $('#muneca'), gPasos = $$('#g-pasos li')
  const reloj = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
  const LLEGA = [['Lagartijas', '12 repeticiones', 'Desde el reloj'], ['Estiramiento', 'Hábito cumplido', 'Desde el reloj'], ['$120', 'Gasto anotado', 'Desde el reloj'], ['5.20 km', 'En 31:14, a 6:00 por km', 'Garmin']], CORTES = [.02, .22, .42, .62, 1]
  let yaLlego = false
  const garmin = p => {
    const k = p < CORTES[1] ? 0 : p < CORTES[2] ? 1 : p < CORTES[3] ? 2 : 3, t = tramo(p, CORTES[k], CORTES[k + 1]), c = k === 3 ? tramo(t, .08, .72) : 0, ya = k === 3 ? t > .74 : t > .42
    const sube = k === 3 ? 0 : Math.min(2, Math.floor(tramo(t, .04, .3) * 2.999)); muneca.classList.toggle('hecho', k < 3 && t > .4)
    muneca.style.setProperty('--aro', [ya ? 2 / 3 : 1 / 3, ya ? .5 : .25, ya ? 1 : .5, 1][k])
    pon($('#r-reps'), String(k ? 12 : 10 + sube)); pon($('#r-gasto'), `$${k === 2 ? 100 + sube * 10 : 120}`); pon($('#r-habitos'), `Hábitos, ${k === 1 && ya ? 2 : 1} de 4`)
    pon($('#r-cuenta'), k === 2 && ya ? 'Efectivo' : '¿Cuánto fue?'); pon($('#r-sigue'), k === 2 && ya ? 'Anotado' : 'Siguiente')
    caras.forEach((e, i) => e.classList.toggle('on', i === k)); gPasos.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ya', i < k) })
    muneca.classList.toggle('corre', k === 3); muneca.classList.toggle('pica', k === 3 ? t > .72 && t < .82 : t > .34 && t < .56)
    ruta.style.setProperty('--falta', (1 - c).toFixed(4)); const q = ruta.getPointAtLength(largo * c); punto.setAttribute('cx', q.x); punto.setAttribute('cy', q.y)
    pon($('#r-km'), (5.2 * c).toFixed(2)); pon($('#r-tiempo'), reloj(1874 * c))
    if (ya) { pon($('#ll-que'), LLEGA[k][0]); pon($('#ll-dato'), LLEGA[k][1]); pon($('#ll-sello'), LLEGA[k][2]) }
    if (ya && !yaLlego && !calmado) { const r = llego.getBoundingClientRect(); if (r.top > 0 && r.top < innerHeight) if (k === 3) hojas(r.left + r.width / 2, r.top, 8) }
    yaLlego = ya; llego.classList.toggle('on', ya)
  }

  const filas = $$('#liga li'), tu = filas.find(f => f.dataset.u === 'tu'); let puestoAntes = 2
  const amigos = p => {
    const g = Math.min(6, Math.floor(tramo(p, .06, .9) * 6.999)), pts = 17 + g
    pon($('.pts b', tu), String(pts)); pon($('#liga-hoy'), `hoy ${g} de 6`)
    const orden = filas.map(f => ({ f, n: f === tu ? pts - .5 : +f.dataset.p })).sort((a, b) => b.n - a.n)
    orden.forEach(({ f }, i) => { f.style.setProperty('--l', i); f.dataset.l = i; pon($('.lugar', f), String(i + 1)) })
    const mio = orden.findIndex(o => o.f === tu), arriba = orden[mio - 1]
    const falta = arriba ? +arriba.f.dataset.p - pts + 1 : 0
    pon($('#liga-frase'), arriba ? `Te ${falta === 1 ? 'falta 1 punto' : `faltan ${falta} puntos`} para pasar a ${$('.quien b', arriba.f).textContent}.` : '¡Vas en primer lugar!')
    if (mio < puestoAntes && !calmado) { const r = tu.getBoundingClientRect(); if (r.top > 0 && r.top < innerHeight) hojas(r.left + 60, r.top, mio ? 8 : 20) }
    puestoAntes = mio
  }

  const frasePal = $$('#que-es .p')
  const lema = p => frasePal.forEach((w, i) => w.style.setProperty('--o', mez(.16, 1, tramo(p, i / frasePal.length * .8, i / frasePal.length * .8 + .2)).toFixed(3)))

  const marcaPaso = (tel, ps, k) => { ps.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ya', i < k) }); tel.dataset.paso = k }
  const guiada = $('#guiada'), partes = $$('#todo li'), delDia = $$('.cm-dia li'), premios = $$('.cm-gana li')
  const rollo = $('.cm-rollo'), tira = rollo.firstElementChild
  let vanAntes = -1
  const como = p => {
    const van = Math.min(8, Math.floor(tramo(p, .02, .74) * 8.999)), k = p < .8 ? 0 : 1, u = lim((p - .8) / .16)
    guiada.dataset.paso = k; partes.forEach((l, i) => { l.classList.toggle('on', i < van); l.classList.toggle('ahora', !k && i === van - 1) })
    delDia.forEach((l, i) => l.classList.toggle('on', i < van)); pon($('#cm-van'), van === 8 ? '¡Día cumplido!' : `${van} de 8`); $('#cm-barra').style.setProperty('--v', van / 8)
    if (van !== vanAntes) { vanAntes = van; const l = delDia[Math.min(7, van)]; const y = Math.max(0, l.offsetTop - delDia[0].offsetTop + l.offsetHeight - rollo.clientHeight); tira.style.translate = `0 ${-y}px`; rollo.classList.toggle('bajo', y > 0) }
    premios.forEach((l, i) => l.classList.toggle('on', k === 1 && u > i * .28))
  }
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="#"]'), s = a && !a.matches('.marca') && document.getElementById(a.hash.slice(1)); if (!s || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault(); const r = s.getBoundingClientRect(); history.pushState(null, '', a.hash); const esc = guion.find(g => g.s === s), f = +(a.dataset.f ?? 0), m = esc && esc.marcas[Math.max(0, esc.pasos.findIndex(x => x[0] >= f))]; scrollTo({ top: m ? m.getBoundingClientRect().top + scrollY : r.top + scrollY + (calmado ? 0 : (r.height - innerHeight) * f), behavior: calmado ? 'instant' : 'smooth' })
  })

  const platoT = $('#plato'), dPasos = $$('#d-pasos li'), come = $$('.fz-come li'), enPlato = $$('.pl-va'), tiempos = $$('.fz-falta li')
  const comida = p => {
    const k = Math.min(2, Math.floor(p * 3)), u = k === 2 ? lim((p - .6667) / .28) : p * 3 - k
    marcaPaso(platoT, dPasos, k); come.forEach((l, i) => l.classList.toggle('on', k > 0 || u > .2 + i * .22))
    enPlato.forEach((g, i) => g.classList.toggle('on', k > 1 || k === 1 && u > .04 + i * .12))
    const c = k > 1 ? 1 : k ? suave(tramo(u, .1, .66)) : 0; pon($('#pl-kcal'), String(Math.round(379 * c))); pon($('#pl-prot'), `${Math.round(17 * c)} g`)
    const a = k === 2 ? suave(tramo(u, .1, .9)) : 0, n = Math.round(17 + 105 * a); platoT.style.setProperty('--a', (n / 122).toFixed(4)); pon($('#aro-n'), `${n} g`)
    pon($('#aro-falta'), n === 122 ? '¡Meta cumplida!' : `Te faltan ${122 - n} g`); platoT.classList.toggle('lista', n === 122); tiempos.forEach((l, i) => l.classList.toggle('on', [17, 66, 122][i] <= n))
  }

  const agenda = $('#agenda'), mPasos = $$('#m-pasos li'), hacer = $$('.fz-hacer li'), habitos = $$('.fz-habitos li')
  const mente = p => {
    const k = Math.min(2, Math.floor(p * 3)), u = k === 2 ? lim((p - .6667) / .28) : p * 3 - k
    marcaPaso(agenda, mPasos, k); const s = Math.round(300 * (k ? 1 : tramo(u, .06, .7)))
    agenda.style.setProperty('--l', (s / 300).toFixed(3)); pon($('#lee-t'), `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`); agenda.classList.toggle('anotado', s === 300)
    const h = k > 1 ? 3 : k ? [.18, .4, .62].filter(v => u > v).length : 0, q = 3 - h; hacer.forEach((l, i) => l.classList.toggle('on', i < h)); pon($('#hacer-n'), q ? `${q} pendiente${q > 1 ? 's' : ''}` : '¡Todo listo!')
    habitos.forEach((l, i) => l.classList.toggle('on', k === 2 && u > .1 + i * .22))
  }

  const cartera = $('#cartera'), fPasos = $$('#f-pasos li'), cats = $$('.fz-anota li'), gastos = $$('.fz-mes li'), topes = $$('.fz-tope li'), GASTO = [820, 540, 400, 392], TOPE = [[820, 1000], [540, 800]]
  const pesos = n => '$' + Math.round(n).toLocaleString('en-US')
  let yaLista = false
  const finanzas = p => {
    const k = Math.min(3, Math.floor(p * 4)), u = k === 3 ? lim((p - .75) / .2) : p * 4 - k, anotado = k > 0 || u > .68
    fPasos.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ya', i < k) }); cartera.dataset.paso = k
    cartera.classList.toggle('anotado', anotado); pon($('#fz-saldo'), anotado ? '$21,688' : '$21,773'); pon($('#fz-monto'), k > 0 || u > .26 ? '85' : u > .13 ? '8' : '0')
    cats[0].classList.toggle('on', k > 0 || u > .42); cartera.classList.toggle('pulsa', k === 0 && u > .58 && u < .7)
    const g = k > 1 ? 1 : k ? suave(tramo(u, .04, .62)) : 0
    pon($('#fz-salio'), pesos(2152 * g)); gastos.forEach((l, i) => { l.style.setProperty('--v', (GASTO[i] / GASTO[0] * g).toFixed(3)); pon($('span', l), pesos(GASTO[i] * g)) })
    const t = k > 2 ? 1 : k === 2 ? suave(tramo(u, .06, .7)) : 0
    topes.forEach((l, i) => {
      const [va, tope] = TOPE[i], n = Math.round(va * t), cerca = n / tope >= .8
      l.style.setProperty('--v', (n / tope).toFixed(3)); l.classList.toggle('casi', cerca); pon($('strong', l), pesos(n)); pon($('em', l), `${cerca ? 'Cuidado: te' : 'Te'} quedan ${pesos(tope - n)}`)
    })
    const a = k === 3 ? suave(tramo(u, .12, .86)) : 0, junto = 4600 + 3400 * a, lista = a === 1
    cartera.style.setProperty('--m', (junto / 8000).toFixed(4)); pon($('#fz-pct'), lista ? '¡Lista!' : `${Math.floor(junto / 80)}%`); pon($('#fz-falta'), lista ? 'Juntaste $8,000' : `Te faltan ${pesos(8000 - junto)}`); cartera.classList.toggle('lista', lista)
    if (lista && !yaLista && !calmado) { const r = cartera.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) hojas(r.left + r.width / 2, r.top + r.height * .45, 18) }
    yaLista = lista
  }

  const ESCENAS = [['#como', como], ['#comida', comida], ['#finanzas', finanzas], ['#mente', mente], ['#entrena', entrena], ['#pantallas', pantallas], ['#racha', racha], ['#garmin', garmin], ['#amigos', amigos], ['#que-es', lema, 'top 78%', 'center 46%']]
  const estado = new Map()
  const corre1 = (f, p) => { estado.set(f, p); f(p) }
  const PARADAS = {
    '#que-es': [[1, 2.6]],
    '#como': [[.795, 4.4], [1, 1.5]],
    '#entrena': [[.265, 5.2], [.415, 2.6], [.875, 6.6], [1, .9]],
    '#comida': [[.332, 1.8], [.665, 2.2], [1, 2.4]],
    '#pantallas': [[.275, 2.2], [.475, 1.6], [.755, 3.4], [1, 2.6]],
    '#finanzas': [[.249, 2.4], [.499, 2.1], [.749, 2.2], [1, 2.4]],
    '#mente': [[.332, 2.2], [.665, 2], [1, 1.8]],
    '#garmin': [[.219, 2.2], [.419, 1.9], [.619, 2.2], [1, 3.8]],
    '#amigos': [[.5, 2.4], [1, 2.6]],
    '#racha': [[.46, 2.8], [1, 3.2]]
  }
  const guion = []
  const pone = () => {
    R.dataset.dedo = ''
    ESCENAS.forEach(([q, f]) => {
      const s = $(q), pasos = PARADAS[q]; s.style.setProperty('--n', pasos.length)
      guion.push({ s, f, pasos, marcas: s.matches('.alto') ? pasos.map((_, i) => firme(s, `calc(${i} * var(--paso))`)) : [s], p: 0 })
    })
  }
  let corriendo = false, reloj0 = 0
  const parada = e => {
    const r = e.s.getBoundingClientRect(), h = innerHeight
    if (r.top >= h) return -2
    if (r.bottom <= 0) return 99
    if (r.top > h * .45) return -1
    let k = 0; e.marcas.forEach((m, i) => { if (i && m.getBoundingClientRect().top <= (m.offsetTop - e.marcas[i - 1].offsetTop) / 2) k = i }); return k
  }
  const late = t => {
    const dt = Math.min(.05, (t - reloj0) / 1000 || .016); reloj0 = t; let sigue = false
    guion.forEach(e => {
      const k = parada(e), fin = e.pasos.length - 1, meta = k < 0 ? 0 : e.pasos[Math.min(k, fin)][0]
      if (e.p === meta) return
      if (k === -2 || k === 99) { e.p = meta; return corre1(e.f, meta) }
      const baja = meta > e.p, j = baja ? e.pasos.findIndex(x => x[0] > e.p) : e.pasos.findIndex(x => x[0] >= e.p), de = j ? e.pasos[j - 1][0] : 0, [a, dura] = e.pasos[j]
      const v = baja ? (a - de) / (k > j ? Math.min(.8, dura / 3) : dura) : (a - de) / Math.min(1, dura * .5) * (k < j - 1 ? 2.5 : 1)
      e.p = baja ? Math.min(meta, e.p + v * dt) : Math.max(meta, e.p - v * dt); corre1(e.f, e.p); if (e.p !== meta) sigue = true
    })
    if (sigue) requestAnimationFrame(late); else corriendo = false
  }
  const anda = () => { if (!dedo || corriendo) return; corriendo = true; requestAnimationFrame(t => { reloj0 = t; late(t) }) }
  const cerca = () => { if (!dedo) return null; const d = e => Math.abs(e.getBoundingClientRect().top), m = $$('.parada, main > section:not(.alto)').reduce((a, b) => d(b) < d(a) ? b : a); return d(m) > innerHeight * .12 ? null : m }
  const sujeta = m => {
    if (!m) return
    const va = () => { const t = m.getBoundingClientRect().top; if (Math.abs(t) > 1) scrollTo({ top: t + scrollY, behavior: 'instant' }) }
    va(); requestAnimationFrame(() => { va(); requestAnimationFrame(va) }); [90, 240, 420].forEach(t => setTimeout(va, t))
  }
  const arranca = () => {
    if (calmado) return ESCENAS.forEach(([, f]) => corre1(f, 1))
    if (dedo) { pone(); ESCENAS.forEach(([, f]) => corre1(f, 0)); return addEventListener('scroll', anda, { passive: true }) }
    ESCENAS.forEach(([s, f, a = 'top top', z = 'bottom bottom']) => {
      corre1(f, 0)
      if (G && ST) { const o = { p: 0 }; G.to(o, { p: 1, ease: 'none', onUpdate: () => corre1(f, o.p), scrollTrigger: { trigger: s, start: a, end: z, scrub: .45, onRefresh: q => corre1(f, q.progress) } }) }
    })
    if (!(G && ST)) {
      const todo = () => ESCENAS.forEach(([s, f]) => { const r = $(s).getBoundingClientRect(), h = innerHeight; corre1(f, s === '#que-es' ? lim((h * .78 - r.top) / (h * .32 + r.height / 2)) : lim(-r.top / (r.height - h))) })
      addEventListener('scroll', todo, { passive: true }); todo()
    }
  }

  const EJ = { lagartijas: [10, 2, 1, 'Haz 10', '2 lagartijas = 1 minuto'], sentadillas: [20, 4, 1, 'Haz 20', '4 sentadillas = 1 minuto'], dominadas: [3, 1, 2, 'Haz 3', '1 dominada = 2 minutos'], plancha: [60, 20, 1, 'Aguanta 60 segundos', '20 segundos de plancha = 1 minuto'] }
  let ej = 'lagartijas', min = 0
  const haz = $('#haz'), minB = $('#min'), apps = $$('.app')
  const cuenta = () => {
    $('#vara').style.setProperty('--v', lim(min / 15))
    apps.forEach(a => { const ya = min >= +a.dataset.min; if (ya && !a.classList.contains('abierta')) hojas(...desde(a), 6); a.classList.toggle('abierta', ya); pon($('small', a), ya ? 'Abierta' : `${a.dataset.min} min`) })
    haz.textContent = min >= 15 ? 'Empezar de nuevo' : EJ[ej][3]
  }
  $$('[data-ej]').forEach(b => b.addEventListener('click', () => {
    ej = b.dataset.ej; $$('[data-ej]').forEach(x => x.setAttribute('aria-checked', x === b)); pon($('#tasa'), EJ[ej][4]); cuenta()
  }))
  haz.addEventListener('click', () => {
    const de = min, e = EJ[ej]
    if (min >= 15) min = 0; else min += e[0] / e[1] * e[2]
    if (G && !calmado) {
      const o = { n: de }; G.to(o, { n: min, duration: .6, ease: 'power2.out', onUpdate: () => pon(minB, String(Math.round(o.n))) })
      if (min > de) {
        const s = document.createElement('span'); s.className = 'suma'; s.textContent = `+${min - de}`; $('.minutos').append(s)
        G.fromTo(s, { y: 12, opacity: 0, scale: .6 }, { y: -46, opacity: 1, scale: 1, duration: .45, ease: 'back.out(2)' }); G.to(s, { opacity: 0, y: -74, duration: .4, delay: .6, onComplete: () => s.remove() })
        G.fromTo('.tallo', { y: 0 }, { y: -16, duration: .16, yoyo: true, repeat: 1, ease: 'power2.out' })
      }
    } else pon(minB, String(min))
    cuenta()
  })

  const viste = () => {
    const e = estilo()
    $$('.cambio button').forEach(b => b.setAttribute('aria-checked', b.dataset.pon === e))
    $$('.cambio button').forEach(b => { b.tabIndex = b.dataset.pon === e ? 0 : -1 })
    $('#icono').href = `assets/icono-${arte()}.svg`; $$('[data-abrir]').forEach(a => { a.href = ABRIR[e] })
    pinta(inicio, despierto ? 'feliz' : 'sueno'); pinta(final, 'sueno'); nombra(); marca(); mide(); estado.forEach((p, f) => f(p)); gBrote.dataset.m = ''; gSeccion(actual ?? secciones[0]); if (!despierto || estilo() === 'kiki') dice('Tócalo para despertarlo'); alRodar(); programa()
  }
  const cambia = (e, b) => {
    if (e === estilo()) return
    const haz = () => {
      const s = actual ?? secciones[0], a = s.getBoundingClientRect(), f = -a.top / a.height, m = cerca()
      R.dataset.estilo = e; try { localStorage.setItem('bambu.landing.estilo', e) } catch { void 0 }
      const d = s.getBoundingClientRect(); scrollTo({ top: scrollY + d.top + f * d.height, behavior: 'instant' })
      viste(); ST?.refresh(); sujeta(m)
    }
    if (!document.startViewTransition || calmado) return haz()
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(haz).ready.then(() => R.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] }, { duration: 760, easing: 'cubic-bezier(.5, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {})
  }
  $('.marca').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calmado || scrollY > innerHeight * 6 ? 'instant' : 'smooth' }) })
  $$('.cambio button').forEach(b => {
    b.addEventListener('click', () => cambia(b.dataset.pon, b))
    b.addEventListener('keydown', e => { if (!/^Arrow/.test(e.key)) return; e.preventDefault(); const t = $$('.cambio button'), o = t[(t.indexOf(b) + (/Right|Down/.test(e.key) ? 1 : t.length - 1)) % t.length]; cambia(o.dataset.pon, o); o.focus() })
  })

  const ojo = 'IntersectionObserver' in window ? new IntersectionObserver(l => l.forEach(x => { x.target.classList.toggle('ve', x.isIntersecting); x.target.classList.toggle('arriba', !x.isIntersecting && x.boundingClientRect.top < 0) }), { rootMargin: '0px 0px -10% 0px' }) : null
  if (ojo) new IntersectionObserver(l => l.forEach(x => { if (!x.isIntersecting && min) { min = 0; G?.killTweensOf(minB); pon(minB, '0'); cuenta() } })).observe($('#redes'))
  $$('[data-sube], [data-vive]').forEach(e => ojo && !calmado ? ojo.observe(e) : e.classList.add('ve'))

  if (G && ST) G.registerPlugin(ST)
  if (dedo) { arranca(); mide() } else { mide(); arranca() } viste(); anda()
  let pend = false; addEventListener('scroll', () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; alRodar() }) }, { passive: true })
  let remide = 0
  addEventListener('resize', () => { if (innerWidth === ancho0 && Math.abs(innerHeight - alto0) < 120) return; if (ST) { clearTimeout(remide); remide = setTimeout(() => ST.refresh(), 260) } const l = lugar; ancho0 = innerWidth; alto0 = innerHeight; mide(); if (l) vuelve(l); sujeta(cerca()); estado.forEach((p, f) => f(p)); alRodar(); anda() })
  addEventListener('load', () => { mide(); ST?.refresh(); if (performance.getEntriesByType?.('navigation')[0]?.type === 'navigate') document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); alRodar(); ['feliz', 'susto'].forEach(m => { if (estilo() === 'mini') new Image().src = `assets/brote/${m}.webp` }) })
  window.BAMBU_LISTO = true; window.BAMBU_QUIETO = () => !corriendo
})()

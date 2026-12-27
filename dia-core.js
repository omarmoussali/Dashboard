/* Cálculos de "Tu día". Luna: series abreviadas de Meeus (error de décimas de grado).
   Textos: Sahl ibn Bishr, Libro de las elecciones (s. IX), y numerología moderna (s. XX). */
(function (root) {
  'use strict';
  const red = n => { while (n > 9) n = String(n).split('').reduce((a, c) => a + +c, 0); return n; };
  function personalDay(birth, day) {
    const [, bm, bd] = birth.split('-').map(Number), [y, m, d] = day.split('-').map(Number);
    return red(red(red(red(bm) + red(bd) + red(y)) + m) + d);
  }
  const SIGNS = ['Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'];
  function moon(date) {
    const T = (date.getTime() / 864e5 + 2440587.5 + 0.0008 - 2451545) / 36525, s = x => Math.sin(x * Math.PI / 180), mod = x => ((x % 360) + 360) % 360;
    const D = 297.8502 + 445267.1115 * T, M = 357.5291 + 35999.0503 * T, A = 134.9634 + 477198.8676 * T, F = 93.2721 + 483202.0175 * T;
    const sun = 280.4665 + 36000.7698 * T + 1.9146 * s(M) + 0.02 * s(2 * M);
    const lon = mod(218.3165 + 481267.8813 * T + 6.2888 * s(A) + 1.274 * s(2 * D - A) + 0.6583 * s(2 * D) + 0.2136 * s(2 * A) - 0.1851 * s(M) -
      0.1143 * s(2 * F) + 0.0588 * s(2 * D - 2 * A) + 0.0572 * s(2 * D - M - A) + 0.0533 * s(2 * D + A) + 0.0458 * s(2 * D - M) - 0.0409 * s(M - A) - 0.0347 * s(D) - 0.0304 * s(M + A));
    const elong = mod(lon - sun), i = Math.floor(lon / 30);
    return { lon, elong, waxing: elong < 180, sign: SIGNS[i], type: i % 3, icon: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][Math.round(elong / 45) % 8] };
  }
  const NUM = [null,
    ['Empezar', 'Da el primer paso de algo.'],
    ['Paciencia', 'Habla, coopera, no fuerces.'],
    ['Expresión', 'Crea, escribe, queda con gente.'],
    ['Esfuerzo', 'Orden y trabajo práctico.'],
    ['Movimiento', 'Cambia la rutina, prueba algo.'],
    ['Cuidado', 'Casa, familia y los tuyos.'],
    ['Reflexión', 'Estudia, piensa, baja el ruido.'],
    ['Ambición', 'Trabajo, dinero y resultados.'],
    ['Cierre', 'Termina y suelta algo pendiente.']];
  const SIGN = ['Signo móvil: para viajar, comprar y vender. Lo que empieza dura poco.',
    'Signo fijo: para lo que quieres que dure.',
    'Signo doble: para asociarte y estudiar. Lo que pasa se repite.'];
  /* Test de permutación: ¿las medias por grupo se separan más que barajando las notas? */
  function permTest(v, g, runs) {
    runs = runs || 4000;
    const stat = a => { const m = {}; a.forEach((x, i) => { const k = g[i]; (m[k] = m[k] || [0, 0])[0] += x; m[k][1]++; }); return Object.values(m).reduce((t, q) => t + q[0] * q[0] / q[1], 0); };
    const base = stat(v), a = v.slice(); let hit = 1;
    for (let r = 0; r < runs; r++) {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
      if (stat(a) >= base - 1e-9) hit++;
    }
    return hit / (runs + 1);
  }
  root.Dia = { personalDay, moon, NUM, SIGN, permTest, MIN: 60 };
})(typeof window === 'undefined' ? globalThis : window);

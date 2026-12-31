const ink = '#211935', ivory = '#fff7dc';
const cache = new Map();
// Local coordinates face right. All joints share the same ground line at y=0.
export function dragon(c, d, tick, f, recoil = 0, finish = 0) {
    const [base, shade, light, accent] = d.colors;
    const kind = d.effect;
    const royal = kind === 'gust', tiny = kind === 'hop', sea = kind === 'wave';
    const ice = kind === 'ice', plant = kind === 'trap', ember = kind === 'burn';
    const wingColor = ice ? '#397bc9' : sea ? '#157aba' : ember ? '#df312e' : accent;
    const air = !!f?.vy, run = !!f?.steps && !air;
    const beat = Math.sin(tick * (air ? .25 : run ? .24 : .055));
    const a = f?.attack, age = a ? a.age - a.move.windup : -99;
    const load = a && age < 0 ? a.age / a.move.windup : 0;
    const release = age < 0 ? 0 : Math.max(0, 1 - age / 15);
    const ranged = a?.move === d.ranged, special = a?.move === d.special;
    const bite = tiny || kind === 'cloak';
    const tailStrike = !ranged && (kind === 'sting' || sea);
    const breath = ranged || (special && (ice || royal));
    const lunge = (bite ? 20 : breath ? 6 : 11) * release - load * 7;
    const collapse = f?.hp === 0 ? finish : 0;
    const victory = finish && f?.hp ? finish : 0;
    const lift = beat * (run ? 3 : 1.8) + load * 6 - recoil * 7 + collapse * 16 - victory * 5;
    const draw = (path, color, width = 0, line = ink) => {
        let shape = cache.get(path);
        if (!shape) {
            shape = new Path2D(path);
            cache.set(path, shape);
        }
        c.fillStyle = color;
        c.fill(shape);
        if (width) {
            c.strokeStyle = line;
            c.lineWidth = width;
            c.stroke(shape);
        }
    };
    const paint = (y, end, ...colors) => {
        const g = c.createLinearGradient(0, y, 0, end);
        colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
        return g;
    };
    c.save();
    c.lineJoin = 'round';
    c.lineCap = 'round';
    if (tiny)
        c.scale(.82, .82);
    if (royal)
        c.scale(1.04, 1.08);
    if (sea)
        c.scale(1.06, .96);
    if (kind === 'cloak')
        c.scale(1, .94);
    // Two leg pairs, with separate shoulder, wrist and toe rotations.
    function leg(front, far) {
        c.save();
        const phase = tick * .24 + (front === far ? Math.PI : 0);
        const stride = run ? Math.cos(phase) : 0;
        const swipe = !far && front && !breath && !tailStrike ? release : 0;
        c.translate((front ? 30 : -45) + (far ? 14 : 0), -43 + lift * .55);
        c.rotate(stride * .27 + (air ? (front ? -.43 : .56) : 0) - swipe * 1.05 - (front ? recoil * .95 : 0));
        const legColor = far ? shade : paint(-16, 30, light, base, shade);
        if (front) {
            draw('M-10 -9 Q4 -21 15 -9 L11 6 L24 24 L17 32 L1 25 L-10 14 L-16 18 L-13 2Z', legColor, 2);
            draw('M-11 4 L-16 -7 L-9 -4 L4 -9 L-3 2 L-3 11Z', far ? ink : shade);
            draw('M2 -12 Q18 -11 11 1 L8 -7Z', light);
            c.translate(16, 23);
        }
        else {
            draw('M-20 -2 Q-17 -23 6 -18 Q23 -16 22 7 L15 17 L-2 22 L-13 32 L-26 20 L-17 17 L-23 12Z', legColor, 2.1);
            draw('M-19 0 Q-12 -15 4 -14 L-9 -8 L-16 5Z', far ? base : light);
            draw('M-16 8 L-6 13 L5 3 L2 12 L12 10 L-12 24 L-20 20 L-10 18Z', shade);
            c.translate(-14, 23);
        }
        c.rotate(-stride * .45 - swipe * .38 + (air ? .4 : 0));
        if (!far && !tiny) {
            draw('M-8 -7 L-16 -13 L-9 0 L2 3 L-2 -1 L5 -2', base, 1.1);
            draw('M-15 -12L-5 -5L0 -1L-8 -3Z', light);
        }
        c.scale(1, Math.max(.32, 1 - lift * .028 - (run ? Math.max(0, Math.sin(phase)) * .49 : 0)));
        draw('M-9 -3 L-4 -8 L6 -4 L9 7 Q19 5 23 17 L16 20 H-4 Q-12 20 -9 10Z', far ? shade : paint(-5, 19, base, base, shade), 1.9);
        for (let j = 0; j < 3; j++) {
            c.save();
            c.translate(j * 7 - 2, j === 1 ? 1 : 0);
            draw('M0 19 Q-1 10 5 9 Q10 10 14 21 Q8 17 0 19Z', far ? '#b8a8c4' : ivory, 1.3);
            c.restore();
        }
        c.restore();
    }
    leg(false, true);
    leg(true, true);
    c.save();
    c.translate(-recoil * 9, lift);
    c.rotate(-.23 * recoil + collapse * .15 - victory * .075);
    // Tapered tail with a separate tip so the barb/fin can flick on its own.
    c.save();
    c.translate(-41, -45);
    c.rotate(.065 * Math.sin(tick * .08) + recoil * .23 + (tailStrike ? release * .56 : 0));
    draw('M9 -15 C-38 -22 -54 45 -109 5 C-94 42 -52 37 -25 22 Q-7 13 9 14Z', paint(-17, 32, light, base, shade), 2.2);
    draw('M-11 -9 C-43 -1 -54 41 -102 12 Q-66 34 -42 14Z', light);
    draw('M-21 1 L-38 -6 L-32 10 L-51 6 L-41 18 L-60 13 L-54 21Z', base, 1.4);
    c.translate(-104, 11);
    c.rotate(Math.sin(tick * .095 - .8) * .23);
    if (kind === 'sting') {
        draw('M4 6 Q-21 -3 -17 -27 Q-12 -42 5 -42 L15 -31 L6 -20 L-4 -19 L8 0Z', paint(-43, 8, light, base, shade), 2);
        draw('M5 -41 Q34 -43 34 -11 Q23 -27 9 -24 L1 -30Z', paint(-40, -17, accent, ink), 2);
        draw('M-16 -21L-5 -23 L-15 -26 M-10 -9L0 -14L-12 -14', shade);
    }
    else if (sea || plant) {
        draw('M5 7 Q-24 -3 -29 -33 L-10 -21 L-7 -48 Q18 -29 4 4Z', paint(-43, 6, light, base, shade), 2);
        draw('M2 1 L-19 -23 L-5 -11 L-6 -36Z', light);
    }
    else {
        draw('M5 6L-18 -6L-10 -8L-23 -30L3 -17L10 3Z', wingColor, 1.8);
        draw('M-19 -26L-5 -10L2 -14Z', light);
    }
    c.restore();
    function wing(far) {
        c.save();
        c.translate(far ? 17 : 4, -56);
        const flap = beat * (air ? .40 : .055);
        c.rotate((far ? .34 : -.02) + flap + .16 * recoil - load * .16 + victory * .16
            + (royal && !ranged ? release * .28 : 0) - collapse * .55);
        if (far)
            c.scale(.84, .88);
        if (ember)
            c.scale(.94, 1.09);
        if (kind === 'cloak')
            c.scale(1.04, .86);
        if (royal)
            c.scale(1.08, 1.06);
        if (sea)
            c.scale(.88, .83);
        if (tiny) {
            draw('M0 4 Q-112 -23 -82 -83 Q-48 -111 0 4Z M-4 -4 Q-76 -61 -95 -16 Q-100 19 -4 4Z', paint(-88, 6, ivory, '#ffe3a8', accent), 2.5);
            draw('M-7 -4 L-68 -79 L-47 -40 L-76 -57 L-36 -24 L-80 -16Z', ivory);
        }
        else {
            // Swept leading edge and three separated membrane bays.
            const membrane = paint(-91, 12, far ? shade : light, far ? shade : wingColor, shade);
            draw('M1 3 L-42 -84 Q-92 -85 -150 -48 Q-108 -47 -115 -9 Q-76 -35 -72 9 Q-46 -17 -34 16 Q-16 2 1 3Z', membrane, 2.2);
            draw('M-45 -73 Q-92 -72 -138 -50 Q-92 -62 -72 -66 L-105 -29Z M-41 -66 L-68 -1 L-48 -26 L-37 -29Z M-33 -54 L-29 -4 L-18 -18Z', far ? '#28204955' : '#fff8ef66');
            draw('M-114 -13 Q-102 -36 -95 -39 L-58 -62 L-107 -12 Q-88 -21 -78 -11 L-68 -33 L-74 -2 Q-80 -26 -114 -13Z', shade);
            draw('M7 -3 Q-19 -40 -30 -78 L-38 -88 L-51 -88 Q-106 -87 -156 -48 Q-97 -74 -55 -75 Q-107 -49 -115 -9 Q-87 -55 -46 -67 Q-74 -23 -72 9 Q-54 -42 -39 -54 L-34 16 Q-27 -27 -29 -42 L-6 8Z', paint(-89, 9, light, base, shade), 1.8);
            draw('M-149 -53 Q-101 -84 -49 -85 L-40 -82 L-31 -65 L-46 -77 Q-97 -77 -149 -53Z', light);
            draw('M-49 -81L-61 -103L-36 -86L-40 -76Z M-114 -9L-125 1L-112 -18Z', ivory, 1.6);
            draw('M-34 -64 L-21 -46 L-31 -51 L-14 -29 L-21 -30 L-4 -11Z', base);
            if (ice || plant || royal) {
                draw('M-34 -77L-21 -91L-23 -61L-12 -72L-11 -39L-3 -46L-1 -20Z', light, 1.5);
                draw('M-22 -85L-30 -72L-22 -62 M-13 -65L-20 -56L-12 -43', base);
            }
        }
        c.restore();
    }
    wing(true);
    draw('M-53 -54L-70 -73L-40 -64L-50 -82L-9 -66L-10 -83L8 -74L1 -97L33 -83L33 -55Z', paint(-92, -52, light, base, shade), 2);
    draw('M-63 -43 Q-61 -67 -29 -64 C7 -60 16 -91 36 -94 L62 -87 Q58 -57 48 -35 C31 0 -9 -29 -39 -23Z', paint(-94, -13, light, base, base, shade), 2.4);
    draw('M52 -85 Q42 -60 28 -46 Q12 -26 -11 -27 Q44 -1 58 -72 L63 -86Z', paint(-84, -19, ivory, light, '#d89b80'), 1.4);
    draw('M44 -67 L57 -62L44 -64 M38 -56 L53 -51L38 -54 M29 -44L47 -40L30 -42 M18 -35L39 -31L19 -33', shade);
    draw('M-41 -49 L-16 -46 L13 -63 L3 -45 L22 -53 Q9 -32 -23 -31Z', shade);
    draw('M-11 -40L-4 -43L-5 -39 M2 -45L10 -50L7 -43 M14 -54L21 -60L20 -54', light);
    if (tiny)
        draw('M-49 -58 L-36 -61 L-26 -23 L-39 -27Z M-22 -61 L-10 -63 L-3 -22 L-15 -23Z', ink);
    wing(false);
    if (royal || sea) {
        draw('M8 -64L25 -81L46 -63L29 -37L22 -48L6 -41L11 -56L-3 -56Z', paint(-77, -40, light, base, shade), 2);
        draw('M5 -58L27 -75L43 -62L28 -67L18 -60L32 -58L27 -48L22 -55Z', light);
    }
    // Cheek blades, crests, brow and hinged lower jaw.
    c.save();
    c.translate(55 + lunge - recoil * 8, -87 + beat + release * 5 - victory * 7 + collapse * 18);
    c.rotate(.024 * beat - recoil * .39 - victory * .25 + collapse * .24);
    const crest = paint(-51, 13, light, base, shade);
    if (royal) {
        draw('M-24 -15 L-39 -51L-14 -37L-6 -62L6 -34L21 -46L15 -16Z', paint(-57, -13, ivory, '#ffc343', '#b54329'), 2);
        draw('M-7 -46L-1 -33L-6 -27L-12 -33Z', accent, 1.4);
    }
    else if (plant) {
        draw('M-2 -8 Q-43 -19 -48 -57Q-12 -53 -5 -26Q7 -56 31 -48Q20 -16 -2 -8Z', crest, 2);
        draw('M-42 -51L-7 -14L-17 -34L-11 -29L-20 -34 M-4 -18L21 -43L2 -33', light);
    }
    else if (tiny) {
        draw('M-9 -18Q-35 -50 -23 -55Q-13 -56 -16 -45Z M4 -20Q19 -54 9 -57Q-2 -57 4 -46Z', accent, 2);
    }
    else {
        draw('M-7 -19 Q-35 -27 -61 -52 Q-45 -18 -16 -8Z M6 -20 Q-6 -30 -16 -51Q10 -40 17 -17Z', paint(-48, -10, ivory, light, base), 2);
        draw('M-52 -42L-28 -25L-20 -17L-34 -25 M-10 -44L7 -25L13 -22', shade);
    }
    if (sea || ice) {
        draw('M-13 18L-48 27L-37 10L-66 2L-38 -8L-53 -31L-18 -21Z', crest, 2);
        draw('M-18 -4L-57 2L-22 6L-41 22L-16 14Z', light);
        if (ice)
            draw('M-20 -17L-38 -47L-12 -30L-9 -42L9 -21Z', light, 1.8);
    }
    else if (ember || kind === 'cloak') {
        draw('M-16 10Q-64 -6 -61 -36L-35 -23L-43 -53L-18 -31L-18 -48L6 -17Z', paint(-49, 8, light, accent, shade), 2);
        draw('M-49 -26L-22 -7L-38 -38L-11 -10Z', base);
    }
    else
        draw('M-15 14 L-49 12L-34 0L-62 -20L-26 -14L-38 -31L-5 -21Z', crest, 2);
    c.save();
    c.translate(2, 9);
    c.rotate(.035 + Math.max(load * .26, release * (bite || breath ? .58 : .2), recoil * .29, victory * .5));
    draw('M-9 0 L10 -3 L50 -5 Q44 13 23 12 L6 14Z', light, 2);
    draw('M2 0L46 -4L36 5L17 7Z', '#6a173b');
    draw('M7 2Q22 -2 34 5L13 6Z', '#ff7b85');
    draw('M29 3L33 -4L34 3 M39 2L44 -6L43 1', ivory, 1);
    c.restore();
    draw('M-23 14L-45 9L-30 1L-47 -12L-27 -11 Q-11 -33 12 -22L20 -15L29 -7L48 -8Q57 -6 52 5L48 11L28 9L13 13L1 10L-10 20L-32 26Z', paint(-24, 24, light, base, base, shade), 2.3);
    draw('M-40 9L-11 1L-19 11L-9 10L-27 23L-22 12Z M-28 -8L-15 -16L-3 -14L-17 -6Z', shade);
    draw('M-32 7L-15 3L-18 7Z M-21 14L-14 12L-22 18Z M18 -10L29 -6L46 -6L30 -3Z', light);
    if (ice || kind === 'sting' || ember)
        draw('M28 -6L33 -21L39 -7Z', light, 1.6);
    draw('M40 -1L48 -4L45 1Z M9 9L25 6L18 10Z', ink);
    draw('M19 11L23 18L27 10 M37 10L42 16L44 10', ivory, 1.3);
    if (recoil > .2 || (f && tick % 172 < 5) || collapse > .5) {
        draw('M-6 -3L14 -7L20 -4L12 -4L-8 2Z', ink);
    }
    else {
        draw('M-8 -13Q7 -9 20 -9Q8 8 -3 0Z', '#fff9de', 2);
        draw('M5 -10Q15 -13 14 -5Q10 3 6 0Q2 -3 5 -10Z', ink, 1);
        draw('M6 -7L10 -8L9 -4L6 -4Z', '#fff');
    }
    draw('M-27 -21 L-5 -19 L17 -11 L23 -14 L20 -8 Q1 -8 -11 -14L-19 -12Z', shade, 1.3);
    draw('M-21 -19L-5 -18L12 -12L-4 -15Z', light);
    c.restore();
    c.restore();
    leg(false, false);
    leg(true, false);
    c.restore();
}

const ink = '#251732';
const shapes = new Map();
// Shared vector rig. The origin is between the feet, with the head facing right.
export function dragon(c, d, tick, f) {
    const [base, shade, light, accent] = d.colors;
    const kind = d.effect;
    const flying = !!f?.vy;
    const walking = !!f?.steps && !flying;
    const phase = tick * (flying ? .25 : walking ? .24 : .053);
    const beat = Math.sin(phase);
    const attack = f?.attack;
    const age = attack ? attack.age - attack.move.windup : -99;
    const thrust = age < 0 ? -Math.max(0, 1 + age / 14) * .45 : Math.max(0, 1 - age / 14);
    const bite = kind === 'hop' || kind === 'cloak';
    const ranged = attack?.move === d.ranged;
    const whip = !ranged && (kind === 'sting' || kind === 'wave') && thrust > 0;
    const fill = (path, color, width = 2.6, stroke = ink) => {
        let shape = shapes.get(path);
        if (!shape) {
            shape = new Path2D(path);
            shapes.set(path, shape);
        }
        c.fillStyle = color;
        c.fill(shape);
        if (width) {
            c.strokeStyle = stroke;
            c.lineWidth = width;
            c.stroke(shape);
        }
    };
    const paint = (top, bottom, ...colors) => {
        const g = c.createLinearGradient(0, top, 0, bottom);
        colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
        return g;
    };
    c.save();
    c.lineJoin = c.lineCap = 'round';
    if (kind === 'hop')
        c.scale(.89, .89);
    if (f?.stun)
        c.rotate(-.16);
    const lift = beat * (walking ? 3 : 1.7);
    const leg = (x, far, front) => {
        c.save();
        c.translate(x, -38);
        const stride = walking ? beat * (front === far ? 1 : -1) * .45 : 0;
        c.rotate(flying ? (front ? -.65 : .65) : stride - (front && !far ? thrust * 1.3 : 0));
        fill('M-14 -4 Q-22 9 -7 19 L-11 34 Q-8 39 16 37 Q16 28 5 27 L8 13 Q22 -6 1 -12Z', far ? shade : paint(-10, 35, base, base, shade));
        fill('M6 31 Q13 30 15 38 L8 38 M-2 32 Q4 31 7 38 H0', light, 1.6);
        c.restore();
    };
    leg(-13, true, false);
    leg(29, true, true);
    c.save();
    c.translate(0, lift);
    c.rotate(thrust * .085);
    // Tail and club, fin, or stinger.
    c.save();
    c.translate(-26, -41);
    c.rotate(beat * .09 + (whip ? .65 : 0));
    fill('M7 -17 C-44 -22 -66 45 -94 -6 Q-85 39 -40 21 Q-9 9 6 19Z', paint(-12, 25, base, base, shade));
    fill('M-46 8 L-55 1 L-53 14 L-67 10 L-61 19 Q-52 20 -39 12Z', accent, 1.6);
    c.translate(-93, -5);
    c.rotate(beat * .14);
    if (kind === 'sting')
        fill('M3 6 Q-22 -5 -1 -34 Q-5 -19 10 -9 L6 0Z', paint(-30, 5, light, accent, shade));
    else if (kind === 'wave' || kind === 'trap')
        fill('M3 6 Q-14 4 -17 -24 L-6 -18 L1 -31 Q16 -14 3 6Z', paint(-28, 6, light, accent));
    else
        fill('M5 6 L-13 -4 L-7 -5 L-12 -23 L6 -12 L10 1Z', accent);
    c.restore();
    const wing = (far) => {
        c.save();
        c.translate(far ? 12 : -4, -55);
        c.rotate((far ? .42 : -.08) + beat * (flying ? .48 : .08) - thrust * (kind === 'gust' ? 1.1 : .35));
        if (kind === 'hop') {
            fill('M3 4 Q-100 -19 -66 -73 Q-35 -92 3 4Z M-6 0 Q-76 -43 -83 -7 Q-78 19 -6 0Z', paint(-74, 0, '#fff', accent));
            fill('M-5 -3 L-57 -63 L-35 -28 L-61 -8Z', light, 0);
        }
        else {
            fill('M0 5 Q-15 -58 -43 -74 Q-89 -60 -106 -7 Q-73 -24 -67 3 Q-50 -11 -42 16 Q-23 -2 0 5Z', far ? shade : paint(-70, 8, shade, accent, light));
            fill('M1 4 Q-7 -43 -38 -72 L-40 -84 L-49 -74 Q-93 -54 -106 -7 Q-90 -32 -52 -57 Q-69 -26 -67 3 Q-61 -26 -44 -57 Q-37 -33 -42 16 Q-28 -27 -36 -54 L-7 6Z', far ? base : paint(-76, 0, light, base, shade), 1.9);
            fill('M-44 -68 L-56 -91 Q-41 -86 -37 -73Z', light, 2);
            fill('M-73 -34 L-83 -21 L-78 -23Z M-54 -14 L-49 -26 L-49 -12Z', light, 0);
        }
        c.restore();
    };
    wing(true);
    fill('M-36 -61 Q-7 -61 13 -76 L11 -95 L30 -85 L38 -103 L55 -78 L33 -50Z', accent);
    fill('M-49 -43 Q-46 -62 -19 -62 C11 -62 16 -72 23 -93 L55 -84 Q48 -11 4 -16 Q-51 -9 -49 -43Z', paint(-84, -20, light, base, base, shade));
    fill('M45 -78 Q42 -43 9 -22 Q49 -23 54 -78Z', light, 1.6);
    fill('M40 -59 L50 -55 M33 -47 L44 -44 M24 -36 L35 -35', shade, 1.4, shade);
    if (kind === 'hop')
        fill('M-41 -58 L-32 -62 L-24 -20 L-35 -24Z M-16 -61 L-7 -62 L1 -16 L-9 -17Z', ink, 0);
    wing(false);
    c.save();
    c.translate(45 + thrust * (bite ? 21 : 8), -85 + beat + thrust * 12);
    c.rotate(.03 * beat + (f?.stun ? -.25 : 0));
    // Distinct crests and jaw profiles stay legible in the small selection portraits.
    if (kind === 'gust')
        fill('M-17 -18 L-23 -51 L-7 -37 L1 -59 L8 -36 L24 -46 L18 -16Z', paint(-50, -18, '#fffaaf', '#ec8119'));
    if (kind === 'trap')
        fill('M-8 -14 Q-32 -28 -35 -55 Q-7 -51 -4 -26 Q8 -51 32 -47 Q20 -19 1 -13Z', base);
    if (kind === 'wave' || kind === 'ice')
        fill('M-19 18 L-48 20 L-37 6 L-55 -8 L-36 -16 L-44 -35 L-13 -22Z', paint(-34, 20, light, accent, shade));
    if (kind === 'burn' || kind === 'cloak')
        fill('M-21 -4 Q-56 -21 -48 -49 L-22 -32 L-21 -57 L5 -28 L14 -47 L15 -16Z', paint(-55, -6, light, accent, shade));
    fill('M-9 -20 Q-29 -19 -49 -44 Q-39 -10 -13 -6Z M5 -23 Q-6 -37 -6 -48 Q10 -40 17 -20Z', paint(-42, -8, light, base, shade));
    if (kind === 'hop')
        fill('M-8 -20 Q-34 -48 -20 -52 Q-9 -54 -13 -43Z M4 -20 Q19 -53 11 -54 Q1 -55 6 -43Z', accent);
    c.save();
    c.translate(2, 11);
    c.rotate(ranged ? .35 + Math.max(0, thrust) * .45 : Math.max(0, thrust) * .6);
    fill('M-9 -3 L47 -7 Q48 12 29 12 L0 11Z', light, 2.1);
    fill('M4 -1 L42 -8 L39 4 L13 5Z', ink, 0);
    c.restore();
    fill('M-21 13 L-41 9 L-29 2 L-49 -17 L-26 -13 Q-17 -35 15 -25 Q26 -21 28 -7 L47 -6 Q55 -5 50 7 Q47 17 17 12 L8 17 Q-3 28 -21 19 L-31 26Z', paint(-28, 25, light, base, base, shade));
    fill('M-24 -10 L-40 -14 L-23 -1 L-14 -4Z M-19 9 L-9 8 L-15 14Z M-8 6 L-3 5 L-6 10Z', accent, 0);
    fill('M-6 -15 Q11 -8 23 -9 Q19 9 6 6 Q-3 4 -6 -15Z', '#fffbdd', 2.3);
    fill('M8 -9 Q19 -11 18 -4 Q18 6 11 5 Q5 2 8 -9Z', ink, 1);
    fill('M8 -7 Q13 -9 12 -4 Q7 -2 8 -7Z M26 -4 L42 -3 L30 -1Z', '#fff', 0);
    fill('M-10 -18 L17 -14 L24 -18 L21 -10 Q3 -9 -10 -18Z', shade, 1.5);
    fill('M42 1 Q44 -3 48 0 L44 4Z', ink, 0);
    fill('M20 13 L24 20 L28 13 M37 13 L40 18 L42 12', '#fff', 1.5);
    if (kind === 'ice' || kind === 'sting')
        fill('M26 -6 L31 -18 L36 -6Z', light, 1.8);
    c.restore();
    c.restore();
    leg(-29, false, false);
    leg(15, false, true);
    c.restore();
}

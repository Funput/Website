// Coordinates include the 12% margin around the stage. The time of each cue
// is the instant it opens, so the biggest bloom lands with the Telex accent.
const cycle = 9000;
const gold = ['#ff9410', '#ffbf20', '#ff7048'];
const ruby = ['#ff4779', '#ff8639', '#ffda67'];
const iris = ['#a266ff', '#ff5dc6', '#ffbe5d'];
const azure = ['#159fff', '#5ce4ff', '#c38aff'];

type Shape = 'peony' | 'blossom' | 'willow' | 'spark';
function cue(at: number, x: number, y: number, r: number, shape: Shape, colors: string[]) {
  return { at, x, y, r, shape, colors };
}

const sequence = [
  // A pair of rising cascades opens the two sides of the F.
  cue(50, 231, 770, 139, 'peony', iris),
  cue(180, 1012, 665, 127, 'peony', ruby),
  cue(470, 146, 578, 84, 'spark', gold),
  cue(620, 1086, 467, 103, 'spark', gold),
  cue(940, 221, 405, 172, 'willow', gold),
  cue(1150, 885, 305, 182, 'peony', iris),
  cue(1510, 403, 188, 107, 'spark', ruby),
  cue(1770, 688, 185, 101, 'spark', gold),

  // The accent lands. Five gold petals open, followed by a halo of sparks.
  cue(2250, 941, 426, 259, 'blossom', gold),
  cue(2370, 263, 620, 207, 'peony', ruby),
  cue(2580, 1020, 209, 91, 'spark', ruby),
  cue(2730, 1096, 590, 94, 'spark', iris),
  cue(2980, 583, 272, 199, 'willow', gold),
  cue(3180, 168, 311, 126, 'peony', azure),
  cue(3510, 346, 186, 95, 'spark', gold),
  cue(3850, 1019, 662, 158, 'peony', iris),

  // A cool wave travels across the sky, then the two sides answer each other.
  cue(4110, 197, 765, 134, 'peony', azure),
  cue(4370, 968, 358, 199, 'willow', gold),
  cue(4610, 739, 224, 119, 'spark', ruby),
  cue(4870, 525, 197, 102, 'spark', iris),
  cue(5160, 264, 459, 212, 'blossom', gold),
  cue(5460, 1067, 569, 118, 'peony', ruby),
  cue(5880, 146, 637, 85, 'spark', iris),
  cue(6120, 843, 279, 199, 'peony', azure),

  // A crown of gold opens above the logo, with long trails into the next cycle.
  cue(6440, 196, 282, 135, 'peony', ruby),
  cue(6610, 1050, 385, 138, 'peony', iris),
  cue(6810, 394, 191, 104, 'spark', gold),
  cue(7040, 624, 277, 195, 'blossom', gold),
  cue(7220, 254, 636, 218, 'willow', gold),
  cue(7390, 947, 526, 236, 'willow', gold),
  cue(7760, 139, 464, 97, 'spark', ruby),
  cue(7940, 1102, 701, 91, 'spark', gold),
  cue(8140, 885, 222, 140, 'peony', ruby),
  cue(8430, 500, 217, 139, 'peony', iris),
  cue(8730, 203, 358, 120, 'spark', gold),
  cue(8890, 1041, 451, 99, 'spark', gold),
];

// Store the launch directions once. The outer blossom shell traces five rounded
// lobes while the shorter inner shell outlines their centre.
function shell(shape: Shape, counts: number[], duration: number) {
  return counts.flatMap((count, layer) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2 + layer * 0.14;
      const spread =
        shape === 'blossom' && layer < 2
          ? 0.54 + 0.46 * Math.sqrt((1 - Math.sin(5 * angle)) / 2)
          : 0.93 + 0.07 * Math.cos(i * 13);
      const length = (1 - layer * 0.3) * spread;
      return {
        dx: Math.cos(angle) * length,
        dy: Math.sin(angle) * length,
        life: duration * (1 - layer * 0.14 + 0.085 * Math.sin(i * 21)),
        layer,
      };
    }),
  );
}

const shells = {
  peony: shell('peony', [44, 28, 14], 1630),
  blossom: shell('blossom', [80, 40, 14], 1880),
  willow: shell('willow', [38, 22, 16], 2340),
  spark: shell('spark', [20, 10], 960),
};

export function launch(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let frame = 0;
  let elapsed = 0;
  let started = 0;
  let previous = -Infinity;
  let width = 0;
  const resize = () => {
    width = canvas.clientWidth;
    const pixels = Math.min(1500, Math.round(width * Math.min(devicePixelRatio, 2)));
    canvas.width = canvas.height = pixels;
    ctx.scale(pixels / 1240, pixels / 1240);
    ctx.lineCap = 'round';
  };
  const glow = (x: number, y: number, r: number, color: string, alpha: number) => {
    const light = ctx.createRadialGradient(x, y, 0, x, y, r);
    light.addColorStop(0, '#fffada');
    light.addColorStop(0.15, color + 'c9');
    light.addColorStop(1, color + '00');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = light;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    if (now - previous < 1000 / 45) return;
    previous = now;
    if (width !== canvas.clientWidth) resize();
    ctx.clearRect(0, 0, 1240, 1240);
    const time = (elapsed + now - started) % cycle;
    for (const { at, x, y, r, shape, colors } of sequence) {
      // Wrap the final falling embers across the end of the loop.
      const age = ((time - at + cycle + 800) % cycle) - 800;
      if (age > 2550) continue;
      if (age < 0) {
        if (shape === 'spark') continue;
        const u = -age / 800;
        const dx = (620 - x) * 0.42;
        for (let i = 13; i >= 0; i--) {
          const t = u + i * 0.019;
          const px = x + dx * t * t + Math.sin(i * 13) * i * 0.36;
          const py = y + (1010 - y) * t * (0.55 + t * 0.45);
          ctx.globalAlpha = (1 - i / 14) * Math.min(1, (1 - u) * 4);
          ctx.fillStyle = i % 3 ? colors[0] : '#ffcc43';
          ctx.beginPath();
          ctx.arc(px, py, 5 - 0.25 * i, 0, Math.PI * 2);
          ctx.fill();
          if (!i) glow(px, py, 26, colors[0], ctx.globalAlpha);
        }
        continue;
      }

      if (age < 1350) glow(x, y, r, colors[0], 0.68 * (1 - age / 1350) ** 2);
      if (age < 320) glow(x, y, r * 0.38, '#ffda5e', 1 - age / 320);
      const rays = shells[shape];
      const willow = shape === 'willow';
      const fall = r * (willow ? 1.21 : shape === 'blossom' ? 0.28 : 0.5);
      const tail = willow ? 0.14 : 0.071;
      const stride = width < 460 ? 2 : 1;
      for (let i = 0; i < rays.length; i += stride) {
        const ray = rays[i];
        // A delayed second ignition fills the heart as the outer petals spread.
        const delay = ray.layer === 2 ? 455 : ray.layer * 86;
        const t = (age - delay) / ray.life;
        if (t < 0 || t >= 1) continue;
        const dx = ray.dx * r;
        const dy = ray.dy * r;
        const d = 1 - (1 - t) ** 3;
        const px = x + d * dx;
        const py = y + d * dy + fall * t * t;
        const brightness = Math.min(1, (1 - t) * 2.3) * (0.83 + 0.17 * Math.sin(31 * t + i));
        const color = colors[ray.layer];
        // Each comet curves down under gravity, leaving a tapered trail.
        ctx.strokeStyle = color;
        let endX = px;
        let endY = py;
        for (let j = 1; j <= 3; j++) {
          const back = Math.max(0, t - j * tail);
          const distance = 1 - (1 - back) ** 3;
          ctx.lineWidth = (5.2 - j) * (1 - 0.42 * t);
          ctx.globalAlpha = brightness * (1.25 - 0.31 * j);
          ctx.beginPath();
          ctx.moveTo(endX, endY);
          endX = x + dx * distance;
          endY = y + dy * distance + fall * back * back;
          ctx.lineTo(endX, endY);
          ctx.stroke();
          if (!back) break;
          if (willow) {
            // Glitter behind the falling willow branches.
            ctx.fillStyle = j === 2 ? '#ffffae' : '#ffb72b';
            const size = 3 + 3 * Math.sin(i * 9 + j * 4 + 23 * t);
            ctx.fillRect(endX - size / 2, endY - size / 2, size, size);
          }
        }
        ctx.fillStyle = color;
        ctx.globalAlpha = brightness * 0.36;
        ctx.beginPath();
        ctx.arc(px, py, 8 - t * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = brightness;
        ctx.fillStyle = i % 3 ? color : '#fff7dc';
        ctx.beginPath();
        ctx.arc(px, py, 4.3 - t * 1.7, 0, Math.PI * 2);
        ctx.fill();
        if (i % 3) {
          ctx.fillStyle = '#fff5bc';
          ctx.fillRect(px - 1.65, py - 1.65, 3.3, 3.3);
        }
        if (i % 6 === 0) {
          const spark = 13 * brightness * Math.max(0, Math.sin(t * 19 + i));
          ctx.fillRect(px - spark, py - 1, 2 * spark, 2);
          ctx.fillRect(px - 1, py - spark, 2, 2 * spark);
        }
      }
    }
  };
  function setRunning(running: boolean) {
    if (running && !frame) {
      started = performance.now();
      frame = requestAnimationFrame(draw);
    } else if (!running && frame) {
      elapsed += performance.now() - started;
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  return {
    setRunning,
    stop() {
      setRunning(false);
      canvas.width = canvas.height = 0;
    },
  };
}

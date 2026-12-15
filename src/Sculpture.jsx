import React, { useEffect, useRef } from "react";

// A folded ribbon made of individually shaded copper leaves. The studio edition
// opens the loop into a paper fan; the night edition twists it through itself.
export default function Sculpture({ studio, reduced }) {
  const element = useRef(null);
  useEffect(() => {
    const canvas = element.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame,
      visible = true,
      last = -100,
      yaw = 0,
      target = 0;
    const tau = Math.PI * 2;
    function draw(time) {
      if (!visible || document.hidden) return;
      if (!reduced) frame = requestAnimationFrame(draw);
      if (time - last < 32 && !reduced) return;
      last = time;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(devicePixelRatio, 1.6);
      if (!w || !h) return;
      if (
        canvas.width !== Math.round(w * d) ||
        canvas.height !== Math.round(h * d)
      ) {
        canvas.width = Math.round(w * d);
        canvas.height = Math.round(h * d);
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      yaw += (target - yaw) * 0.12;
      const spin =
        -0.45 + yaw * 0.45 + (reduced ? 0 : 0.14 * Math.sin(time / 4000));
      const scale = Math.min(w * 0.28, h * 0.31);
      const project = ([x, y, z]) => {
        const a = x * Math.cos(spin) - z * Math.sin(spin),
          b = x * Math.sin(spin) + z * Math.cos(spin);
        const c = y * 0.91 - b * 0.415,
          depth = y * 0.415 + b * 0.91;
        return [
          w * 0.5 + (a * 0.94 - c * 0.34) * scale,
          h * 0.5 + (a * 0.34 + c * 0.94) * scale,
          depth,
        ];
      };
      const leaves = [];
      for (let i = 0; i < 164; i++) {
        const t = (i * tau) / 164,
          twist = studio ? t * 0.5 + 0.6 : t * 1.5;
        const r = 1 + 0.23 * Math.cos(3 * t);
        const leaf = [];
        for (let j = 0; j < 32; j++) {
          const v = (tau * j) / 32,
            u = 0.74 * Math.cos(v),
            thick = 0.135 * Math.sin(v);
          const radius = r + u * Math.cos(twist) - thick * Math.sin(twist);
          leaf.push(
            project([
              radius * Math.cos(t),
              radius * Math.sin(t),
              0.4 * Math.sin(2 * t) +
                u * Math.sin(twist) +
                thick * Math.cos(twist),
            ]),
          );
        }
        leaves.push({
          leaf,
          t,
          z: leaf.reduce((v, p) => v + p[2], 0) / leaf.length,
        });
      }
      leaves.sort((a, b) => a.z - b.z);
      for (const { leaf, t } of leaves) {
        const shine = (Math.cos(t * 2.2 + spin) + 1) / 2;
        const grad = ctx.createLinearGradient(
          leaf[0][0],
          leaf[0][1],
          leaf[16][0] + 0.01,
          leaf[16][1],
        );
        const hue = studio ? 146 : 22;
        grad.addColorStop(0, `hsl(${hue} 36% ${20 + shine * 28}%)`);
        grad.addColorStop(0.38, `hsl(${hue + 10} 52% ${48 + shine * 30}%)`);
        grad.addColorStop(0.75, `hsl(${hue} 41% ${26 + shine * 22}%)`);
        grad.addColorStop(1, `hsl(${hue} 38% 16%)`);
        ctx.beginPath();
        leaf.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = studio ? "#173b3088" : "#361d1688";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = -100;
      draw(performance.now());
    }
    const pointer = (e) => {
      target =
        ((e.clientX - canvas.getBoundingClientRect().left) /
          canvas.clientWidth) *
          2 -
        1;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const size = new ResizeObserver(restart);
    observer.observe(canvas);
    size.observe(canvas);
    canvas.addEventListener("pointermove", pointer);
    document.addEventListener("visibilitychange", restart);
    restart();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      canvas.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [studio, reduced]);
  return <canvas ref={element} aria-hidden="true" />;
}

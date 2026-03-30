"use client";

import { useEffect, useRef } from "react";

interface Vec3 { x: number; y: number; z: number }
interface Vec2 { x: number; y: number }

function buildTorus(R: number, r: number, segsR: number, segsr: number): Vec3[][] {
  const verts: Vec3[][] = [];
  for (let i = 0; i <= segsR; i++) {
    const phi = (i / segsR) * Math.PI * 2;
    const row: Vec3[] = [];
    for (let j = 0; j <= segsr; j++) {
      const theta = (j / segsr) * Math.PI * 2;
      row.push({
        x: (R + r * Math.cos(theta)) * Math.cos(phi),
        y: (R + r * Math.cos(theta)) * Math.sin(phi),
        z: r * Math.sin(theta),
      });
    }
    verts.push(row);
  }
  return verts;
}

function rotateX(v: Vec3, cos: number, sin: number): Vec3 {
  return { x: v.x, y: v.y * cos - v.z * sin, z: v.y * sin + v.z * cos };
}
function rotateY(v: Vec3, cos: number, sin: number): Vec3 {
  return { x: v.x * cos + v.z * sin, y: v.y, z: -v.x * sin + v.z * cos };
}
function project(v: Vec3, cx: number, cy: number, fov: number): Vec2 {
  const z = v.z + fov;
  const s = fov / z;
  return { x: cx + v.x * s, y: cy + v.y * s };
}

const CYAN   = "rgba(0,229,255,";
const HULL   = "rgba(44,50,64,";
const MAGMA  = "rgba(255,107,26,";

export function PlasmaCanvasInner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const R = 110, r = 42, segsR = 36, segsr = 22;
    const torus = buildTorus(R, r, segsR, segsr);

    let angleX = 0.38;
    let angleY = 0;
    let angleZ = 0;
    let t = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      canvas!.width  = rect.width  * devicePixelRatio;
      canvas!.height = rect.height * devicePixelRatio;
      ctx!.scale(devicePixelRatio, devicePixelRatio);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function draw() {
      const W = canvas!.width  / devicePixelRatio;
      const H = canvas!.height / devicePixelRatio;
      ctx!.clearRect(0, 0, W, H);

      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ), sinZ = Math.sin(angleZ);
      const fov  = 340;
      const cx   = W * 0.5;
      const cy   = H * 0.5;

      // Pre-project all vertices
      const projected: Vec2[][] = torus.map(row =>
        row.map(v => {
          let p = rotateX(v, cosX, sinX);
          p = rotateY(p, cosY, sinY);
          // inline rotateZ
          const rx = p.x * cosZ - p.y * sinZ;
          const ry = p.x * sinZ + p.y * cosZ;
          p = { x: rx, y: ry, z: p.z };
          return project(p, cx, cy, fov);
        })
      );

      // Depth for alpha
      const depthMap: number[][] = torus.map(row =>
        row.map(v => {
          let p = rotateX(v, cosX, sinX);
          p = rotateY(p, cosY, sinY);
          return p.z;
        })
      );

      // Draw longitude lines (along segsR)
      for (let j = 0; j < segsr; j++) {
        ctx!.beginPath();
        for (let i = 0; i <= segsR; i++) {
          const pt = projected[i][j];
          i === 0 ? ctx!.moveTo(pt.x, pt.y) : ctx!.lineTo(pt.x, pt.y);
        }
        const avgDepth = depthMap.reduce((acc, row) => acc + row[j], 0) / segsR;
        const alpha = Math.max(0.04, Math.min(0.55, (avgDepth + r + R) / (2 * (R + r))));
        ctx!.strokeStyle = `${HULL}${(alpha * 0.6).toFixed(2)})`;
        ctx!.lineWidth = 0.5;
        ctx!.stroke();
      }

      // Draw latitude lines (along segsr)
      for (let i = 0; i < segsR; i++) {
        ctx!.beginPath();
        for (let j = 0; j <= segsr; j++) {
          const pt = projected[i][j];
          j === 0 ? ctx!.moveTo(pt.x, pt.y) : ctx!.lineTo(pt.x, pt.y);
        }
        const avgDepth = depthMap[i].reduce((a, b) => a + b, 0) / segsr;
        const alpha = Math.max(0.06, Math.min(0.9, (avgDepth + r + R) / (2 * (R + r))));
        ctx!.strokeStyle = `${CYAN}${alpha.toFixed(2)})`;
        ctx!.lineWidth   = alpha > 0.55 ? 1 : 0.6;
        ctx!.stroke();
      }

      // Highlight ring — simulates "hot zone" at forge point
      const hotJ = Math.floor(segsr * 0.18);
      ctx!.beginPath();
      for (let i = 0; i <= segsR; i++) {
        const pt = projected[i][hotJ];
        i === 0 ? ctx!.moveTo(pt.x, pt.y) : ctx!.lineTo(pt.x, pt.y);
      }
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
      ctx!.strokeStyle = `${MAGMA}${(0.4 + 0.5 * pulse).toFixed(2)})`;
      ctx!.lineWidth   = 1.5;
      ctx!.shadowColor = "rgba(255,107,26,0.7)";
      ctx!.shadowBlur  = 10 * pulse;
      ctx!.stroke();
      ctx!.shadowBlur  = 0;

      // Glowing dot at front vertex
      let maxZ = -Infinity, frontPt: Vec2 = { x: 0, y: 0 };
      for (let i = 0; i < segsR; i++) {
        for (let j = 0; j < segsr; j++) {
          if (depthMap[i][j] > maxZ) {
            maxZ = depthMap[i][j];
            frontPt = projected[i][j];
          }
        }
      }
      const grad = ctx!.createRadialGradient(frontPt.x, frontPt.y, 0, frontPt.x, frontPt.y, 18);
      grad.addColorStop(0,   "rgba(0,229,255,0.7)");
      grad.addColorStop(0.4, "rgba(0,229,255,0.18)");
      grad.addColorStop(1,   "rgba(0,229,255,0)");
      ctx!.beginPath();
      ctx!.arc(frontPt.x, frontPt.y, 18, 0, Math.PI * 2);
      ctx!.fillStyle = grad;
      ctx!.fill();

      // HUD overlays ─────────────────────────────────
      ctx!.font        = "9px 'JetBrains Mono', monospace";
      ctx!.fillStyle   = `rgba(0,229,255,0.5)`;
      ctx!.letterSpacing = "0.1em";
      ctx!.fillText("TORUS // ANVIL-1", 16, 20);

      ctx!.fillStyle = `rgba(136,146,164,0.45)`;
      ctx!.fillText(`ROT  ${(angleY % (Math.PI * 2)).toFixed(3)} rad`, 16, H - 22);
      ctx!.fillText(`FRM  ${String(Math.floor(t * 60)).padStart(6, "0")}`, 16, H - 10);

      // Corner brackets
      const bSize = 14;
      ctx!.strokeStyle = "rgba(0,229,255,0.35)";
      ctx!.lineWidth   = 1;
      // TL
      ctx!.beginPath(); ctx!.moveTo(8, 8 + bSize); ctx!.lineTo(8, 8); ctx!.lineTo(8 + bSize, 8); ctx!.stroke();
      // TR
      ctx!.beginPath(); ctx!.moveTo(W - 8, 8 + bSize); ctx!.lineTo(W - 8, 8); ctx!.lineTo(W - 8 - bSize, 8); ctx!.stroke();
      // BL
      ctx!.beginPath(); ctx!.moveTo(8, H - 8 - bSize); ctx!.lineTo(8, H - 8); ctx!.lineTo(8 + bSize, H - 8); ctx!.stroke();
      // BR
      ctx!.beginPath(); ctx!.moveTo(W - 8, H - 8 - bSize); ctx!.lineTo(W - 8, H - 8); ctx!.lineTo(W - 8 - bSize, H - 8); ctx!.stroke();

      angleY += 0.004;
      angleX  = 0.38 + Math.sin(t * 0.3) * 0.12;
      angleZ += 0.001;
      t      += 1 / 60;

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      aria-hidden="true"
    />
  );
}

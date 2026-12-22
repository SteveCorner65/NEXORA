"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

type Rock = { x: number; y: number; size: number; speed: number };

export default function NeonDriftPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keys = useRef({ left: false, right: false });
  const [mode, setMode] = useState<"ready" | "playing" | "paused" | "over">("ready");
  const [score, setScore] = useState(0);
  const modeRef = useRef(mode);
  const resetGame = useRef<(() => void) | null>(null);
  modeRef.current = mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const W = 900;
    const H = 520;
    let playerX = W / 2;
    let obstacles: Rock[] = [];
    let frame = 0;
    let points = 0;
    let animation = 0;
    let lastTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#15102d");
      bg.addColorStop(1, "#090b19");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(177,145,255,.14)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 15; i++) {
        const y = ((i * 48 + frame * 2.2) % (H + 48));
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      for (let i = 0; i < 19; i++) {
        const x = i * 50 - 20;
        ctx.beginPath(); ctx.moveTo(W / 2 + (x - W / 2) * .15, 250); ctx.lineTo(x, H); ctx.stroke();
      }

      obstacles.forEach((rock) => {
        ctx.save();
        ctx.shadowBlur = 22;
        ctx.shadowColor = "#fb79d5";
        ctx.fillStyle = "#f08bd5";
        ctx.beginPath();
        ctx.roundRect(rock.x - rock.size / 2, rock.y - rock.size / 2, rock.size, rock.size, 7);
        ctx.fill();
        ctx.strokeStyle = "#ffe2fa";
        ctx.stroke();
        ctx.restore();
      });

      ctx.save();
      ctx.translate(playerX, H - 66);
      ctx.shadowBlur = 25;
      ctx.shadowColor = "#a78bfa";
      ctx.fillStyle = "#c4b5fd";
      ctx.beginPath();
      ctx.moveTo(0, -27); ctx.lineTo(22, 19); ctx.lineTo(0, 10); ctx.lineTo(-22, 19);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "rgba(255,255,255,.72)";
      ctx.font = "14px monospace";
      ctx.fillText("DODGE THE GLOW BLOCKS", 24, 32);
      ctx.fillText("SCORE " + points, W - 140, 32);
    };

    const reset = () => {
      playerX = W / 2; obstacles = []; frame = 0; points = 0; lastTime = 0;
      setScore(0);
    };
    resetGame.current = reset;

    const loop = (time: number) => {
      animation = requestAnimationFrame(loop);
      if (modeRef.current !== "playing") { draw(); return; }
      const delta = Math.min((time - (lastTime || time)) / 16.67, 2);
      lastTime = time;
      frame += delta;
      if (keys.current.left) playerX -= 6.5 * delta;
      if (keys.current.right) playerX += 6.5 * delta;
      playerX = Math.max(28, Math.min(W - 28, playerX));

      if (frame % 38 < delta) {
        const size = 22 + Math.random() * 20;
        obstacles.push({ x: 35 + Math.random() * (W - 70), y: -30, size, speed: 2.7 + Math.min(points / 500, 3) });
      }
      obstacles.forEach((rock) => { rock.y += rock.speed * delta; });
      obstacles = obstacles.filter((rock) => {
        if (rock.y > H + 30) { points += 10; setScore(points); return false; }
        const hit = Math.abs(rock.x - playerX) < rock.size / 2 + 15 && Math.abs(rock.y - (H - 66)) < rock.size / 2 + 18;
        if (hit) setMode("over");
        return true;
      });
      draw();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowLeft", "a", "A", "ArrowRight", "d", "D", " "].includes(event.key)) event.preventDefault();
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") keys.current.left = true;
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") keys.current.right = true;
      if (event.key === " " && modeRef.current === "ready") setMode("playing");
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") keys.current.left = false;
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") keys.current.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    reset();
    animation = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  const start = () => {
    if (mode === "over" || mode === "ready") resetGame.current?.();
    setMode("playing");
  };

  const hold = (direction: "left" | "right", value: boolean) => {
    keys.current[direction] = value;
  };

  return (
    <main style={{ minHeight: "100vh", padding: "24px", background: "radial-gradient(circle at 50% 0%, #21163b, #09090f 58%)", color: "#f4f2fb" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <Link href="/#discover" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#c4b5fd", textDecoration: "none", marginBottom: 24 }}><ArrowLeft size={17}/> Back to Nexora</Link>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 18 }}>
          <div><div style={{ color: "#c4b5fd", font: "11px monospace", letterSpacing: 2 }}>NEXORA ARCADE / PLAYABLE DEMO</div><h1 style={{ fontSize: "clamp(34px, 7vw, 58px)", margin: "9px 0 4px", letterSpacing: -2 }}>Neon Drift</h1><p style={{ color: "#a6a1b5", margin: 0 }}>Dodge the falling glow blocks. How long can you last?</p></div>
          <div style={{ border: "1px solid #ffffff20", background: "#ffffff0a", borderRadius: 12, padding: "12px 18px", minWidth: 110 }}><div style={{ color: "#9b94ad", font: "10px monospace" }}>SCORE</div><strong style={{ fontSize: 27 }}>{score}</strong></div>
        </div>
        <div style={{ border: "1px solid #a78bfa55", borderRadius: 16, overflow: "hidden", background: "#0d0b18", boxShadow: "0 25px 80px #0008" }}>
          <canvas ref={canvasRef} width={900} height={520} style={{ display: "block", width: "100%", height: "auto", touchAction: "none" }} />
          <div style={{ padding: 16, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, borderTop: "1px solid #ffffff16" }}>
            <span style={{ color: "#aaa4b9", fontSize: 12 }}>Keyboard: ← → or A / D · Mobile: hold the arrows</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onPointerDown={() => hold("left", true)} onPointerUp={() => hold("left", false)} onPointerLeave={() => hold("left", false)} onPointerCancel={() => hold("left", false)} aria-label="Move left" style={controlStyle}><ArrowLeft/></button>
              <button onPointerDown={() => hold("right", true)} onPointerUp={() => hold("right", false)} onPointerLeave={() => hold("right", false)} onPointerCancel={() => hold("right", false)} aria-label="Move right" style={controlStyle}><ArrowRight/></button>
            </div>
          </div>
        </div>
        <div style={{ minHeight: 92, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap", padding: 18 }}>
          {mode === "ready" && <button onClick={start} style={primaryStyle}><Play size={17}/> Start game</button>}
          {mode === "playing" && <button onClick={() => setMode("paused")} style={primaryStyle}><Pause size={17}/> Pause</button>}
          {mode === "paused" && <button onClick={() => setMode("playing")} style={primaryStyle}><Play size={17}/> Resume</button>}
          {mode === "over" && <><strong style={{ color: "#f0a5dd" }}>Run complete · Score {score}</strong><button onClick={start} style={primaryStyle}><RotateCcw size={17}/> Play again</button></>}
          {mode === "ready" && <span style={{ color: "#918ba0", fontSize: 12 }}>Press Start when you are ready.</span>}
          {mode === "paused" && <span style={{ color: "#918ba0", fontSize: 12 }}>Game paused.</span>}
        </div>
      </div>
    </main>
  );
}

const controlStyle = { width: 48, height: 44, display: "grid", placeItems: "center", borderRadius: 10, border: "1px solid #a78bfa66", background: "#a78bfa20", color: "#e8ddff", touchAction: "none" as const };
const primaryStyle = { display: "inline-flex", alignItems: "center", gap: 9, padding: "12px 18px", borderRadius: 10, border: 0, background: "linear-gradient(110deg,#a78bfa,#c084fc)", color: "#171020", fontWeight: 700, cursor: "pointer" };

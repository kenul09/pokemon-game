import { useEffect, useRef } from "react";

export default function AnimatedBackground({ children, theme = "blue" }) {
  const canvasRef = useRef(null);
  const explosions = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars = [];
    let animationId;
    let time = 0;

   
    const createStars = () => {
      stars = Array.from({ length: 150 }, () => ({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 2,
        speed: Math.random() * 0.4 + 0.1,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    };

    const handleClick = (e) => {
      explosions.current.push({
        x: e.clientX,
        y: e.clientY,
        particles: Array.from({ length: 25 }, () => ({
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 5 + 1,
          life: 60,
        })),
      });
    };

    window.addEventListener("resize", resize);
    window.addEventListener("click", handleClick);

    resize();

    const getThemeColor = () => {
      if (theme === "fire") return "#ff3c00";
      if (theme === "water") return "#00c6ff";
      if (theme === "electric") return "#ffe600";
      return "#00eaff";
    };

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

   
      ctx.fillStyle = "#000108"; 
      ctx.fillRect(0, 0, w, h);

     
      const gradient = ctx.createRadialGradient(
        w / 2 + Math.sin(time * 0.3) * 100,
        h / 2 + Math.cos(time * 0.3) * 80,
        50,
        w / 2,
        h / 2,
        w
      );

      gradient.addColorStop(0, "rgba(0,200,255,0.04)");
      gradient.addColorStop(0.3, "#020816");
      gradient.addColorStop(1, "#000108");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

     
      for (let i = 0; i < 180; i++) {
        const angle = i * 0.15 + time * 0.2; 
        const radius = i * 0.7;

        const x = w / 2 + Math.cos(angle) * radius;
        const y = h / 2 + Math.sin(angle) * radius;

        ctx.globalAlpha = 0.04;
        ctx.fillStyle = getThemeColor();

        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      
      stars.forEach((s) => {
        s.y += s.speed * 0.0015;
        s.twinkle += 0.08;

        if (s.y > 1) {
          s.y = 0;
          s.x = Math.random();
        }

        ctx.globalAlpha = 0.2 + Math.sin(s.twinkle) * 0.4;
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      explosions.current.forEach((exp, i) => {
        exp.particles.forEach((p) => {
          const x = exp.x + Math.cos(p.angle) * (80 - p.life);
          const y = exp.y + Math.sin(p.angle) * (80 - p.life);

          ctx.globalAlpha = p.life / 60;
          ctx.fillStyle = getThemeColor();

          ctx.shadowBlur = 8;
          ctx.shadowColor = getThemeColor();

          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.shadowBlur = 0;

          p.life--;
        });

        exp.particles = exp.particles.filter((p) => p.life > 0);

        if (exp.particles.length === 0) {
          explosions.current.splice(i, 1);
        }
      });

      ctx.globalAlpha = 1;

      time += 0.02; 

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationId);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
        }}
      >
        {children}
      </div>
    </>
  );
}
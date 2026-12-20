import React, { useEffect, useRef } from 'react';

const SpaceBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Mouse interactive coordinates
    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Star layers
    let stars = [];
    const numStars = Math.min(Math.floor((width * height) / 3800), 220);

    const initStars = () => {
      stars = [];
      for (let i = 0; i < numStars; i++) {
        const isBlue = Math.random() < 0.25;
        const isCyan = !isBlue && Math.random() < 0.15;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.6 + 0.3,
          baseAlpha: Math.random() * 0.7 + 0.3,
          alpha: Math.random() * 0.7 + 0.3,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleDir: Math.random() > 0.5 ? 1 : -1,
          color: isBlue ? '44, 103, 237' : isCyan ? '56, 189, 248' : '255, 255, 255',
          layer: Math.random() * 2 + 1, // 1 to 3 parallax depth
        });
      }
    };

    initStars();

    // Shooting stars / meteors
    const meteors = [];
    const spawnMeteor = () => {
      if (meteors.length < 3 && Math.random() < 0.03) {
        const startX = Math.random() * (width * 1.2) - (width * 0.1);
        const startY = Math.random() * (height * 0.4);
        const length = Math.random() * 90 + 70;
        const speed = Math.random() * 7 + 9;
        const angle = (Math.PI / 4) + (Math.random() * 0.2 - 0.1); // approx 45 deg

        meteors.push({
          x: startX,
          y: startY,
          length,
          speed,
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.012 + 0.008,
          trail: []
        });
      }
    };

    // Render loop
    const render = () => {
      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const parallaxX = (mouse.x - width / 2) * 0.015;
      const parallaxY = (mouse.y - height / 2) * 0.015;

      ctx.clearRect(0, 0, width, height);

      // Draw faint cosmic dust glow spots
      const gradient = ctx.createRadialGradient(
        width * 0.2, height * 0.3, 50,
        width * 0.2, height * 0.3, width * 0.5
      );
      gradient.addColorStop(0, 'rgba(44, 103, 237, 0.08)');
      gradient.addColorStop(0.6, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * 0.8, height * 0.7, 80,
        width * 0.8, height * 0.7, width * 0.6
      );
      gradient2.addColorStop(0, 'rgba(30, 27, 75, 0.12)');
      gradient2.addColorStop(0.5, 'rgba(44, 103, 237, 0.05)');
      gradient2.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Render & twinkle stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha > 1) {
          star.alpha = 1;
          star.twinkleDir = -1;
        } else if (star.alpha < star.baseAlpha * 0.4) {
          star.alpha = star.baseAlpha * 0.4;
          star.twinkleDir = 1;
        }

        const renderX = star.x + parallaxX * star.layer;
        const renderY = star.y + parallaxY * star.layer;

        ctx.beginPath();
        ctx.arc(renderX, renderY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${star.alpha})`;
        ctx.shadowBlur = star.radius > 1.2 ? 6 : 0;
        ctx.shadowColor = `rgba(${star.color}, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Constellation faint connecting lines between nearby stars in foreground
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(44, 103, 237, 0.05)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < Math.min(stars.length, 50); i++) {
        for (let j = i + 1; j < Math.min(stars.length, 50); j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.moveTo(stars[i].x + parallaxX * stars[i].layer, stars[i].y + parallaxY * stars[i].layer);
            ctx.lineTo(stars[j].x + parallaxX * stars[j].layer, stars[j].y + parallaxY * stars[j].layer);
          }
        }
      }
      ctx.stroke();

      // Meteors
      spawnMeteor();
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.dx;
        m.y += m.dy;
        m.alpha -= m.decay;

        if (m.alpha <= 0 || m.x > width + 200 || m.y > height + 200) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - (m.dx / m.speed) * m.length;
        const tailY = m.y - (m.dy / m.speed) * m.length;

        const meteorGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        meteorGrad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        meteorGrad.addColorStop(0.3, `rgba(44, 103, 237, ${m.alpha * 0.8})`);
        meteorGrad.addColorStop(0.8, `rgba(56, 189, 248, ${m.alpha * 0.3})`);
        meteorGrad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = meteorGrad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(44, 103, 237, 0.9)';
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#01040a]">
      {/* Deep cosmic ambient background glowing orbs */}
      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#2c67ed]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-[#1e1b4b]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] -right-[10%] w-[600px] h-[600px] bg-[#0284c7]/10 rounded-full blur-[160px] pointer-events-none" />
      
      {/* High-speed interactive canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Grid overlay for sci-fi space aesthetic */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(44, 103, 237, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(44, 103, 237, 0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
};

export default SpaceBackground;

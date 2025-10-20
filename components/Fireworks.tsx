import React, { useEffect, useState } from 'react';

interface FireworkParticle {
  id: number;
  x: number;
  y: number;
  xEnd: number;
  yEnd: number;
  emoji: string;
  size: number;
  delay: number;
}

const emojis = ['💖', '✨', '🎉', '🌟', '❤️', '🥳', '⭐', '🎊'];

const createFirework = (id: number, x: number, y: number): FireworkParticle[] => {
  const count = 30 + Math.random() * 20;
  const particles: FireworkParticle[] = [];
  const angleIncrement = (Math.PI * 2) / count;

  for (let i = 0; i < count; i++) {
    const angle = i * angleIncrement;
    const distance = 50 + Math.random() * 100;
    particles.push({
      id: id + i,
      x,
      y,
      xEnd: Math.cos(angle) * distance,
      yEnd: Math.sin(angle) * distance,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size: 16 + Math.random() * 16,
      delay: Math.random() * 0.2,
    });
  }
  return particles;
};

const Fireworks: React.FC = () => {
  const [particles, setParticles] = useState<FireworkParticle[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const x = window.innerWidth * (0.2 + Math.random() * 0.6);
      const y = window.innerHeight * (0.2 + Math.random() * 0.4);
      const newFirework = createFirework(Date.now(), x, y);
      setParticles(p => [...p, ...newFirework]);
    }, 1000 + Math.random() * 1000);

    const cleanupInterval = setInterval(() => {
        // Remove particles that are more than 2 seconds old
        setParticles(currentParticles => currentParticles.filter(p => (Date.now() - p.id) < 2000));
    }, 2000);

    return () => {
        clearInterval(interval);
        clearInterval(cleanupInterval);
    }
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      {particles.map(p => (
        <div
          key={p.id}
          className="firework"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            fontSize: `${p.size}px`,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ['--x-end' as any]: `${p.xEnd}px`,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ['--y-end' as any]: `${p.yEnd}px`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
};

export default Fireworks;
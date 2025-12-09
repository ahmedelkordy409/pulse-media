import { useEffect, useRef } from 'react';

const CSSParticleField = ({ count = 100 }: { count?: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create particles
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute bg-blue-400 rounded-full opacity-20';
      
      // Random size
      const size = Math.random() * 3 + 1;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random positioning
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      particle.style.left = `${x}%`;
      particle.style.top = `${y}%`;
      
      // Random animation delay and duration
      const delay = Math.random() * 5;
      const duration = Math.random() * 10 + 10;
      
      particle.style.animationDelay = `${delay}s`;
      particle.style.animation = `particleFloat ${duration}s linear infinite`;
      
      container.appendChild(particle);
    }

    return () => {
      // Cleanup
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <style jsx>{`
        @keyframes particleFloat {
          0% { 
            transform: translateY(100vh) translateX(0px); 
            opacity: 0;
          }
          10% { 
            opacity: 0.2;
          }
          90% { 
            opacity: 0.2;
          }
          100% { 
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px); 
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default CSSParticleField;

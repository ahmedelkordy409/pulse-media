import { useEffect, useRef } from 'react';

const CSSFloatingShapes = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating shapes
    const shapes = [
      { type: 'circle', color: 'from-blue-400 to-blue-500', size: 'w-4 h-4', delay: '0s' },
      { type: 'square', color: 'from-purple-400 to-purple-500', size: 'w-3 h-3', delay: '1s' },
      { type: 'triangle', color: 'from-green-400 to-green-500', size: 'w-5 h-5', delay: '2s' },
      { type: 'circle', color: 'from-pink-400 to-pink-500', size: 'w-2 h-2', delay: '0.5s' },
      { type: 'square', color: 'from-yellow-400 to-yellow-500', size: 'w-4 h-4', delay: '1.5s' },
      { type: 'triangle', color: 'from-indigo-400 to-indigo-500', size: 'w-3 h-3', delay: '2.5s' },
    ];

    shapes.forEach((shape, index) => {
      const element = document.createElement('div');
      element.className = `absolute bg-gradient-to-br ${shape.color} opacity-30 ${shape.size} rounded-full`;
      
      // Random positioning
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      element.style.left = `${x}%`;
      element.style.top = `${y}%`;
      element.style.animationDelay = shape.delay;
      element.style.animation = 'float 6s ease-in-out infinite';
      
      if (shape.type === 'square') {
        element.className = element.className.replace('rounded-full', 'rounded-sm');
      } else if (shape.type === 'triangle') {
        element.className = element.className.replace('rounded-full', '');
        element.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
      }
      
      container.appendChild(element);
    });

    return () => {
      // Cleanup
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        animation: 'backgroundFloat 20s ease-in-out infinite',
      }}
    >
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.3;
          }
          25% { 
            transform: translateY(-20px) rotate(90deg); 
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-10px) rotate(180deg); 
            opacity: 0.4;
          }
          75% { 
            transform: translateY(-30px) rotate(270deg); 
            opacity: 0.7;
          }
        }
        
        @keyframes backgroundFloat {
          0%, 100% { 
            transform: translateX(0px) translateY(0px); 
          }
          25% { 
            transform: translateX(10px) translateY(-5px); 
          }
          50% { 
            transform: translateX(-5px) translateY(10px); 
          }
          75% { 
            transform: translateX(-10px) translateY(-5px); 
          }
        }
      `}</style>
    </div>
  );
};

export default CSSFloatingShapes;

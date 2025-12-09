import { useEffect, useRef } from 'react';

const CSS3DLogo = () => {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const logo = logoRef.current;
    if (!logo) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = logo.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const rotateX = (y / rect.height) * 20;
      const rotateY = (x / rect.width) * 20;
      
      logo.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    };

    const handleMouseLeave = () => {
      logo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    };

    logo.addEventListener('mousemove', handleMouseMove);
    logo.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      logo.removeEventListener('mousemove', handleMouseMove);
      logo.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="w-24 h-24 flex items-center justify-center">
      <div
        ref={logoRef}
        className="relative w-16 h-16 transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Main vertical bar */}
        <div
          className="absolute bg-gradient-to-b from-blue-500 to-blue-600 rounded-sm shadow-lg"
          style={{
            width: '8px',
            height: '48px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) translateZ(4px)',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
          }}
        />
        
        {/* Top diagonal */}
        <div
          className="absolute bg-gradient-to-r from-blue-400 to-blue-500 rounded-sm shadow-lg"
          style={{
            width: '24px',
            height: '4px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) translateZ(4px) rotate(45deg) translate(8px, -8px)',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)',
          }}
        />
        
        {/* Bottom diagonal */}
        <div
          className="absolute bg-gradient-to-r from-blue-600 to-blue-700 rounded-sm shadow-lg"
          style={{
            width: '24px',
            height: '4px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) translateZ(4px) rotate(-45deg) translate(8px, 8px)',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)',
          }}
        />
        
        {/* Glow effect */}
        <div
          className="absolute inset-0 bg-blue-500 rounded-full opacity-20 blur-xl"
          style={{
            transform: 'translateZ(-2px)',
            animation: 'pulse 2s ease-in-out infinite alternate',
          }}
        />
      </div>
      
      <style jsx>{`
        @keyframes pulse {
          0% { transform: translateZ(-2px) scale(1); opacity: 0.2; }
          100% { transform: translateZ(-2px) scale(1.1); opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default CSS3DLogo;

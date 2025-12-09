import CSS3DLogo from './CSS3DLogo';
import CSSFloatingShapes from './CSSFloatingShapes';
import CSSParticleField from './CSSParticleField';

const Scene3D = ({ showLogo = false, showShapes = true, showParticles = false }: { 
  showLogo?: boolean; 
  showShapes?: boolean; 
  showParticles?: boolean;
}) => {
  return (
    <div className="w-full h-full relative">
      {showLogo && <CSS3DLogo />}
      {showShapes && <CSSFloatingShapes />}
      {showParticles && <CSSParticleField count={100} />}
    </div>
  );
};

export default Scene3D;

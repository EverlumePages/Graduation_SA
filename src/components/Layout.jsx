import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MagicalNavbar from './MagicalNavbar.jsx';
import StarFieldBackdrop from './backgrounds/StarFieldBackdrop.jsx';
import GoldenParticleField from './backgrounds/GoldenParticleField.jsx';
import FloatingCapsLayer from './backgrounds/FloatingCapsLayer.jsx';

// Wraps the entire app. Three persistent background layers plus the nav.
export default function Layout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on every route change.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-white">
      <StarFieldBackdrop />
      <GoldenParticleField />
      <FloatingCapsLayer />
      <MagicalNavbar />
      <main className="relative z-10">{children}</main>
    </div>
  );
}

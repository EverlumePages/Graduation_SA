import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import MessagePage from './pages/MessagePage.jsx';
import SurprisePage from './pages/SurprisePage.jsx';
import FinalePage from './pages/FinalePage.jsx';

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/message" element={<MessagePage />} />
          <Route path="/surprise" element={<SurprisePage />} />
          <Route path="/finale" element={<FinalePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

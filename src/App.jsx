import { useCallback, useEffect, useRef, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactRegistrationSection from './components/ContactRegistrationSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import InteractiveToolsSection from './components/InteractiveToolsSection';
import {
  CalmModal,
  CalmPauseButton,
  ResourceModal,
  ServiceModal,
  Toast,
} from './components/Modals';
import Navbar from './components/Navbar';
import SupportDirectorySection from './components/SupportDirectorySection';
import TestimonialsSection from './components/TestimonialsSection';
import { RESOURCES_CONTENT } from './data/vincoraData';
import './App.css';

export default function App() {
  const [activeServiceKey, setActiveServiceKey] = useState(null);
  const [activeResourceKey, setActiveResourceKey] = useState(null);
  const [calmOpen, setCalmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 4500);
  }, []);

  const markCopied = useCallback((key) => {
    setCopiedKey(key);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedKey('');
    }, 2200);
  }, []);

  const copyNumber = useCallback(
    (num, label, key) => {
      const finalize = () => {
        markCopied(key);
        showToast(`Copiado: ${num} (${label}) al portapapeles.`);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(num)
          .then(finalize)
          .catch(() => {
            const input = document.createElement('input');
            input.value = num;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            finalize();
          });
      } else {
        const input = document.createElement('input');
        input.value = num;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        finalize();
      }
    },
    [markCopied, showToast]
  );

  const downloadResource = useCallback(
    (key) => {
      const res = RESOURCES_CONTENT[key];
      if (!res) return;
      const blob = new Blob([res.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setActiveResourceKey(null);
      showToast(`Descargando "${res.title}" de VinCora.`);
    },
    [showToast]
  );

  // Cerrar modales con tecla Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveServiceKey(null);
        setActiveResourceKey(null);
        setCalmOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
      clearTimeout(copyTimerRef.current);
    };
  }, []);

  return (
    <div className="vincora-app">
      {/* Fondo Aurora Luminoso */}
      <div className="aurora-canvas" aria-hidden="true">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
      </div>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <InteractiveToolsSection
          onPreviewResource={setActiveResourceKey}
          onDownloadResource={downloadResource}
          onShowToast={showToast}
        />
        <SupportDirectorySection
          onOpenModal={setActiveServiceKey}
          onCopyNumber={copyNumber}
          copiedKey={copiedKey}
        />
        <GallerySection />
        <TestimonialsSection />
        <ContactRegistrationSection onShowToast={showToast} />
      </main>

      <Footer />

      <CalmPauseButton onClick={() => setCalmOpen(true)} />

      <ServiceModal
        serviceKey={activeServiceKey}
        onClose={() => setActiveServiceKey(null)}
        onCopyNumber={copyNumber}
        copiedKey={copiedKey}
      />

      <ResourceModal
        resourceKey={activeResourceKey}
        onClose={() => setActiveResourceKey(null)}
        onDownload={downloadResource}
      />

      {calmOpen && <CalmModal onClose={() => setCalmOpen(false)} />}

      <Toast message={toastMessage} />
    </div>
  );
}

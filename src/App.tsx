import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EmailDialog } from './components/EmailDialog';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { ImageLightboxDialog, type LightboxImage } from './components/ImageLightboxDialog';
import { Navbar } from './components/Navbar';
import { ProjectDialog } from './components/ProjectDialog';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StoryGallerySection } from './components/StoryGallerySection';
import type { ProjectItem } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  const handleExpandImage = (src: string, alt: string, caption?: string) => {
    setLightboxImage({ src, alt, caption });
  };

  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      document.documentElement.style.setProperty(
        '--scroll-progress',
        String(Math.min(1, Math.max(0, ratio)))
      );
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    if (
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)') ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return;
    }

    const cards = document.querySelectorAll('.reveal-card');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <Navbar onOpenContactModal={() => setEmailModalOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection onOpenEmailModal={() => setEmailModalOpen(true)} />
        <ExperienceSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onExpandImage={handleExpandImage}
        />
        <SkillsSection />
        <StoryGallerySection onExpandImage={handleExpandImage} />
      </main>
      <ContactFooter onOpenEmailModal={() => setEmailModalOpen(true)} />
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ImageLightboxDialog
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
      <EmailDialog
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
      />
    </>
  );
}

export default App;

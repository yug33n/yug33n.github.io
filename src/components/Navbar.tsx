import { useEffect, useState } from 'react';
import { Check, Mail, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  currentTheme: 'light' | 'dark';
  onThemeToggle: (origin: { x: number; y: number }) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onNavigate: (sectionId: string) => void;
}

export const Navbar = ({ currentTheme, onThemeToggle, onCopyEmail, emailCopied, onNavigate }: NavbarProps) => {
  const isDark = currentTheme === 'dark';
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('featured-deck');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['featured-deck', 'keypad-deck', 'archive-deck', 'contact-deck']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.25, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navClass = (sectionId: string) => `nav-link-btn ${activeSection === sectionId ? 'active' : ''}`;

  return (
    <header className={`modern-glass-navbar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-brand-container" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="brand-avatar">Y</span>
        <div className="brand-info">
          <span className="brand-name">yug33n.dev</span>
          <span className="brand-badge-mk">MK-III</span>
        </div>
      </div>

      <nav className="nav-links-menu" aria-label="Primary navigation">
        <button onClick={() => onNavigate('featured-deck')} className={navClass('featured-deck')}>Projects</button>
        <button onClick={() => onNavigate('keypad-deck')} className={navClass('keypad-deck')}>Stack</button>
        <button onClick={() => onNavigate('archive-deck')} className={navClass('archive-deck')}>Archive</button>
        <button onClick={() => onNavigate('contact-deck')} className={navClass('contact-deck')}>Contact</button>
      </nav>

      <div className="nav-right-controls">
        <button
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            onThemeToggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
          }}
          className="theme-mode-btn"
          aria-label="Toggle theme"
          title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          <span>{isDark ? 'LIGHT' : 'DARK'}</span>
        </button>

        <button type="button" onClick={onCopyEmail} className="nav-contact-cta">
          {emailCopied ? <Check size={13} /> : <Mail size={13} />}
          <span className="contact-cta-label-full">{emailCopied ? 'Copied' : 'Email'}</span>
          <span className="contact-cta-label-short">{emailCopied ? 'Copied' : 'Email'}</span>
        </button>
      </div>
    </header>
  );
};

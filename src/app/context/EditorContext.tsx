import { createContext, useContext, useState, ReactNode } from 'react';

interface EditorContextType {
  editMode: boolean;
  toggleEditMode: () => void;
  selectedElement: string | null;
  selectElement: (id: string | null) => void;
  content: Record<string, any>;
  updateContent: (id: string, updates: any) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ children }: { children: ReactNode }) {
  const [editMode, setEditMode] = useState(false);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [content, setContent] = useState<Record<string, any>>(() => {
    // Load from localStorage if available and merge with defaults (so new default entries appear)
    const saved = localStorage.getItem('innovrative-content');
    if (!saved) return getDefaultContent();

    try {
      const parsed = JSON.parse(saved);
      return {
        ...getDefaultContent(),
        ...parsed,
      };
    } catch {
      return getDefaultContent();
    }
  });

  const toggleEditMode = () => {
    setEditMode(!editMode);
    setSelectedElement(null);
  };

  const selectElement = (id: string | null) => {
    if (editMode) {
      setSelectedElement(id);
    }
  };

  const updateContent = (id: string, updates: any) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        [id]: { ...prev[id], ...updates },
      };
      // Save to localStorage
      localStorage.setItem('innovrative-content', JSON.stringify(newContent));
      return newContent;
    });
  };

  return (
    <EditorContext.Provider
      value={{
        editMode,
        toggleEditMode,
        selectedElement,
        selectElement,
        content,
        updateContent,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
}

function getDefaultContent() {
  return {
    'nav-bg': {
      bgColor: 'rgba(15, 23, 42, 0.9)',
    },
    'nav-logo': {
      text: 'innoVrative',
      color: '#ffffff',
      fontSize: '1.5rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '700',
      logoUrl: '',
      logoHeight: '32px',
    },
    'nav-home': {
      text: 'Home',
      color: '#d1d5db',
    },
    'nav-about': {
      text: 'About',
      color: '#d1d5db',
    },
    'nav-services': {
      text: 'Services',
      color: '#d1d5db',
    },
    'nav-projects': {
      text: 'Projects',
      color: '#d1d5db',
    },
    'nav-contact': {
      text: 'Contact',
      color: '#d1d5db',
    },
    'hero-bg': {
      bgGradient: 'from-slate-950 via-blue-950 to-slate-950',
      bgColor: '#0f172a',
    },
    'hero-title': {
      text: 'Innovating the Future',
      color: '#ffffff',
      highlightGradient: 'from-blue-400 to-purple-400',
    },
    'hero-subtitle': {
      text: 'Transforming ideas into reality with cutting-edge technology solutions',
      color: '#d1d5db',
    },
    'hero-btn-primary': {
      text: 'Explore Our Services',
      bgGradient: 'from-blue-600 to-purple-600',
      hoverGradient: 'from-blue-700 to-purple-700',
      borderRadius: 'rounded-full',
    },
    'hero-btn-secondary': {
      text: 'Get In Touch',
      borderColor: '#ffffff4d',
      borderRadius: 'rounded-full',
    },
    'about-bg': {
      bgColor: '#ffffff',
    },
    'about-title': {
      text: 'About innoVrative',
      color: '#0f172a',
    },
    'about-subtitle': {
      text: 'We are a team of passionate innovators dedicated to pushing the boundaries of what\'s possible',
      color: '#4b5563',
    },
    'about-description': {
      text: 'At innoVrative, we combine cutting-edge technology with creative thinking to deliver solutions that transform businesses. Our expertise spans across AR/VR, AI, web development, and digital marketing, making us your one-stop destination for all technology needs.',
      color: '#6b7280',
    },
    'about-card-0': {
      icon: 'Target',
      title: 'Our Mission',
      description: 'To empower businesses with innovative technology solutions that drive growth and transformation.',
      color: 'bg-blue-50',
      iconColor: '#2563eb',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      cardBgColor: '#ffffff',
      cardBorderColor: '#f1f5f9',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      badgeBgColor: '#eff6ff',
    },
    'about-card-1': {
      icon: 'Users',
      title: 'Our Team',
      description: 'A diverse group of experts passionate about creating exceptional digital experiences.',
      color: 'bg-purple-50',
      iconColor: '#7c3aed',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      cardBgColor: '#ffffff',
      cardBorderColor: '#f1f5f9',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      badgeBgColor: '#faf5ff',
    },
    'about-card-2': {
      icon: 'Zap',
      title: 'Our Approach',
      description: 'Fast, efficient, and tailored solutions that meet your unique business needs.',
      color: 'bg-amber-50',
      iconColor: '#d97706',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      cardBgColor: '#ffffff',
      cardBorderColor: '#f1f5f9',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      badgeBgColor: '#fffbeb',
    },
    'services-bg': {
      bgColor: '#ffffff',
    },
    'services-title': {
      text: 'Our Services',
      color: '#0f172a',
      fontSize: '4rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '800',
    },
    'services-subtitle': {
      text: 'Comprehensive technology solutions tailored to your business needs',
      color: '#475569',
      fontSize: '1.25rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '500',
    },
    'service-0': {
      icon: 'Glasses',
      iconColor: '#ffffff',
      title: 'AR/VR Solutions',
      titleColor: '#ffffff',
      description: 'Immersive augmented and virtual reality experiences that bring your vision to life.',
      descriptionColor: '#e5e7eb',
      image:
        'https://images.unsplash.com/photo-1767958465025-75c050ab10c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBUiUyMFZSJTIwdGVjaG5vbG9neSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzczMjIxMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-purple-600 to-pink-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-purple-600 to-pink-600',
    },
    'service-1': {
      icon: 'Globe',
      iconColor: '#ffffff',
      title: 'Website Building',
      titleColor: '#ffffff',
      description: 'Custom, responsive websites that deliver exceptional user experiences and drive results.',
      descriptionColor: '#e5e7eb',
      image:
        'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzMyMjA5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-blue-600 to-cyan-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-blue-600 to-cyan-600',
    },
    'service-2': {
      icon: 'Sparkles',
      iconColor: '#ffffff',
      title: 'AI Content Creation',
      titleColor: '#ffffff',
      description: 'Harness the power of AI to generate high-quality content that resonates with your audience.',
      descriptionColor: '#e5e7eb',
      image:
        'https://images.unsplash.com/photo-1617791160536-598cf32026fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYnJhaW58ZW58MXx8fHwxNzczMTY2NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-emerald-600 to-teal-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-emerald-600 to-teal-600',
    },
    'service-3': {
      icon: 'Megaphone',
      iconColor: '#ffffff',
      title: 'Digital Marketing',
      titleColor: '#ffffff',
      description: 'Strategic marketing campaigns that amplify your brand and reach your target audience.',
      descriptionColor: '#e5e7eb',
      image:
        'https://images.unsplash.com/photo-1599658880436-c61792e70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3MzE3NDQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-orange-600 to-red-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-orange-600 to-red-600',
    },
    'service-4': {
      icon: 'Video',
      iconColor: '#ffffff',
      title: 'AI Video Generation',
      titleColor: '#ffffff',
      description: 'Create stunning AI-powered videos that captivate and engage your audience effortlessly.',
      descriptionColor: '#e5e7eb',
      image:
        'https://images.unsplash.com/photo-1654288891700-95f67982cbcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBjYW1lcmF8ZW58MXx8fHwxNzczMTMzNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-indigo-600 to-purple-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-indigo-600 to-purple-600',
    },
    'contact-bg': {
      bgGradient: 'from-slate-900 to-slate-800',
    },
    'contact-title': {
      text: 'Get In Touch',
      color: '#0f172a',
      fontSize: '4rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '800',
    },
    'contact-subtitle': {
      text: "Ready to transform your business? Let's connect and make it happen.",
      color: '#475569',
      fontSize: '1.125rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '500',
    },
    'contact-email': {
      title: 'Email',
      description: 'hello@innovrative.com',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      icon: 'Mail',
      iconColor: '#2563eb',
      iconBgColor: '#bfdbfe',
      cardBgColor: 'rgba(255, 255, 255, 0.9)',
      cardBorderColor: 'rgba(148, 163, 184, 0.2)',
      cardBorderRadius: 'rounded-2xl',
      cardHoverTransform: 'hover:-translate-y-1',
      cardHoverBorderColor: 'rgba(148, 163, 184, 0.3)',
    },
    'contact-phone': {
      title: 'Phone',
      description: '+91 9328340097',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      icon: 'Phone',
      iconColor: '#059669',
      iconBgColor: '#d1fae5',
      cardBgColor: 'rgba(255, 255, 255, 0.9)',
      cardBorderColor: 'rgba(148, 163, 184, 0.2)',
      cardBorderRadius: 'rounded-2xl',
      cardHoverTransform: 'hover:-translate-y-1',
      cardHoverBorderColor: 'rgba(148, 163, 184, 0.3)',
    },
    'contact-address': {
      title: 'Address',
      description: '2-C ,moneyplant , ahemdabad',
      titleColor: '#0f172a',
      descriptionColor: '#475569',
      icon: 'MapPin',
      iconColor: '#7c3aed',
      iconBgColor: '#f3e8ff',
      cardBgColor: 'rgba(255, 255, 255, 0.9)',
      cardBorderColor: 'rgba(148, 163, 184, 0.2)',
      cardBorderRadius: 'rounded-2xl',
      cardHoverTransform: 'hover:-translate-y-1',
      cardHoverBorderColor: 'rgba(148, 163, 184, 0.3)',
    },
    'contact-social-0': {
      icon: 'Phone',
      title: 'Phone',
      description: '',
      color: '#ffffff',
      bgColor: '',
      bgClass: 'bg-gradient-to-br from-green-600 to-emerald-600',
      hoverBgClass: 'hover:from-green-700 hover:to-emerald-700',
    },
    'contact-social-1': {
      icon: 'Instagram',
      title: 'Instagram',
      description: 'https://instagram.com/innovrative',
      color: '#ffffff',
      bgColor: '',
      bgClass: 'bg-gradient-to-br from-pink-600 to-purple-600',
      hoverBgClass: 'hover:from-pink-700 hover:to-purple-700',
    },
    'contact-social-2': {
      icon: 'Linkedin',
      title: 'LinkedIn',
      description: 'https://www.linkedin.com/company/innovrative/',
      color: '#ffffff',
      bgColor: '',
      bgClass: 'bg-gradient-to-br from-blue-600 to-blue-700',
      hoverBgClass: 'hover:from-blue-700 hover:to-blue-800',
    },
    'contact-social-3': {
      icon: 'MessageCircle',
      title: 'WhatsApp',
      description: 'https://wa.me/9328340097',
      color: '#ffffff',
      bgColor: '',
      bgClass: 'bg-gradient-to-br from-emerald-600 to-green-600',
      hoverBgClass: 'hover:from-emerald-700 hover:to-green-700',
    },

    'what-we-building-bg': {
      bgClass: 'bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950',
      bgColor: '#0f172a',
    },
    'what-we-building-title': {
      text: 'What We\'re Building',
      color: '#ffffff',
      fontSize: '4rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '800',
    },
    'what-we-building-subtitle': {
      text: 'Pioneering innovative solutions that shape the future of technology',
      color: '#d1d5db',
      fontSize: '1.25rem',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: '500',
    },
    'what-we-building-divider': {
      bgClass: 'bg-gradient-to-r from-blue-400 to-purple-400',
      height: '4px',
      width: '6rem',
    },
    'what-we-building-card-0': {
      icon: 'Rocket',
      iconColor: '#60a5fa',
      title: 'Next-Gen AI Platform',
      titleColor: '#ffffff',
      description: 'Developing an advanced AI platform that revolutionizes content creation and automation for businesses.',
      descriptionColor: '#d1d5db',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-blue-600 to-cyan-600',
    },
    'what-we-building-card-1': {
      icon: 'Lightbulb',
      iconColor: '#fbbf24',
      title: 'Immersive VR Experiences',
      titleColor: '#ffffff',
      description: 'Creating virtual reality solutions for training, education, and entertainment industries.',
      descriptionColor: '#d1d5db',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-amber-600 to-orange-600',
    },
    'what-we-building-card-2': {
      icon: 'TrendingUp',
      iconColor: '#34d399',
      title: 'Smart Marketing Suite',
      titleColor: '#ffffff',
      description: 'Building an integrated marketing platform powered by AI for data-driven campaign optimization.',
      descriptionColor: '#d1d5db',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      topBarGradient: 'from-emerald-600 to-teal-600',
    },
    'footer-bg': {
      bgColor: '#0f172a',
    },
    'footer-title': {
      text: 'innoVrative',
      color: '#ffffff',
      fontSize: '2rem',
    },
    'footer-description': {
      text: 'Innovating the future with cutting-edge technology solutions. Transform your business with AI, AR/VR, and digital innovation.',
      color: '#94a3b8',
    },
    'footer-quick-links': {
      color: '#94a3b8',
      items: [
        { label: 'About Us', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'Projects', href: '#building' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    'footer-services': {
      color: '#94a3b8',
      items: ['AR/VR Solutions', 'Website Building', 'AI Content Creation', 'Digital Marketing', 'AI Video Generation'],
    },
    'footer-copyright': {
      text: '© 2026 innoVrative. All rights reserved.',
      color: '#94a3b8',
    },
    'footer-legal-links': {
      color: '#94a3b8',
      items: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
      ],
    },
    'footer-quick-link-0': {
      label: 'About Us',
      href: '#about',
      color: '#94a3b8',
    },
    'footer-quick-link-1': {
      label: 'Services',
      href: '#services',
      color: '#94a3b8',
    },
    'footer-quick-link-2': {
      label: 'Projects',
      href: '#building',
      color: '#94a3b8',
    },
    'footer-quick-link-3': {
      label: 'Contact',
      href: '#contact',
      color: '#94a3b8',
    },
    'footer-service-0': {
      text: 'AR/VR Solutions',
      color: '#94a3b8',
    },
    'footer-service-1': {
      text: 'Website Building',
      color: '#94a3b8',
    },
    'footer-service-2': {
      text: 'AI Content Creation',
      color: '#94a3b8',
    },
    'footer-service-3': {
      text: 'Digital Marketing',
      color: '#94a3b8',
    },
    'footer-service-4': {
      text: 'AI Video Generation',
      color: '#94a3b8',
    },
    'footer-legal-link-0': {
      label: 'Privacy Policy',
      href: '#',
      color: '#94a3b8',
    },
    'footer-legal-link-1': {
      label: 'Terms of Service',
      href: '#',
      color: '#94a3b8',
    },
  };
}

import { ArrowDown } from 'lucide-react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

export function Hero() {
  const { content } = useEditor();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const heroBg = content['hero-bg'] || {};
  const heroTitle = content['hero-title'] || {};
  const heroSubtitle = content['hero-subtitle'] || {};
  const btnPrimary = content['hero-btn-primary'] || {};
  const btnSecondary = content['hero-btn-secondary'] || {};

  return (
    <EditableElement id="hero-bg">
      <section className={`relative h-screen w-full overflow-hidden bg-gradient-to-br ${heroBg.bgGradient || 'from-slate-950 via-blue-950 to-slate-950'}`}>
        {/* 3D Background Effect */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          {/* Animated gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '6s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-2xl animate-pulse" 
               style={{ animationDuration: '5s', animationDelay: '2s' }} />
          
          {/* Floating 3D cube animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="cube-container">
              <div className="cube">
                <div className="cube-face front"></div>
                <div className="cube-face back"></div>
                <div className="cube-face right"></div>
                <div className="cube-face left"></div>
                <div className="cube-face top"></div>
                <div className="cube-face bottom"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20 z-[5]" />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <div className="max-w-5xl mx-auto space-y-8">
            <EditableElement id="hero-title">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight" style={{ color: heroTitle.color || '#ffffff' }}>
                {heroTitle.text?.split(' ').slice(0, -1).join(' ') || 'Innovating the'}{' '}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${heroTitle.highlightGradient || 'from-blue-400 to-purple-400'}`}>
                  {heroTitle.text?.split(' ').pop() || 'Future'}
                </span>
              </h1>
            </EditableElement>
            <EditableElement id="hero-subtitle">
              <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed" style={{ color: heroSubtitle.color || '#d1d5db' }}>
                {heroSubtitle.text || 'Transforming ideas into reality with cutting-edge technology solutions'}
              </p>
            </EditableElement>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <EditableElement id="hero-btn-primary">
                <button
                  onClick={() => scrollToSection('services')}
                  className={`bg-gradient-to-r ${btnPrimary.bgGradient || 'from-blue-600 to-purple-600'} hover:${btnPrimary.hoverGradient || 'from-blue-700 to-purple-700'} text-white px-10 py-4 ${btnPrimary.borderRadius || 'rounded-full'} text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl`}
                >
                  {btnPrimary.text || 'Explore Our Services'}
                </button>
              </EditableElement>
              <EditableElement id="hero-btn-secondary">
                <button
                  onClick={() => scrollToSection('contact')}
                  className={`border-2 hover:border-white/50 text-white px-10 py-4 ${btnSecondary.borderRadius || 'rounded-full'} text-lg font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-sm`}
                  style={{ borderColor: btnSecondary.borderColor || '#ffffff4d' }}
                >
                  {btnSecondary.text || 'Get In Touch'}
                </button>
              </EditableElement>
            </div>
          </div>
          <button
            onClick={() => scrollToSection('about')}
            className="absolute bottom-12 animate-bounce cursor-pointer bg-transparent border-none"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="text-white w-10 h-10" />
          </button>
        </div>
      </section>
    </EditableElement>
  );
}
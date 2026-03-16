import { useState } from 'react';
import { Menu, X, Upload } from 'lucide-react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { content, updateContent } = useEditor();

  const navBg = content['nav-bg'] || {};
  const navLogo = content['nav-logo'] || {};
  const navItems = [
    { id: 'nav-home', label: content['nav-home']?.text || 'Home', href: 'home' },
    { id: 'nav-about', label: content['nav-about']?.text || 'About', href: 'about' },
    { id: 'nav-services', label: content['nav-services']?.text || 'Services', href: 'services' },
    { id: 'nav-projects', label: content['nav-projects']?.text || 'Projects', href: 'building' },
    { id: 'nav-contact', label: content['nav-contact']?.text || 'Contact', href: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const logoUrl = e.target?.result as string;
        updateContent('nav-logo', { ...navLogo, logoUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <EditableElement id="nav-bg">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-white/10" style={{ backgroundColor: navBg.bgColor }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <EditableElement id="nav-logo">
              <div className="flex items-center gap-3">
                {navLogo.logoUrl ? (
                  <img
                    src={navLogo.logoUrl}
                    alt={navLogo.text || 'Logo'}
                    className="h-8 w-auto"
                    style={{ height: navLogo.logoHeight || '32px' }}
                  />
                ) : (
                  <button
                    onClick={() => scrollToSection('home')}
                    className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text hover:from-blue-300 hover:to-purple-300 transition-all"
                    style={{
                      color: navLogo.color,
                      fontSize: navLogo.fontSize,
                      fontFamily: navLogo.fontFamily,
                      fontWeight: navLogo.fontWeight
                    }}
                  >
                    {navLogo.text || 'innoVrative'}
                  </button>
                )}

                {/* Logo Upload Button (only visible in edit mode) */}
                {content.editMode && (
                  <label className="cursor-pointer p-1 rounded hover:bg-white/10 transition-colors">
                    <Upload className="w-4 h-4 text-gray-400 hover:text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </EditableElement>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              {navItems.map((item) => (
                <EditableElement key={item.id} id={item.id}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-gray-300 hover:text-white transition-colors font-medium relative group"
                    style={{ color: content[item.id]?.color }}
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
                  </button>
                </EditableElement>
              ))}
            </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden py-6 space-y-1">
              {navItems.map((item) => (
                <EditableElement key={item.id} id={item.id}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
                    style={{ color: content[item.id]?.color }}
                  >
                    {item.label}
                  </button>
                </EditableElement>
              ))}
            </div>
          )}
      </div>
    </nav>
  </EditableElement>
  );
}
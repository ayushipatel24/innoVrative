import React from 'react';
import { Target, Users, Zap, Glasses, Globe, Sparkles, Megaphone, Video, Rocket, Lightbulb, TrendingUp } from 'lucide-react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

const iconMap: Record<string, React.ReactNode> = {
  Target: <Target className="w-12 h-12" />,
  Users: <Users className="w-12 h-12" />,
  Zap: <Zap className="w-12 h-12" />,
  Glasses: <Glasses className="w-12 h-12" />,
  Globe: <Globe className="w-12 h-12" />,
  Sparkles: <Sparkles className="w-12 h-12" />,
  Megaphone: <Megaphone className="w-12 h-12" />,
  Video: <Video className="w-12 h-12" />,
  Rocket: <Rocket className="w-12 h-12" />,
  Lightbulb: <Lightbulb className="w-12 h-12" />,
  TrendingUp: <TrendingUp className="w-12 h-12" />,
};

const resolveIcon = (icon: any) => {
  if (typeof icon === 'string' && iconMap[icon]) return iconMap[icon];
  if (React.isValidElement(icon)) return icon;
  return <Target className="w-12 h-12" />;
};

export function About() {
  const { content } = useEditor();
  const aboutBg = content['about-bg'] || {};
  const aboutTitle = content['about-title'] || {};
  const aboutSubtitle = content['about-subtitle'] || {};
  const aboutDescription = content['about-description'] || {};

  const defaultFeatures = [
    {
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
    },
    {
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
    },
    {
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
    },
  ];

  const features = defaultFeatures.map((feature, index) => ({
    ...feature,
    ...(content[`about-card-${index}`] || {}),
  }));

  return (
    <EditableElement id="about-bg">
      <section id="about" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white" style={{ backgroundColor: aboutBg.bgColor }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <EditableElement id="about-title">
              <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: aboutTitle.color || '#0f172a' }}>
                {aboutTitle.text || 'Who We Are'}
              </h2>
            </EditableElement>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
            <EditableElement id="about-description">
              <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: aboutDescription.color || '#6b7280' }}>
                {aboutDescription.text || 'We are a forward-thinking technology company specializing in AI, AR/VR, web development, and digital marketing solutions that help businesses thrive in the digital age.'}
              </p>
            </EditableElement>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <EditableElement key={index} id={`about-card-${index}`}>
                <div
                  className={`p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 ${
                    feature.cardBorderRadius || ''
                  } ${feature.cardHoverTransform || ''}`}
                  style={{
                    backgroundColor: feature.cardBgColor,
                    borderColor: feature.cardBorderColor,
                  }}
                >
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6`}
                    style={{ backgroundColor: feature.badgeBgColor || feature.color?.replace('bg-', '') || '#f0f9ff' }}
                  >
                    <div style={{ color: feature.iconColor }}>
                      {resolveIcon(feature.icon)}
                    </div>
                  </div>
                  <h3
                    className="text-2xl font-semibold mb-4"
                    style={{
                      color: feature.titleColor,
                      fontSize: feature.titleFontSize,
                      fontFamily: feature.titleFontFamily,
                      fontWeight: feature.titleFontWeight,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{
                      color: feature.descriptionColor,
                      fontSize: feature.descriptionFontSize,
                      fontFamily: feature.descriptionFontFamily,
                      fontWeight: feature.descriptionFontWeight,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </EditableElement>
            ))}
          </div>
        </div>
      </section>
    </EditableElement>
  );
}
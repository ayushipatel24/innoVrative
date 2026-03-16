import React from 'react';
import { Rocket, Lightbulb, TrendingUp } from 'lucide-react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

const iconMap: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-10 h-10" />,
  Lightbulb: <Lightbulb className="w-10 h-10" />,
  TrendingUp: <TrendingUp className="w-10 h-10" />,
};

const resolveIcon = (icon: any) => {
  if (typeof icon === 'string' && iconMap[icon]) return iconMap[icon];
  if (React.isValidElement(icon)) return icon;
  return <Rocket className="w-10 h-10" />;
};

export function WhatWeBuilding() {
  const { content } = useEditor();
  const bg = content['what-we-building-bg'] || {};
  const title = content['what-we-building-title'] || {};
  const subtitle = content['what-we-building-subtitle'] || {};
  const divider = content['what-we-building-divider'] || {};

  const defaultProjects = [
    {
      icon: 'Rocket',
      iconColor: '#60a5fa',
      title: 'Next-Gen AI Platform',
      titleColor: '#ffffff',
      description: 'Developing an advanced AI platform that revolutionizes content creation and automation for businesses.',
      descriptionColor: '#d1d5db',
      color: 'from-blue-600 to-cyan-600',
      topBarGradient: 'from-blue-600 to-cyan-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      iconBgColor: 'rgba(255, 255, 255, 0.1)',
    },
    {
      icon: 'Lightbulb',
      iconColor: '#fbbf24',
      title: 'Immersive VR Experiences',
      titleColor: '#ffffff',
      description: 'Creating virtual reality solutions for training, education, and entertainment industries.',
      descriptionColor: '#d1d5db',
      color: 'from-amber-600 to-orange-600',
      topBarGradient: 'from-amber-600 to-orange-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      iconBgColor: 'rgba(255, 255, 255, 0.1)',
    },
    {
      icon: 'TrendingUp',
      iconColor: '#34d399',
      title: 'Smart Marketing Suite',
      titleColor: '#ffffff',
      description: 'Building an integrated marketing platform powered by AI for data-driven campaign optimization.',
      descriptionColor: '#d1d5db',
      color: 'from-emerald-600 to-teal-600',
      topBarGradient: 'from-emerald-600 to-teal-600',
      cardBgColor: 'rgba(255, 255, 255, 0.05)',
      cardBorderColor: 'rgba(255, 255, 255, 0.1)',
      cardHoverBorderColor: 'rgba(255, 255, 255, 0.2)',
      cardBorderRadius: 'rounded-3xl',
      cardHoverTransform: 'hover:-translate-y-2',
      cardHoverBgColor: 'rgba(255, 255, 255, 0.1)',
      iconBgColor: 'rgba(255, 255, 255, 0.1)',
    },
  ];

  const projects = defaultProjects.map((p, index) => ({
    ...p,
    ...(content[`what-we-building-card-${index}`] || {}),
  }));

  const bgClass =
    bg.bgClass ||
    (bg.bgGradient ? `bg-gradient-to-br ${bg.bgGradient}` : 'bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950');

  return (
    <EditableElement id="what-we-building-bg">
      <section
        id="building"
        className={`py-24 px-6 text-white ${bgClass}`}
        style={bg.bgColor ? { backgroundColor: bg.bgColor } : undefined}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <EditableElement id="what-we-building-title">
              <h2
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{
                  color: title.color,
                  fontSize: title.fontSize,
                  fontFamily: title.fontFamily,
                  fontWeight: title.fontWeight,
                }}
              >
                {title.text || "What We're Building"}
              </h2>
            </EditableElement>

            <EditableElement id="what-we-building-divider">
              <div
                className={`mx-auto mb-8 ${divider.bgClass ?? ''}`}
                style={{
                  width: divider.width || '6rem',
                  height: divider.height || '4px',
                  backgroundColor: divider.bgColor,
                }}
              />
            </EditableElement>

            <EditableElement id="what-we-building-subtitle">
              <p
                className="text-xl max-w-3xl mx-auto leading-relaxed"
                style={{
                  color: subtitle.color,
                  fontSize: subtitle.fontSize,
                  fontFamily: subtitle.fontFamily,
                  fontWeight: subtitle.fontWeight,
                }}
              >
                {subtitle.text || 'Pioneering innovative solutions that shape the future of technology'}
              </p>
            </EditableElement>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {projects.map((project: any, index: number) => (
              <EditableElement key={index} id={`what-we-building-card-${index}`}>
                <div
                  className={`group relative overflow-hidden bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 ${
                    project.cardBorderRadius || ''
                  } ${project.cardHoverTransform || ''}`}
                  style={{
                    backgroundColor: project.cardBgColor,
                    borderColor: project.cardBorderColor,
                  }}
                >
                  <div
                    className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.topBarGradient || project.color}`}
                  />
                  <div
                    className="mb-8 bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: project.iconBgColor || 'rgba(255, 255, 255, 0.1)' }}
                  >
                    <div style={{ color: project.iconColor }}>
                      {resolveIcon(project.icon)}
                    </div>
                  </div>
                  <h3
                    className="text-2xl font-semibold mb-4"
                    style={{ color: project.titleColor }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed" style={{ color: project.descriptionColor }}>
                    {project.description}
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
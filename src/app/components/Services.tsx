import { Glasses, Globe, Sparkles, Megaphone, Video, Rocket, Lightbulb, TrendingUp } from 'lucide-react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Glasses,
  Globe,
  Sparkles,
  Megaphone,
  Video,
  Rocket,
  Lightbulb,
  TrendingUp,
};

function renderIcon(icon: any, color?: string) {
  if (typeof icon === 'string' && iconMap[icon]) {
    const IconComponent = iconMap[icon];
    return <IconComponent className="w-10 h-10" style={{ color: color || '#ffffff' }} />;
  }
  return icon;
}

export function Services() {
  const { content } = useEditor();
  const servicesBg = content['services-bg'] || {};
  const servicesTitle = content['services-title'] || {};
  const servicesSubtitle = content['services-subtitle'] || {};
  const defaultServices = [
    {
      icon: <Glasses className="w-10 h-10 text-white" />,
      title: 'AR/VR Solutions',
      description: 'Immersive augmented and virtual reality experiences that bring your vision to life.',
      image:
        'https://images.unsplash.com/photo-1767958465025-75c050ab10c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBUiUyMFZSJTIwdGVjaG5vbG9neSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzczMjIxMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-purple-600 to-pink-600',
    },

    {
      icon: <Globe className="w-10 h-10 text-white" />,
      title: 'Website Building',
      description: 'Custom, responsive websites that deliver exceptional user experiences and drive results.',
      image:
        'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzMyMjA5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-blue-600 to-cyan-600',
    },
    {
      icon: <Sparkles className="w-10 h-10 text-white" />,
      title: 'AI Content Creation',
      description: 'Harness the power of AI to generate high-quality content that resonates with your audience.',
      image:
        'https://images.unsplash.com/photo-1617791160536-598cf32026fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYnJhaW58ZW58MXx8fHwxNzczMTY2NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-emerald-600 to-teal-600',
    },
    {
      icon: <Megaphone className="w-10 h-10 text-white" />,
      title: 'Digital Marketing',
      description: 'Strategic marketing campaigns that amplify your brand and reach your target audience.',
      image:
        'https://images.unsplash.com/photo-1599658880436-c61792e70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3MzE3NDQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-orange-600 to-red-600',
    },
    {
      icon: <Video className="w-10 h-10 text-white" />,
      title: 'AI Video Generation',
      description: 'Create stunning AI-powered videos that captivate and engage your audience effortlessly.',
      image:
        'https://images.unsplash.com/photo-1654288891700-95f67982cbcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBjYW1lcmF8ZW58MXx8fHwxNzczMTMzNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-indigo-600 to-purple-600',
    },
  ];

  const services = defaultServices.map((service, index) => ({
    ...service,
    ...(content[`service-${index}`] || {}),
  }));

  return (
    <EditableElement id="services-bg">
      <section id="services" className="py-24 px-6 bg-white" style={{ backgroundColor: servicesBg.bgColor }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <EditableElement id="services-title">
              <h2
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{
                  color: servicesTitle.color || '#0f172a',
                  fontSize: servicesTitle.fontSize,
                  fontFamily: servicesTitle.fontFamily,
                  fontWeight: servicesTitle.fontWeight,
                }}
              >
                {servicesTitle.text || 'Our Services'}
              </h2>
            </EditableElement>

            <EditableElement id="services-subtitle">
              <p
                className="text-xl max-w-2xl mx-auto"
                style={{
                  color: servicesSubtitle.color || '#475569',
                  fontSize: servicesSubtitle.fontSize,
                  fontFamily: servicesSubtitle.fontFamily,
                  fontWeight: servicesSubtitle.fontWeight,
                }}
              >
                {servicesSubtitle.text ||
                  'Comprehensive technology solutions tailored to your business needs'}
              </p>
            </EditableElement>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any, index: number) => (
              <EditableElement key={index} id={`service-${index}`}>
                <div
                  className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform ${
                    service.cardHoverTransform || 'hover:-translate-y-2'
                  } ${service.cardBorderRadius || ''}`}
                  style={{
                    backgroundColor: service.cardBgColor,
                    borderColor: service.cardBorderColor,
                  }}
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-70 group-hover:opacity-80 transition-opacity duration-300`}
                    />
                  </div>
                  <div className="absolute top-8 left-8">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                      {renderIcon(service.icon, service.iconColor) ?? <Glasses className="w-10 h-10 text-white" />}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
                    <h3
                      className="text-2xl font-semibold mb-3"
                      style={{
                        color: service.titleColor || '#ffffff',
                        fontSize: service.titleFontSize,
                        fontFamily: service.titleFontFamily,
                        fontWeight: service.titleFontWeight,
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="leading-relaxed"
                      style={{
                        color: service.descriptionColor || '#e5e7eb',
                        fontSize: service.descriptionFontSize,
                        fontFamily: service.descriptionFontFamily,
                        fontWeight: service.descriptionFontWeight,
                      }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
              </EditableElement>
            ))}
          </div>
        </div>
      </section>
    </EditableElement>
  );
}
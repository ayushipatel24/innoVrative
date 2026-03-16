import React from 'react';
import { Phone, Instagram, Linkedin, MessageCircle, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

const iconMap: Record<string, React.ReactNode> = {
  Phone: <Phone className="w-7 h-7" />,
  Instagram: <Instagram className="w-7 h-7" />,
  Linkedin: <Linkedin className="w-7 h-7" />,
  MessageCircle: <MessageCircle className="w-7 h-7" />,
  Mail: <Mail className="w-8 h-8" />,
  MapPin: <MapPin className="w-8 h-8" />,
};

const resolveIcon = (icon: any) => {
  if (typeof icon === 'string' && iconMap[icon]) return iconMap[icon];
  if (React.isValidElement(icon)) return icon;
  return <Mail className="w-8 h-8" />;
};

export function Contact() {
  const { content } = useEditor();
  const contactBg = content['contact-bg'] || {};
  const contactTitle = content['contact-title'] || {};
  const contactSubtitle = content['contact-subtitle'] || {};
  const emailCard = content['contact-email'] || {};
  const phoneCard = content['contact-phone'] || {};
  const addressCard = content['contact-address'] || {};
  const socialCards = [
    content['contact-social-0'] || {},
    content['contact-social-1'] || {},
    content['contact-social-2'] || {},
    content['contact-social-3'] || {},
  ];

  const [showPhone, setShowPhone] = useState(false);

  const phoneNumber = phoneCard.description || '+91 9328340097';
  const email = emailCard.description || 'hello@innovrative.com';
  const address = addressCard.description || '2-C ,moneyplant , ahemdabad';

  const handlePhoneClick = () => {
    setShowPhone(!showPhone);
  };

  const socialLinks = [
    {
      icon: 'Phone',
      title: 'Phone',
      description: '',
      action: handlePhoneClick,
      bgClass: 'bg-gradient-to-br from-green-600 to-emerald-600',
      hoverBgClass: 'hover:from-green-700 hover:to-emerald-700',
      ...socialCards[0],
    },
    {
      icon: 'Instagram',
      title: 'Instagram',
      description: 'https://instagram.com/innovrative',
      bgClass: 'bg-gradient-to-br from-pink-600 to-purple-600',
      hoverBgClass: 'hover:from-pink-700 hover:to-purple-700',
      ...socialCards[1],
    },
    {
      icon: 'Linkedin',
      title: 'LinkedIn',
      description: 'https://www.linkedin.com/company/innovrative/',
      bgClass: 'bg-gradient-to-br from-blue-600 to-blue-700',
      hoverBgClass: 'hover:from-blue-700 hover:to-blue-800',
      ...socialCards[2],
    },
    {
      icon: 'MessageCircle',
      title: 'WhatsApp',
      description: 'https://wa.me/9328340097',
      bgClass: 'bg-gradient-to-br from-emerald-600 to-green-600',
      hoverBgClass: 'hover:from-emerald-700 hover:to-green-700',
      ...socialCards[3],
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <EditableElement id="contact-title">
            <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: contactTitle.color || '#0f172a' }}>
              {contactTitle.text || 'Get In Touch'}
            </h2>
          </EditableElement>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
          <EditableElement id="contact-subtitle">
            <p
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              style={{
                color: contactSubtitle.color || '#475569',
                fontSize: contactSubtitle.fontSize || '1.125rem',
                fontFamily: contactSubtitle.fontFamily,
                fontWeight: contactSubtitle.fontWeight,
              }}
            >
              {contactSubtitle.text || "Ready to transform your business? Let's connect and make it happen."}
            </p>
          </EditableElement>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <EditableElement id="contact-email">
            <div
              className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow ${
                emailCard.cardBorderRadius || ''
              } ${emailCard.cardHoverTransform || ''}`}
              style={{
                backgroundColor: emailCard.cardBgColor,
                borderColor: emailCard.cardBorderColor,
              }}
            >
              <div className="flex items-start space-x-6">
                <div
                  className="p-4 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: emailCard.iconBgColor || '#bfdbfe' }}
                >
                  <div style={{ color: emailCard.iconColor || '#2563eb' }}>
                    {resolveIcon(emailCard.icon || 'Mail')}
                  </div>
                </div>
                <div>
                  <h3
                    className="font-semibold text-xl mb-2"
                    style={{ color: emailCard.titleColor || '#0f172a' }}
                  >
                    {emailCard.title || 'Email'}
                  </h3>
                  <a
                    href={`mailto:${email}`}
                    className="text-gray-600 hover:text-blue-600 transition-colors text-lg"
                    style={{ color: emailCard.descriptionColor || '#475569' }}
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>
          </EditableElement>
            
            <EditableElement id="contact-phone">
              <div
                className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow ${
                  phoneCard.cardBorderRadius || ''
                } ${phoneCard.cardHoverTransform || ''}`}
                style={{
                  backgroundColor: phoneCard.cardBgColor,
                  borderColor: phoneCard.cardBorderColor,
                }}
              >
                <div className="flex items-start space-x-6">
                  <div
                    className="p-4 rounded-xl flex-shrink-0"
                    style={{ backgroundColor: phoneCard.iconBgColor || '#d1fae5' }}
                  >
                    <div style={{ color: phoneCard.iconColor || '#059669' }}>
                      {resolveIcon(phoneCard.icon || 'Phone')}
                    </div>
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-xl mb-2"
                      style={{ color: phoneCard.titleColor || '#0f172a' }}
                    >
                      {phoneCard.title || 'Phone'}
                    </h3>
                    <p
                      className="text-gray-600 text-lg"
                      style={{ color: phoneCard.descriptionColor || '#475569' }}
                    >
                      {phoneNumber}
                    </p>
                  </div>
                </div>
              </div>
            </EditableElement>
            
            <EditableElement id="contact-address">
              <div
                className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow ${
                  addressCard.cardBorderRadius || ''
                } ${addressCard.cardHoverTransform || ''}`}
                style={{
                  backgroundColor: addressCard.cardBgColor,
                  borderColor: addressCard.cardBorderColor,
                }}
              >
                <div className="flex items-start space-x-6">
                  <div
                    className="p-4 rounded-xl flex-shrink-0"
                    style={{ backgroundColor: addressCard.iconBgColor || '#f3e8ff' }}
                  >
                    <div style={{ color: addressCard.iconColor || '#7c3aed' }}>
                      {resolveIcon(addressCard.icon || 'MapPin')}
                    </div>
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-xl mb-2"
                      style={{ color: addressCard.titleColor || '#0f172a' }}
                    >
                      {addressCard.title || 'Address'}
                    </h3>
                    <p
                      className="text-gray-600 text-lg"
                      style={{ color: addressCard.descriptionColor || '#475569' }}
                    >
                      {address}
                    </p>
                  </div>
                </div>
              </div>
            </EditableElement>
          </div>

          {/* Social Links */}
          <div className="space-y-8">
            <h3 className="text-3xl font-semibold text-slate-900">Connect With Us</h3>
            <div className="grid grid-cols-2 gap-6">
              {socialLinks.map((link, index) => (
                <EditableElement key={index} id={`contact-social-${index}`}>
                  {link.description ? (
                    <a
                      href={link.description}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${link.bgClass || ''} ${link.hoverBgClass || ''} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center space-y-3 h-40`}
                      style={{ backgroundColor: link.bgColor }}
                    >
                      {resolveIcon(link.icon)}
                      <span className="font-semibold text-lg" style={{ color: link.color }}>
                        {link.title || link.label}
                      </span>
                    </a>
                  ) : (
                    <button
                      onClick={link.action}
                      className={`${link.bgClass || ''} ${link.hoverBgClass || ''} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center space-y-3 w-full h-40`}
                      style={{ backgroundColor: link.bgColor }}
                    >
                      {resolveIcon(link.icon)}
                      <span className="font-semibold text-lg" style={{ color: link.color }}>
                        {link.title || link.label}
                      </span>
                    </button>
                  )}
                </EditableElement>
              ))}
            </div>
            
            {showPhone && (
              <div className="p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl border-2 border-green-300 animate-fadeIn shadow-lg">
                <p className="text-center text-green-900 font-semibold text-lg">
                  Call us at: <a href={`tel:${phoneNumber}`} className="text-green-700 hover:text-green-800">{phoneNumber}</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
import { EditableElement } from './EditableElement';
import { useEditor } from '../context/EditorContext';

export function Footer() {
  const { content } = useEditor();
  const footerBg = content['footer-bg'] || {};
  const footerTitle = content['footer-title'] || {};
  const footerDescription = content['footer-description'] || {};
  const footerCopyright = content['footer-copyright'] || {};

  // Individual quick links
  const quickLink0 = content['footer-quick-link-0'] || {};
  const quickLink1 = content['footer-quick-link-1'] || {};
  const quickLink2 = content['footer-quick-link-2'] || {};
  const quickLink3 = content['footer-quick-link-3'] || {};
  const quickLinks = [quickLink0, quickLink1, quickLink2, quickLink3];

  // Individual services
  const service0 = content['footer-service-0'] || {};
  const service1 = content['footer-service-1'] || {};
  const service2 = content['footer-service-2'] || {};
  const service3 = content['footer-service-3'] || {};
  const service4 = content['footer-service-4'] || {};
  const services = [service0, service1, service2, service3, service4];

  // Individual legal links
  const legalLink0 = content['footer-legal-link-0'] || {};
  const legalLink1 = content['footer-legal-link-1'] || {};
  const legalLinks = [legalLink0, legalLink1];

  const linkColor = quickLink0.color || '#94a3b8';
  const textColor = footerDescription.color || '#94a3b8';

  return (
    <EditableElement id="footer-bg">
      <footer className="text-white py-16 px-6" style={{ backgroundColor: footerBg.bgColor }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <EditableElement id="footer-title">
                <h3
                  className={`text-3xl font-bold mb-4 ${
                    footerTitle.color ? '' : 'bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text'
                  }`}
                  style={{ color: footerTitle.color, fontSize: footerTitle.fontSize }}
                >
                  {footerTitle.text || 'innoVrative'}
                </h3>
              </EditableElement>

              <EditableElement id="footer-description">
                <p className="leading-relaxed max-w-md" style={{ color: footerDescription.color || textColor }}>
                  {footerDescription.text ||
                    'Innovating the future with cutting-edge technology solutions. Transform your business with AI, AR/VR, and digital innovation.'}
                </p>
              </EditableElement>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <EditableElement id={`footer-quick-link-${index}`}>
                      <a
                        href={link.href || '#'}
                        className="hover:text-white transition-colors"
                        style={{ color: link.color || linkColor }}
                      >
                        {link.label || 'Link'}
                      </a>
                    </EditableElement>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <EditableElement id={`footer-service-${index}`}>
                      <span style={{ color: service.color || textColor }}>
                        {service.text || 'Service'}
                      </span>
                    </EditableElement>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <EditableElement id="footer-copyright">
              <p style={{ color: footerCopyright.color || textColor }}>
                {footerCopyright.text || '© 2026 innoVrative. All rights reserved.'}
              </p>
            </EditableElement>

            <EditableElement id="footer-legal-links">
              <div className="flex gap-6">
                {legalLinks.map((link, index) => (
                  <EditableElement key={index} id={`footer-legal-link-${index}`}>
                    <a
                      href={link.href || '#'}
                      className="hover:text-white transition-colors"
                      style={{ color: link.color || linkColor }}
                    >
                      {link.label || 'Link'}
                    </a>
                  </EditableElement>
                ))}
              </div>
            </EditableElement>
          </div>
        </div>
      </footer>
    </EditableElement>
  );
}
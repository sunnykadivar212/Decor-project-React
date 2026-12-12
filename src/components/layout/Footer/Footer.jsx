import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp, FaLinkedin, FaArrowRight, FaDownload } from 'react-icons/fa';
import logoDark from '../../../assets/logo-dark.svg';
import { DOWNLOAD_RESOURCES } from '../../../constants/downloads';
import './Footer.css';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Our Services' },
  { path: '/turnkey-projects', label: 'Turnkey Projects' },
  { path: '/interior', label: 'Interior Items' },
  { path: '/decorative', label: 'Decorative Items' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact Us' },
];

const products = [
  { label: 'Plywood & MDF', path: '/categories/plywood' },
  { label: 'Laminates', path: '/categories/laminate' },
  { label: 'Louvers', path: '/categories/louvers' },
  { label: 'Hardware & Fittings', path: '/categories/hardware' },
  { label: 'Acrylic Sheets', path: '/interior/aangan-acrylic' },
  { label: 'Veneer', path: '/interior/veneer' },
  { label: 'PU Wall Panels', path: '/interior/pu-wall-panel' },
  { label: 'False Ceiling', path: '/interior/false-ceiling' },
  { label: 'Mandala Art', path: '/decorative/mandala-art' },
  { label: 'Designer Mirrors', path: '/decorative/designer-mirrors' },
  { label: 'Designer Lights', path: '/decorative/designer-lights' },
  { label: 'Wall Clocks', path: '/decorative/clocks' },
  { label: 'Decorative Range', path: '/categories/decorative' },
];

const socials = [
  { href: 'https://www.facebook.com/p/Aangan-decor-61593430621152/', icon: <FaFacebook />, label: 'Facebook', color: '#1877F2' },
  { href: 'https://www.instagram.com/aangan__decor', icon: <FaInstagram />, label: 'Instagram', color: '#E1306C' },
  { href: 'https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products.', icon: <FaWhatsapp />, label: 'WhatsApp', color: '#25D366' },
  { href: 'https://linkedin.com', icon: <FaLinkedin />, label: 'LinkedIn', color: '#0A66C2' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">

            {/* ─ Brand Column */}
            <div className="footer-col footer-brand-col">
              <Link to="/" className="footer-logo">
                <img src={logoDark} alt="Aangan Decor" width="76" height="47" />
              </Link>
              <p className="footer-desc">
                Transforming spaces with premium interior and decorative solutions.
                Quality craftsmanship meets elegant design.
              </p>

              <div className="footer-group-companies">
                <span className="footer-group-label">Our Group</span>
                <div className="footer-group-list">
                  <span>Aangan Decor</span>
                  <span>Aangan Design Studio</span>
                  <span>Aangan Plywood</span>
                </div>
              </div>

              <div className="footer-socials">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon"
                    aria-label={s.label}
                    style={{ '--social-color': s.color }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* ─ Quick Links */}
            <div className="footer-col">
              <h2 className="footer-col-heading">Quick Links</h2>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      <FaArrowRight aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="footer-col-heading" style={{ marginTop: '1.75rem' }}>Downloads</h2>
              <ul className="footer-links footer-download-links">
                <li>
                  <a
                    href={DOWNLOAD_RESOURCES.companyProfile.url}
                    download={DOWNLOAD_RESOURCES.companyProfile.downloadName}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Download Company Profile (PDF)"
                  >
                    <FaDownload aria-hidden="true" />
                    <span>Company Profile</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* ─ Products */}
            <div className="footer-col">
              <h2 className="footer-col-heading">Our Products</h2>
              <ul className="footer-links footer-products">
                {products.map((p) => (
                  <li key={p.path}>
                    <Link to={p.path}>
                      <FaArrowRight aria-hidden="true" />
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ─ Contact */}
            <div className="footer-col">
              <h2 className="footer-col-heading">Get In Touch</h2>
              <ul className="footer-contact">
                <li>
                  <span className="contact-icon"><FaPhone /></span>
                  <div className="contact-text">
                    <a href="tel:+917069621777">+91 70696 21777</a>
                    <a href="tel:+917069622777">+91 70696 22777</a>
                  </div>
                </li>
                <li>
                  <span className="contact-icon"><FaEnvelope /></span>
                  <div className="contact-text">
                    <a href="mailto:aangandecor7@gmail.com">aangandecor7@gmail.com</a>
                  </div>
                </li>
                <li>
                  <span className="contact-icon"><FaMapMarkerAlt /></span>
                  <div className="contact-text">
                    <a
                      href="https://www.google.com/maps/place/AANGAN+DECOR/@22.8009269,70.8162366,17z/data=!4m14!1m7!3m6!1s0x39598d0074e4713b:0x2feeedf7a891372f!2sAANGAN+DECOR!8m2!3d22.8009269!4d70.8162366!16s%2Fg%2F11lymc8fjk!3m5!1s0x39598d0074e4713b:0x2feeedf7a891372f!8m2!3d22.8009269!4d70.8162366!16s%2Fg%2F11lymc8fjk?authuser=0&entry=ttu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-address"
                    >
                      3rd Floor, Sky Tower, Upper Sanket India,<br />
                      Nr. Umiya Circle, Morbi 363 641
                    </a>
                  </div>
                </li>
              </ul>

              <a
                href="https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="footer-whatsapp-btn"
              >
                <FaWhatsapp />
                Chat on WhatsApp
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© {currentYear} Aangan Decor. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <span aria-hidden="true">·</span>
              <Link to="/terms-conditions">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

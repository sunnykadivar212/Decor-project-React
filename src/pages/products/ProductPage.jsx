import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaWhatsapp, FaExpand } from 'react-icons/fa';
import PageHero from '../../components/common/PageHero/PageHero';
import ImageGallery from '../../components/features/ImageGallery/ImageGallery';
import LazyImage from '../../components/common/LazyImage/LazyImage';
import SEO from '../../components/common/SEO/SEO';
import { optimizeImageUrl } from '../../utils/imageOptimizer';
import './ProductPage.css';

function ProductPage({ title, description, metaDescription, image, gallery, features, pdfLink, color = 'primary', options = [], heroImage }) {
  const { pathname } = useLocation();
  const [showGallery, setShowGallery] = useState(false);
  const [activeImage, setActiveImage] = useState(image);
  
  const finalHeroImage = optimizeImageUrl(heroImage, { width: 1400 });
  const optimizedActiveImage = optimizeImageUrl(activeImage, { width: 1000 });
  
  // If gallery is provided, use it; otherwise create a single-image gallery
  const galleryImages = gallery || [{ url: image, alt: title }];

  const handleOptionClick = (option) => {
    if (option.image) {
      setActiveImage(option.image);
    }
  };

  // Derive the correct category breadcrumb from the color/theme prop
  const categoryMap = {
    plywood:    { label: 'Interior',    link: '/interior' },
    laminate:   { label: 'Interior',    link: '/interior' },
    primary:    { label: 'Interior',    link: '/interior' },
    decorative: { label: 'Decorative', link: '/decorative' },
    furniture:  { label: 'Decorative', link: '/decorative' },
  };
  const category = categoryMap[color] || { label: 'Interior', link: '/interior' };

  const pageUrl = `https://aangangroup.in${pathname}`;
  const productImage = optimizedActiveImage || image;

  const productSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: title,
        description: metaDescription || description,
        image: productImage,
        url: pageUrl,
        brand: {
          '@type': 'Brand',
          name: 'Aangan Decor',
        },
        category: category.label,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://aangangroup.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: category.label,
            item: `https://aangangroup.in${category.link}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className={`product-page page-transition ${color}`}>
      <SEO
        title={title}
        description={metaDescription || description}
        image={productImage}
        url={pageUrl}
        structuredData={productSchema}
      />
      {/* Hero Section */}
      <PageHero
        title={title}
        subtitle={description}
        breadcrumbs={[
          category,
          { label: title }
        ]}
        variant={color}
        backgroundImage={finalHeroImage}
      />

      {/* Product Details - Editorial Layout */}
      <section className="product-details section bg-mesh">
        <div className="container">
          <div className="editorial-grid">
            <motion.div
              className="editorial-image-side"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div 
                className="editorial-image-wrapper glass-shine" 
                style={{ position: 'relative', overflow: 'hidden' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={optimizedActiveImage}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  >
                    <LazyImage
                      src={activeImage}
                      alt={title}
                      width={1000}
                      className="editorial-main-img"
                    />
                  </motion.div>
                </AnimatePresence>
                {gallery && gallery.length > 1 && (
                  <div className="gallery-overlay-hint" onClick={() => setShowGallery(true)} style={{ cursor: 'pointer' }}>
                    <FaExpand />
                    <span>{gallery.length} Images</span>
                  </div>
                )}
              </div>
            </motion.div>
 
            <motion.div
              className="editorial-info-side"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="info-overline">Product Overview</span>
              <h2 className="editorial-heading">{title}</h2>
              <p className="editorial-description">{description}</p>
              
              <div className="features-editorial">
                <h3>Key Features</h3>
                <ul className="product-features-list">
                  {features.map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle className="icon-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="editorial-actions">
                <a
                  href="https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn primary"
                >
                  <FaWhatsapp />
                  Request a Quote
                </a>
              </div>
            </motion.div>
          </div>

          {/* New Options Section */}
          {options && options.length > 0 && (
            <div className="product-options-section">
              <div className="section-header text-center">
                <span className="info-overline">Variety & Customization</span>
                <h2 className="editorial-heading">Available Options</h2>
              </div>
              
              <div className="options-grid">
                {options.map((option, index) => (
                  <motion.div 
                    key={index}
                    className="option-card glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => handleOptionClick(option)}
                    whileHover={{ y: -4 }}
                  >
                    <div className="option-image">
                      <LazyImage
                        src={option.image}
                        alt={option.name}
                        width={500}
                      />
                    </div>
                    <div className="option-info">
                      <h3>{option.name}</h3>
                      {option.description && <p>{option.description}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section section-sm">
        <div className="container">
          <div className="trust-banner glass-card">
            <div className="trust-item">
              <span className="trust-num">15+</span>
              <span className="trust-label">Years of Expertise</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <span className="trust-num">100%</span>
              <span className="trust-label">Premium Quality</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <span className="trust-num">5k+</span>
              <span className="trust-label">Happy Spaces</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Modal */}
      <AnimatePresence>
        {showGallery && (
          <ImageGallery
            images={galleryImages}
            initialIndex={0}
            onClose={() => setShowGallery(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default ProductPage;

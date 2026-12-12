import ProductPage from './ProductPage';

function WallArt() {
  return (
    <ProductPage
      title="Wall Art Collection"
      description="Curated wall art pieces for modern spaces. A sophisticated range of artistic elements focusing on modern aesthetics and tactile surfaces that define luxury spaces."
      metaDescription="Curated luxury wall art by Aangan Decor featuring contemporary aesthetics, handcrafted textures, and statement pieces for modern interiors."
      image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
      features={[
        'Curated contemporary & abstract compositions',
        'Handcrafted textured & relief finishes',
        'Gallery-grade framing and UV-resistant pigments',
        'Custom dimensions for living & commercial spaces',
        'Ready-to-hang mounting hardware included',
        'Ideal focal point for modern interiors',
      ]}
      pdfLink="https://aangangroup.in/images/categories/aangan-vol-1.pdf"
      color="decorative"
      heroImage="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1600&q=80"
    />
  );
}

export default WallArt;

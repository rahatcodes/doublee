import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: "Single Unit",
      price: "€3.99",
      description: "Perfect for a small wardrobe.",
      features: ["1 Scented Artwork", "Organic Formula", "Basic Packaging"]
    },
    {
      name: "Family Pack",
      price: "€9.99",
      description: "Ideal for the whole family.",
      features: ["3 Scented Artworks", "Different Aromas", "Seeded Paper Packaging", "Save €1.98"],
      featured: true
    },
    {
      name: "Premium Bundle",
      price: "€15.99+",
      description: "Tailored for large homes.",
      features: ["5+ Scented Artworks", "All Aroma Choices", "Premium Seeded Packaging", "Free Shipping"]
    }
  ];

  return (
    <section id="pricing" style={{ padding: '8rem 0', backgroundColor: 'var(--theme-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', color: 'var(--theme-dark)', marginBottom: '1rem' }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--theme-text-light)' }}>
            Choose the bundle that fits your lifestyle.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          alignItems: 'center'
        }}>
          {tiers.map((tier, idx) => (
            <div key={idx} className={tier.featured ? 'glass-dark' : 'glass'} style={{
              padding: tier.featured ? '4rem 2.5rem' : '3rem 2.5rem',
              borderRadius: 'var(--radius-lg)',
              position: 'relative',
              transform: tier.featured ? 'scale(1.05)' : 'scale(1)',
              boxShadow: tier.featured ? 'var(--shadow-lg)' : 'var(--shadow-sm)'
            }}>
              {tier.featured && (
                <span style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--theme-primary)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: 600
                }}>
                  Most Popular
                </span>
              )}
              
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: tier.featured ? 'white' : 'var(--theme-dark)' }}>
                {tier.name}
              </h3>
              <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', color: tier.featured ? 'white' : 'var(--theme-dark)' }}>
                {tier.price}
              </div>
              <p style={{ color: tier.featured ? 'rgba(255,255,255,0.8)' : 'var(--theme-text-light)', marginBottom: '2rem' }}>
                {tier.description}
              </p>
              
              <ul style={{ listStyle: 'none', marginBottom: '2.5rem', padding: 0 }}>
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.75rem', 
                    marginBottom: '1rem',
                    color: tier.featured ? 'white' : 'var(--theme-text)'
                  }}>
                    <Check size={20} color={tier.featured ? 'white' : 'var(--theme-primary)'} />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={tier.featured ? 'btn' : 'btn btn-outline'} style={{ 
                width: '100%', 
                padding: '1rem',
                backgroundColor: tier.featured ? 'white' : 'transparent',
                color: tier.featured ? 'var(--theme-dark)' : 'var(--theme-dark)'
              }}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

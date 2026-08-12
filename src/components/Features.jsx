import React from 'react';
import { Leaf, Shield, Recycle } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Leaf size={32} />,
      title: "Organic & Eco-Friendly",
      description: "Made from natural organic compounds. Safe for you, safe for the environment."
    },
    {
      icon: <Shield size={32} />,
      title: "Harmless Repellent",
      description: "Ditch the toxic chemicals like Naphthalene. Protect your clothes safely and naturally."
    },
    {
      icon: <Recycle size={32} />,
      title: "Recyclable Wax",
      description: "Sustainable today, scalable tomorrow. Crafted entirely from recyclable wax materials."
    }
  ];

  return (
    <section id="features" style={{ padding: '8rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', color: 'var(--theme-dark)', marginBottom: '1rem' }}>
            Why Choose Us?
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--theme-text-light)', maxWidth: '600px', margin: '0 auto' }}>
            Replacing typical chemical-based insect repellents with beautiful scented artwork.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {features.map((feature, idx) => (
            <div key={idx} className="glass" style={{
              padding: '3rem 2rem',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
              transition: 'transform var(--transition-normal)'
            }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                margin: '0 auto 1.5rem',
                backgroundColor: 'var(--theme-secondary)',
                color: 'var(--theme-dark)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--theme-dark)' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--theme-text-light)', lineHeight: 1.6 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = ({ activeProduct, setActiveProduct, products }) => {
  return (
    <section style={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative'
    }}>
      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '4rem',
        alignItems: 'center',
        height: '100%'
      }}>
        
        {/* Left Content */}
        <div style={{ zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              fontWeight: 600,
              color: 'var(--theme-primary)',
              marginBottom: '1rem',
              display: 'inline-block'
            }}>
              Scented Artwork
            </span>
            <h1 style={{ 
              fontSize: '4.5rem', 
              marginBottom: '1.5rem',
              color: 'var(--theme-dark)'
            }}>
              Breath in <br />
              <span className="text-gradient">Serenity.</span>
            </h1>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h3 style={{ 
                fontSize: '2rem', 
                marginBottom: '1rem',
                color: 'var(--theme-dark)'
              }}>
                {activeProduct.name}
              </h3>
              <p style={{ 
                fontSize: '1.125rem', 
                lineHeight: 1.6,
                color: 'var(--theme-text-light)',
                maxWidth: '480px',
                marginBottom: '2.5rem'
              }}>
                {activeProduct.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Explore Collection
            </button>
          </motion.div>
          
          {/* Product Selector */}
          <div style={{ marginTop: '4rem' }}>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--theme-dark)' }}>
              CHOOSE AROMA
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {products.map((product) => (
                <button 
                  key={product.id}
                  onClick={() => setActiveProduct(product)}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    padding: '2px',
                    background: activeProduct.id === product.id ? 'var(--theme-primary)' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--theme-light)'
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div style={{ position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'var(--theme-primary)',
            filter: 'blur(80px)',
            opacity: 0.4,
            zIndex: 0
          }}></div>
          
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProduct.id}
              src={activeProduct.image}
              alt={activeProduct.name}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ 
                type: "spring",
                stiffness: 260,
                damping: 20,
                duration: 0.8 
              }}
              style={{
                width: '100%',
                maxWidth: '450px',
                height: 'auto',
                aspectRatio: '3/4',
                objectFit: 'cover',
                borderRadius: '24px',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 1,
                position: 'relative'
              }}
            />
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;

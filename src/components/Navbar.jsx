import React from 'react';
import { ShoppingBag } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{
      padding: '1.5rem 0',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 10
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img 
            src="/logo.jpeg" 
            alt="Double E Inc. Logo" 
            style={{ height: '40px', width: 'auto', borderRadius: '8px' }} 
          />
          <span style={{ 
            fontFamily: 'var(--font-heading)', 
            fontWeight: 700, 
            fontSize: '1.25rem',
            letterSpacing: '-0.02em',
            color: 'var(--theme-dark)'
          }}>
            Enkindle
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#features" style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--theme-dark)' }}>Features</a>
          <a href="#pricing" style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--theme-dark)' }}>Pricing</a>
          <button className="glass btn" style={{ color: 'var(--theme-dark)', padding: '0.5rem 1rem' }}>
            <ShoppingBag size={18} style={{ marginRight: '0.5rem' }} />
            Shop Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

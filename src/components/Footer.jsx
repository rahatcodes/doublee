import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: 'var(--theme-dark)', 
      color: 'white',
      padding: '4rem 0 2rem'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Double E Inc.</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              Sustainable Today.<br />
              Scalable Tomorrow.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Products</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: 'rgba(255,255,255,0.7)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>Single Unit</li>
              <li>Family Pack</li>
              <li>Premium Bundle</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: 'rgba(255,255,255,0.7)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>About Us</li>
              <li>Contact</li>
              <li><a href="https://doublee.rahatcodes.site" target="_blank" rel="noreferrer">Website</a></li>
            </ul>
          </div>
        </div>
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '0.875rem'
        }}>
          <p>&copy; 2026 Double E Inc. All rights reserved.</p>
          <p>Based in Germany.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

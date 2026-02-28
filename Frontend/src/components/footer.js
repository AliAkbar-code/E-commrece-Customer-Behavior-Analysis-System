import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 E-Commerce Analytics. All rights reserved.</p>
          <div className="footer-links">
            <a href="/">Home</a>
            <span>•</span>
            <a href="/upload">Upload</a>
            <span>•</span>
            <a href="#">Privacy</a>
            <span>•</span>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>

      <style>{`
        .footer {
          background: linear-gradient(135deg, #0b1b2b 0%, #132b3c 100%);
          padding: 1.5rem 2rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .footer-links {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: white;
        }

        .footer-links span {
          color: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 640px) {
          .footer-content {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
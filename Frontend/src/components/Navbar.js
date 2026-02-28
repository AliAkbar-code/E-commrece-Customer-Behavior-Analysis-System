import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ onUploadClick }) => {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
           E‑Commerce Analytics
        </Link>
        <Link to="/upload" className="upload-btn">
          <span>↑</span>
          Upload Dataset
        </Link>
      </nav>

      <style>{`
        .navbar {
          background: #0b1b2b;
          padding: 0.8rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #1e3a5a;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 100;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .logo {
          color: white;
          text-decoration: none;
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          transition: opacity 0.2s;
          background: linear-gradient(120deg, #ffffff, #e0f2fe);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logo:hover {
          opacity: 0.9;
        }

        .upload-btn {
          background: linear-gradient(145deg, #2563eb, #1d4ed8);
          color: white;
          text-decoration: none;
          padding: 0.7rem 1.8rem;
          border-radius: 40px;
          font-weight: 600;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 8px 16px -4px rgba(37, 99, 235, 0.3);
          transition: all 0.25s ease;
          border: 1px solid rgba(255,255,255,0.2);
          backdrop-filter: blur(4px);
          letter-spacing: 0.3px;
        }

        .upload-btn span {
          font-size: 1.2rem;
          transform: rotate(0deg);
          transition: transform 0.25s ease;
        }

        .upload-btn:hover {
          background: linear-gradient(145deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 12px 20px -6px rgba(37, 99, 235, 0.4);
          border-color: rgba(255,255,255,0.3);
        }

        .upload-btn:hover span {
          transform: rotate(90deg);
        }

        @media (max-width: 640px) {
          .navbar {
            padding: 0.8rem 1.5rem;
          }
          .logo {
            font-size: 1.2rem;
          }
          .upload-btn {
            padding: 0.5rem 1.2rem;
            font-size: 0.85rem;
          }
        }

        @media (max-width: 480px) {
          .logo {
            font-size: 1rem;
          }
          .upload-btn span {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
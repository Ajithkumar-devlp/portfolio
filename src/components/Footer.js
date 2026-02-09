import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">AK</div>
        <p className="footer-text">
          Built with <FaHeart className="heart-icon" /> by Ajith Kumar
        </p>
        <div className="footer-social">
          <a href="mailto:ajithramesh022@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
          <a href="https://github.com/Ajithkumar-devlp" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/-ajith-kumar" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
        <p className="footer-copyright">
          © 2026 Ajith Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

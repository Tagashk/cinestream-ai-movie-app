import styles from "./Footer.module.css";

import { FaGithub } from "react-icons/fa";
import tmdbLogo from "../../assets/image/tmdb-logo.svg";
import { SITE_NAME } from "../Logo/Logo";

const Footer = () => {
  // Links to the developer's own profile, not to Netflix's accounts.
  const socialLinks = [
    {
      icon: <FaGithub />,
      label: "GitHub",
      url: "https://github.com/Tagashk",
    },
  ];

  const footerLinks = [
    ["Audio Description", "Investor Relations", "Legal Notices"],
    ["Help Centre", "Jobs", "Cookie Preferences"],
    ["Gift Cards", "Terms of Use", "Corporate Information"],
    ["Media Centre", "Privacy", "Contact Us"],
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social Media Icons */}
        <div className={styles.socialIcons}>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer Links */}
        <div className={styles.footerLinks}>
          {footerLinks.map((column, index) => (
            <ul key={index}>
              {column.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          {SITE_NAME} is a Netflix-style clone built for learning by Tagash
          Kebena. Not affiliated with Netflix.
        </div>

        {/* Attribution required by the TMDB API terms of use */}
        <div className={styles.tmdb}>
          <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
            <img src={tmdbLogo} alt="The Movie Database (TMDB)" />
          </a>
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

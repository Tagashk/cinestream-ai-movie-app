import styles from "./Logo.module.css";

// The site's own text logo, used instead of the Netflix trademark.
// Change SITE_NAME to rename the site.
export const SITE_NAME = "CINESTREAM";

function Logo({ className = "" }) {
  return <span className={`${styles.logo} ${className}`}>{SITE_NAME}</span>;
}

export default Logo;

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__primary">
        <div className="footer__statement">
          <p>Stay curious.</p>
          <p>Keep creating.</p>
        </div>
        <div className="footer__circle" aria-hidden="true"></div>
      </div>
      <div className="footer__secondary">
        <div className="footer__socials">
          <a href="https://github.com/IvySwing">
            GitHub
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <a href="https://www.linkedin.com/in/kori-riddick/">
            LinkedIn
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

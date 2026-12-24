const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Products', href: '#products' },
  { label: 'Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong style={{ fontSize: '1.2rem' }}>INOCYTE</strong>
            <p>Building enduring companies. Creating lasting impact.</p>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              {NAV.map(n => (
                <li key={n.label}><a href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Social</h4>
            <ul>
              <li><a href="https://www.linkedin.com/company/inocyte-tech" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          Venture Building for a Meaningful Future. &copy; {new Date().getFullYear()} INOCYTE
        </div>
      </div>
    </footer>
  );
}

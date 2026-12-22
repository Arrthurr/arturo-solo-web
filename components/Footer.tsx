import Link from 'next/link';

export default function Footer() {
  return (
    <div className="studio">
      <div className="wrap">
        <footer>
          <Link className="name" href="/">
            Arturo Solo
          </Link>
          <div className="footer-links">
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}

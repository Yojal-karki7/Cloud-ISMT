import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: { default: "ISMT College (sample site)", template: "%s | ISMT College" },
  description: "Sample college website for a cloud migration coursework project.",
};

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/programmes", "Programmes"],
  ["/admissions", "Admissions"],
  ["/contact", "Contact"],
  ["/cloud", "Cloud"],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <div className="wrap">
            <Link className="brand" href="/">ISMT College<small>Sample site</small></Link>
            <nav aria-label="Main">
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main id="main"><div className="wrap">{children}</div></main>
        <footer>
          <div className="wrap">
            Demonstration site built for a cloud computing assignment. It is fictional
            and does not represent the official ISMT website. Hosted on Microsoft Azure
            by Cloud Pulse Pvt Ltd.
          </div>
        </footer>
      </body>
    </html>
  );
}

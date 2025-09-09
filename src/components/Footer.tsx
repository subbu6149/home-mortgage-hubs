import { Link } from "react-router-dom";

export const Footer = () => {
  const footerSections = [
    {
      title: "Resources",
      links: [
        { label: "Home affordability calculator", href: "/mortgage-calculator" },
        { label: "Mortgage calculator", href: "/mortgage-calculator" },
        { label: "Free mortgage calculator", href: "/mortgage-calculator" },
        { label: "Mortgage calculator with taxes", href: "/mortgage-calculator" },
        { label: "Mortgage calculator with PMI", href: "/mortgage-calculator" },
        { label: "Rent vs buy calculator", href: "/" },
        { label: "HELOC payment calculator", href: "/" },
        { label: "HELOC vs cash out refinance calculator", href: "/" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about-us" },
        { label: "Careers", href: "/" },
        { label: "Media", href: "/" },
        { label: "Partner With Us", href: "/" },
        { label: "Learning center", href: "/" },
        { label: "FAQs", href: "/" },
        { label: "Investor Relations", href: "/" },
      ]
    },
    {
      title: "Contact Us",
      links: [
        { label: "hello@better.com", href: "mailto:hello@better.com" },
        { label: "415-523-8837", href: "tel:415-523-8837" },
        { label: "FAQ", href: "/" },
        { label: "Glossary", href: "/" },
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "NMLS Consumer Access", href: "/" },
        { label: "Privacy Policy", href: "/" },
        { label: "Terms of Use", href: "/" },
        { label: "Disclosures & Licensing", href: "/" },
        { label: "Affiliated Business", href: "/" },
        { label: "Browser Disclaimer", href: "/" },
      ]
    }
  ];

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">Better</span>
              <span className="text-sm text-muted-foreground">
                © 2024 Better Home & Finance Holding Company
              </span>
            </div>
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p>NMLS #330511. Equal Housing Opportunity.</p>
              <p>Better is a trademark of Better Home & Finance Holding Company.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
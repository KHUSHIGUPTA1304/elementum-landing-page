export default function Footer() {
  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'Home', href: '#' },
        { label: 'Event', href: '#event' },
        { label: 'Source', href: '#source' },
        { label: 'Blog', href: '#blog' },
      ],
    },
    {
      title: 'Terms & Policies',
      links: [
        { label: 'Privacy Policy', href: '#privacy' },
        { label: 'Terms & Conditions', href: '#terms' },
        { label: 'Careers', href: '#careers' },
        { label: 'Refund Policy', href: '#refund' },
      ],
    },
    {
      title: 'Follow Us',
      links: [
        { label: 'Instagram', href: 'https://instagram.com' },
        { label: 'LinkedIn', href: 'https://linkedin.com' },
        { label: 'Youtube', href: 'https://youtube.com' },
        { label: 'Twitter', href: 'https://twitter.com' },
      ],
    },
    {
      title: 'Terms & Policies',
      links: [
        { label: 'Privacy Policy', href: '#privacy-2' },
        { label: 'Terms & Conditions', href: '#terms-2' },
        { label: 'Careers', href: '#careers-2' },
        { label: 'Refund Policy', href: '#refund-2' },
      ],
    },
  ];

  return (
    <footer id="contact" className="bg-[#eef7f2] pb-16 pt-12 border-t border-zinc-200/60 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 py-12">
          {footerSections.map((section, idx) => (
            <div key={idx} className="space-y-4 text-left">
              <h4 className="font-heading text-sm font-bold text-zinc-900 uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="font-sans text-sm text-zinc-500 hover:text-zinc-950 transition-colors duration-200 block py-0.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-200 my-8"></div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-sans text-xs sm:text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Elementum. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#privacy" className="font-sans text-xs text-zinc-400 hover:text-zinc-600">
              Privacy
            </a>
            <a href="#terms" className="font-sans text-xs text-zinc-400 hover:text-zinc-600">
              Terms
            </a>
            <a href="#cookies" className="font-sans text-xs text-zinc-400 hover:text-zinc-600">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');
const start = content.indexOf('const Navbar =');
const end = content.indexOf('// SECTION: Custom Hook');

const newNav = `const Navbar = ({ activeSection, scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
  const navLinks = ['Home', 'About', 'Services', 'Products', 'DuroTech', 'AluBond', 'Contact'];

  return (
    <header className="fixed w-full z-50 transition-all duration-500 glass-nav border-b border-[#2D68C4]/10 shadow-sm">
      <div className={\`hidden lg:flex justify-between items-center px-8 py-2 text-[11px] font-medium tracking-wide transition-all duration-500 \${scrolled ? 'h-0 overflow-hidden opacity-0 py-0' : 'bg-[#1F56A7] text-white/90'}\`}>
        <div className="flex gap-8">
          <span className="flex items-center gap-2 hover:text-[#A5F3B4] transition-colors"><Phone size={14} className="text-[#A5F3B4]" /> +91 90568-66636 / 66637</span>
          <span className="flex items-center gap-2 hover:text-[#A5F3B4] transition-colors"><Mail size={14} className="text-[#A5F3B4]" /> info@jindalroofingsolutions.com</span>
        </div>
        <span className="flex items-center gap-2"><MapPin size={14} className="text-[#A5F3B4]" /> Z1-01010, Hazi Ratan Chownk, Bathinda, Punjab</span>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center py-4 transition-all duration-300">
          <a href="#home" className="flex items-center gap-4 group">
            <img src="/logo.png" alt="Jindal Roofing Solutions" className="h-10 lg:h-14 transition-all duration-300" />
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link}
                href={\`#\${link.toLowerCase()}\`}
                className="text-sm font-extrabold tracking-wide transition-colors relative py-2 text-[#1F56A7] hover:text-[#28C940]"
              >
                {link}
                {activeSection === link.toLowerCase() && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#28C940]"></span>
                )}
              </a>
            ))}
            <a href="#contact" className="ml-4 px-7 py-3 cta-gradient text-white text-sm font-bold rounded-lg shadow-[0_10px_20px_rgba(45,104,196,0.2)] hover:-translate-y-0.5 transition-all transform">
              Technical Quote
            </a>
          </nav>

          <button className="lg:hidden p-2 rounded-lg text-[#2D68C4] hover:bg-[#2D68C4]/10 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out glass-nav border-t-0 shadow-xl max-h-screen opacity-100">
          <div className="px-8 py-8 space-y-6 mobile-logo-injected">
            <div className="flex justify-center mb-8 border-b border-[#2D68C4]/10 pb-6">
              <img src="/logo.png" alt="Jindal Roofing Solutions Logo" className="h-14 w-auto" />
            </div>
            {navLinks.map((link) => (
              <a
                key={link}
                href={\`#\${link.toLowerCase()}\`}
                onClick={() => setMobileMenuOpen(false)}
                className={\`block text-xl font-bold tracking-tight py-2 transition-colors \${activeSection === link.toLowerCase() ? 'text-[#28C940]' : 'text-[#2D68C4]'}\`}
              >
                {link}
              </a>
            ))}
            <div className="pt-8 mt-6 border-t border-[#2D68C4]/10 flex flex-col gap-4">
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-center w-full py-4 cta-gradient text-white font-bold rounded-lg active:scale-95 transition-transform shadow-md">
                Get A Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

`;
content = content.slice(0, start) + newNav + content.slice(end);
fs.writeFileSync('src/App.jsx', content);
console.log('Navbar successfully updated with permanent glassmorphism and high contrast text.');

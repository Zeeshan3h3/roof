const fs = require('fs');

let content = fs.readFileSync('src/App.jsx', 'utf8');

// The dark navy colors being replaced:
content = content.replace(/#001938/g, '#1e40af'); // Tailwind blue-800
content = content.replace(/#002E5D/g, '#1d4ed8'); // Tailwind blue-700

// Logo in Navbar
const navLogoRegex = /<a href="#home" className="flex items-center gap-4 group">[\s\S]*?<\/a>/;
const navLogoNew = `<a href="#home" className="flex items-center gap-4 group">
            <img src="/logo.png" alt="Jindal Roofing Solutions" className={\`h-12 lg:h-16 transition-all duration-300 \${scrolled ? '' : 'brightness-0 invert'}\`} />
          </a>`;
content = content.replace(navLogoRegex, navLogoNew);

// Logo in Footer
const footerLogoRegex = /<div className="flex flex-col text-white mb-8">[\s\S]*?<\/div>/;
const footerLogoNew = `<div className="flex flex-col text-white mb-8">
              <img src="/logo.png" alt="Jindal Roofing Solutions" className="h-16 w-auto mb-4 brightness-0 invert object-contain object-left" />
            </div>`;
content = content.replace(footerLogoRegex, footerLogoNew);

fs.writeFileSync('src/App.jsx', content);

// Update index.css
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/#001938/g, '#1e40af');
css = css.replace(/#002E5D/g, '#1d4ed8');
fs.writeFileSync('src/index.css', css);

// Update tailwind.config.js
let tw = fs.readFileSync('tailwind.config.js', 'utf8');
tw = tw.replace(/#001938/g, '#1e40af');
tw = tw.replace(/#002E5D/g, '#1d4ed8');
fs.writeFileSync('tailwind.config.js', tw);

console.log("Success");

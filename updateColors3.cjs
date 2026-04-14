const fs = require('fs');

const filesToUpdate = ['src/App.jsx', 'src/index.css', 'tailwind.config.js'];

filesToUpdate.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');

        // Replace Blues
        content = content.replace(/#1e40af/g, '#2D68C4');
        content = content.replace(/#1d4ed8/g, '#1F56A7');

        // Replace Greens
        content = content.replace(/#006E25/g, '#28C940');
        content = content.replace(/#80F98B/g, '#A5F3B4');
        content = content.replace(/#005118/g, '#1CA530');

        // Also replace in case they were uppercase in some places
        content = content.replace(/#1E40AF/g, '#2D68C4');
        content = content.replace(/#1D4ED8/g, '#1F56A7');

        // We already added the logo to Navbar and Footer. Let's add it to the Mobile Menus if we can find the injection point.
        if (file === 'src/App.jsx') {
            const mobileMenuSearch = /<div className="px-8 py-8 space-y-6">/;
            if (content.includes('<div className="px-8 py-8 space-y-6">') && !content.includes('mobile-logo-injected')) {
                const mobileMenuReplacement = `<div className="px-8 py-8 space-y-6 mobile-logo-injected">
            <div className="flex justify-center mb-8 border-b border-[#2D68C4]/10 pb-6">
              <img src="/logo.png" alt="Jindal Roofing Solutions Logo" className="h-16 w-auto" />
            </div>`;
                content = content.replace(mobileMenuSearch, mobileMenuReplacement);
            }
        }

        fs.writeFileSync(file, content);
    }
});

console.log("Colors successfully updated to Clinic Blue and Green!");

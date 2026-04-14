const fs = require('fs');

// 1. Update index.css
let css = fs.readFileSync('src/index.css', 'utf8');

// Change cta-gradient to green
css = css.replace(/background: linear-gradient\(135deg, #2D68C4, #1F56A7\);/, 'background: linear-gradient(135deg, #28C940, #1CA530);');

// Add blue-gradient for the form panel
if (!css.includes('.blue-gradient')) {
    css += `\n.blue-gradient {\n    background: linear-gradient(135deg, #2D68C4, #1F56A7);\n}\n`;
}

fs.writeFileSync('src/index.css', css);


// 2. Update App.jsx
let appJsx = fs.readFileSync('src/App.jsx', 'utf8');

// Replace light green #A5F3B4 with proper green #28C940 everywhere
appJsx = appJsx.replace(/#A5F3B4/g, '#28C940');

// Fix the Quote Form to keep it blue instead of taking the new green CTA gradient
const targetPanel = '<div className="hidden lg:flex w-[40%] cta-gradient text-white p-12 lg:p-16 flex-col justify-between relative overflow-hidden">';
const replacedPanel = '<div className="hidden lg:flex w-[40%] blue-gradient text-white p-12 lg:p-16 flex-col justify-between relative overflow-hidden">';
appJsx = appJsx.replace(targetPanel, replacedPanel);

fs.writeFileSync('src/App.jsx', appJsx);

console.log('Successfully updated buttons and text to proper green.');

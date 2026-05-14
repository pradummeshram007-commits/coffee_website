const fs = require('fs');
const path = require('path');

const coffeeImages = [
    { name: 'cappuccino.jpg', color: '#8B4513', text: 'Cappuccino' },
    { name: 'latte.jpg', color: '#D2691E', text: 'Latte' },
    { name: 'mocha.jpg', color: '#4B3621', text: 'Mocha' },
    { name: 'splash-banner.jpg', color: '#2D1810', text: 'Coffee Splash' },
    { name: 'cup-centered.png', color: '#A0522D', text: 'Cup Centered' },
    { name: 'bean.png', color: '#3E2723', text: 'Bean' },
];

const publicDir = path.join(__dirname, '../public/coffee');

if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
}

coffeeImages.forEach(img => {
    // Simple SVG placeholder
    const svgContent = `
<svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${img.color}"/>
  <text x="50%" y="50%" font-family="Arial" font-size="24" fill="white" dominant-baseline="middle" text-anchor="middle">${img.text}</text>
</svg>`;

    // Save as .svg (code expects .jpg/.png but browsers handle SVG fine usually if extension matches or if we change code. 
    // But Next.js Image might complain if extension is .jpg but content is SVG? 
    // Actuallly I used <img> tags in my components, so it should be fine mostly, but better to use .jpg extension? 
    // No, browser might be confused. I should better use .svg extension and update data/products.ts to point to .svg?
    // Or just save as .svg and rename file to .jpg? No, that's bad.
    // I will update data/products.ts to use .svg if I generate SVGs.
    // BUT I can't easily multi-replace right now.
    // I will just generate them as SVG and the <img> tag will load them. 
    // Wait, if I name it .jpg but content is SVG, Chrome handles it? Maybe.
    // Safer to just make them .svg and update the code or update the file generation to make actual PNGs?
    // Node can't easily make PNGs without libraries.
    // I'll stick to SVG and rename them to .svg in data/products.ts or just change the file extension in generation to .svg and update code.

    // Actually, I can just use placeholder.com URLs? No, external dependency.
    // I will generate SVGs and update the code to use .svg.
    // Or... I can try to generate a minimal BPM/PNG.
    // Let's go with SVG and update code. It's cleaner.

    fs.writeFileSync(path.join(publicDir, img.name.replace('.jpg', '.svg').replace('.png', '.svg')), svgContent);
});

console.log('Placeholders generated.');

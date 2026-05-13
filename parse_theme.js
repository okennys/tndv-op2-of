import fs from 'fs';

fetch('https://aflconsultores.com.br/templates/yootheme/css/theme.9.css')
  .then(res => res.text())
  .then(text => {
     fs.writeFileSync('theme.css', text);
     
     // basic color matches
     const colors = new Set(text.match(/#[0-9a-f]{3,6}|rgba?\([^)]+\)/gi) || []);
     console.log("Unique Colors:", [...colors].slice(0, 50));
     
     // basic fonts
     const fonts = new Set(text.match(/font-family:[^;]+/gi) || []);
     console.log("Fonts:", [...fonts]);
  });

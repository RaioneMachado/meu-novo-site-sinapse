const puppeteer = require('puppeteer');
const fs = require('fs');

const urls = [
  'https://leorosavfx.com.br/',
  'https://leorosavfx.com.br/sobre',
  'https://leorosavfx.com.br/contato'
];

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  for (const url of urls) {
    await page.goto(url, { waitUntil: 'networkidle0' });
    const html = await page.content();
    const fileName = url.split('/').filter(Boolean).join('_') || 'index';
    fs.writeFileSync(`../leorosavfx.com.br/html/${fileName}.html`, html);
    console.log(`✅ Salvo: html/${fileName}.html`);
  }

  await browser.close();
})();


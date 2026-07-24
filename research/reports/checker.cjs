const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({headless: true, args: ['--no-sandbox']});
  const out = {};
  for (const [doc, file] of [['h2','fshf-h2-2026-report.html'],['sg','fshf-seagate-report.html']]) {
    const p = await b.newPage();
    await p.goto(`file://${__dirname}/${file}`, {waitUntil: 'networkidle0', timeout: 90000});
    await p.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 800));
    out[doc] = await p.evaluate(() => Array.from(document.querySelectorAll('.page')).map(pg => {
      const c = pg.querySelector('.content');
      return c ? Math.max(0, c.scrollHeight - c.clientHeight) : 0;
    }));
    await p.close();
  }
  require('fs').writeFileSync(require('path').join(__dirname, 'overflow.json'), JSON.stringify(out));
  console.log(JSON.stringify(out));
  await b.close();
})();

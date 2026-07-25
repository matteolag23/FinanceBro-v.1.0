const { webkit } = require('playwright');
(async () => {
  const browser = await webkit.launch();
  const page = await browser.newPage();
  
  page.on('pageerror', err => {
    console.log('PageError:', err.message);
  });
  page.on('console', msg => {
    console.log('Console:', msg.text());
  });

  await page.setContent(`
    <input type="date" id="d1" />
    <script>
      try {
        document.getElementById('d1').value = "2026-07-21T05:45:51.000Z";
      } catch (e) {
        console.log("Error date:", e.message);
      }
      try {
        document.querySelectorAll('123');
      } catch(e) {
        console.log("Error selector:", e.message);
      }
    </script>
  `);
  
  await browser.close();
})();

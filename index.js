import { chromium } from 'playwright';
import http from 'node:http';

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<html>
        <head>
            <script> while(true){} </script>
        </head>
        <body>...</body>
        </html>`);
    console.log('[4] served html');

});

await new Promise(resolve => server.listen(0, resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;
console.log('[1] server started');

const browser = await chromium.launch();
const page = await browser.newPage();

await page.route('**/*', async(route) => {
    console.log('[3] route.continue()');
    route.continue();
});

console.log('[2] call page.goto()');
try{
    await page.goto(baseUrl,{timeout:2000});
}catch(e){
    console.log('[5] timeout error');
}

console.log('[6] call page.unrouteAll()');
await page.unrouteAll();

console.log('[7] call browser.close()');
await browser.close();
server.close();

console.log('[8] complete');


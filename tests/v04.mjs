import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {consentPolicy, effectiveChoices} from '../assets/js/consent.js';
import {launchOptions} from './browser.mjs';
import {startServer} from '../scripts/serve.mjs';

const evidence = process.env.RZ_V04_EVIDENCE || '.local-review/v04-evidence';
await mkdir(evidence, {recursive:true});
const paths = ['/privacidade/', '/cookies/', '/termos/', '/preferencias/'];
const official = 'https://rodrigozani.com.br';
const external = [];
const errors = [];
const checks = [];
const verify = (name, result) => { assert.ok(result, name); checks.push(name); };
const {server, url} = await startServer();
const endpoint = path => new URL(path, url).href;
const browser = await chromium.launch(await launchOptions());

try {
  const enabled = {...consentPolicy, version:2, categories:{analytics:true, marketing:true}};
  const granted = {version:2, choices:{analytics:true, marketing:true}};
  assert.deepEqual(effectiveChoices(granted), {analytics:false, marketing:false});
  assert.deepEqual(effectiveChoices(null, enabled), {analytics:false, marketing:false});
  assert.deepEqual(effectiveChoices({version:1, choices:granted.choices}, enabled), {analytics:false, marketing:false});
  assert.deepEqual(effectiveChoices({version:2, choices:{analytics:true, marketing:'true'}}, enabled), {analytics:true, marketing:false});
  checks.push('Consentimento desativado, versões antigas negadas e categorias independentes');

  const files = (await readdir('site', {recursive:true, withFileTypes:true})).filter(entry => entry.isFile());
  const manifest = {};
  for (const file of files) {
    const local = resolve(file.parentPath, file.name);
    const path = local.slice(resolve('site').length);
    const response = await fetch(endpoint(path));
    assert.equal(response.status, 200, path);
    const bytes = await readFile(local);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes, path);
    manifest[path] = createHash('sha256').update(bytes).digest('hex');
  }
  verify('Artefato integral servido byte a byte', Object.keys(manifest).length > 0);

  const missing = await fetch(endpoint('/qualquer/subpasta/inexistente'));
  verify('URL arbitrária retorna 404 com HTML RZ', missing.status === 404 &&
    await missing.text() === await readFile('site/404.html', 'utf8'));
  verify('HEAD de URL ausente mantém 404', (await fetch(endpoint('/ausente'), {method:'HEAD'})).status === 404);
  const robots = await readFile('site/robots.txt', 'utf8');
  const sitemap = await readFile('site/sitemap.xml', 'utf8');
  verify('Sitemap no domínio oficial, preparado sem anúncio no robots', !robots.includes('Sitemap:') &&
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).join() ===
    ['/', ...paths.slice(0, 3)].map(path => official + path).join());
  verify('CNAME conserva o domínio existente', (await readFile('site/CNAME', 'utf8')).trim() === 'rodrigozani.com.br');

  async function context(viewport, javaScriptEnabled) {
    const ctx = await browser.newContext({viewport, javaScriptEnabled, reducedMotion:'reduce'});
    await ctx.route('**/*', route => {
      const address = new URL(route.request().url());
      if (address.origin === new URL(url).origin) return route.continue();
      external.push(address.href);
      return route.abort();
    });
    ctx.on('page', page => {
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error' && /Content Security Policy|Uncaught/i.test(message.text())) errors.push(message.text());
      });
    });
    return ctx;
  }

  for (const width of [320, 390, 768, 1440]) {
    const ctx = await context({width, height:width < 768 ? 844 : 960}, false);
    const page = await ctx.newPage();
    try {
      const capture = width === 390 || width === 1440;
      const suffix = width === 390 ? 'mobile' : 'desktop';
      await page.goto(url);
      const footer = page.locator('footer');
      verify(`Quatro links no rodapé sem JS em ${width}px`, (await footer.locator('.institutional-links a').evaluateAll(links =>
        links.map(link => link.getAttribute('href')))).join() === paths.join());
      verify(`Rodapé inicial sem overflow em ${width}px`, await footer.evaluate(element =>
        element.scrollWidth <= element.clientWidth && document.documentElement.scrollWidth <= innerWidth));
      if (capture) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await footer.screenshot({path:`${evidence}/RZ-rodape-${suffix}.png`});
      }
      for (const path of paths) {
        await page.locator(`footer a[href="${path}"]`).click();
        verify(`${path} funciona sem JS em ${width}px`, page.url() === endpoint(path) &&
          await page.locator('main h1').isVisible() &&
          await page.locator('footer a[aria-current="page"]').getAttribute('href') === path &&
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        verify(`${path} meta noindex e URL oficial em ${width}px`,
          await page.locator('meta[name="robots"]').getAttribute('content') === 'noindex, nofollow' &&
          await page.locator('link[rel="canonical"]').getAttribute('href') === official + path &&
          await page.locator('meta[property="og:url"]').getAttribute('content') === official + path &&
          await page.locator('meta[name="twitter:card"]').count() === 1);
        if (path === '/privacidade/') {
          verify(`Canal de privacidade por e-mail em ${width}px`, await page.locator('main a[href="mailto:rodrigo.zani77@gmail.com"]').count() === 1 &&
            await page.locator('main a[href*="wa.me"], main a[href*="whatsapp.com"]').count() === 0);
        }
        if (capture) await page.screenshot({path:`${evidence}/RZ-${path.split('/')[1]}-${suffix}.png`, fullPage:true});
      }
      const response = await page.goto(endpoint('/qualquer/endereco/ausente'));
      verify(`404 com página RZ e atendimento sem JS em ${width}px`, response.status() === 404 &&
        await page.getByRole('heading', {name:'Página não encontrada'}).isVisible() &&
        await page.getByRole('link', {name:/Falar pelo WhatsApp/}).getAttribute('href') === 'https://wa.me/5519992977109');
      if (capture) await page.screenshot({path:`${evidence}/RZ-404-${suffix}.png`, fullPage:true});
      await page.getByRole('link', {name:'Voltar ao início'}).click();
      verify(`Retorno da 404 funciona em ${width}px`, page.url() === url);
    } finally {
      await ctx.close();
    }
  }

  const ctx = await context({width:390, height:844}, true);
  const page = await ctx.newPage();
  for (const path of [...paths, '/ausente']) {
    await page.goto(endpoint(path));
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    assert.deepEqual(result.violations.map(violation => violation.id), [], path);
    verify(`axe WCAG 2.1 AA em ${path}`, true);
  }
  await page.goto(endpoint('/preferencias/'));
  verify('Preferências inativas e sem registro em visita normal', await page.locator('#preference-controls input:disabled').count() === 2 &&
    await page.evaluate(() => localStorage.length === 0 && document.cookie === ''));
  await page.evaluate(({storageKey, version}) => localStorage.setItem(storageKey,
    JSON.stringify({version, choices:{analytics:true, marketing:true}})), consentPolicy);
  await page.reload();
  verify('Escolhas antigas não ativam categorias indisponíveis', await page.locator('#preference-controls input:checked').count() === 0);
  await page.getByRole('button', {name:'Revogar escolhas'}).click();
  verify('Revogação apaga o registro', await page.evaluate(key => localStorage.getItem(key) === null, consentPolicy.storageKey));
  await page.goto(url);
  verify('Dados estruturados da home e CSP sem conexão', await page.locator('script[type="application/ld+json"]').evaluate(tag => {
    const data = JSON.parse(tag.textContent);
    return data['@type'] === 'Person' && data.name === 'Rodrigo Zani' && data.url === 'https://rodrigozani.com.br/';
  }) && (await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')).includes("connect-src 'none'"));
  await ctx.close();
  assert.deepEqual(external, []);
  assert.deepEqual(errors, []);
  checks.push('Nenhuma requisição externa ou erro de JavaScript/CSP nos percursos');
  const summary = {checks, publishedBuildFiles:Object.keys(manifest).length, external, errors};
  await writeFile(`${evidence}/manifesto-build.json`, JSON.stringify(manifest, null, 2));
  await writeFile(`${evidence}/validacao-v04.json`, JSON.stringify(summary, null, 2));
  console.log(`${checks.length} verificações aprovadas, ${Object.keys(manifest).length} arquivos conferidos por SHA-256.`);
} finally {
  await browser.close();
  server.close();
}

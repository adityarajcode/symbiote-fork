import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { symbiote } from 'symbiote-toggle'

let browser
before(async () => {
  assert.equal(typeof symbiote, 'function')
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
})
after(() => browser?.close())

async function demo(t, reducedMotion = 'no-preference') {
  const context = await browser.newContext({ reducedMotion })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://demo.test/**', route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/') return route.fulfill({ path: 'index.html' })
    if (path === '/symbiote.js') return route.fulfill({ path: 'symbiote.js' })
    return route.abort()
  })
  await page.goto('https://demo.test/')
  assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), 'false')
  return page
}

test('reduced motion switches immediately and persists across reloads', async t => {
  const page = await demo(t, 'reduce')
  await page.click('#theme')
  assert.equal(await page.locator('canvas').count(), 0)
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await page.reload()
  assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), 'true')
})

test('reversal reuses the layers and settles cleanly', async t => {
  const page = await demo(t)
  const result = await page.evaluate(() => {
    const button = document.querySelector('#theme')
    button.click()
    const layers = Array.from(document.querySelectorAll('canvas'))
    button.click()
    const reversed = button.getAttribute('aria-pressed')
    const reused = layers.every(layer => layer.isConnected)
    window.dispatchEvent(new Event('resize'))
    return [layers.length, reused, reversed, document.querySelectorAll('canvas').length,
      document.documentElement.dataset.theme]
  })
  assert.deepEqual(result, [2, true, 'false', 0, 'light'])
})

test('custom class, disabled storage and idempotent teardown', async t => {
  const page = await demo(t)
  const result = await page.evaluate(async () => {
    const { symbiote } = await import('./symbiote.js')
    const button = document.createElement('button')
    const theme = symbiote(button, { duration: 0, darkClass: 'dark', storageKey: null })
    theme.toggle()
    theme.destroy()
    theme.destroy()
    theme.toggle()
    button.click()
    return [document.documentElement.classList.contains('dark'),
      button.hasAttribute('aria-pressed'), localStorage.length]
  })
  assert.deepEqual(result, [true, false, 0])
})

# Plandalf for Lit

Setup guide with screenshots: https://plandalf.com/docs/frameworks/lit

Add a Buy button, inline Checkout or Deadline timer. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

The browser loads an async script from https://HOST/js/plandalf-sdk.js once per document when an element appears, or on every page if enabled. The server needs no key and makes no requests to Plandalf. Use one host per document. The default is admin.plandalf.dev, Live, with sitewide loading off. Deadline timers need your shop’s own Plandalf host. See the [content security policy list](https://plandalf.com/docs/help/troubleshooting#csp).

**Mode**. For Test, add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

## Start a new app

```sh
npm create vite@latest school -- --template lit
cd school
npm install lit@3 https://github.com/plandalf/lit-plandalf/releases/download/v1.0.0/lit-plandalf-1.0.0.tgz
```

Replace src/my-element.js with:

```js
import { configurePlandalf } from 'lit-plandalf'
configurePlandalf({host:'YOUR-ORG.plandalf.dev', mode:'test', loadOnEveryPage:false})
```

In index.html keep the module script. Replace the entire my-element block with the tags you want. Change the example slugs.

```html
<plandalf-buy-button link="course" label="Join now"></plandalf-buy-button>
<plandalf-inline-checkout link="course"></plandalf-inline-checkout>
<plandalf-deadline-timer timer="spring"></plandalf-deadline-timer>
```

Run `npm run build` then `npm run preview`. These elements render in light DOM. Keep them outside shadow roots, including those of parent components. To use them inside your own Lit component, add `createRenderRoot() { return this }` to it. For content from files, run this check in your build before rendering the tags. Pass the same data to both steps.

```js
import { checkElement } from 'lit-plandalf/options'
checkElement('course.json', 'buy', {link:'course', label:'Join now'})
```

Use buy, inline or timer. Invalid configuration throws with the file name. Raw HTML has no build step. Invalid elements are hidden and logged at runtime.

## Plain HTML

Download [plandalf-elements.js](https://github.com/plandalf/lit-plandalf/releases/download/v1.0.0/plandalf-elements.js) beside index.html. Use the same tags above in the body and this one script in the head. It includes Lit. No package installation is needed.

```html
<script defer src="./plandalf-elements.js" data-host="YOUR-ORG.plandalf.dev" data-mode="test" data-load-on-every-page="false"></script>
```

To remove, delete the tags and local script or remove the import and configuration and run `npm uninstall lit-plandalf`.

## Options

- Checkout link (`link`) accepts a slug or a pasted URL. Only the last path segment is used. Button text (`label`) is required for a Buy button.
- Opens as (`frame`) accepts modal (Centred box), slideout (Panel from the side), bottom (Sheet from the bottom) or fullscreen (Full screen). Checkout size (`size`) accepts standard, compact, wide or fullscreen.
- Alignment (`align`) accepts left, center (Centre) or right. CSS class (`css`) defaults to plandalf-buy. The starter style is used until you enter your own class.
- Timer slug (`timer`) is optional on a button and required for a Deadline timer. Shows as (`frame`) accepts inline (In the page), bar (Floating bar) or banner (Strip at the top of the page).
- Omit `mode` for the site default, or use live or test on either Checkout.

Use the same markup in mobile layouts. Remove integrations before uninstalling, rebuild and clear cached pages and assets.

Tested with Lit 3.3.3 and Vite 8.4.6.

MIT · https://github.com/plandalf/lit-plandalf

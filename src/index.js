import { LitElement, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { settings, checkElement, controls } from "./options.js";
import { load } from "./sdk.js";

let shop = settings();
const active = new Set();
export function configurePlandalf(options) {
  try {
    shop = settings({
      host: options?.host,
      mode: options?.mode,
      everywhere: options?.loadOnEveryPage,
    });
  } catch (error) {
    shop = null;
    console.error(error.message);
  }
  for (const element of active) element.requestUpdate();
  if (shop?.everywhere && typeof document !== "undefined") load(shop.host);
}

class PlandalfElement extends LitElement {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback();
    active.add(this);
    this.requestUpdate();
  }
  disconnectedCallback() {
    active.delete(this);
    super.disconnectedCallback();
  }
  render() {
    this.ready = false;
    if (!shop) return nothing;
    const kind = this.constructor.kind;
    let d;
    try {
      d = checkElement(this.localName, kind, this);
    } catch (error) {
      console.error(error.message);
      return nothing;
    }
    this.ready = true;
    const mode = d.mode || shop.mode;
    const key = JSON.stringify([shop.host, mode, d]);
    if (kind === "timer")
      return keyed(
        key,
        html`<div
          data-plandalf-promo=${d.timer}
          data-plandalf-frame=${d.frame}
        ></div>`,
      );
    if (kind === "inline")
      return keyed(
        key,
        html`<div
          style="margin:1em 0;isolation:isolate;width:100%"
          data-plandalf-mount=${d.link}
          data-plandalf-mode=${mode}
        ></div>`,
      );
    const css = d.css.trim() || "plandalf-buy";
    const starter =
      css === "plandalf-buy"
        ? ";background:#12645e;color:#fff;font:inherit;font-weight:600;border:0;border-radius:4px;padding:.7em 1.2em"
        : "";
    return keyed(
      key,
      html`<div style="margin:1em 0;text-align:${d.align}">
        <button
          type="button"
          class=${css}
          style="float:none;width:auto${starter}"
          data-plandalf-present=${d.link}
          data-plandalf-mode=${mode}
          data-plandalf-frame=${d.frame}
          data-plandalf-size=${d.size}
          data-plandalf-apply-promo=${d.timer || nothing}
        >
          ${d.label}
        </button>
      </div>`,
    );
  }
  updated() {
    if (this.isConnected && this.ready && shop) load(shop.host);
  }
}
const tags = {
  buy: "plandalf-buy-button",
  inline: "plandalf-inline-checkout",
  timer: "plandalf-deadline-timer",
};
for (const [kind, name] of Object.entries(tags)) {
  if (!customElements.get(name)) {
    customElements.define(
      name,
      class extends PlandalfElement {
        static kind = kind;
        static properties = Object.fromEntries(
          controls[kind].map(({ key }) => [key, { type: String }]),
        );
      },
    );
  }
}

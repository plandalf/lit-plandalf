import test from "node:test";
import assert from "node:assert/strict";
import { settings, checkElement, validate, controls } from "./src/options.js";

test("settings and host boundaries", () => {
  assert.deepEqual(settings(null), {
    host: "admin.plandalf.dev",
    mode: "live",
    everywhere: false,
  });
  for (const host of [
    "plandalf.dev",
    "shop.plandalf.dev.evil",
    "shop-.plandalf.dev",
    "https://a.plandalf.dev",
    "a.plandalf.dev/",
    '" onload="x',
  ])
    assert.throws(() => settings({ host }), /host/);
  assert.throws(() => settings({ mode: "sandbox" }), /Mode/);
});
test("links, required labels and option values", () => {
  const buy = {
    link: " &nbsp;https://shop.example/c/A_b-1/?id=4 ",
    label: "Join now",
    timer: "spring",
  };
  assert.equal(checkElement("shop.json", "buy", buy).link, "A_b-1");
  for (const bad of [
    null,
    {},
    { link: "x" },
    { ...buy, link: "javascript:bad" },
    { ...buy, label: " " },
    { ...buy, frame: "dialog" },
    { ...buy, timer: "../bad" },
    { ...buy, size: "<svg>" },
  ])
    assert.throws(() => checkElement("shop.json", "buy", bad), /shop.json/);
  for (const kind of ["buy", "timer", "inline"]) {
    for (const control of controls[kind])
      for (const choice of Object.keys(control.choices ?? {})) {
        assert.deepEqual(
          validate(kind, { ...buy, [control.key]: choice }).errors,
          {},
        );
      }
  }
  assert.throws(
    () => checkElement("timer.json", "timer", { timer: "<img>" }),
    /timer.json/,
  );
});
import { JSDOM } from "jsdom";
test("light DOM, reactive settings and safe attributes", async () => {
  const { window } = new JSDOM("<main></main>");
  for (const key of [
    "document",
    "customElements",
    "HTMLElement",
    "Node",
    "Document",
    "CSSStyleSheet",
    "ShadowRoot",
  ])
    globalThis[key] = window[key];
  const { configurePlandalf } = await import("./src/index.js");
  const root = document.querySelector("main");
  configurePlandalf(null);
  assert.equal(document.scripts.length, 0);
  root.innerHTML =
    '<plandalf-buy-button link="course" label="&lt;img&gt;" css="custom"></plandalf-buy-button><plandalf-inline-checkout link="course"></plandalf-inline-checkout><plandalf-deadline-timer timer="spring"></plandalf-deadline-timer>';
  const update = () =>
    Promise.all([...root.children].map((e) => e.updateComplete));
  configurePlandalf({ host: "school.plandalf.dev", mode: "test" });
  await update();
  assert.equal(document.scripts.length, 1);
  assert.equal(
    document.scripts[0].src,
    "https://school.plandalf.dev/js/plandalf-sdk.js",
  );
  assert.ok(document.scripts[0].async);
  const button = root.querySelector("button");
  assert.equal(button.textContent.trim(), "<img>");
  assert.equal(button.style.background, "");
  assert.equal(button.getRootNode(), document);
  assert.equal(
    root.querySelector("[data-plandalf-mount]").dataset.plandalfMode,
    "test",
  );
  assert.ok(root.querySelector("[data-plandalf-promo]"));
  root.firstChild.link = "../no";
  await update();
  assert.equal(root.querySelector("button"), null);
  configurePlandalf({ host: "bad.org" });
  await update();
  assert.equal(root.querySelector("div"), null);
  root.replaceChildren();
  document.scripts[0].remove();
  configurePlandalf({ loadOnEveryPage: true });
  assert.equal(document.scripts.length, 1);
});

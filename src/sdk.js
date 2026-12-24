export function load(host) {
  const src = "https://" + host.toLowerCase() + "/js/plandalf-sdk.js";
  const existing = document.querySelector('script[src$="/js/plandalf-sdk.js"]');
  if (existing) {
    if (existing.src !== src)
      console.warn("Use one Plandalf host per page. Reload to switch shops.");
    return;
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
}

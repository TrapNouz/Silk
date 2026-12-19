// Loads Silk's web page animations (pages.css) when installed through Sine.
//
// Sine applies a mod's "content" style with a window actor that Zen does not
// allow on websites, so pages.css would never reach them. Registering the file
// as a user style sheet does. This script does nothing else: it reads no page
// content and sends nothing anywhere.
(() => {
  const ID = "5b0c1f7e-3a52-4d0e-9c1b-6f2f7a8d41c3";
  const service = Cc["@mozilla.org/content/style-sheet-service;1"].getService(
    Ci.nsIStyleSheetService
  );
  const sheet = Services.io.newURI(`chrome://sine/content/${ID}/pages.css`);

  if (!service.sheetRegistered(sheet, service.USER_SHEET)) {
    service.loadAndRegisterSheet(sheet, service.USER_SHEET);
  }

  // Sine calls this when the mod is switched off or removed, but also whenever
  // a window closes. On removal it calls this before updating its mod list, so
  // wait a moment and then unload the sheet only if the mod is really gone.
  window.addUnloadListener?.(() => {
    window.setTimeout(async () => {
      const { default: utils } = ChromeUtils.importESModule(
        "chrome://userscripts/content/core/utils.sys.mjs"
      );
      const mod = (await utils.getMods())[ID];
      if (!mod?.enabled && service.sheetRegistered(sheet, service.USER_SHEET)) {
        service.unregisterSheet(sheet, service.USER_SHEET);
      }
    }, 1000);
  });
})();

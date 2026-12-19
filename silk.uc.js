// Silk's script for Sine. It does two things styles cannot do alone:
//
// 1. Loads the web page animations (pages.css). Sine applies a mod's "content"
//    style with a window actor that Zen does not allow on websites, so the file
//    is registered as a user style sheet instead.
// 2. Marks menus while they open and close, and puts a lightly blurred pane
//    under menus and panels. Zen gives right-click menus no "open" state, and
//    menus are separate windows that cannot blur the browser behind them.
//
// It reads no page content and sends nothing anywhere.
(() => {
  const ID = "5b0c1f7e-3a52-4d0e-9c1b-6f2f7a8d41c3";

  // ---- Web page animations ----

  const service = Cc["@mozilla.org/content/style-sheet-service;1"].getService(
    Ci.nsIStyleSheetService
  );
  const sheet = Services.io.newURI(`chrome://sine/content/${ID}/pages.css`);

  if (!service.sheetRegistered(sheet, service.USER_SHEET)) {
    service.loadAndRegisterSheet(sheet, service.USER_SHEET);
  }

  // ---- Menus and panels ----

  const STATE = "silk-state";
  // Zen waits for a closing animation only if a popup has this attribute.
  const ANIMATE = "animate";
  const panes = new Map();

  const isMenu = popup =>
    popup.localName == "menupopup" && !popup.classList.contains("in-menulist");
  const isPanel = popup =>
    popup.localName == "panel" && popup.getAttribute("type") == "arrow";

  // Keep the pane exactly under its menu, also when a panel changes size. The
  // screen rectangle is the final one, not the size in mid-animation.
  const place = popup => {
    const pane = panes.get(popup)?.pane;
    const rect = popup.getOuterScreenRect();
    if (!pane || !rect.width) {
      return;
    }
    pane.style.left = `${rect.left - window.mozInnerScreenX}px`;
    pane.style.top = `${rect.top - window.mozInnerScreenY}px`;
    pane.style.width = `${rect.width}px`;
    pane.style.height = `${rect.height}px`;
  };

  const addPane = popup => {
    if (!panes.has(popup)) {
      const pane = document.createElement("div");
      pane.className = "silk-pane";
      document.body.append(pane);
      // The menu window can settle slightly after its contents do.
      const settle = () => {
        place(popup);
        for (const delay of [50, 150, 400]) {
          window.setTimeout(() => place(popup), delay);
        }
      };
      const observer = new ResizeObserver(settle);
      panes.set(popup, { pane, observer });
      observer.observe(popup);
    }
    place(popup);
  };

  const removePane = popup => {
    const entry = panes.get(popup);
    if (entry) {
      entry.observer.disconnect();
      entry.pane.remove();
      panes.delete(popup);
    }
  };

  const onPopup = event => {
    const popup = event.target;
    if (!popup.localName || !(isMenu(popup) || isPanel(popup))) {
      return;
    }
    switch (event.type) {
      case "popupshowing":
        if (!event.defaultPrevented && isMenu(popup)) {
          popup.setAttribute(STATE, "open");
          popup.setAttribute(ANIMATE, "open");
        }
        break;
      // Panels report "shown" only after growing, "positioned" comes first.
      case "popuppositioned":
      case "popupshown":
        addPane(popup);
        break;
      case "popuphiding":
        if (event.defaultPrevented) {
          break;
        }
        if (isMenu(popup)) {
          popup.setAttribute(STATE, "close");
          popup.setAttribute(ANIMATE, "cancel");
        }
        panes.get(popup)?.pane.setAttribute(STATE, "close");
        break;
      case "popuphidden":
        if (isMenu(popup)) {
          popup.removeAttribute(STATE);
          popup.removeAttribute(ANIMATE);
        }
        removePane(popup);
        break;
    }
  };

  const events = [
    "popupshowing",
    "popuppositioned",
    "popupshown",
    "popuphiding",
    "popuphidden",
  ];
  for (const type of events) {
    window.addEventListener(type, onPopup);
  }

  // ---- Switching off ----

  // Sine calls this when the mod is switched off or removed, but also whenever
  // a window closes. On removal it calls this before updating its mod list, so
  // wait a moment and then unload the sheet only if the mod is really gone.
  window.addUnloadListener?.(() => {
    for (const type of events) {
      window.removeEventListener(type, onPopup);
    }
    for (const popup of [...panes.keys()]) {
      popup.removeAttribute(STATE);
      removePane(popup);
    }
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

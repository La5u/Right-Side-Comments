// Shared defaults for popup, content script, and background.
self.RSC_DEFAULTS = {
  extensionEnabled: true,
  sidebarMode: "default",
  autoExpand: true,
  relatedMode: "sidebar",
  innerScrollbar: true,
  outerScrollbar: false,
  compactMargins: true,
  staticCommentBox: true,
  spoilerMode: false,
  spoilerBlur: true,
  pinComments: false,
  fullscreenComments: false,
  resizeGrip: false,
  commentsWidth: null,
  hideSideMargins: false,
  themeOverride: null,
};

// Stored settings with defaults filled in. relatedMode replaced the older showRelated switch.
self.rscLoadSettings = async () => {
  const { showRelated, ...settings } = await chrome.storage.local.get({ ...self.RSC_DEFAULTS, relatedMode: null, showRelated: true });
  settings.relatedMode ??= showRelated ? "sidebar" : "hidden";
  return settings;
};

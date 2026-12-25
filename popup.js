const extensionToggle = document.getElementById("extensionToggle");
const extensionToggleLabel = document.getElementById("extensionToggleLabel");
const sidebarModeSelect = document.getElementById("sidebarMode");
const relatedModeSelect = document.getElementById("relatedMode");
const commentsWidthReset = document.getElementById("commentsWidthReset");
const resetBtn = document.getElementById("resetBtn");
const themeToggle = document.getElementById("themeToggle");
const versionLabel = document.getElementById("versionLabel");

// Collapsible sections
const defaults = { advanced: false };
let state = null;
try {
  state = JSON.parse(localStorage.getItem("rsc-sections"));
} catch {}
if (!state) state = { ...defaults };

function setSectionExpanded(title, content, isOpen) {
  content.style.display = isOpen ? "flex" : "none";
  title.textContent = title.textContent.replace(isOpen ? "▸" : "▾", isOpen ? "▾" : "▸");
}

document.querySelectorAll(".section-title").forEach(title => {
  const targetId = title.dataset.toggle;
  const content = document.getElementById(targetId);
  const isOpen = state[targetId] ?? defaults[targetId];

  setSectionExpanded(title, content, isOpen);

  title.addEventListener("click", () => {
    const currentlyHidden = content.style.display === "none";
    setSectionExpanded(title, content, currentlyHidden);
    state[targetId] = currentlyHidden;
    localStorage.setItem("rsc-sections", JSON.stringify(state));
  });
});
// Default values matching content.js DEFAULT_SETTINGS
const DEFAULTS = self.RSC_DEFAULTS;

// Controls that become unavailable when the sidebar is off.
const SIDEBAR_ONLY_CONTROLS = new Set([
  "compactMargins",
  "innerScrollbar",
  "staticCommentBox",
  "pinComments",
  "hideSideMargins",
]);

// Checkboxes to dim when the master extension is off.
const SUB_CONTROLS = Object.keys(DEFAULTS).filter((key) => document.getElementById(key)?.type === "checkbox");

// Shows the stored settings; runs when the popup opens and on every change.
async function render() {
  const settings = await self.rscLoadSettings();
  const { extensionEnabled, sidebarMode, themeOverride } = settings;

  if (themeOverride) document.documentElement.dataset.theme = themeOverride;
  else document.documentElement.removeAttribute("data-theme");

  extensionToggle.checked = extensionEnabled;
  for (const select of [sidebarModeSelect, relatedModeSelect]) {
    select.value = settings[select.id];
    select.disabled = !extensionEnabled;
    select.closest(".row").classList.toggle("dimmer", !extensionEnabled);
  }
  relatedModeSelect.querySelector('[value="grid"]').disabled = sidebarMode === "disabled";

  for (const id of SUB_CONTROLS) {
    const el = document.getElementById(id);
    const unavailable = id === "resizeGrip" ? sidebarMode === "disabled" : sidebarMode !== "default" && SIDEBAR_ONLY_CONTROLS.has(id);
    el.checked = settings[id];
    el.disabled = !extensionEnabled || unavailable;
    el.closest(".row").classList.toggle("dimmer", el.disabled);
  }
}

// Show the actual binding: users can rebind it, and the suggested key is left unassigned on conflicts.
async function updateShortcutLabel() {
  const commands = await chrome.commands.getAll();
  const shortcut = commands.find((c) => c.name === "toggle-comments-sidebar")?.shortcut;
  extensionToggleLabel.textContent = shortcut ? `Extension (${shortcut})` : "Extension";
}

async function sendToActiveTab(message) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  try {
    await chrome.tabs.sendMessage(tab.id, message);
  } catch {
    // Ignore tabs where the content script is not injected.
  }
}

render();
chrome.storage.onChanged.addListener(render);
updateShortcutLabel();
versionLabel.textContent = `v${chrome.runtime.getManifest().version}`;

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  chrome.storage.local.set({ themeOverride: current === "dark" ? "light" : "dark" });
});

extensionToggle.addEventListener("change", () => chrome.storage.local.set({ extensionEnabled: extensionToggle.checked }));

sidebarModeSelect.addEventListener("change", async () => {
  await chrome.storage.local.set({ sidebarMode: sidebarModeSelect.value });
  await sendToActiveTab({ action: "setLayoutSettings" });
});

relatedModeSelect.addEventListener("change", () => chrome.storage.local.set({ relatedMode: relatedModeSelect.value }));

for (const id of SUB_CONTROLS) {
  const el = document.getElementById(id);
  const { action } = el.dataset;
  el.addEventListener("change", async () => {
    const value = el.checked;
    // Turning spoiler mode on always starts blurred, even if the in-page eye was last switched off.
    await chrome.storage.local.set({ [id]: value, ...(id === "spoilerMode" && value && { spoilerBlur: true }) });
    if (action) await sendToActiveTab({ action, key: id, value });
  });
}

commentsWidthReset.addEventListener("click", () => chrome.storage.local.set({ commentsWidth: null }));

resetBtn.addEventListener("click", async () => {
  await chrome.storage.local.set(DEFAULTS);
  await sendToActiveTab({ action: "setLayoutSettings" });
});

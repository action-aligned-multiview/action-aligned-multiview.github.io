const caseTabs = document.querySelector("[data-case-tabs]");

if (caseTabs) {
  const tabs = Array.from(caseTabs.querySelectorAll('[role="tab"]'));
  const casePanel = tab => document.getElementById(tab.getAttribute("aria-controls"));

  function selectCase(activeTab) {
    for (const tab of tabs) {
      const isActive = tab === activeTab;
      const panel = casePanel(tab);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      panel.hidden = !isActive;
      if (!isActive) panel.querySelector("video")?.pause();
    }
  }

  function openLinkedCase() {
    const linkedTab = tabs.find(tab => location.hash === `#${casePanel(tab).id}`);
    if (!linkedTab) return false;
    selectCase(linkedTab);
    requestAnimationFrame(() => caseTabs.scrollIntoView());
    return true;
  }

  for (const [index, tab] of tabs.entries()) {
    const panel = casePanel(tab);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => {
      selectCase(tab);
      history.replaceState(null, "", `#${panel.id}`);
    });
    tab.addEventListener("keydown", event => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      const nextTab = tabs[destinations[event.key]];
      nextTab.focus();
      nextTab.click();
    });
  }

  caseTabs.hidden = false;
  if (!openLinkedCase()) selectCase(tabs[0]);
  window.addEventListener("hashchange", openLinkedCase);
}

for (const button of document.querySelectorAll("[data-case-time]")) {
  const caseVideo = document.getElementById(button.getAttribute("aria-controls"));
  if (!(caseVideo instanceof HTMLVideoElement)) continue;

  button.hidden = false;
  button.addEventListener("click", () => {
    caseVideo.currentTime = Number(button.dataset.caseTime);
    caseVideo.play().catch(() => caseVideo.focus());
  });
}

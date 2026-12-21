for (const button of document.querySelectorAll("[data-case-time]")) {
  const caseVideo = document.getElementById(button.getAttribute("aria-controls"));
  if (!(caseVideo instanceof HTMLVideoElement)) continue;

  button.hidden = false;
  button.addEventListener("click", () => {
    caseVideo.currentTime = Number(button.dataset.caseTime);
    caseVideo.play().catch(() => caseVideo.focus());
  });
}

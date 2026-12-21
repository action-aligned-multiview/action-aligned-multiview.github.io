const caseVideo = document.querySelector("#stacking-case");

if (caseVideo) {
  for (const button of document.querySelectorAll("[data-case-time]")) {
    button.hidden = false;
    button.addEventListener("click", () => {
      caseVideo.currentTime = Number(button.dataset.caseTime);
      caseVideo.play().catch(() => caseVideo.focus());
    });
  }
}

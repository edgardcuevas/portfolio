(function () {
  "use strict";

  /* ------------------------------------------
     Reading progress
  ------------------------------------------ */
  var progress = document.querySelector(".study-progress");

  if (progress) {
    var progressTicking = false;

    function updateProgress() {
      var scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      ratio = Math.min(1, Math.max(0, ratio));
      progress.style.transform = "scaleX(" + ratio + ")";
      progressTicking = false;
    }

    function requestProgress() {
      if (progressTicking) return;
      progressTicking = true;
      window.requestAnimationFrame(updateProgress);
    }

    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress, { passive: true });
    window.addEventListener("load", updateProgress);
    updateProgress();
  }

  /* ------------------------------------------
     Screenshot lightbox
  ------------------------------------------ */
  var dialog = document.getElementById("lightbox");

  if (!dialog || typeof dialog.showModal !== "function") return;

  var dialogImage = dialog.querySelector("[data-lightbox-image]");
  var dialogCaption = dialog.querySelector("[data-lightbox-caption]");
  var dialogTitle = dialog.querySelector("[data-lightbox-title]");
  var closeButton = dialog.querySelector("[data-lightbox-close]");
  var triggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-lightbox]")
  );
  var lastTrigger = null;
  var placeholderSrc = dialogImage
    ? dialogImage.getAttribute("src") || ""
    : "";
  var isEnglish = document.documentElement.lang === "en";
  var defaultDialogTitle = isEnglish
    ? "Enlarged screenshot"
    : "Captura ampliada";

  function closeDialog() {
    if (dialog.open) dialog.close();
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var source = trigger.getAttribute("data-lightbox");
      if (!source || !dialogImage) return;

      lastTrigger = trigger;
      dialogImage.src = source;
      dialogImage.alt = trigger.getAttribute("data-lightbox-alt") || "";
      if (dialogCaption) {
        dialogCaption.textContent =
          trigger.getAttribute("data-lightbox-caption") || "";
      }
      if (dialogTitle) {
        dialogTitle.textContent =
          trigger.getAttribute("data-lightbox-title") || defaultDialogTitle;
      }

      dialog.showModal();
    });
  });

  if (closeButton) {
    closeButton.addEventListener("click", closeDialog);
  }

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener("close", function () {
    if (dialogImage) {
      if (placeholderSrc) {
        dialogImage.src = placeholderSrc;
      } else {
        dialogImage.removeAttribute("src");
      }
      dialogImage.alt = "";
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  });
})();

(function () {
  const emailLink = document.querySelector('a[href^="mailto:"]');
  const email = emailLink ? emailLink.getAttribute("href").replace(/^mailto:/, "") : "";
  const drawers = Array.from(document.querySelectorAll("details.arch-drawer"));
  const toggleAllBtn = document.getElementById("toggle-all-drawers");
  const copyButtons = Array.from(document.querySelectorAll("[data-copy-email]"));
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2000);
  }

  function fallbackCopy() {
    const ta = document.createElement("textarea");
    ta.value = email;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + email);
    } catch (_) {
      showToast("Email: " + email);
    }
    document.body.removeChild(ta);
  }

  function copyEmail() {
    if (!email) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showToast("Copied " + email);
      }, fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function syncToggleLabel() {
    if (!toggleAllBtn) return;
    const allOpen = drawers.length > 0 && drawers.every(function (d) {
      return d.open;
    });
    toggleAllBtn.textContent = allOpen ? "Collapse all diagrams" : "Expand all diagrams";
  }

  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", copyEmail);
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", function () {
      const shouldOpen = !drawers.every(function (d) {
        return d.open;
      });
      drawers.forEach(function (d) {
        d.open = shouldOpen;
      });
      syncToggleLabel();
    });
  }

  drawers.forEach(function (d) {
    d.addEventListener("toggle", syncToggleLabel);
  });

  syncToggleLabel();
})();

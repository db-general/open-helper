(function () {
  // === SET YOUR VIP URL HERE ===
  var VIP_URL = "https:google.com";
  // =============================

  var opening = false;
  function openVip() {
    if (opening) return;
    opening = true;
    setTimeout(function(){ opening = false; }, 1500);

    var w = window.open(VIP_URL, "_blank", "noopener,noreferrer");
    if (!w) window.location.assign(VIP_URL);
  }

  // Expose a global so your button can call it
  window.openVip = openVip;

  // Auto-bind any element marked for VIP
  function bindVipButtons() {
    var els = document.querySelectorAll('[data-vip-button], .vip-button, #vipBtn');
    els.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openVip();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindVipButtons);
  } else {
    bindVipButtons();
  }
})();

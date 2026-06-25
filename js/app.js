/* ========================================================================
   eSIM activation prototype — step router & interactions
   Plain vanilla JS, no dependencies.
   ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------- State ------------------------------ */
  var state = {
    simType: "esim",     // "esim" | "plastic"
    deviceHasIt: true,   // device-check segmented toggle
    eidVisible: null,    // "ja" | "nee" | null
  };

  var STEPS = ["config", "device-check", "overview", "thankyou"];
  var history = [];

  var steps = {};
  STEPS.forEach(function (name) {
    steps[name] = document.querySelector('[data-step="' + name + '"]');
  });

  var dialog = document.querySelector("[data-overlay]");
  var qrDialog = document.querySelector("[data-overlay-qr]");

  /* --------------------------- Step navigation ------------------------ */
  function showStep(name, opts) {
    opts = opts || {};
    STEPS.forEach(function (n) {
      steps[n].hidden = n !== name;
    });
    if (!opts.replace) {
      // track for in-flow back navigation
    }
    // Move focus & reset scroll for accessibility
    var scroller = steps[name].querySelector(".sheet-body, .screen-body");
    if (scroller) scroller.scrollTop = 0;
    var heading = steps[name].querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  function goTo(name) {
    var current = STEPS.find(function (n) { return !steps[n].hidden; });
    if (current && current !== name) history.push(current);
    showStep(name);
  }

  function goBack() {
    var prev = history.pop();
    if (prev) showStep(prev);
  }

  /* ------------------------------ Dialogs ----------------------------- */
  function openDialog(el) {
    el.hidden = false;
    var firstBtn = el.querySelector(".btn, .icon-btn");
    if (firstBtn) firstBtn.focus();
    document.addEventListener("keydown", onEsc);
  }
  function closeDialog(el) {
    el.hidden = true;
    document.removeEventListener("keydown", onEsc);
  }
  function onEsc(e) {
    if (e.key === "Escape") {
      if (!dialog.hidden) closeDialog(dialog);
      if (!qrDialog.hidden) closeDialog(qrDialog);
    }
  }
  // Click on backdrop closes
  [dialog, qrDialog].forEach(function (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeDialog(overlay);
    });
  });

  /* ------------------------ Config: sim type -------------------------- */
  document.querySelectorAll('input[name="simType"]').forEach(function (input) {
    input.addEventListener("change", function () {
      state.simType = input.value;
    });
  });

  /* -------------------- Device-check: segmented ----------------------- */
  var segTabs = document.querySelectorAll(".segmented__tab");
  segTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      segTabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-checked", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-checked", "true");
      state.deviceHasIt = i === 0;
    });
  });

  document.querySelectorAll('input[name="eid"]').forEach(function (input) {
    input.addEventListener("change", function () { state.eidVisible = input.value; });
  });

  /* --------------------------- Action router -------------------------- */
  var actions = {
    "back": function () { /* prototype: no previous screen before config */ },
    "close": function () { goTo("config"); resetFlow(); },
    "confirm-config": function () {
      if (state.simType === "esim") {
        openDialog(dialog);          // eSIM chosen -> confirm device support
      } else {
        goTo("overview");            // plastic SIM -> straight to overview
      }
    },
    "esim-sure": function () { closeDialog(dialog); goTo("overview"); },
    "esim-unsure": function () { closeDialog(dialog); goTo("device-check"); },
    "dismiss-dialog": function () { closeDialog(dialog); },
    "back-to-config": function () { goBack(); },
    "confirm-device": function () { goTo("overview"); },
    "place-order": function () { goTo("thankyou"); },
    "setup-esim": function () { openDialog(qrDialog); },
    "dismiss-qr": function () { closeDialog(qrDialog); },
    "restart": function (e) { e.preventDefault(); resetFlow(); goTo("config"); history.length = 0; },
  };

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var name = el.getAttribute("data-action");
    if (actions[name]) actions[name](e);
  });

  /* ------------------------------ Reset ------------------------------- */
  function resetFlow() {
    state.simType = "esim";
    state.deviceHasIt = true;
    state.eidVisible = null;
    var esim = document.querySelector('input[name="simType"][value="esim"]');
    if (esim) esim.checked = true;
    document.querySelectorAll('input[name="eid"]').forEach(function (i) { i.checked = false; });
    segTabs.forEach(function (t, i) {
      t.classList.toggle("is-active", i === 0);
      t.setAttribute("aria-checked", i === 0 ? "true" : "false");
    });
  }

  // Start at config
  showStep("config");
})();

// GenZ College of Engineering — small dependency-free behaviours.
// Keep each function short (project rule); comment only the tricky parts.

// Replace before publishing: the contact form (no backend) opens the
// visitor's mail app addressed to this email. See README.
var CONTACT_EMAIL = "admissions@genz-college-of-engineering.example";

function setYear() {
  var el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

// Mark the nav link for the current file so navigation works without hard-coded state.
function setActiveNav() {
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".primary-nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function initNavToggle() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.dataset.open = String(open);
  }
  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
}

// Count a stat up once when it scrolls into view; jump straight to the value
// for visitors who prefer reduced motion.
function initCounters() {
  var counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function render(el, value) {
    el.textContent = Math.round(value).toLocaleString("en-US");
  }
  function countUp(el) {
    var target = Number(el.dataset.count);
    if (reduced) { render(el, target); return; }
    var start = null, duration = 900;
    function step(now) {
      if (!start) start = now;
      var progress = Math.min((now - start) / duration, 1);
      render(el, target * progress);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(countUp);
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(function (el) { observer.observe(el); });
}

function initDeptFilter() {
  var buttons = document.querySelectorAll(".filter-btn");
  var rows = document.querySelectorAll("#dept-list .dept-row");
  var count = document.getElementById("dept-count");
  if (!buttons.length || !rows.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      buttons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn === button));
      });
      var shown = 0;
      rows.forEach(function (row) {
        var visible = filter === "all" || row.dataset.category === filter;
        row.hidden = !visible;
        if (visible) shown += 1;
      });
      if (count) count.textContent = "Showing " + shown + (shown === 1 ? " department" : " departments");
    });
  });
}

function showFieldError(input, message) {
  var error = document.getElementById(input.id + "-error");
  if (error) {
    error.textContent = message;
    error.hidden = !message;
  }
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

function initContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var fields = {
      name: form.elements.name,
      email: form.elements.email,
      department: form.elements.department,
      message: form.elements.message
    };
    var checks = [
      [fields.name, fields.name.value.trim().length >= 2, "Enter your name (at least 2 characters)."],
      [fields.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim()), "Enter a valid email address, like name@example.com."],
      [fields.department, Boolean(fields.department.value), "Choose a department, or General / admissions."],
      [fields.message, fields.message.value.trim().length >= 10, "Write a message of at least 10 characters so we can help."]
    ];
    var firstInvalid = null;
    checks.forEach(function (check) {
      showFieldError(check[0], check[2] === undefined ? "" : check[1] ? "" : check[2]);
      if (!check[1] && !firstInvalid) firstInvalid = check[0];
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    // No backend on a static site: hand the finished message to the visitor's mail app.
    var subject = encodeURIComponent("Website enquiry — " + fields.department.value);
    var body = encodeURIComponent(
      fields.message.value.trim() + "\n\n— " + fields.name.value.trim() + " (" + fields.email.value.trim() + ")"
    );
    var status = document.getElementById("form-status");
    if (status) {
      status.textContent = "Your message is ready in your mail app, addressed to the college. Press send there to deliver it.";
      status.hidden = false;
    }
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setYear();
  setActiveNav();
  initNavToggle();
  initCounters();
  initDeptFilter();
  initContactForm();
});

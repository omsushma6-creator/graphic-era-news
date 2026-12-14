/* =========================================================
   script.js — shared JavaScript for the website
   Part A: Notice filter       (used on notices.html)
   Part B: Question form check (used on ask.html)
   ========================================================= */


/* ---------- PART A: Filter notices by category (requirement 11) ----------
   Every notice has  data-category="academic"  (or exam, admin, ...)
   Every button has  data-filter="academic"   (or "all")
   Clicking a button hides notices whose category does not match. */

function filterNotices(category) {
  var notices = document.querySelectorAll(".notice");
  var buttons = document.querySelectorAll(".filter-btn");

  // 1. show / hide each notice
  for (var i = 0; i < notices.length; i++) {
    var noticeCategory = notices[i].getAttribute("data-category");
    if (category === "all" || noticeCategory === category) {
      notices[i].style.display = "block";
    } else {
      notices[i].style.display = "none";
    }
  }

  // 2. highlight the clicked button
  for (var j = 0; j < buttons.length; j++) {
    if (buttons[j].getAttribute("data-filter") === category) {
      buttons[j].classList.add("active");
    } else {
      buttons[j].classList.remove("active");
    }
  }
}


/* ---------- PART B: Validate the question form (requirements 12, 13) ---------- */

function validateForm(event) {
  event.preventDefault();          // stop the page from reloading

  var isValid = true;

  // read the values the user typed (.trim() removes extra spaces)
  var name     = document.getElementById("name").value.trim();
  var email    = document.getElementById("email").value.trim();
  var notice   = document.getElementById("notice").value;
  var question = document.getElementById("question").value.trim();

  // clear old error messages first
  showError("name", "");
  showError("email", "");
  showError("notice", "");
  showError("question", "");

  // Check 1: name is required
  if (name === "") {
    showError("name", "Please enter your name.");
    isValid = false;
  }

  // Check 2: email is required AND must look like  something@something.something
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    showError("email", "Please enter your email.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError("email", "Please enter a valid email, e.g. name@college.edu");
    isValid = false;
  }

  // Check 3: a notice must be selected
  if (notice === "") {
    showError("notice", "Please select the notice you are asking about.");
    isValid = false;
  }

  // Check 4: question must be at least 10 characters
  if (question.length < 10) {
    showError("question", "Please write your question (at least 10 characters).");
    isValid = false;
  }

  // If everything is fine, show success message and clear the form
  if (isValid) {
    document.getElementById("successMsg").style.display = "block";
    document.getElementById("questionForm").reset();
  } else {
    document.getElementById("successMsg").style.display = "none";
  }
}

// Helper: writes a message in the <span id="nameError"> etc. and colours the box red
function showError(fieldId, message) {
  document.getElementById(fieldId + "Error").textContent = message;
  var field = document.getElementById(fieldId);
  if (message === "") {
    field.classList.remove("invalid");
  } else {
    field.classList.add("invalid");
  }
}

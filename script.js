const form = document.getElementById("gradedForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const progressFill = document.getElementById("progressFill");

const fields = [
  {
    input: fullname,
    group: document.getElementById("group-name"),
    validate: (val) => val.trim().length >= 3,
  },
  {
    input: email,
    group: document.getElementById("group-email"),
    validate: (val) =>
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
        val.trim(),
      ),
  },
  {
    input: password,
    group: document.getElementById("group-password"),
    validate: (val) => val.length >= 8 && /\d/.test(val),
  },
];

function updateFormState() {
  let validCount = 0;

  fields.forEach((field) => {
    const value = field.input.value;

    // Don't mark invalid if completely empty unless submittted
    if (value === "") {
      field.group.classList.remove("valid", "invalid");
      return;
    }

    if (field.validate(value)) {
      field.group.classList.add("valid");
      field.group.classList.remove("invalid");
      validCount++;
    } else {
      field.group.classList.add("invalid");
      field.group.classList.remove("valid");
    }
  });

  // Color grading calculations based on completed valid steps
  const progressPercent = (validCount / fields.length) * 100;
  progressFill.style.width = `${progressPercent}%`;

  // Dynamically step background color themes (0 = empty, 3 = fully verified teal gradient)
  document.body.setAttribute("data-step", validCount);
}

// Attach real-time input listeners
fields.forEach((field) => {
  field.input.addEventListener("input", updateFormState);
});

// Submit Action
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let allValid = true;
  fields.forEach((field) => {
    if (!field.validate(field.input.value)) {
      field.group.classList.add("invalid");
      allValid = false;
    }
  });

  if (allValid) {
    alert("Account created successfully!");
  }
});

// Save selected template
function selectTemplate(id) {
  localStorage.setItem("selectedTemplate", id);
  alert("Template " + id + " selected! Now fill out your details.");
  window.location.href = "form.html";
}

// Save user info + image
document.getElementById("portfolioForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const profession = document.getElementById("profession").value;
  const about = document.getElementById("about").value;
  const fileInput = document.getElementById("profileImage");
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      const imageData = reader.result; // Base64 string
      localStorage.setItem(
        "portfolioData",
        JSON.stringify({ name, profession, about, imageData })
      );
      window.location.href = "portfolio.html";
    };
    reader.readAsDataURL(file);
  } else {
    // No image selected
    localStorage.setItem(
      "portfolioData",
      JSON.stringify({ name, profession, about, imageData: null })
    );
    window.location.href = "portfolio.html";
  }
});

// Display generated portfolio
if (window.location.pathname.includes("portfolio.html")) {
  const data = JSON.parse(localStorage.getItem("portfolioData"));
  const templateId = localStorage.getItem("selectedTemplate");

  if (data) {
    let html = "";
    let imageHTML = data.imageData
      ? `<img src="${data.imageData}" alt="Profile Image" class="profile-pic">`
      : "";

    switch (templateId) {
      case "1":
        html = `<div class="template1">
                  ${imageHTML}
                  <h2>${data.name}</h2>
                  <h4>${data.profession}</h4>
                  <p>${data.about}</p>
                </div>`;
        break;

      case "2":
        html = `<div class="template2">
                  ${imageHTML}
                  <h2>${data.name}</h2>
                  <h4>${data.profession}</h4>
                  <hr style="width:50%;margin:auto;">
                  <p>${data.about}</p>
                </div>`;
        break;

      case "3":
        html = `<div class="template3">
                  ${imageHTML}
                  <h2 style="color:#d63384;">${data.name}</h2>
                  <h4>${data.profession}</h4>
                  <p>${data.about}</p>
                </div>`;
        break;

      case "4":
        html = `<div class="template4">
                  ${imageHTML}
                  <h1>${data.name}</h1>
                  <h3>${data.profession}</h3>
                  <p>${data.about}</p>
                </div>`;
        break;

      case "5":
        html = `<div class="template5">
                  ${imageHTML}
                  <h1>${data.name}</h1>
                  <h3>${data.profession}</h3>
                  <p>${data.about}</p>
                </div>`;
        break;
    }

    document.getElementById("portfolioDisplay").innerHTML = html;
  }
}
// Handle Contact Form Submission
document.getElementById("contactForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = document.getElementById("contactMessage").value;

  if (name && email && message) {
    // For now, just show a confirmation message
    document.getElementById("responseMessage").style.display = "block";

    // Optionally clear form
    document.getElementById("contactForm").reset();

    // If you later want to send it via email, you can use EmailJS or Formspree here
    console.log("Message from:", name, email, message);
  }
});
function selectTemplate(id) {
  localStorage.setItem("selectedTemplate", id);
  alert("Template " + id + " selected! Now fill out your details.");
  window.location.href = "form.html";
}

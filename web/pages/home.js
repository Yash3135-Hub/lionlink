import { apiRequest } from "../helpers/api.js";
import { consumeReturnAction, isAuthenticated, setReturnAction } from "../helpers/auth.js";
import { Button, Dialog, Footer, Header, Input } from "../components/ui.js";

function openDialog(title, message) {
  const backdrop = document.getElementById("ui-dialog");
  const titleEl = backdrop.querySelector("h3");
  const bodyEl = backdrop.querySelector(".dialog-body");
  titleEl.textContent = title;
  bodyEl.innerHTML = `<p>${message}</p>`;
  backdrop.classList.remove("hidden");
}

function closeDialog() {
  document.getElementById("ui-dialog")?.classList.add("hidden");
}

export async function renderHome(root) {
  root.innerHTML = `
    ${Header({ brandName: "LionLink" })}
    <main id="top">
      <section id="banner" class="banner">
        <div class="container banner-grid">
          <div>
            <h1 id="banner-title">Loading...</h1>
            <p id="banner-subtitle">Fetching content from API...</p>
            <div id="banner-cta"></div>
          </div>
          <img id="banner-image" alt="LionLink Real Estate Banner" />
        </div>
      </section>

      <section id="sections" class="content-sections">
        <div class="container" id="dynamic-sections"></div>
      </section>

      <section id="enquiry" class="enquiry-section">
        <div class="container">
          <h2>Send an Enquiry</h2>
          <form id="enquiry-form" class="enquiry-form">
            ${Input({ id: "name", name: "name", label: "Name", placeholder: "Your full name" })}
            ${Input({ id: "phone", name: "phone", label: "Phone", type: "tel", placeholder: "Your phone number" })}
            ${Input({ id: "email", name: "email", label: "Email", type: "email", placeholder: "you@example.com" })}
            ${Input({ id: "message", name: "message", label: "Message", placeholder: "How can we help you?" })}
            ${Button({ text: "Submit Enquiry", type: "submit", variant: "primary" })}
            <p id="enquiry-status" class="status-msg"></p>
          </form>
        </div>
      </section>
    </main>
    ${Footer({ brandName: "LionLink" })}
    ${Dialog({ id: "ui-dialog", title: "Notice", body: "" })}
  `;

  document.getElementById("ui-dialog-close")?.addEventListener("click", closeDialog);

  try {
    await apiRequest("/api/health");
    const pageData = await apiRequest("/api/public/pages");

    document.getElementById("banner-title").textContent = pageData.banner?.title || "LionLink";
    document.getElementById("banner-subtitle").textContent = pageData.banner?.subtitle || "";
    const img = document.getElementById("banner-image");
    if (pageData.banner?.image_url) {
      img.src = pageData.banner.image_url;
    }

    const sectionsContainer = document.getElementById("dynamic-sections");
    sectionsContainer.innerHTML = (pageData.sections || [])
      .map(
        (sec) => `
          <article class="card">
            <h3>${sec.heading}</h3>
            <p>${sec.description}</p>
          </article>
        `
      )
      .join("");
  } catch (err) {
    openDialog("Error Loading Page", err.message);
  }

  const form = document.getElementById("enquiry-form");
  const statusEl = document.getElementById("enquiry-status");

  const pending = consumeReturnAction();
  if (pending === "enquiry_submit" && isAuthenticated()) {
    statusEl.textContent = "Welcome back! You can now submit your enquiry.";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.textContent = "Submitting...";
    statusEl.className = "status-msg";

    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      const res = await apiRequest("/api/public/enquiry", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      statusEl.textContent = res.message || "Enquiry submitted successfully!";
      statusEl.className = "status-msg success";
      openDialog("Enquiry Sent", res.message || "Thank you! We received your enquiry.");
      form.reset();
    } catch (err) {
      setReturnAction("enquiry_submit");
      statusEl.textContent = err.message;
      statusEl.className = "status-msg error";
      openDialog("Submission Failed", err.message);
    }
  });
}
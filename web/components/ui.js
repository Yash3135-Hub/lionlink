export function Button({ text, type = "button", variant = "primary" }) {
  return `<button type="${type}" class="btn btn-${variant}" data-action="${text}">${text}</button>`;
}

export function Input({ id, name, label, type = "text", placeholder = "", required = true }) {
  return `
    <div class="form-group">
      <label for="${id}">${label}</label>
      <input id="${id}" name="${name}" type="${type}" placeholder="${placeholder}" ${required ? "required" : ""} />
    </div>
  `;
}

export function Table({ headers = [], rows = [] }) {
  const headHtml = headers.map((h) => `<th>${h}</th>`).join("");
  const bodyHtml = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");
  return `
    <div class="table-wrap">
      <table class="ui-table">
        <thead><tr>${headHtml}</tr></thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    </div>
  `;
}

export function Dialog({ id = "ui-dialog", title = "", body = "" }) {
  return `
    <div id="${id}" class="dialog-backdrop hidden" role="dialog" aria-modal="true">
      <div class="dialog-box">
        <div class="dialog-header">
          <h3>${title}</h3>
          <button type="button" class="dialog-close" id="${id}-close">&times;</button>
        </div>
        <div class="dialog-body">${body}</div>
      </div>
    </div>
  `;
}

export function Header({ brandName = "LionLink" }) {
  return `
    <header class="site-header">
      <div class="container nav-bar">
        <a href="#top" class="brand">${brandName}</a>
        <nav class="nav-links">
          <a href="#banner">Home</a>
          <a href="#sections">Features</a>
          <a href="#enquiry">Enquiry</a>
        </nav>
        ${Button({ text: "Get Started", variant: "primary" })}
      </div>
    </header>
  `;
}

export function Footer({ brandName = "LionLink" }) {
  return `
    <footer class="site-footer">
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} ${brandName} Real Estate Brokerage Management System.</p>
      </div>
    </footer>
  `;
}
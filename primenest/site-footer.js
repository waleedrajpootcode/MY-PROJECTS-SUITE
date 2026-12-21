/* ============================================================
   WaleedSuite Universal Footer
   Usage: <script src="site-footer.js"></script> before </body>
   ============================================================ */
(function () {
  "use strict";

  const WA = "923094686025";
  const WA_DISPLAY = "+92 309 4686025";

  // 1) Inject styles only once
  if (!document.getElementById("ws-universal-footer-style")) {
    const style = document.createElement("style");
    style.id = "ws-universal-footer-style";
    style.textContent = `
      .ws-universal-footer {
        background: #0b1120;
        border-top: 1px solid rgba(255,255,255,0.1);
        padding: 22px 0;
        color: #94a3b8;
        font-size: 13.5px;
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        line-height: 1.5;
        margin-top: 40px;
      }
      .ws-universal-footer-inner {
        max-width: 1180px;
        margin: 0 auto;
        padding: 0 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
      }
      .ws-universal-footer strong {
        color: #f8fafc;
        font-weight: 700;
      }
      .ws-universal-footer a {
        color: #00f0ff;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.2s;
      }
      .ws-universal-footer a:hover {
        color: #8b5cf6;
      }
      @media (max-width: 600px) {
        .ws-universal-footer-inner {
          flex-direction: column;
          text-align: center;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // 2) Inject footer HTML (skip if already present)
  if (!document.querySelector(".ws-universal-footer")) {
    const footer = document.createElement("footer");
    footer.className = "ws-universal-footer";
    footer.innerHTML = `
      <div class="ws-universal-footer-inner">
        <span><strong>WaleedSuite</strong> by Waleed Rajpoot Digital Studio</span>
        <span>WhatsApp: <a href="https://wa.me/${WA}" target="_blank" rel="noopener">${WA_DISPLAY}</a></span>
      </div>
    `;
    document.body.appendChild(footer);
  }
})();
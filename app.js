"use strict";
const $ = (selector) => document.querySelector(selector);
const key = "orbit-studio-v1";
const example = {
  name: "Maya Chen",
  role: "Creative developer",
  available: true,
  bio: "I build playful tools for the web, bringing motion, type and code together in unexpected ways.",
  skills: "TypeScript, React, WebGL",
  email: "maya@example.com",
  github: "",
  shape: "Knot",
  color: "#a388ff",
  speed: 1,
  projects: [
    {
      title: "Forma",
      description: "A browser playground for generative typography.",
      url: "",
    },
    {
      title: "Waveform",
      description: "Live audio visualizations for independent artists.",
      url: "",
    },
    {
      title: "Atlas",
      description: "An interactive map of neighborhood walks.",
      url: "",
    },
  ],
};
let data = structuredClone(example);
try {
  const draft = JSON.parse(localStorage.getItem(key));
  if (draft && Array.isArray(draft.projects)) data = draft;
} catch {
  /* Private browsing may disable storage. */
}

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[ch],
  );
}
function safeLink(value) {
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol)) return escapeHTML(url.href);
  } catch {
    /* Render incomplete URLs without a link. */
  }
  return "";
}

// Generate the exact same document for the isolated preview and download.
function portfolio(d) {
  const esc = escapeHTML;
  const accent = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : example.color;
  const shape = ["Knot", "Bloom", "Halo"].includes(d.shape) ? d.shape : "Knot";
  const speed = Math.min(3, Math.max(0, Number(d.speed) || 0));
  const name = d.name.trim() || "Your name";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("");
  const cards = d.projects
    .map((p, i) => {
      const url = safeLink(p.url);
      const content = `<div class="art art${i % 3}"></div>
      <h3>${esc(p.title)} ${url ? "↗︎" : ""}</h3><p>${esc(p.description)}</p>`;
      return url
        ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>`
        : `<article>${content}</article>`;
    })
    .join("");
  return `<!doctype html>
<!--
MIT License

Copyright (c) 2026 Orbit Studio contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} • ${esc(d.role)}</title>
<style>
*{box-sizing:border-box}
body{--accent:${accent};--light:color-mix(in srgb,var(--accent),white 32%);background:#101016;color:#faf9ff;margin:0;font:16px Arial,sans-serif;overflow-wrap:anywhere}
main{max-width:1350px;margin:auto;padding:0 6% 60px}
nav,.hero,.skills,.links{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
nav{height:78px;justify-content:space-between;border-bottom:1px solid #ffffff1a;font-size:13px}
strong{font-size:24px;letter-spacing:-1.5px}
em{color:var(--accent);font-style:normal}
.status{color:#cecdda}
.status:before{content:'';display:inline-block;background:#67e7b2;border-radius:50%;width:7px;height:7px;margin-right:9px}
.hero{display:grid;grid-template-columns:1.05fr 1fr;padding:3% 0 4%;position:relative}
.scene{position:relative;background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 23%,transparent),transparent)}
canvas{width:112%;margin:0 -6%;cursor:grab;touch-action:none;display:block}
canvas:active{cursor:grabbing}
button{position:absolute;bottom:0;right:0;background:transparent;color:#c3c0d2;border:0;cursor:pointer;padding:9px}
h1{font-size:clamp(45px,7.5vw,105px);letter-spacing:-.075em;line-height:1;margin:15px 0 18px}
.role{color:var(--light);font:bold 12px monospace;letter-spacing:2px;text-transform:uppercase}
p{line-height:1.6;color:#b5b4c5;max-width:440px;white-space:pre-line}
.skills{gap:6px}
.skills span{border:1px solid #ffffff24;border-radius:30px;padding:6px 11px;font-size:12px;color:#dbdbe6}
.links{margin-top:28px}
a{color:inherit;text-decoration:none}
.links a{font-size:14px;font-weight:bold;padding:13px 18px;border-radius:9px;border:1px solid #ffffff30}
.links a:first-child{background:var(--light);color:#101016}
h2{border-top:1px solid #ffffff20;padding-top:30px;font-size:28px;letter-spacing:-1px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.grid>*{min-width:0}
.art{height:clamp(115px,15vw,200px);border-radius:14px;transition:filter .25s}
a:hover .art{filter:brightness(1.3)}
.art0{background:repeating-radial-gradient(ellipse at 80% 110%,#222039 0 5%,var(--accent) 6% 10%)}
.art1{background:repeating-conic-gradient(from 30deg at 40% 70%,#123a38 0deg,#82f6cf 9deg,#143932 10deg)}
.art2{background:repeating-linear-gradient(125deg,#ffb17c,#ff805a 12%,#691e43 13%,#ff9773 22%)}
h3{margin-bottom:0;font-size:21px}
.grid p{margin-top:7px;font-size:14px}
@media(max-width:640px){
.hero,.grid{grid-template-columns:1fr}
.hero{padding:42px 0 12px}
.scene{width:85%;max-width:340px;margin:auto}
h1{font-size:14vw}
.art{height:180px}
}
</style></head><body><main>
<nav><strong>${esc(initials.toUpperCase())}<em>.</em></strong>${d.available ? '<span class="status">Available for work</span>' : ""}</nav>
<section class="hero"><div>
<div class="role">${esc(d.role)}</div><h1>${esc(name)}<em>.</em></h1>
<p>${esc(d.bio)}</p>
<div class="skills">${d.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => "<span>" + esc(s) + "</span>")
    .join("")}</div>
<div class="links">
${d.email ? '<a href="mailto:' + encodeURIComponent(d.email.trim()).replace("%40", "@") + '">Get in touch ↗︎</a>' : ""}
${/^[a-z0-9-]{1,39}$/i.test(d.github) ? '<a target="_blank" rel="noopener noreferrer" href="https://github.com/' + d.github + '">GitHub ↗︎</a>' : ""}
</div></div>
<div class="scene"><canvas width="800" height="800" aria-label="Draggable 3D ${shape}"></canvas><button id="motion">Pause</button></div></section>
${cards ? '<h2>Selected work</h2><div class="grid">' + cards + "</div>" : ""}
</main><script>(${sculpture.toString()})("${shape}","${accent}",${speed});</script></body></html>`;
}

let timer;
function update() {
  clearTimeout(timer);
  timer = setTimeout(() => ($("iframe").srcdoc = portfolio(data)), 140);
  try {
    localStorage.setItem(key, JSON.stringify(data));
    $("#save").textContent = "✓ Saved locally";
  } catch {
    $("#save").textContent = "Storage off • export before leaving";
  }
}
function projects() {
  $("#fields").replaceChildren();
  data.projects.forEach((p, i) => {
    const row = document.createElement("details");
    row.innerHTML =
      '<summary></summary><label>Title<input></label><label>Description<textarea rows="3"></textarea></label><label>Project URL<input type="url" placeholder="https://…"></label><button>Remove project</button>';
    const title = () =>
      (row.querySelector("summary").textContent = p.title || "New project");
    title();
    row.open = !p.title;
    row.querySelectorAll("input,textarea").forEach((el, j) => {
      const field = ["title", "description", "url"][j];
      el.value = p[field];
      el.oninput = () => {
        p[field] = el.value;
        title();
        update();
      };
    });
    row.querySelector("button").onclick = () => {
      data.projects.splice(i, 1);
      projects();
      update();
    };
    $("#fields").append(row);
  });
}
function init() {
  document.querySelectorAll("[data-field]").forEach((el) => {
    const prop = el.type === "checkbox" ? "checked" : "value";
    el[prop] = data[el.dataset.field];
    el.oninput = () => {
      data[el.dataset.field] = el[prop];
      update();
    };
  });
  $("#handle").value = data.github;
  projects();
  update();
}
document.querySelectorAll("[data-tab]").forEach(
  (btn) =>
    (btn.onclick = () => {
      document.querySelectorAll("[data-tab]").forEach((b) => {
        b.classList.toggle("current", b === btn);
        $("#" + b.dataset.tab).hidden = b !== btn;
      });
    }),
);
$("#add").onclick = () => {
  data.projects.push({ title: "", description: "", url: "" });
  projects();
  update();
  $("#fields").lastElementChild.querySelector("input").focus();
};
$("#import").onsubmit = async (e) => {
  e.preventDefault();
  const user = $("#handle").value;
  const button = $("#import button");
  button.disabled = true;
  $("#result").textContent = "Fetching public projects…";
  try {
    const res = await fetch(
      "https://api.github.com/users/" +
        user +
        "/repos?sort=pushed&per_page=100",
      { signal: AbortSignal.timeout(15000) },
    );
    if (!res.ok)
      throw Error(
        res.status === 404
          ? "User not found."
          : "GitHub unavailable or rate limited. Try again later.",
      );
    const repos = await res.json();
    const items = repos
      .filter(
        (r) => !r.fork && !data.projects.some((p) => p.url === r.html_url),
      )
      .slice(0, 6);
    for (const r of items)
      data.projects.push({
        title: r.name,
        description: r.description || r.language || "",
        url: r.html_url,
      });
    data.github = user;
    init();
    $("#result").textContent =
      items.length + " projects added. Review the list before exporting.";
  } catch (err) {
    $("#result").textContent = err.message + " You can add projects manually.";
  } finally {
    button.disabled = false;
  }
};
$("#reset").onclick = () => {
  if (confirm("Replace your local draft with the example?")) {
    data = structuredClone(example);
    init();
  }
};
$("#size").onclick = () => {
  $("#size").textContent = document.body.classList.toggle("phone")
    ? "Desktop view"
    : "Mobile view";
};
$("#preview").onclick = () => {
  $("#preview").textContent = document.body.classList.toggle("full")
    ? "Edit"
    : "Preview";
};
$("#export").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([portfolio(data)], { type: "text/html;charset=utf-8" }),
  );
  a.download = "index.html";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
};
init();

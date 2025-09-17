import { courses, team, fees, hostel, contactDetails } from "./data.js";

// Helper: format currency
const formatPKR = (num) => new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(num);

// Render active nav link
(() => {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    const href = a.getAttribute("href");
    if ((path === "index.html" && href === "index.html") || href === path) a.classList.add("active");
  });
})();

// Mobile menu toggle
(() => {
  const btn = document.querySelector("#menuToggle");
  const links = document.querySelector(".nav-links");
  if (btn && links) btn.addEventListener("click", () => links.classList.toggle("open"));
})();

// Theme toggle (persisted)
(() => {
  const root = document.documentElement;
  const key = "theme-preference";
  const initial = localStorage.getItem(key) || "dark";
  if (initial === "light") root.classList.add("light");
  const toggle = document.querySelector("#themeToggle");
  if (toggle) toggle.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem(key, root.classList.contains("light") ? "light" : "dark");
  });
})();

// Dynamic rendering by page
document.addEventListener("DOMContentLoaded", () => {
  // Courses
  const coursesMount = document.querySelector("#coursesGrid");
  if (coursesMount) {
    const search = document.querySelector('#courseSearch');
    const level = document.querySelector('#courseLevel');
    const mode = document.querySelector('#courseMode');
    const limitAttr = coursesMount.getAttribute("data-limit");

    const render = (data) => {
      coursesMount.innerHTML = data.map(c => `
      <article class="card">
        <img src="${c.thumbnail}" alt="${c.title}" />
        <div class="card-body">
          <div class="card-title">${c.title}</div>
          <div class="card-meta">${c.level} • ${c.mode} • ${c.duration}</div>
          <div class="card-meta">Key: ${c.highlights.join(", ")}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
            <span class="badge">${formatPKR(c.price)} / year</span>
            <a class="btn" href="apply.html?course=${encodeURIComponent(c.id)}">Apply</a>
          </div>
        </div>
      </article>
      `).join("");
    };

    const base = limitAttr ? courses.slice(0, Number(limitAttr)) : courses;
    render(base);

    const applyFilters = () => {
      const q = (search?.value || '').toLowerCase();
      const lvl = level?.value || '';
      const md = mode?.value || '';
      const filtered = courses.filter(c => {
        const matchesQ = !q || c.title.toLowerCase().includes(q) || c.highlights.some(h => h.toLowerCase().includes(q));
        const matchesL = !lvl || c.level === lvl;
        const matchesM = !md || c.mode === md;
        return matchesQ && matchesL && matchesM;
      });
      render(filtered);
    };

    [search, level, mode].forEach(el => el && el.addEventListener('input', applyFilters));
  }

  // Team
  const teamMount = document.querySelector("#teamGrid");
  const filterMount = document.querySelector("#teamFilters");
  if (teamMount) {
    const url = new URL(location.href);
    const qSubject = url.searchParams.get("subject") || "All";

    const render = (subject) => {
      const list = subject && subject !== "All" ? team.filter(t => (t.subjectCategory || t.dept) === subject) : team;
      teamMount.innerHTML = list.map(t => `
        <article class="card">
          <div style="position:relative">
            <img src="${t.avatar}" alt="${t.name}" />
            <span class="badge" style="position:absolute;left:10px;top:10px">${t.subjectCategory || t.dept}</span>
          </div>
          <div class="card-body">
            <div class="card-title">${t.name}</div>
            <div class="card-meta">${t.role} • ${t.dept}</div>
            <div class="card-meta">Education: ${t.education || '-'}</div>
            <div class="card-meta">Specialization: ${t.specialization || '-'}</div>
            <div style="display:flex;gap:8px;margin-top:8px">
              <a class="btn ghost" href="${t.socials.linkedin}" aria-label="LinkedIn">in</a>
              <a class="btn ghost" href="${t.socials.twitter}" aria-label="Twitter">t</a>
            </div>
          </div>
        </article>
      `).join("");
    };

    // Build filters
    if (filterMount) {
      const cats = Array.from(new Set(["All", ...team.map(t => t.subjectCategory || t.dept)]));
      filterMount.innerHTML = cats.map(c => `<button class="btn ${c===qSubject? 'primary':''}" data-subject="${c}">${c}</button>`).join("");
      filterMount.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-subject]");
        if (!btn) return;
        const subject = btn.getAttribute("data-subject");
        render(subject);
        filterMount.querySelectorAll("button").forEach(b => b.classList.toggle("primary", b===btn));
        url.searchParams.set("subject", subject);
        history.replaceState({}, "", url);
      });
    }

    render(qSubject);
  }

  // Fees
  const feesBody = document.querySelector("#feesBody");
  if (feesBody) {
    feesBody.innerHTML = fees.map(f => `
      <tr>
        <td>${f.name}</td>
        <td>${formatPKR(f.amount)}</td>
      </tr>
    `).join("");
  }

  // Hostel
  const hostelInfo = document.querySelector("#hostelInfo");
  const hostelRooms = document.querySelector("#hostelRooms");
  if (hostelInfo && hostelRooms) {
    hostelInfo.innerHTML = `Capacity: <strong>${hostel.capacity}</strong> • Amenities: ${hostel.amenities.join(", ")}`;
    hostelRooms.innerHTML = hostel.rooms.map(r => `
      <div class="card"><div class="card-body" style="display:flex;align-items:center;justify-content:space-between">
        <div><div class="card-title">${r.type}</div><div class="card-meta">Per month</div></div>
        <div class="badge">${formatPKR(r.fee)}</div>
      </div></div>
    `).join("");
  }

  // Contact details
  const contactMount = document.querySelector("#contactDetails");
  if (contactMount) {
    contactMount.innerHTML = `
      <div class="card"><div class="card-body">
        <div><strong>Phone:</strong> ${contactDetails.phone}</div>
        <div><strong>Email:</strong> ${contactDetails.email}</div>
        <div><strong>Address:</strong> ${contactDetails.address}</div>
      </div></div>
    `;
  }

  // Apply page prefill from course query
  const url = new URL(location.href);
  const courseId = url.searchParams.get("course");
  const courseSelect = document.querySelector("#applyCourse");
  if (courseSelect) {
    courseSelect.innerHTML = `<option value="">Select a course</option>` +
      courses.map(c => `<option value="${c.id}">${c.title}</option>`).join("");
    if (courseId) courseSelect.value = courseId;
  }

  // Apply form handling
  const applyForm = document.querySelector("#applyForm");
  const applyNotice = document.querySelector("#applyNotice");
  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = new FormData(applyForm);
      const payload = Object.fromEntries(form.entries());
      // basic validation
      const required = ["fullName", "email", "phone", "applyCourse"];
      for (const key of required) {
        if (!payload[key]) {
          applyNotice.textContent = `Please fill ${key}`;
          applyNotice.style.color = "#ef4444";
          return;
        }
      }
      const submissions = JSON.parse(localStorage.getItem("submissions") || "[]");
      submissions.push({ ...payload, submittedAt: new Date().toISOString() });
      localStorage.setItem("submissions", JSON.stringify(submissions));
      applyNotice.textContent = "Application submitted! We will contact you soon.";
      applyNotice.style.color = "#22c55e";
      applyForm.reset();
    });
  }
});


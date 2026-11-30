/* EDUDESK Career & Opportunities Module */

document.addEventListener("DOMContentLoaded", () => {
  let careerData = null;

  const tabs = document.querySelectorAll("#career-tabs .chip");
  const panels = {
    internships: document.getElementById("section-internships"),
    hackathons: document.getElementById("section-hackathons"),
    roadmaps: document.getElementById("section-roadmaps"),
    projects: document.getElementById("section-projects"),
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.tab;
      Object.keys(panels).forEach((key) => {
        if (panels[key]) {
          panels[key].hidden = key !== target;
        }
      });
    });
  });

  async function loadCareerData() {
    try {
      careerData = await api("/api/career");
      renderInternships(careerData.internships || []);
      renderHackathons(careerData.hackathons || []);
      renderRoadmaps(careerData.roadmaps || []);
      renderProjects(careerData.projects || []);
    } catch (err) {
      document.getElementById("internships-grid").innerHTML = `
        <div class="card" style="grid-column: 1 / -1;">
          <p class="warn">Could not load career data. Please check if the server is running.</p>
        </div>`;
    }
  }

  function renderInternships(items) {
    const grid = document.getElementById("internships-grid");
    if (!items.length) {
      grid.innerHTML = "<p class='muted'>No active internships found.</p>";
      return;
    }
    grid.innerHTML = items
      .map(
        (item) => `
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
            <span class="tag" style="background: rgba(16, 185, 129, 0.15); color: #047857; font-weight: 600; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">Verified 0-Fee</span>
            <span class="muted small">${esc(item.type)}</span>
          </div>
          <h3 style="margin-bottom: 4px;">${esc(item.title)}</h3>
          <p class="muted small" style="margin-bottom: 8px; font-weight: 500;">${esc(item.organization)} · <span style="color: var(--accent, #4f46e5);">${esc(item.mode)}</span></p>
          <p class="small" style="margin-bottom: 12px;">${esc(item.description)}</p>
          <div style="background: rgba(0,0,0,0.03); padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; font-size: 0.85rem;">
            <div><b>💰 Stipend:</b> ${esc(item.stipend)}</div>
            <div style="margin-top: 4px;"><b>🎓 Eligibility:</b> ${esc(item.eligibility)}</div>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
          <div class="tags" style="margin: 0;">
            ${(item.tags || []).map((t) => `<span class="tag small">${esc(t)}</span>`).join("")}
          </div>
          <a class="btn btn-primary btn-sm" href="${esc(safeUrl(item.official_url))}" target="_blank" rel="noopener noreferrer">Official Portal ↗</a>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderHackathons(items) {
    const grid = document.getElementById("hackathons-grid");
    if (!items.length) {
      grid.innerHTML = "<p class='muted'>No upcoming hackathons.</p>";
      return;
    }
    grid.innerHTML = items
      .map(
        (item) => `
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
            <span class="tag" style="background: rgba(79, 70, 229, 0.12); color: #4338ca; font-weight: 600; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">${esc(item.category)}</span>
            <span class="muted small">${esc(item.mode)}</span>
          </div>
          <h3 style="margin-bottom: 4px;">${esc(item.title)}</h3>
          <p class="muted small" style="margin-bottom: 10px;">By <b>${esc(item.organizer)}</b></p>
          <p class="small" style="margin-bottom: 14px;">${esc(item.description)}</p>
          <div style="border-left: 3px solid #10b981; padding: 6px 12px; background: rgba(16, 185, 129, 0.06); border-radius: 0 6px 6px 0; margin-bottom: 14px;">
            <b>🏆 Prize Pool:</b> ${esc(item.prize_pool)}
          </div>
        </div>
        <div>
          <a class="btn btn-primary btn-sm" style="width: 100%; text-align: center;" href="${esc(safeUrl(item.official_url))}" target="_blank" rel="noopener noreferrer">View Guidelines &amp; Register ↗</a>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderRoadmaps(items) {
    const container = document.getElementById("roadmaps-container");
    if (!items.length) {
      container.innerHTML = "<p class='muted'>No roadmaps available.</p>";
      return;
    }
    container.innerHTML = items
      .map(
        (roadmap) => `
      <div class="card" style="padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
          <h3 style="margin: 0;">${esc(roadmap.title)}</h3>
          <span class="tag" style="background: var(--accent, #4f46e5); color: #fff; padding: 4px 10px; border-radius: 20px; font-size: 0.8rem;">${esc(roadmap.duration)}</span>
        </div>
        <ul style="padding-left: 20px; margin: 12px 0 0 0; line-height: 1.8;">
          ${(roadmap.milestones || []).map((m) => `<li>${esc(m)}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");
  }

  function renderProjects(items) {
    const grid = document.getElementById("projects-grid");
    if (!items.length) {
      grid.innerHTML = "<p class='muted'>No project ideas listed.</p>";
      return;
    }
    grid.innerHTML = items
      .map(
        (project) => `
      <div class="card">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span class="tag small" style="background: rgba(245, 158, 11, 0.15); color: #b45309; font-weight: 600;">${esc(project.difficulty)}</span>
        </div>
        <h3>${esc(project.title)}</h3>
        <p class="small" style="margin: 8px 0 12px 0;">${esc(project.summary)}</p>
        <div class="muted small"><b>Tech Stack:</b> <code>${esc(project.tech)}</code></div>
      </div>
    `
      )
      .join("");
  }

  loadCareerData();
});

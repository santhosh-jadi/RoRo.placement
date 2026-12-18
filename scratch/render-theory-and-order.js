const { THEORY_QUESTIONS, BEST_ORDER_ROADMAP } = require('../js/data-theory.js');

function renderPlacementRoadmapOrder() {
  return `
      <!-- BEST ORDER FOR PLACEMENT PREPARATION -->
      <section class="dsa-part-section" id="best-order-placement">
        <div class="part-header" style="border-left: 4px solid #facc15;">
          <h2>
            <span class="part-pill-number" style="background: rgba(234, 179, 8, 0.2); color: #facc15;">STRATEGY</span>
            <span>Best Order for Placement Preparation</span>
          </h2>
          <span class="badge" style="background: rgba(234, 179, 8, 0.2); color: #facc15; border: 1px solid rgba(234, 179, 8, 0.4);">9-Step Master Plan</span>
        </div>

        <div class="topic-module-card" style="margin-bottom: 1.5rem;">
          <div class="topic-title" style="color: #facc15;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
            Optimal Learning Path (Follow strictly in this order)
          </div>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6;">
            Do NOT jump directly into Dynamic Programming or Graphs. Placement interviews test progressive problem-solving fundamentals. Master linear pointer mechanics before hierarchical recursion, and recursion before multi-dimensional state transitions.
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem;">
            ${BEST_ORDER_ROADMAP.steps.map(s => `
              <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.25rem;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                  <span style="background: rgba(99, 102, 241, 0.2); color: var(--accent-indigo); font-weight: 800; font-size: 0.8rem; padding: 0.25rem 0.6rem; border-radius: 999px;">STEP ${s.step}</span>
                  <span style="color: #facc15; font-size: 0.8rem; font-weight: 700;">${s.priority}</span>
                </div>
                <h4 style="color: var(--text-primary); margin: 0 0 0.5rem 0; font-size: 1rem;">${s.title}</h4>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin: 0 0 0.85rem 0; line-height: 1.4;">${s.description}</p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                  ${s.problems.map(pId => `<a href="index.html#prob-${pId}" style="text-decoration:none; font-family:var(--font-mono); font-size:0.75rem; background:rgba(255,255,255,0.06); color:var(--accent-cyan); padding:0.15rem 0.5rem; border-radius:4px; border:1px solid rgba(6,182,212,0.2);">${pId}</a>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 25 First-Priority Problems Checklist -->
        <div class="topic-module-card">
          <div class="topic-title" style="color: var(--diff-easy);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            First-Priority Problems Checklist (Solve These 25 First!)
          </div>
          <p style="color: var(--text-secondary); margin-bottom: 1.25rem; font-size: 0.95rem;">
            If you have limited time before your coding interview, complete these <strong>25 highest-yield benchmark problems</strong> first. They cover 90% of interview patterns.
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.75rem;">
            ${BEST_ORDER_ROADMAP.firstPriorityChecklist.map((item, idx) => `
              <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 6px; padding: 0.65rem 0.85rem;">
                <div style="display: flex; align-items: center; gap: 0.6rem;">
                  <span style="color: var(--text-muted); font-size: 0.8rem; font-weight: 700; width: 1.5rem;">#${idx + 1}</span>
                  <a href="index.html" style="color: var(--text-primary); text-decoration: none; font-size: 0.88rem; font-weight: 500;" title="Open in Live Sandbox">${item.title}</a>
                </div>
                <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent-indigo); background: rgba(99, 102, 241, 0.15); padding: 0.15rem 0.4rem; border-radius: 4px;">${item.id}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
  `;
}

function renderMustKnowTheorySection() {
  return `
      <!-- PART 23: 15 MUST-KNOW PLACEMENT THEORY QUESTIONS -->
      <section class="dsa-part-section" id="part-23-must-know-theory">
        <div class="part-header" style="border-left: 4px solid #facc15;">
          <h2>
            <span class="part-pill-number" style="background: rgba(234, 179, 8, 0.2); color: #facc15;">PART 23</span>
            <span>15 Must-Know Placement Theory Questions</span>
          </h2>
          <span class="badge" style="background: rgba(234, 179, 8, 0.2); color: #facc15; border: 1px solid rgba(234, 179, 8, 0.4);">★★★ Interview Critical</span>
        </div>

        <div class="topic-module-card" style="margin-bottom: 1.5rem; background: rgba(234, 179, 8, 0.04); border-color: rgba(234, 179, 8, 0.25);">
          <div class="topic-title" style="color: #facc15;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            Technical Interview Theory Essentials
          </div>
          <p style="color: var(--text-secondary); margin: 0; font-size: 0.95rem; line-height: 1.6;">
            Top product companies evaluate fundamental engineering comprehension as deeply as coding capability. These 15 core questions test your understanding of algorithmic bounds, memory layouts, cache performance, and algorithmic trade-offs.
          </p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          ${THEORY_QUESTIONS.map(q => `
            <div class="topic-module-card" id="theory-${q.id}" style="border: 1px solid var(--border-color); border-radius: 10px; padding: 1.75rem;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                  <span style="background: rgba(99, 102, 241, 0.2); color: var(--accent-indigo); font-weight: 800; font-size: 0.85rem; padding: 0.25rem 0.65rem; border-radius: 999px;">THEORY Q${q.order}</span>
                  <span style="background: rgba(6, 182, 212, 0.15); color: var(--accent-cyan); font-size: 0.78rem; font-weight: 600; padding: 0.2rem 0.55rem; border-radius: 4px;">${q.category}</span>
                </div>
                <span style="color: #facc15; font-size: 0.85rem; font-weight: 700;">${q.priority}</span>
              </div>

              <h3 style="color: var(--text-primary); margin: 0 0 0.75rem 0; font-size: 1.2rem;">${q.title}</h3>
              <div style="color: var(--accent-cyan); font-size: 0.92rem; font-weight: 600; margin-bottom: 1.25rem; padding: 0.6rem 0.85rem; background: rgba(6, 182, 212, 0.08); border-left: 3px solid var(--accent-cyan); border-radius: 4px;">
                💡 Summary: ${q.summary}
              </div>

              <div class="markdown-body" style="background: transparent; color: var(--text-primary); font-size: 0.94rem; line-height: 1.7;">
                ${q.content
                  .replace(/\\n/g, '<br>')
                  .replace(/#{3}\s*(.*)/g, '<h4 style="color:var(--accent-indigo); font-size:1.05rem; margin:1.25rem 0 0.5rem;">$1</h4>')
                  .replace(/#{4}\s*(.*)/g, '<h5 style="color:var(--accent-cyan); font-size:0.95rem; margin:1rem 0 0.4rem;">$1</h5>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08); padding:0.15rem 0.4rem; border-radius:4px; font-family:var(--font-mono); font-size:0.88em; color:#38bdf8;">$1</code>')
                  .replace(/\|(.+)\|/g, (match) => {
                    // Quick table styling
                    return `<div style="overflow-x:auto; margin:1rem 0;"><table style="width:100%; border-collapse:collapse; font-size:0.88rem;">${match}</table></div>`;
                  })}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
  `;
}

module.exports = {
  renderPlacementRoadmapOrder,
  renderMustKnowTheorySection
};

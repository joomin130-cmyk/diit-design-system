// --- Navigation structure ---
const NAV = [
  { section: 'Overview', items: [{ id: 'overview', label: 'Overview' }] },
  { section: 'Foundation', items: [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'spacing', label: 'Spacing' },
    { id: 'radius', label: 'Radius' },
    { id: 'elevation', label: 'Elevation' },
    { id: 'border', label: 'Border' },
  ]},
  { section: 'Components', items: COMPONENTS.map(c => ({ id: slug(c.name), label: c.name })) },
  { section: 'Constraints', items: [{ id: 'constraints', label: 'Rules Engine' }] },
];

function slug(s) { return s.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, ''); }

// --- Render sidebar ---
function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = NAV.map(group => `
    <div class="nav-section">${group.section}</div>
    ${group.items.map(item => `
      <a class="nav-item" data-id="${item.id}">${item.label}</a>
    `).join('')}
  `).join('');

  nav.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.id));
  });
}

// --- Navigate ---
let currentPage = 'overview';
function navigateTo(id) {
  currentPage = id;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.id === id));
  renderPage(id);
  window.scrollTo(0, 0);
}

// --- Render page ---
function renderPage(id) {
  const main = document.getElementById('main');
  if (id === 'overview') return main.innerHTML = renderOverview();
  if (id === 'colors') return main.innerHTML = renderColors();
  if (id === 'typography') return main.innerHTML = renderTypography();
  if (id === 'spacing') return main.innerHTML = renderSpacing();
  if (id === 'radius') return main.innerHTML = renderRadius();
  if (id === 'elevation') return main.innerHTML = renderElevation();
  if (id === 'border') return main.innerHTML = renderBorder();
  if (id === 'constraints') return main.innerHTML = renderConstraints();
  // Component page
  const comp = COMPONENTS.find(c => slug(c.name) === id);
  if (comp) main.innerHTML = renderComponent(comp);
}

// --- Overview ---
function renderOverview() {
  const compCount = COMPONENTS.length;
  const colorCount = Object.values(RAW_COLORS).reduce((a, p) => a + Object.keys(p).length, 0);
  const tokenCount = Object.values(SEMANTIC_COLORS).reduce((a, cat) => {
    if (cat.tokens) return a + cat.tokens.length;
    return a;
  }, 0);
  return `
    <div class="page-header">
      <h2 class="page-title">diit Design System</h2>
      <p class="page-desc">의도(intent) 우선 디자인시스템. 값보다 역할이 먼저, 역할에서 제약을 도출하고, 제약을 통과하는 값만 사용한다.</p>
    </div>
    <div class="overview-grid">
      <div class="overview-card"><h3>Raw Colors</h3><div class="value">${colorCount}</div></div>
      <div class="overview-card"><h3>Semantic Color Tokens</h3><div class="value">${tokenCount}</div></div>
      <div class="overview-card"><h3>Typography Roles</h3><div class="value">${Object.keys(SEMANTIC_TYPOGRAPHY.roles).length} x 5 weights</div></div>
      <div class="overview-card"><h3>Components</h3><div class="value">${compCount}</div></div>
    </div>
    <div class="section">
      <h3 class="section-title">Token Structure</h3>
      <div class="anatomy-tree">
        <span class="key">{</span><br>
        <span class="indent"><span class="key">"value"</span>: <span class="val">"#0090FF"</span>,</span>
        <span class="indent"><span class="key">"role"</span>: <span class="val">"action.primary"</span>,</span>
        <span class="indent"><span class="key">"rationale"</span>: <span class="val">"high-weight CTA, Blue 계열 브랜드 컬러"</span>,</span>
        <span class="indent"><span class="key">"constraints"</span>: { ... },</span>
        <span class="indent"><span class="key">"palette_source"</span>: <span class="val">"blue-8"</span></span>
        <span class="key">}</span>
      </div>
    </div>
  `;
}

// --- Colors ---
function renderColors() {
  // Raw palette
  const palettes = Object.entries(RAW_COLORS).map(([name, steps]) => {
    const cells = Object.entries(steps).map(([step, hex]) =>
      `<div class="palette-cell" style="background:${hex}" title="${name}-${step}: ${hex}"></div>`
    ).join('');
    const labels = Object.keys(steps).map(s => `<div class="palette-label">${s}</div>`).join('');
    return `<div class="palette-row"><div class="palette-name">${name}</div><div class="palette-grid">${cells}</div><div class="palette-grid">${labels}</div></div>`;
  }).join('');

  // Semantic tokens
  const semanticHtml = Object.entries(SEMANTIC_COLORS).map(([category, data]) => {
    if (!data.tokens) return '';
    const rows = data.tokens.map(t => {
      const val = t.value;
      const color = typeof val === 'object' ? val.base : val;
      const opacity = typeof val === 'object' ? val.opacity : 1;
      const bg = opacity < 1 ? `rgba(${hexToRgb(color)},${opacity})` : color;
      return `<tr>
        <td><span class="token-name">${t.name}</span></td>
        <td><div class="swatch-row"><span class="swatch" style="background:${bg}"></span><span class="token-value">${color} ${opacity < 1 ? `@ ${Math.round(opacity*100)}%` : ''}</span></div></td>
        <td style="font-size:12px;color:var(--text-secondary)">${t.rationale || ''}</td>
      </tr>`;
    }).join('');
    return `<div class="subsection"><h4 class="subsection-title">${capitalize(category)}</h4><table class="token-table"><thead><tr><th>Token</th><th>Value</th><th>Rationale</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join('');

  return `
    <div class="page-header"><h2 class="page-title">Colors</h2><p class="page-desc">11개 팔레트 x 12스텝 원본 컬러와 의도 기반 시멘틱 토큰</p></div>
    <div class="section"><h3 class="section-title">Raw Palette</h3>${palettes}</div>
    <div class="section"><h3 class="section-title">Semantic Tokens</h3>${semanticHtml}</div>
  `;
}

// --- Typography ---
function renderTypography() {
  const roles = Object.entries(SEMANTIC_TYPOGRAPHY.roles).map(([role, data]) => {
    const defaultToken = data.tokens[data.defaultWeight];
    const v = defaultToken.value;
    return `
      <div class="typo-preview">
        <div class="typo-sample" style="font-size:${v.fontSize}px;line-height:${v.lineHeight}px;font-weight:${v.fontWeight}">
          ${role} — 다람쥐 헌 쳇바퀴에 타고파
        </div>
        <div class="typo-meta">${v.fontSize}px / ${v.lineHeight}px · ${data.defaultWeight} (${v.fontWeight}) · ${defaultToken.rationale || ''}</div>
      </div>`;
  }).join('');
  return `
    <div class="page-header"><h2 class="page-title">Typography</h2><p class="page-desc">Pretendard · 10 역할 x 5 weight = 50개 시멘틱 토큰</p></div>
    <div class="section"><h3 class="section-title">Roles</h3>${roles}</div>
  `;
}

// --- Spacing ---
function renderSpacing() {
  const bars = SEMANTIC_SPACING.tokens.map(t => `
    <div class="spacing-item">
      <div class="spacing-bar" style="height:${Math.max(t.value, 2)}px"></div>
      <div class="spacing-label">${t.value}</div>
      <div class="spacing-name">${t.name.replace('spacing.','')}</div>
    </div>
  `).join('');
  const table = SEMANTIC_SPACING.tokens.map(t => `<tr><td><span class="token-name">${t.name}</span></td><td>${t.value}px</td><td style="font-size:12px;color:var(--text-secondary)">${t.rationale}</td></tr>`).join('');
  return `
    <div class="page-header"><h2 class="page-title">Spacing</h2><p class="page-desc">4px 기반 스페이싱 스케일</p></div>
    <div class="section"><h3 class="section-title">Visual Scale</h3><div class="spacing-visual">${bars}</div></div>
    <div class="section"><h3 class="section-title">Tokens</h3><table class="token-table"><thead><tr><th>Token</th><th>Value</th><th>Rationale</th></tr></thead><tbody>${table}</tbody></table></div>
  `;
}

// --- Radius ---
function renderRadius() {
  const items = SEMANTIC_RADIUS.tokens.map(t => `
    <div class="radius-item">
      <div class="radius-box" style="border-radius:${t.value === 9999 ? '50%' : t.value+'px'}"></div>
      <div class="spacing-label">${t.value === 9999 ? 'full' : t.value+'px'}</div>
      <div class="spacing-name">${t.name.replace('radius.','')}</div>
    </div>
  `).join('');
  return `
    <div class="page-header"><h2 class="page-title">Radius</h2><p class="page-desc">7단계 코너 라운드 스케일</p></div>
    <div class="section"><h3 class="section-title">Visual Scale</h3><div class="radius-visual">${items}</div></div>
  `;
}

// --- Elevation ---
function renderElevation() {
  const items = SEMANTIC_ELEVATION.tokens.map(t => {
    const shadow = t.value.shadows.map(s => `${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px rgba(${hexToRgb(s.color)},${s.opacity})`).join(', ') || 'none';
    return `
      <div class="elevation-item">
        <div class="elevation-box" style="box-shadow:${shadow}">${t.name.replace('elevation.','')}</div>
        <div class="spacing-name">${t.name}</div>
      </div>
    `;
  }).join('');
  return `
    <div class="page-header"><h2 class="page-title">Elevation</h2><p class="page-desc">Apple HIG 기반 6단계 그림자. 다중 레이어로 자연스러운 깊이감</p></div>
    <div class="section"><h3 class="section-title">Visual Scale</h3><div class="elevation-visual">${items}</div></div>
  `;
}

// --- Border ---
function renderBorder() {
  const items = SEMANTIC_BORDER.tokens.filter(t => t.value.width > 0).map(t => `
    <tr>
      <td><span class="token-name">${t.name}</span></td>
      <td><div style="width:80px;height:0;border-top:${t.value.width}px ${t.value.style} var(--text-tertiary);margin:8px 0"></div>${t.value.width}px ${t.value.style}</td>
      <td style="font-size:12px;color:var(--text-secondary)">${t.rationale}</td>
    </tr>
  `).join('');
  return `
    <div class="page-header"><h2 class="page-title">Border</h2><p class="page-desc">5단계 보더 두께</p></div>
    <div class="section"><table class="token-table"><thead><tr><th>Token</th><th>Preview</th><th>Rationale</th></tr></thead><tbody>${items}</tbody></table></div>
  `;
}

// --- Constraints ---
function renderConstraints() {
  const rules = CONSTRAINTS.rules.map(r => `
    <div class="constraint-card">
      <div class="constraint-icon ${r.severity === 'error' ? 'rule' : 'info'}">${r.severity === 'error' ? '!' : 'i'}</div>
      <div>
        <div class="constraint-rule">${r.description}</div>
        <div class="constraint-rationale">${r.rationale}</div>
        <div style="margin-top:6px"><span class="token-name">${Array.isArray(r.target) ? r.target.join(', ') : r.target}</span></div>
      </div>
    </div>
  `).join('');
  return `
    <div class="page-header"><h2 class="page-title">Constraints</h2><p class="page-desc">토큰 사용 규칙 엔진 — ${CONSTRAINTS.rules.length}개 규칙</p></div>
    <div class="section">${rules}</div>
  `;
}

// --- Component ---
function renderComponent(comp) {
  // Variants
  let variantsHtml = '';
  if (comp.variants) {
    variantsHtml = Object.entries(comp.variants).map(([key, variant]) => {
      const tokensHtml = renderTokensFlat(variant.tokens || variant);
      return `
        <div class="subsection">
          <h4 class="subsection-title">${key}</h4>
          ${variant.description ? `<p class="subsection-desc">${variant.description}</p>` : ''}
          ${tokensHtml}
        </div>`;
    }).join('');
  }

  // Tokens (top-level)
  let tokensHtml = '';
  if (comp.tokens) {
    tokensHtml = renderTokensFlat(comp.tokens);
  }

  // Anatomy
  let anatomyHtml = '';
  if (comp.anatomy) {
    anatomyHtml = `<div class="anatomy-tree">${renderObjTree(comp.anatomy, 0)}</div>`;
  }

  // Sizes
  let sizesHtml = '';
  if (comp.sizes) {
    const rows = Object.entries(comp.sizes).map(([size, vals]) =>
      `<tr><td><strong>${size}</strong></td><td style="font-size:12px;color:var(--text-secondary)">${JSON.stringify(vals)}</td></tr>`
    ).join('');
    sizesHtml = `<table class="token-table"><thead><tr><th>Size</th><th>Properties</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  // Sub-components
  let subHtml = '';
  if (comp['sub-components']) {
    subHtml = Object.entries(comp['sub-components']).map(([key, sub]) => {
      return `<div class="subsection"><h4 class="subsection-title">${key}</h4>${sub.description ? `<p class="subsection-desc">${sub.description}</p>` : ''}${renderTokensFlat(sub.tokens || sub)}</div>`;
    }).join('');
  }

  // States
  let statesHtml = '';
  if (comp.states) {
    statesHtml = Object.entries(comp.states).map(([key, state]) => {
      return `<div class="subsection"><h4 class="subsection-title">${key}</h4>${renderTokensFlat(state)}</div>`;
    }).join('');
  }

  // Constraints
  let constraintsHtml = '';
  if (comp.constraints) {
    constraintsHtml = comp.constraints.map(c => `
      <div class="constraint-card">
        <div class="constraint-icon rule">!</div>
        <div>
          <div class="constraint-rule">${c.rule}</div>
          ${c.rationale ? `<div class="constraint-rationale">${c.rationale}</div>` : ''}
        </div>
      </div>
    `).join('');
  }

  // Preview
  const previewFn = PREVIEWS[slug(comp.name)];
  const previewHtml = previewFn ? `<div class="section"><h3 class="section-title">Preview</h3><div class="preview-box">${previewFn()}</div></div>` : '';

  return `
    <div class="page-header">
      <h2 class="page-title">${comp.name}</h2>
      <p class="page-desc">${comp.description}</p>
      ${comp.intent ? `<div class="page-intent"><strong>Intent:</strong> ${comp.intent}</div>` : ''}
    </div>
    ${previewHtml}
    ${variantsHtml ? `<div class="section"><h3 class="section-title">Variants</h3>${variantsHtml}</div>` : ''}
    ${tokensHtml ? `<div class="section"><h3 class="section-title">Tokens</h3>${tokensHtml}</div>` : ''}
    ${statesHtml ? `<div class="section"><h3 class="section-title">States</h3>${statesHtml}</div>` : ''}
    ${sizesHtml ? `<div class="section"><h3 class="section-title">Sizes</h3>${sizesHtml}</div>` : ''}
    ${anatomyHtml ? `<div class="section"><h3 class="section-title">Anatomy</h3>${anatomyHtml}</div>` : ''}
    ${subHtml ? `<div class="section"><h3 class="section-title">Sub-components</h3>${subHtml}</div>` : ''}
    ${constraintsHtml ? `<div class="section"><h3 class="section-title">Constraints</h3>${constraintsHtml}</div>` : ''}
  `;
}

// --- Helpers ---
function renderTokensFlat(obj) {
  if (!obj || typeof obj !== 'object') return '';
  const rows = [];
  function walk(o, prefix) {
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') {
        rows.push([prefix ? `${prefix}.${k}` : k, v]);
      } else if (typeof v === 'number') {
        rows.push([prefix ? `${prefix}.${k}` : k, String(v)]);
      } else if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
        // Check if it's a leaf token reference
        if (v.base || v.width || v.fontSize) {
          rows.push([prefix ? `${prefix}.${k}` : k, JSON.stringify(v)]);
        } else {
          walk(v, prefix ? `${prefix}.${k}` : k);
        }
      }
    }
  }
  walk(obj, '');
  if (rows.length === 0) return '';
  return `<table class="token-table"><thead><tr><th>Property</th><th>Token / Value</th></tr></thead><tbody>${rows.map(([k,v]) =>
    `<tr><td>${k}</td><td><span class="token-name">${escHtml(v)}</span></td></tr>`
  ).join('')}</tbody></table>`;
}

function renderObjTree(obj, depth) {
  let html = '';
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      html += `<span class="indent" style="padding-left:${depth*20}px"><span class="key">${k}</span></span>`;
      html += renderObjTree(v, depth + 1);
    } else {
      html += `<span class="indent" style="padding-left:${depth*20}px"><span class="key">${k}:</span> <span class="val">${escHtml(JSON.stringify(v))}</span></span>`;
    }
  }
  return html;
}

function hexToRgb(hex) {
  if (!hex || hex === 'transparent') return '0,0,0';
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c+c).join('');
  const r = parseInt(hex.substring(0,2), 16);
  const g = parseInt(hex.substring(2,4), 16);
  const b = parseInt(hex.substring(4,6), 16);
  return `${r},${g},${b}`;
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// --- Init ---
renderSidebar();
navigateTo('overview');

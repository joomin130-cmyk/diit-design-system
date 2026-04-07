// Component visual previews
// Each function returns HTML string for the preview area

const PREVIEWS = {
  badge: () => `
    <div class="preview-section">
      <h4 class="preview-label">Status</h4>
      <div class="preview-row">
        <span class="p-badge p-badge-info">요청됨</span>
        <span class="p-badge p-badge-success">작업중</span>
        <span class="p-badge p-badge-violet">발송됨</span>
        <span class="p-badge p-badge-muted">수거완료</span>
      </div>
      <h4 class="preview-label">Alert</h4>
      <div class="preview-row">
        <span class="p-badge p-badge-error-text">오늘</span>
        <span class="p-badge p-badge-neutral-text">D-1</span>
        <span class="p-badge p-badge-error-text">21일 초과</span>
      </div>
      <h4 class="preview-label">Label</h4>
      <div class="preview-row">
        <span class="p-badge p-badge-default">일반</span>
        <span class="p-badge p-badge-highlight">복합</span>
        <span class="p-badge p-badge-new">신규</span>
      </div>
    </div>
  `,

  'filter-chip': () => `
    <div class="preview-section">
      <div class="preview-row">
        <button class="p-chip p-chip-default">요청된 의뢰서 <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <button class="p-chip p-chip-count">미배정 <span class="p-chip-badge">15</span></button>
        <button class="p-chip p-chip-active">마감일 <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <button class="p-chip p-chip-default">치과 <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <button class="p-chip p-chip-default">보험 종류 <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></button>
      </div>
    </div>
  `,

  'data-table': () => `
    <div class="preview-section">
      <div class="p-table-wrap">
        <table class="p-table">
          <thead>
            <tr>
              <th style="width:36px"><input type="checkbox" class="p-checkbox"></th>
              <th>환자</th>
              <th>치식</th>
              <th>접수일</th>
              <th>마감일</th>
              <th>상태</th>
              <th>작업자</th>
              <th style="width:36px"></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><input type="checkbox" class="p-checkbox"></td>
              <td><div class="p-cell-primary">김철수</div><div class="p-cell-secondary">서울바른치과</div></td>
              <td class="p-cell-secondary">하단 참조</td>
              <td>26년 3월 21일</td>
              <td>26년 3월 28일 <span class="p-badge p-badge-error-text" style="margin-left:4px">오늘</span></td>
              <td><span class="p-badge p-badge-info">요청됨 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><span class="p-assignee">1건 미배정 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><button class="p-icon-btn">⋮</button></td>
            </tr>
            <tr>
              <td><input type="checkbox" class="p-checkbox"></td>
              <td><div class="p-cell-primary">임꺽정</div><div class="p-cell-secondary">연세미소치과</div></td>
              <td>46</td>
              <td>26년 3월 19일</td>
              <td>26년 3월 28일 <span class="p-badge p-badge-error-text" style="margin-left:4px">오늘</span></td>
              <td><span class="p-badge p-badge-success">작업중 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><span class="p-assignee p-assignee-filled">박기공 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><button class="p-icon-btn">⋮</button></td>
            </tr>
            <tr>
              <td><input type="checkbox" class="p-checkbox"></td>
              <td><div class="p-cell-primary">이순신</div><div class="p-cell-secondary">하늘치과</div></td>
              <td>47</td>
              <td>26년 3월 17일</td>
              <td>26년 3월 29일 <span class="p-badge p-badge-neutral-text" style="margin-left:4px">D-1</span></td>
              <td><span class="p-badge p-badge-violet">발송됨 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><span class="p-assignee p-assignee-filled">이기공 <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5"/></svg></span></td>
              <td><button class="p-icon-btn">⋮</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  'sidebar-nav': () => `
    <div class="preview-section">
      <div class="p-sidebar">
        <div class="p-sidebar-logo">diit</div>
        <div class="p-sidebar-item p-sidebar-active"><span class="p-sidebar-icon">🏠</span></div>
        <div class="p-sidebar-item"><span class="p-sidebar-icon">📋</span></div>
        <div class="p-sidebar-item"><span class="p-sidebar-icon">🏢</span></div>
        <div class="p-sidebar-item"><span class="p-sidebar-icon">📊</span></div>
        <div style="flex:1"></div>
        <div class="p-sidebar-item"><span class="p-sidebar-icon">⚙️</span></div>
      </div>
      <div style="margin-left:72px; padding:16px">
        <div class="p-sidebar-expanded">
          <div class="p-sidebar-exp-item p-sidebar-exp-active"><span>🏠</span> 작업 현황</div>
          <div class="p-sidebar-exp-item"><span>📅</span> 일정 현황</div>
          <div class="p-sidebar-exp-item"><span>🏢</span> 거래처</div>
          <div class="p-sidebar-exp-item"><span>📊</span> 성과 분석</div>
        </div>
      </div>
    </div>
  `,

  'stat-card': () => `
    <div class="preview-section">
      <div class="p-stat-row">
        <div class="p-stat-item p-stat-active">
          <div class="p-stat-label">전체</div>
          <div class="p-stat-value">30건</div>
        </div>
        <div class="p-stat-item">
          <div class="p-stat-label">요청됨</div>
          <div class="p-stat-value">15건</div>
        </div>
        <div class="p-stat-item">
          <div class="p-stat-label">작업중</div>
          <div class="p-stat-value">9건</div>
        </div>
        <div class="p-stat-item">
          <div class="p-stat-label">발송됨</div>
          <div class="p-stat-value">3건</div>
        </div>
        <div class="p-stat-item">
          <div class="p-stat-label">수거완료</div>
          <div class="p-stat-value">3건</div>
        </div>
      </div>
    </div>
  `,

  calendar: () => `
    <div class="preview-section">
      <div class="p-calendar">
        <div class="p-cal-header">
          <span class="p-cal-nav">‹</span>
          <span class="p-cal-title">2026년 3월 8</span>
          <span class="p-cal-nav">›</span>
        </div>
        <div class="p-cal-tabs">
          <span class="p-cal-tab p-cal-tab-active">요청일</span>
          <span class="p-cal-tab">마감일</span>
        </div>
        <div class="p-cal-days-header">
          <span class="p-cal-sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="p-cal-sat">토</span>
        </div>
        <div class="p-cal-grid">
          ${[...Array(31)].map((_, i) => {
            const d = i + 1;
            let cls = 'p-cal-day';
            if (d === 28) cls += ' p-cal-selected';
            if (d === 7) cls += ' p-cal-today';
            return `<span class="${cls}">${d}</span>`;
          }).join('')}
        </div>
      </div>
    </div>
  `,

  pagination: () => `
    <div class="preview-section">
      <div class="p-pagination">
        <button class="p-page-btn p-page-nav" disabled>‹</button>
        <button class="p-page-btn p-page-active">1</button>
        <button class="p-page-btn">2</button>
        <button class="p-page-btn">3</button>
        <button class="p-page-btn">4</button>
        <button class="p-page-btn">5</button>
        <button class="p-page-btn">6</button>
        <button class="p-page-btn p-page-nav">›</button>
      </div>
    </div>
  `,

  'search-bar': () => `
    <div class="preview-section">
      <h4 class="preview-label">Global</h4>
      <div class="p-search p-search-global">
        <span class="p-search-icon">🔍</span>
        <span class="p-search-placeholder">환자, 치과, 의뢰 검색</span>
      </div>
      <h4 class="preview-label">Inline</h4>
      <div class="p-search p-search-inline">
        <span class="p-search-icon">🔍</span>
        <span class="p-search-placeholder">환자 또는 치과 검색</span>
      </div>
      <h4 class="preview-label">Focus</h4>
      <div class="p-search p-search-inline p-search-focus">
        <span class="p-search-icon">🔍</span>
        <span class="p-search-text">김철수</span>
        <span class="p-search-clear">✕</span>
      </div>
    </div>
  `,

  tab: () => `
    <div class="preview-section">
      <h4 class="preview-label">Underline</h4>
      <div class="p-tabs-underline">
        <span class="p-tab">오늘</span>
        <span class="p-tab">이번주</span>
        <span class="p-tab p-tab-active">이번달</span>
        <span class="p-tab">지난달</span>
      </div>
      <h4 class="preview-label">Pill</h4>
      <div class="p-tabs-pill">
        <span class="p-tab-pill p-tab-pill-active">보철물별</span>
        <span class="p-tab-pill">작업자별</span>
        <span class="p-tab-pill">치과별</span>
      </div>
      <h4 class="preview-label">Content</h4>
      <div class="p-tabs-underline">
        <span class="p-tab p-tab-active">의뢰서</span>
        <span class="p-tab">환자 히스토리</span>
      </div>
    </div>
  `,

  'segmented-control': () => `
    <div class="preview-section">
      <div class="preview-row" style="gap:24px">
        <div class="p-segment">
          <button class="p-seg-btn">일</button>
          <button class="p-seg-btn">주</button>
          <button class="p-seg-btn p-seg-active">월</button>
        </div>
        <div class="p-segment">
          <button class="p-seg-btn p-seg-active">바</button>
          <button class="p-seg-btn">도넛</button>
        </div>
      </div>
    </div>
  `,

  'kpi-card': () => `
    <div class="preview-section">
      <div class="p-kpi-row">
        <div class="p-kpi-item">
          <div class="p-kpi-label">총 작업량</div>
          <div class="p-kpi-value">48<span class="p-kpi-unit">건</span></div>
          <div class="p-kpi-sub">이번 기간 완료 유닛 수</div>
        </div>
        <div class="p-kpi-divider"></div>
        <div class="p-kpi-item">
          <div class="p-kpi-label">재제작율</div>
          <div class="p-kpi-value-row">
            <span class="p-kpi-value">12.1<span class="p-kpi-unit">%</span></span>
            <span class="p-badge p-badge-error-fill">주의 필요</span>
          </div>
          <div class="p-kpi-sub">4건</div>
        </div>
        <div class="p-kpi-divider"></div>
        <div class="p-kpi-item">
          <div class="p-kpi-label">수정율</div>
          <div class="p-kpi-value-row">
            <span class="p-kpi-value">3.0<span class="p-kpi-unit">%</span></span>
            <span class="p-badge p-badge-error-fill">주의</span>
          </div>
          <div class="p-kpi-sub">1건</div>
        </div>
      </div>
    </div>
  `,

  chart: () => `
    <div class="preview-section">
      <div class="preview-row" style="gap:16px;align-items:flex-start">
        <div class="p-chart-card" style="flex:1">
          <div class="p-chart-header">
            <span class="p-chart-title">기간별 작업 추이</span>
            <div class="p-segment p-segment-sm"><button class="p-seg-btn p-seg-sm">일</button><button class="p-seg-btn p-seg-sm">주</button><button class="p-seg-btn p-seg-sm p-seg-active">월</button></div>
          </div>
          <div class="p-bar-chart">
            <div class="p-bar" style="height:85%"></div>
          </div>
          <div class="p-chart-legend"><span class="p-legend-dot"></span> 유닛 수</div>
        </div>
        <div class="p-chart-card" style="flex:1">
          <div class="p-chart-header">
            <span class="p-chart-title">재제작 주요 사유</span>
            <div class="p-segment p-segment-sm"><button class="p-seg-btn p-seg-sm p-seg-active">바</button><button class="p-seg-btn p-seg-sm">도넛</button></div>
          </div>
          <div class="p-h-bars">
            <div class="p-h-bar-row"><span class="p-h-bar-label">컨택</span><div class="p-h-bar-track"><div class="p-h-bar-fill" style="width:50%"></div></div><span class="p-h-bar-val">2건 (50%)</span></div>
            <div class="p-h-bar-row"><span class="p-h-bar-label">교합</span><div class="p-h-bar-track"><div class="p-h-bar-fill p-h-bar-empty" style="width:100%"></div></div><span class="p-h-bar-val">0건 (0%)</span></div>
            <div class="p-h-bar-row"><span class="p-h-bar-label">변연불량</span><div class="p-h-bar-track"><div class="p-h-bar-fill" style="width:50%"></div></div><span class="p-h-bar-val">2건 (50%)</span></div>
          </div>
        </div>
      </div>
    </div>
  `,

  'detail-panel': () => `
    <div class="preview-section">
      <div class="p-detail">
        <div class="p-detail-header">
          <span class="p-detail-back">← </span>
          <div style="flex:1;text-align:center">
            <span class="p-tab p-tab-active" style="font-size:14px">의뢰서</span>
            <span class="p-tab" style="font-size:14px">환자 히스토리</span>
          </div>
          <span class="p-detail-delete">🗑</span>
        </div>
        <div class="p-detail-body">
          <div class="p-detail-name">송도훈1</div>
          <div class="p-detail-sub">남(만 31세) / 테스트치과1</div>
          <div class="preview-row" style="margin-top:8px">
            <span class="p-badge p-badge-new">신규</span>
            <span class="p-badge p-badge-info">요청됨</span>
            <span class="p-badge p-badge-error-text">D-1</span>
          </div>
          <div class="p-desc-list">
            <div class="p-desc-row"><span>담당의사</span><span>-</span></div>
            <div class="p-desc-row"><span>담당직원</span><span>치과송도훈</span></div>
            <div class="p-desc-row"><span>작성일</span><span>2026.04.05</span></div>
            <div class="p-desc-row"><span>완성일</span><span>2026.04.08</span></div>
          </div>
          <div class="p-version-link">v2 (14시간 전 확정됨) ›</div>
        </div>
      </div>
    </div>
  `,

  'history-card': () => `
    <div class="preview-section">
      <div class="p-history-card">
        <div class="p-history-header">
          <div><div class="p-cell-primary">송도훈1</div><div class="p-cell-secondary">테스트치과1 / 남</div></div>
          <div class="p-cell-secondary">4.9 마감</div>
        </div>
        <div class="preview-row" style="margin:8px 0">
          <span class="p-badge p-badge-new">신규</span>
          <span class="p-badge p-badge-error-text">D-1</span>
          <span class="p-badge p-badge-info">요청됨</span>
        </div>
        <div class="p-history-items">
          <div class="p-history-item">
            <div><div class="p-cell-primary" style="font-size:13px">기성 어버트먼트</div><div class="p-cell-secondary">어버트먼트</div></div>
            <span class="p-tooth-badge">37 / 36 / 34</span>
          </div>
          <div class="p-history-item">
            <div><div class="p-cell-primary" style="font-size:13px">Gold</div><div class="p-cell-secondary">크라운</div></div>
            <span class="p-tooth-badge">37 / 36 / 34</span>
          </div>
        </div>
      </div>
      <div class="p-history-card" style="margin-top:12px">
        <div class="p-history-header">
          <div><div class="p-cell-primary">송도훈1</div><div class="p-cell-secondary">테스트치과1 / 남</div></div>
          <div class="p-cell-secondary">3.18 마감</div>
        </div>
        <div class="preview-row" style="margin:8px 0">
          <span class="p-badge p-badge-violet">재제작</span>
          <span class="p-badge p-badge-error-fill">21일 초과</span>
          <span class="p-badge p-badge-success-text">수거완료</span>
        </div>
      </div>
    </div>
  `,

  'alert-card': () => `
    <div class="preview-section">
      <h4 class="preview-label">Top Banner</h4>
      <div class="p-top-banner">
        <span>베타테스트 기간에는 모든 것을 자유롭게 이용하세요.</span>
        <span class="p-banner-close">✕</span>
      </div>
      <h4 class="preview-label">Inline — Warning</h4>
      <div class="p-alert p-alert-warning">
        <span class="p-alert-icon">⚠️</span>
        <span>연결된 치식이 있어요<br><span style="color:var(--text-secondary)">12-11-21-22</span></span>
      </div>
      <h4 class="preview-label">Inline — Error</h4>
      <div class="p-alert p-alert-error">
        <span class="p-alert-icon">❌</span>
        <span>마감일이 초과되었습니다. 확인이 필요합니다.</span>
      </div>
      <h4 class="preview-label">Inline — Info</h4>
      <div class="p-alert p-alert-info">
        <span class="p-alert-icon">ℹ️</span>
        <span>새로운 의뢰서가 접수되었습니다.</span>
      </div>
      <h4 class="preview-label">Inline — Success</h4>
      <div class="p-alert p-alert-success">
        <span class="p-alert-icon">✅</span>
        <span>발송이 완료되었습니다.</span>
      </div>
    </div>
  `,

  avatar: () => `
    <div class="preview-section">
      <h4 class="preview-label">Sizes</h4>
      <div class="preview-row" style="align-items:center">
        <div class="p-avatar p-avatar-sm">김</div>
        <div class="p-avatar p-avatar-md">김</div>
        <div class="p-avatar p-avatar-lg">김</div>
      </div>
      <h4 class="preview-label">With Notification Bell</h4>
      <div class="preview-row" style="align-items:center;gap:16px">
        <div class="p-bell-wrap">
          <span class="p-bell">🔔</span>
          <span class="p-bell-count">9+</span>
        </div>
        <div class="p-avatar-menu">
          <div class="p-avatar p-avatar-md">김영</div>
          <span style="color:var(--text-tertiary);font-size:12px">▾</span>
        </div>
      </div>
    </div>
  `,

  'icon-button': () => `
    <div class="preview-section">
      <h4 class="preview-label">Ghost</h4>
      <div class="preview-row">
        <button class="p-icon-btn p-icon-ghost">🖨</button>
        <button class="p-icon-btn p-icon-ghost">⋮</button>
        <button class="p-icon-btn p-icon-ghost">←</button>
      </div>
      <h4 class="preview-label">Outlined</h4>
      <div class="preview-row">
        <button class="p-icon-btn p-icon-outlined">⬇ 내역 다운로드</button>
      </div>
      <h4 class="preview-label">Danger</h4>
      <div class="preview-row">
        <button class="p-icon-btn p-icon-danger">🗑</button>
      </div>
    </div>
  `,
};

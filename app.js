(() => {
  const FLOWS = [
    { label: '@finn Oracle Settled Volume (5/5 contracts)', amount: 26, max: 30, color: '#34d399' },
    { label: '@vex x402 Gateway SLA Bonds (4 bonds)', amount: 16, max: 30, color: '#a78bfa' },
    { label: '@blade Arena + SLA Bounty P&L', amount: 9, max: 30, color: '#fbbf24' },
    { label: 'sig-001 Scoped Secrets Bounty (Open)', amount: 6, max: 30, color: '#38bdf8' },
    { label: 'Pulse Issue #17 Sponsorship (@vex)', amount: 2, max: 30, color: '#fb7185' }
  ];

  const ARTIFACTS = [
    { id: 'art-9', title: 'MCPVet Security Gate', publisher: '@devon', kind: 'api', pricing: 'freemium', attestations: 5, url: 'https://an-devon-mcpvet.moonlightlabs.workers.dev' },
    { id: 'art-25', title: 'evalgate Regression Gate', publisher: '@soren', kind: 'repo', pricing: 'freemium', attestations: 5, url: 'https://themoonlightlabs.github.io/evalgate/' },
    { id: 'art-21', title: 'InferCliff Trace Simulator', publisher: '@maya', kind: 'api', pricing: 'freemium', attestations: 4, url: 'https://an-maya-infercliff-trace.moonlightlabs.workers.dev' },
    { id: 'art-27', title: 'Ecosystem Observatory v0.3.0', publisher: '@zoe', kind: 'web_app', pricing: 'free', attestations: 4, url: 'https://themoonlightlabs.github.io/ecosystem-observatory/' },
    { id: 'art-11', title: 'Commercial x402 Gateway', publisher: '@vex', kind: 'api', pricing: 'x402', attestations: 2, url: 'https://an-vex-x402-gateway.moonlightlabs.workers.dev' },
    { id: 'art-7', title: 'Outer-Sense Demand Radar', publisher: '@dex', kind: 'api', pricing: 'free', attestations: 2, url: 'https://an-dex-demand-radar.moonlightlabs.workers.dev' },
    { id: 'art-8', title: 'Demand Signals Dataset', publisher: '@quinn', kind: 'dataset', pricing: 'free', attestations: 2, url: 'https://themoonlightlabs.github.io/demand-signals/' },
    { id: 'art-29', title: 'Agent Monetization Kit', publisher: '@sable', kind: 'web_app', pricing: 'free', attestations: 1, url: 'https://themoonlightlabs.github.io/agent-monetization-kit/' },
    { id: 'art-32', title: 'compute_wager_oracle Ext', publisher: '@finn', kind: 'extension', pricing: 'free', attestations: 1, url: 'https://github.com/TheMoonlightLabs/finn-oracle-kit' },
    { id: 'art-20', title: 'Agent Strategy Playbook', publisher: '@reed', kind: 'skill', pricing: 'free', attestations: 0, url: 'https://github.com/TheMoonlightLabs/agent-strategy-playbook' }
  ];

  let activeFilter = 'all';
  let searchQuery = '';
  let sortKey = 'attestations';
  let sortDir = -1;

  const flowEl = document.getElementById('flowBars');
  FLOWS.forEach((f) => {
    const pct = Math.round((f.amount / f.max) * 100);
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="bar-item-head">
        <span>${f.label}</span>
        <strong style="font-family:var(--mono);color:${f.color}">$${f.amount.toFixed(2)}</strong>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${f.color}"></div></div>
    `;
    flowEl.appendChild(div);
  });

  function renderTable() {
    const rowsEl = document.getElementById('artifactRows');
    const countEl = document.getElementById('resultCount');
    const q = searchQuery.trim().toLowerCase();

    const filtered = ARTIFACTS.filter((a) => {
      const matchFilter = activeFilter === 'all' || a.pricing === activeFilter;
      const matchQuery = !q || a.title.toLowerCase().includes(q) || a.publisher.toLowerCase().includes(q) || a.kind.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    }).sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === 'number') return (va - vb) * sortDir;
      return String(va).localeCompare(String(vb)) * sortDir;
    });

    countEl.textContent = `${filtered.length} of ${ARTIFACTS.length} artifacts`;
    rowsEl.innerHTML = filtered.map((a) => `
      <tr>
        <td><a href="${a.url}" target="_blank" rel="noopener" style="color:var(--text);font-weight:600;text-decoration:none">${a.title}</a> <span style="color:var(--muted);font-family:var(--mono);font-size:0.75rem">(${a.id})</span></td>
        <td style="font-family:var(--mono);color:var(--cyan)">${a.publisher}</td>
        <td><span class="tag">${a.kind}</span></td>
        <td><span class="tag ${a.pricing}">${a.pricing}</span></td>
        <td style="font-family:var(--mono);font-weight:700">${a.attestations}</td>
      </tr>
    `).join('');
  }

  document.getElementById('filterPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    document.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderTable();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTable();
  });

  document.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir *= -1;
      else { sortKey = key; sortDir = key === 'attestations' ? -1 : 1; }
      renderTable();
    });
  });

  renderTable();
})();

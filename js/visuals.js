(function () {
  // Pure static interactive visualizers for StudyHub Knowledge tab (Zero external deps, Light/Dark CSS-var native)
  const timers = new Set();

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clearAllTimers() {
    timers.forEach((id) => clearInterval(id));
    timers.clear();
  }

  // =========================================================================
  // 1. CHƯƠNG 2: TÁC TỬ THÔNG MINH & MÔ HÌNH PEAS (ttnt-agent-peas)
  // =========================================================================
  const PEAS_SCENARIOS = {
    taxi: {
      name: 'Xe taxi tự lái',
      agentType: 'Hướng lợi ích / Tác tử học',
      whyType: 'Có nhiều tuyến đường cùng tới đích nhưng phải cân nhắc thời gian, an toàn, tiêu thụ nhiên liệu (hàm lợi ích) và thích nghi tình huống giao thông mới.',
      P: 'An toàn, nhanh chóng, đúng luật giao thông, hành khách thoải mái, tối ưu chi phí nhiên liệu.',
      E: 'Đường phố, các xe khác, người đi bộ, đèn giao thông, thời tiết, hành khách.',
      A: 'Vô lăng, chân ga, phanh, đèn xi-nhan, còi, màn hình thông báo.',
      S: 'Camera, Lidar/Radar, GPS, cảm biến tốc độ, cảm biến khoảng cách, đồng hồ.',
      env: ['Quan sát từng phần', 'Không xác định', 'Động', 'Liên tục', 'Đa tác tử'],
    },
    vacuum: {
      name: 'Robot hút bụi đơn giản',
      agentType: 'Phản xạ đơn giản (Simple Reflex)',
      whyType: 'Chỉ cần cảm nhận ô hiện tại bẩn hay sạch để áp dụng ngay luật IF-THEN (Bẩn -> Hút, Sạch -> Di chuyển), không cần lập kế hoạch dài.',
      P: 'Tỷ lệ sàn sạch, lượng điện năng tiết kiệm, thời gian hoàn thành.',
      E: 'Các ô sàn nhà, bụi bẩn, tường và đồ nội thất cố định.',
      A: 'Động cơ bánh xe (trái/phải/tiến/lùi), quạt hút bụi, chổi quét.',
      S: 'Cảm biến bụi tại ô hiện tại, cảm biến va chạm (bumper), cảm biến rơi bậc thang.',
      env: ['Quan sát từng phần', 'Xác định', 'Tĩnh', 'Rời rạc', 'Đơn tác tử'],
    },
    chess: {
      name: 'Chơi cờ vua (không đồng hồ)',
      agentType: 'Hướng mục đích / Hướng lợi ích',
      whyType: 'Cần tìm kiếm trước cây nước đi để đạt mục tiêu chiếu hết và đánh giá điểm lợi thế thế cờ trên mỗi nhánh.',
      P: 'Thắng ván cờ (hoặc tối đa hóa điểm lợi thế thế cờ).',
      E: 'Bàn cờ 8x8, vị trí các quân cờ và đối thủ.',
      A: 'Cơ chế di chuyển quân cờ (chọn nước đi hợp lệ).',
      S: 'Đọc toàn bộ trạng thái 64 ô trên bàn cờ.',
      env: ['Quan sát đầy đủ', 'Xác định', 'Tĩnh', 'Rời rạc', 'Đa tác tử'],
    },
    weather: {
      name: 'Giám sát & Cảnh báo bão (FIT NEU)',
      agentType: 'Phản xạ có trạng thái / Hướng mục đích',
      whyType: 'Phải lưu lịch sử biến động áp suất, nhiệt độ, hướng gió theo thời gian (trạng thái nội tại) để phát hiện xu hướng hình thành bão và phát cảnh báo kịp thời.',
      P: 'Độ chính xác dự báo, thời gian cảnh báo sớm, tỷ lệ cảnh báo giả thấp.',
      E: 'Khí quyển, vùng biển, khu dân cư chịu ảnh hưởng thời tiết.',
      A: 'Hệ thống phát tin nhắn SMS, thông báo App, còi/bản tin cảnh báo.',
      S: 'Trạm đo nhiệt độ, áp suất khí quyển, độ ẩm, tốc độ gió, ảnh vệ tinh radar.',
      env: ['Quan sát từng phần', 'Không xác định', 'Động', 'Liên tục', 'Đơn tác tử'],
    },
  };

  const AGENT_LEVELS = [
    { id: 'simple', name: '1. Phản xạ đơn giản', rule: 'Cảm nhận hiện tại -> Luật IF-THEN -> Hành động', limit: 'Không có bộ nhớ -> dễ kẹt vòng lặp nếu môi trường quan sát từng phần.' },
    { id: 'model', name: '2. Phản xạ có trạng thái', rule: '+ Lưu trạng thái nội tại (Internal State) mô tả phần chưa thấy', limit: 'Biết thế giới đang ở đâu nhưng chưa biết phải đi tới mục tiêu nào.' },
    { id: 'goal', name: '3. Hướng mục đích', rule: '+ Mục tiêu (Goal) -> Tìm kiếm & Lập kế hoạch chuỗi hành động', limit: 'Chỉ phân biệt Đạt / Chưa đạt mục tiêu, chưa chọn được đường "tối ưu nhất".' },
    { id: 'utility', name: '4. Hướng lợi ích', rule: '+ Hàm hữu ích (Utility) -> Chấm điểm mức độ có lợi để chọn tối ưu', limit: 'Hành vi tối ưu theo tri thức có sẵn, chưa tự cải thiện khi môi trường đổi mới.' },
    { id: 'learning', name: '5. Tác tử học', rule: '+ 4 khối: Critic (Phê bình), Learning (Học), Performance (Thực thi), Problem Generator (Sinh thử nghiệm)', limit: 'Hoàn chỉnh nhất: tự rút kinh nghiệm và thích nghi theo thời gian.' },
  ];

  function mountAgentPeas(host) {
    const st = { scenario: 'taxi', focus: 'agent', level: 'simple' };

    function draw() {
      const sc = PEAS_SCENARIOS[st.scenario];
      const lv = AGENT_LEVELS.find((x) => x.id === st.level) || AGENT_LEVELS[0];
      const focusMap = {
        E: { title: 'E — Environment (Môi trường)', text: sc.E },
        S: { title: 'S — Sensors (Cảm biến)', text: sc.S },
        A: { title: 'A — Actuators (Bộ kích hoạt)', text: sc.A },
        P: { title: 'P — Performance Measure (Độ đo hiệu năng)', text: sc.P },
        agent: { title: `Tác tử (${sc.agentType}) — Hàm f : P* -> A`, text: sc.whyType },
      };
      const detail = focusMap[st.focus] || focusMap.agent;

      const boxCls = (k) => (st.focus === k ? 'vis-node-active' : 'vis-node');

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng Tác tử &amp; Mô hình PEAS tương tác</div>
              <div class="vis-sub">Chọn tình huống thực tế và bấm vào từng khối trên sơ đồ (E, S, Tác tử, A, P) để xem vai trò cụ thể</div>
            </div>
            <div class="vis-tabs">
              ${Object.entries(PEAS_SCENARIOS)
                .map(([k, v]) => `<button class="vis-tab ${st.scenario === k ? 'active' : ''}" data-sc="${k}">${esc(v.name)}</button>`)
                .join('')}
            </div>
          </div>

          <div class="vis-svg-wrap">
            <svg viewBox="0 0 680 230" class="vis-svg" role="img" aria-label="Sơ đồ vòng lặp Tác tử PEAS">
              <defs>
                <marker id="arr-peas" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" />
                </marker>
              </defs>

              <!-- Arrows -->
              <path d="M 195 90 L 265 90" stroke="var(--primary)" stroke-width="2.2" fill="none" marker-end="url(#arr-peas)" />
              <text x="230" y="79" text-anchor="middle" class="vis-edge-lbl">Cảm nhận (P)</text>

              <path d="M 415 90 L 485 90" stroke="var(--primary)" stroke-width="2.2" fill="none" marker-end="url(#arr-peas)" />
              <text x="450" y="79" text-anchor="middle" class="vis-edge-lbl">Quyết định</text>

              <path d="M 575 128 C 575 182, 105 182, 105 128" stroke="var(--primary)" stroke-width="2.2" fill="none" stroke-dasharray="5 3" marker-end="url(#arr-peas)" />
              <text x="340" y="196" text-anchor="middle" class="vis-edge-lbl">Hành động (A) tác động ngược lên Môi trường</text>

              <path d="M 340 48 L 340 24" stroke="var(--success)" stroke-width="1.8" stroke-dasharray="3 3" fill="none" />

              <!-- P badge top -->
              <g class="vis-click ${boxCls('P')}" data-focus="P">
                <rect x="215" y="6" width="250" height="32" rx="10" />
                <text x="340" y="26" text-anchor="middle" class="vis-node-title">P · Độ đo hiệu năng (Performance)</text>
              </g>

              <!-- E box left -->
              <g class="vis-click ${boxCls('E')}" data-focus="E">
                <rect x="22" y="55" width="170" height="72" rx="12" />
                <text x="107" y="83" text-anchor="middle" class="vis-node-title">E · Môi trường</text>
                <text x="107" y="103" text-anchor="middle" class="vis-node-sub">Environment</text>
              </g>

              <!-- S badge on top-left inside agent flow -> actually S box -->
              <g class="vis-click ${boxCls('S')}" data-focus="S">
                <rect x="268" y="55" width="144" height="72" rx="12" />
                <text x="340" y="83" text-anchor="middle" class="vis-node-title">S · Cảm biến</text>
                <text x="340" y="103" text-anchor="middle" class="vis-node-sub">Sensors (Thu dữ liệu)</text>
              </g>

              <!-- A box right -->
              <g class="vis-click ${boxCls('A')}" data-focus="A">
                <rect x="488" y="55" width="170" height="72" rx="12" />
                <text x="573" y="83" text-anchor="middle" class="vis-node-title">A · Bộ kích hoạt</text>
                <text x="573" y="103" text-anchor="middle" class="vis-node-sub">Actuators (Tác động)</text>
              </g>

              <!-- Agent brain button -->
              <g class="vis-click ${boxCls('agent')}" data-focus="agent">
                <rect x="225" y="138" width="230" height="34" rx="10" />
                <text x="340" y="159" text-anchor="middle" class="vis-node-title">Hàm tác tử f : P* -&gt; A (Bấm xem)</text>
              </g>
            </svg>
          </div>

          <div class="vis-info-card">
            <div class="vis-info-head">${esc(detail.title)}</div>
            <div class="vis-info-body">${esc(detail.text)}</div>
            <div class="row" style="margin-top:0.55rem;">
              <span style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">5 đặc điểm môi trường:</span>
              ${sc.env.map((e) => `<span class="tag tag-primary">${esc(e)}</span>`).join('')}
            </div>
          </div>

          <div class="vis-divider"></div>
          <div style="font-size:0.84rem;font-weight:700;margin-bottom:0.45rem;">So sánh nâng cấp 5 loại Tác tử (bấm từng bậc để thấy mỗi loại thêm gì):</div>
          <div class="vis-tabs" style="margin-bottom:0.55rem;">
            ${AGENT_LEVELS.map((x) => `<button class="vis-tab ${st.level === x.id ? 'active' : ''}" data-lv="${x.id}">${esc(x.name)}</button>`).join('')}
          </div>
          <div class="vis-step-note">
            <div><strong>Cơ chế:</strong> ${esc(lv.rule)}</div>
            <div style="margin-top:0.2rem;color:var(--text-secondary);"><strong>Giới hạn / Lưu ý đi thi:</strong> ${esc(lv.limit)}</div>
          </div>
        </div>
      `;

      host.querySelectorAll('[data-sc]').forEach((b) =>
        b.addEventListener('click', () => {
          st.scenario = b.getAttribute('data-sc');
          draw();
        })
      );
      host.querySelectorAll('[data-focus]').forEach((g) =>
        g.addEventListener('click', () => {
          st.focus = g.getAttribute('data-focus');
          draw();
        })
      );
      host.querySelectorAll('[data-lv]').forEach((b) =>
        b.addEventListener('click', () => {
          st.level = b.getAttribute('data-lv');
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 2. CHƯƠNG 3: MÔ PHỎNG 6 GIẢI THUẬT TÌM KIẾM TỪNG BƯỚC (ttnt-search-sim)
  // =========================================================================
  const SEARCH_GRAPHS = {
    compare6: {
      name: 'Đồ thị So sánh 6 thuật toán (Tối ưu = 12)',
      start: 'A',
      goals: ['G'],
      nodes: {
        A: { x: 75, y: 150, h: 10 },
        B: { x: 220, y: 68, h: 6 },
        C: { x: 220, y: 232, h: 3 },
        D: { x: 385, y: 68, h: 4 },
        E: { x: 385, y: 155, h: 7 },
        F: { x: 385, y: 242, h: 2 },
        G: { x: 550, y: 150, h: 0 },
      },
      edges: [
        ['A', 'B', 3],
        ['A', 'C', 4],
        ['B', 'D', 4],
        ['B', 'E', 6],
        ['C', 'E', 5],
        ['C', 'F', 5],
        ['D', 'G', 5],
        ['E', 'G', 7],
        ['F', 'G', 9],
      ],
    },
    slide19: {
      name: 'Đồ thị Mẫu Slide trang 88-93 (Đáp án = 19)',
      start: 'A',
      goals: ['B', 'G'],
      nodes: {
        A: { x: 65, y: 150, h: 14 },
        C: { x: 195, y: 55, h: 15 },
        D: { x: 195, y: 150, h: 6 },
        F: { x: 195, y: 245, h: 7 },
        E: { x: 345, y: 105, h: 8 },
        H: { x: 345, y: 215, h: 10 },
        I: { x: 475, y: 105, h: 4 },
        B: { x: 600, y: 105, h: 0 },
        G: { x: 600, y: 215, h: 0 },
      },
      edges: [
        ['A', 'C', 9],
        ['A', 'D', 7],
        ['A', 'F', 20],
        ['C', 'H', 6],
        ['D', 'E', 4],
        ['D', 'H', 8],
        ['E', 'I', 3],
        ['F', 'G', 12],
        ['H', 'G', 14],
        ['I', 'B', 5],
        ['I', 'G', 15],
      ],
    },
  };

  function getAdj(graph) {
    const adj = {};
    Object.keys(graph.nodes).forEach((k) => {
      adj[k] = [];
    });
    graph.edges.forEach(([u, v, w]) => {
      adj[u].push({ v, w });
    });
    return adj;
  }

  function formatEntry(e, algo) {
    if (algo === 'bfs' || algo === 'dfs') return e.node;
    if (algo === 'bestfirst' || algo === 'hill') return `${e.node}(h=${e.h})`;
    return `${e.node}(g=${e.g},f=${e.f})`;
  }

  function runSearchTrace(graphKey, algo) {
    const graph = SEARCH_GRAPHS[graphKey];
    const adj = getAdj(graph);
    const goals = new Set(graph.goals);
    const startH = graph.nodes[graph.start].h;
    const steps = [];

    let L = [{ node: graph.start, g: 0, h: startH, f: startH, path: [graph.start] }];
    const expanded = [];
    const pruned = [];
    let bestCost = Infinity;
    let bestPath = null;
    let foundPath = null;

    steps.push({
      step: 0,
      current: null,
      added: [],
      listSnap: L.map((e) => formatEntry(e, algo)),
      inList: new Set(L.map((e) => e.node)),
      expanded: [],
      pruned: [],
      cost: bestCost,
      foundPath: null,
      note: `Khởi tạo danh sách L chứa đỉnh ban đầu ${formatEntry(L[0], algo)}. ${algo === 'bnb' ? 'Đặt cận ban đầu cost = +vô cùng.' : ''}`,
    });

    let guard = 0;
    while (L.length > 0 && guard < 30) {
      guard++;
      const cur = L.shift();

      if (algo === 'bnb') {
        if (cur.f > bestCost) {
          pruned.push(cur.node);
          steps.push({
            step: guard,
            current: cur.node,
            added: [],
            listSnap: L.map((e) => formatEntry(e, algo)),
            inList: new Set(L.map((e) => e.node)),
            expanded: [...expanded],
            pruned: [...pruned],
            cost: bestCost,
            foundPath: bestPath ? [...bestPath] : null,
            note: `Xét ${formatEntry(cur, algo)}: vì f(${cur.node}) = ${cur.f} > cost = ${bestCost} -> CẮT BỎ NHÁNH này (không cần phát triển con vì chắc chắn dài hơn đường đã có!).`,
          });
          continue;
        }
        if (goals.has(cur.node)) {
          const improved = cur.g < bestCost;
          if (improved) {
            bestCost = cur.g;
            bestPath = cur.path;
          }
          expanded.push(cur.node);
          steps.push({
            step: guard,
            current: cur.node,
            added: [],
            listSnap: L.map((e) => formatEntry(e, algo)),
            inList: new Set(L.map((e) => e.node)),
            expanded: [...expanded],
            pruned: [...pruned],
            cost: bestCost,
            foundPath: bestPath ? [...bestPath] : null,
            note: improved
              ? `Gặp ĐÍCH ${cur.node} theo đường ${cur.path.join(' -> ')} có độ dài g = ${cur.g} < cost cũ -> Cập nhật cost = ${bestCost}. CHƯA DỪNG: tiếp tục duyệt các đỉnh còn lại trong L để xem có nhánh nào ngắn hơn không!`
              : `Gặp ĐÍCH ${cur.node} với g = ${cur.g} >= cost = ${bestCost} -> Giữ nguyên nghiệm cũ, tiếp tục duyệt L.`,
          });
          continue;
        }
      } else if (goals.has(cur.node)) {
        expanded.push(cur.node);
        foundPath = cur.path;
        steps.push({
          step: guard,
          current: cur.node,
          added: [],
          listSnap: L.map((e) => formatEntry(e, algo)),
          inList: new Set(L.map((e) => e.node)),
          expanded: [...expanded],
          pruned: [],
          cost: cur.g,
          foundPath: [...foundPath],
          note: `Lấy đỉnh ĐÍCH ${cur.node} ở ĐẦU danh sách L -> DỪNG THUẬT TOÁN! Đường đi tìm được: ${cur.path.join(' -> ')} (tổng độ dài = ${cur.g}).`,
        });
        break;
      }

      expanded.push(cur.node);
      const children = adj[cur.node].map(({ v, w }) => {
        const g = cur.g + w;
        const h = graph.nodes[v].h;
        return { node: v, g, h, f: g + h, path: [...cur.path, v] };
      });

      let explainRule = '';
      if (algo === 'bfs') {
        L = [...L, ...children];
        explainRule = `BFS (FIFO): chèn các đỉnh kề [${children.map((c) => c.node).join(', ')}] vào CUỐI danh sách L.`;
      } else if (algo === 'dfs') {
        L = [...children, ...L];
        explainRule = `DFS (LIFO): chèn các đỉnh kề [${children.map((c) => c.node).join(', ')}] vào ĐẦU danh sách L để đi sâu ngay.`;
      } else if (algo === 'bestfirst') {
        L = [...L, ...children].sort((a, b) => a.h - b.h || a.node.localeCompare(b.node));
        explainRule = `Best-First (BFS + h): đưa con vào L rồi SẮP XẾP TOÀN BỘ L tăng dần theo h(u). Đỉnh có h nhỏ nhất toàn cục lên đầu.`;
      } else if (algo === 'hill') {
        const L1 = [...children].sort((a, b) => a.h - b.h || a.node.localeCompare(b.node));
        L = [...L1, ...L];
        explainRule = `Leo đồi (DFS + h): chỉ sắp xếp riêng danh sách con L1 = [${L1.map((c) => formatEntry(c, algo)).join(', ')}] theo h tăng dần rồi ĐẶT LÊN ĐẦU L cũ (cục bộ!).`;
      } else if (algo === 'astar') {
        L = [...L, ...children].sort((a, b) => a.f - b.f || a.node.localeCompare(b.node));
        explainRule = `A* (Best-First + f=g+h): tính f(v)=g(v)+h(v) cho con rồi SẮP XẾP TOÀN BỘ L tăng dần theo f.`;
      } else if (algo === 'bnb') {
        const L1 = [...children].sort((a, b) => a.f - b.f || a.node.localeCompare(b.node));
        L = [...L1, ...L];
        explainRule = `Nhánh – Cận (Leo đồi + f): sắp xếp danh sách con L1 = [${L1.map((c) => formatEntry(c, algo)).join(', ')}] theo f tăng dần rồi chèn lên ĐẦU L.`;
      }

      steps.push({
        step: guard,
        current: cur.node,
        added: children.map((c) => formatEntry(c, algo)),
        listSnap: L.map((e) => formatEntry(e, algo)),
        inList: new Set(L.map((e) => e.node)),
        expanded: [...expanded],
        pruned: [...pruned],
        cost: bestCost,
        foundPath: bestPath ? [...bestPath] : null,
        note: `Lấy ${formatEntry(cur, algo)} từ đầu L. ${children.length ? explainRule : 'Đỉnh này không có đỉnh kề mới.'}`,
      });
    }

    if (algo === 'bnb' && bestPath) {
      steps.push({
        step: steps.length,
        current: null,
        added: [],
        listSnap: [],
        inList: new Set(),
        expanded: [...expanded],
        pruned: [...pruned],
        cost: bestCost,
        foundPath: [...bestPath],
        note: `Danh sách L đã RỖNG -> Kết thúc Nhánh – Cận! Nghiệm tối ưu chắc chắn là ${bestPath.join(' -> ')} với tổng độ dài = ${bestCost}.`,
      });
    }

    return steps;
  }

  const ALGO_META = [
    { id: 'bfs', name: '1. BFS (Chiều rộng)', tag: 'FIFO · Thêm cuối L' },
    { id: 'dfs', name: '2. DFS (Chiều sâu)', tag: 'LIFO · Thêm đầu L' },
    { id: 'bestfirst', name: '3. Best-First', tag: 'BFS + h(u) · Sắp toàn L' },
    { id: 'hill', name: '4. Leo đồi', tag: 'DFS + h(u) · Sắp L1 lên đầu' },
    { id: 'astar', name: '5. A* (A-Star)', tag: 'Best-First + f = g + h' },
    { id: 'bnb', name: '6. Nhánh – Cận', tag: 'Leo đồi + f + cắt f > cost' },
  ];

  function mountSearchSim(host) {
    const st = { graphKey: 'compare6', algo: 'astar', idx: 0, timer: null };

    function stopPlay() {
      if (st.timer) {
        clearInterval(st.timer);
        timers.delete(st.timer);
        st.timer = null;
      }
    }

    function draw() {
      const graph = SEARCH_GRAPHS[st.graphKey];
      const trace = runSearchTrace(st.graphKey, st.algo);
      if (st.idx >= trace.length) st.idx = trace.length - 1;
      const cur = trace[st.idx];
      const goals = new Set(graph.goals);

      // Build set of edges on foundPath
      const pathEdges = new Set();
      if (cur.foundPath) {
        for (let i = 0; i < cur.foundPath.length - 1; i++) {
          pathEdges.add(`${cur.foundPath[i]}->${cur.foundPath[i + 1]}`);
        }
      }

      const svgEdges = graph.edges
        .map(([u, v, w]) => {
          const nu = graph.nodes[u];
          const nv = graph.nodes[v];
          const dx = nv.x - nu.x;
          const dy = nv.y - nu.y;
          const len = Math.hypot(dx, dy) || 1;
          const r = 24;
          const x1 = nu.x + (dx / len) * r;
          const y1 = nu.y + (dy / len) * r;
          const x2 = nv.x - (dx / len) * (r + 5);
          const y2 = nv.y - (dy / len) * (r + 5);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - 7;
          const isPath = pathEdges.has(`${u}->${v}`);
          const stroke = isPath ? 'var(--success)' : cur.current === u ? 'var(--primary)' : 'var(--border-strong)';
          const sw = isPath ? 3.4 : cur.current === u ? 2.5 : 1.8;
          return `
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
              stroke="${stroke}" stroke-width="${sw}" marker-end="url(#${isPath ? 'arr-ok' : 'arr-std'})" />
            <rect x="${(mx - 12).toFixed(1)}" y="${(my - 10).toFixed(1)}" width="24" height="16" rx="5" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="1" />
            <text x="${mx.toFixed(1)}" y="${(my + 2).toFixed(1)}" text-anchor="middle" class="vis-w-lbl">${w}</text>
          `;
        })
        .join('');

      const svgNodes = Object.entries(graph.nodes)
        .map(([id, pos]) => {
          const isCur = cur.current === id;
          const isGoal = goals.has(id);
          const isPruned = cur.pruned.includes(id);
          const isOnPath = cur.foundPath && cur.foundPath.includes(id);
          const isInL = cur.inList.has(id);
          const isExp = cur.expanded.includes(id);

          let fill = 'var(--bg-surface)';
          let stroke = 'var(--border-strong)';
          let textFill = 'var(--text)';
          let sw = 2;
          let dash = '';

          if (isOnPath) {
            fill = 'var(--success-soft)';
            stroke = 'var(--success)';
            sw = 3;
          } else if (isCur) {
            fill = 'var(--primary)';
            stroke = 'var(--primary-hover)';
            textFill = '#ffffff';
            sw = 3;
          } else if (isPruned) {
            fill = 'var(--danger-soft)';
            stroke = 'var(--danger)';
            dash = '4 3';
            sw = 2.4;
          } else if (isInL) {
            fill = 'var(--primary-soft)';
            stroke = 'var(--primary)';
            sw = 2.4;
          } else if (isExp) {
            fill = 'var(--bg-muted)';
            stroke = 'var(--text-muted)';
          }

          return `
            <g>
              <circle cx="${pos.x}" cy="${pos.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ''} />
              ${isGoal ? `<circle cx="${pos.x}" cy="${pos.y}" r="26" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-dasharray="3 2" />` : ''}
              <text x="${pos.x}" y="${pos.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${textFill}">${id}</text>
              <rect x="${pos.x - 19}" y="${pos.y - 40}" width="38" height="15" rx="5" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1" />
              <text x="${pos.x}" y="${pos.y - 29}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">h=${pos.h}</text>
            </g>
          `;
        })
        .join('');

      const meta = ALGO_META.find((a) => a.id === st.algo);

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng trực tiếp 6 Giải thuật Tìm kiếm trên đồ thị</div>
              <div class="vis-sub">Bấm từng bước để xem danh sách L thay đổi thế nào — phân biệt tận mắt BFS vs DFS, Best-First vs Leo đồi, A* vs Nhánh-Cận</div>
            </div>
            <div class="vis-tabs">
              ${Object.entries(SEARCH_GRAPHS)
                .map(([k, g]) => `<button class="vis-tab ${st.graphKey === k ? 'active' : ''}" data-g="${k}">${esc(g.name)}</button>`)
                .join('')}
            </div>
          </div>

          <div class="vis-tabs" style="margin-bottom:0.65rem;">
            ${ALGO_META.map((a) => `<button class="vis-tab ${st.algo === a.id ? 'active' : ''}" data-algo="${a.id}">${esc(a.name)}</button>`).join('')}
          </div>

          <div class="vis-legend">
            <span class="vis-leg"><i style="background:var(--primary);"></i> Đỉnh đang xét (u)</span>
            <span class="vis-leg"><i style="background:var(--primary-soft);border:1.5px solid var(--primary);"></i> Đang chờ trong L</span>
            <span class="vis-leg"><i style="background:var(--success-soft);border:1.5px solid var(--success);"></i> Đường đi nghiệm / Đích</span>
            <span class="vis-leg"><i style="background:var(--danger-soft);border:1.5px dashed var(--danger);"></i> Cắt cận (f &gt; cost)</span>
            <span class="tag tag-primary" style="margin-left:auto;">${esc(meta.tag)}</span>
          </div>

          <div class="vis-svg-wrap">
            <svg viewBox="0 0 660 290" class="vis-svg" role="img" aria-label="Đồ thị tìm kiếm">
              <defs>
                <marker id="arr-std" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                </marker>
                <marker id="arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" />
                </marker>
              </defs>
              ${svgEdges}
              ${svgNodes}
            </svg>
          </div>

          <div class="vis-controls">
            <div class="row">
              <button class="btn btn-outline btn-sm" data-act="prev" ${st.idx === 0 ? 'disabled' : ''}>← Bước trước</button>
              <button class="btn btn-primary btn-sm" data-act="next" ${st.idx >= trace.length - 1 ? 'disabled' : ''}>Bước sau →</button>
              <button class="btn btn-outline btn-sm" data-act="play">${st.timer ? 'Tạm dừng' : 'Chạy tự động'}</button>
              <button class="btn btn-ghost btn-sm" data-act="reset">Đặt lại</button>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">
              Bước ${st.idx} / ${trace.length - 1}
              ${st.algo === 'bnb' ? ` · Cận cost = ${cur.cost === Infinity ? '+∞' : cur.cost}` : ''}
            </div>
          </div>

          <div class="vis-step-note">
            <div style="font-weight:700;margin-bottom:0.25rem;">Giải thích Bước ${cur.step}:</div>
            <div>${esc(cur.note)}</div>
            <div class="vis-list-row">
              <span style="font-weight:700;font-size:0.82rem;">Danh sách L hiện tại (đầu -> cuối):</span>
              ${
                cur.listSnap.length
                  ? cur.listSnap.map((item, i) => `<span class="tag ${i === 0 ? 'tag-primary' : ''} mono">${esc(item)}</span>`).join('')
                  : '<span class="tag mono">L = [ Rỗng ]</span>'
              }
            </div>
          </div>
        </div>
      `;

      host.querySelectorAll('[data-g]').forEach((b) =>
        b.addEventListener('click', () => {
          stopPlay();
          st.graphKey = b.getAttribute('data-g');
          st.idx = 0;
          draw();
        })
      );
      host.querySelectorAll('[data-algo]').forEach((b) =>
        b.addEventListener('click', () => {
          stopPlay();
          st.algo = b.getAttribute('data-algo');
          st.idx = 0;
          draw();
        })
      );
      host.querySelector('[data-act="prev"]')?.addEventListener('click', () => {
        stopPlay();
        st.idx = Math.max(0, st.idx - 1);
        draw();
      });
      host.querySelector('[data-act="next"]')?.addEventListener('click', () => {
        stopPlay();
        st.idx = Math.min(trace.length - 1, st.idx + 1);
        draw();
      });
      host.querySelector('[data-act="reset"]')?.addEventListener('click', () => {
        stopPlay();
        st.idx = 0;
        draw();
      });
      host.querySelector('[data-act="play"]')?.addEventListener('click', () => {
        if (st.timer) {
          stopPlay();
          draw();
          return;
        }
        if (st.idx >= trace.length - 1) st.idx = 0;
        st.timer = setInterval(() => {
          if (st.idx >= trace.length - 1) {
            stopPlay();
            draw();
            return;
          }
          st.idx++;
          draw();
        }, 1250);
        timers.add(st.timer);
        draw();
      });
    }

    draw();
  }

  // =========================================================================
  // 3. CHƯƠNG 3: ĐỒ THỊ VÀ/HOẶC TƯƠNG TÁC (ttnt-andor-sim)
  // =========================================================================
  function mountAndOrSim(host) {
    // FIT NEU Bài 3 & 4: a -> (R1: d,e,f) OR (R2: d,k) OR (R3: g,h)
    // d -> (R4: b,c); f -> (R5: i) OR (R6: c,g); k -> (R7: e,l) OR (R8: h)
    const st = {
      leaves: { b: true, c: true, e: true, g: true, h: false, i: false, l: false },
    };

    function draw() {
      const L = st.leaves;
      const dOk = L.b && L.c; // R4 (AND)
      const fR5 = L.i;
      const fR6 = L.c && L.g;
      const fOk = fR5 || fR6; // OR
      const kR7 = L.e && L.l;
      const kR8 = L.h;
      const kOk = kR7 || kR8; // OR

      const aR1 = dOk && L.e && fOk;
      const aR2 = dOk && kOk;
      const aR3 = L.g && L.h;
      const aOk = aR1 || aR2 || aR3;

      const nodeStyle = (ok) =>
        ok
          ? 'fill="var(--success-soft)" stroke="var(--success)" stroke-width="2.5"'
          : 'fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="2.2"';

      const leafBtn = (id, x, y) => `
        <g class="vis-click" data-leaf="${id}">
          <circle cx="${x}" cy="${y}" r="20" ${nodeStyle(L[id])} />
          <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">${id}</text>
          <text x="${x}" y="${y + 34}" text-anchor="middle" font-size="10" font-weight="700" fill="${L[id] ? 'var(--success)' : 'var(--danger)'}">${L[id] ? 'GĐ' : 'KGĐ'}</text>
        </g>
      `;

      const midNode = (id, x, y, ok, kind) => `
        <g>
          <circle cx="${x}" cy="${y}" r="21" ${nodeStyle(ok)} />
          <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">${id}</text>
          <text x="${x}" y="${y - 26}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">${kind}</text>
        </g>
      `;

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Đồ thị VÀ/HOẶC tương tác (Bài 3 &amp; 4 FIT NEU)</div>
              <div class="vis-sub">Bấm trực tiếp vào các ĐỈNH LÁ (hàng dưới) để đổi GĐ / KGĐ và xem tính giải được lan truyền ngược lên đỉnh gốc a</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab" data-preset="r146">Cây nghiệm {R1, R4, R6}</button>
              <button class="vis-tab" data-preset="r3">Chỉ bật R3 (g, h)</button>
              <button class="vis-tab" data-preset="fail">Làm gốc a KHÔNG giải được</button>
            </div>
          </div>

          <div class="vis-svg-wrap">
            <svg viewBox="0 0 680 275" class="vis-svg" role="img" aria-label="Đồ thị VÀ HOẶC">
              <!-- Root a -> R1(d,e,f), R2(d,k), R3(g,h) -->
              <!-- R1 box -->
              <line x1="340" y1="54" x2="155" y2="96" stroke="${aR1 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="${aR1 ? 2.6 : 1.6}" />
              <line x1="340" y1="54" x2="340" y2="96" stroke="${aR2 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="${aR2 ? 2.6 : 1.6}" />
              <line x1="340" y1="54" x2="525" y2="96" stroke="${aR3 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="${aR3 ? 2.6 : 1.6}" />

              <!-- R1 edges to d, e, f -->
              <line x1="155" y1="124" x2="90" y2="164" stroke="${aR1 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <line x1="155" y1="124" x2="155" y2="210" stroke="${aR1 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <line x1="155" y1="124" x2="230" y2="164" stroke="${aR1 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <path d="M 127 142 Q 155 154 185 142" fill="none" stroke="var(--primary)" stroke-width="2.2" />

              <!-- R2 edges to d, k -->
              <line x1="340" y1="124" x2="108" y2="170" stroke="${aR2 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.6" stroke-dasharray="4 3" />
              <line x1="340" y1="124" x2="415" y2="164" stroke="${aR2 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <path d="M 314 140 Q 345 150 370 140" fill="none" stroke="var(--primary)" stroke-width="2.2" />

              <!-- R3 edges to g, h -->
              <line x1="525" y1="124" x2="505" y2="210" stroke="${aR3 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <line x1="525" y1="124" x2="585" y2="210" stroke="${aR3 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <path d="M 516 146 Q 535 156 548 144" fill="none" stroke="var(--primary)" stroke-width="2.2" />

              <!-- d -> b, c (AND) -->
              <line x1="90" y1="185" x2="50" y2="216" stroke="${dOk ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <line x1="90" y1="185" x2="112" y2="216" stroke="${dOk ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <path d="M 74 202 Q 90 210 102 202" fill="none" stroke="var(--primary)" stroke-width="2" />

              <!-- f -> i (OR) and c,g (AND) -->
              <line x1="230" y1="185" x2="225" y2="216" stroke="${fR5 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.6" />
              <line x1="230" y1="185" x2="295" y2="216" stroke="${fR6 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.8" />
              <line x1="230" y1="185" x2="128" y2="222" stroke="${fR6 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.5" stroke-dasharray="3 3" />

              <!-- k -> e,l (AND) and h -->
              <line x1="415" y1="185" x2="365" y2="216" stroke="${kR7 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.6" />
              <line x1="415" y1="185" x2="435" y2="216" stroke="${kR7 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.6" />
              <line x1="415" y1="185" x2="565" y2="222" stroke="${kR8 ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="1.5" stroke-dasharray="3 3" />

              <!-- Root & Operator nodes -->
              ${midNode('a', 340, 34, aOk, 'Gốc (HOẶC)')}

              <g>
                <rect x="115" y="96" width="80" height="28" rx="8" ${nodeStyle(aR1)} />
                <text x="155" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R1 (VÀ)</text>
              </g>
              <g>
                <rect x="300" y="96" width="80" height="28" rx="8" ${nodeStyle(aR2)} />
                <text x="340" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R2 (VÀ)</text>
              </g>
              <g>
                <rect x="485" y="96" width="80" height="28" rx="8" ${nodeStyle(aR3)} />
                <text x="525" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R3 (VÀ)</text>
              </g>

              ${midNode('d', 90, 174, dOk, 'VÀ (b,c)')}
              ${midNode('f', 230, 174, fOk, 'HOẶC (i | c∧g)')}
              ${midNode('k', 415, 174, kOk, 'HOẶC (e∧l | h)')}

              <!-- Clickable Leaves -->
              ${leafBtn('b', 50, 232)}
              ${leafBtn('c', 112, 232)}
              ${leafBtn('e', 168, 232)}
              ${leafBtn('i', 230, 232)}
              ${leafBtn('g', 300, 232)}
              ${leafBtn('l', 435, 232)}
              ${leafBtn('h', 585, 232)}
            </svg>
          </div>

          <div class="vis-step-note">
            <div>
              <strong>Kết quả tại gốc a:</strong>
              <span class="tag ${aOk ? 'tag-success' : 'tag-danger'}">${aOk ? 'GIẢI ĐƯỢC (GĐ)' : 'KHÔNG GIẢI ĐƯỢC (KGĐ)'}</span>
            </div>
            <div style="margin-top:0.3rem;font-size:0.86rem;color:var(--text-secondary);">
              d = (b ∧ c) = <strong>${dOk ? 'GĐ' : 'KGĐ'}</strong> ·
              f = (i ∨ (c ∧ g)) = <strong>${fOk ? 'GĐ' : 'KGĐ'}</strong> ·
              k = ((e ∧ l) ∨ h) = <strong>${kOk ? 'GĐ' : 'KGĐ'}</strong> ·
              Nhánh thắng của a: <strong>${[aR1 && 'R1(d,e,f)', aR2 && 'R2(d,k)', aR3 && 'R3(g,h)'].filter(Boolean).join(', ') || 'Không có nhánh nào giải được'}</strong>.
            </div>
          </div>
        </div>
      `;

      host.querySelectorAll('[data-leaf]').forEach((el) =>
        el.addEventListener('click', () => {
          const id = el.getAttribute('data-leaf');
          st.leaves[id] = !st.leaves[id];
          draw();
        })
      );
      host.querySelectorAll('[data-preset]').forEach((b) =>
        b.addEventListener('click', () => {
          const p = b.getAttribute('data-preset');
          if (p === 'r146') st.leaves = { b: true, c: true, e: true, g: true, h: false, i: false, l: false };
          else if (p === 'r3') st.leaves = { b: false, c: false, e: false, g: true, h: true, i: false, l: false };
          else st.leaves = { b: true, c: false, e: true, g: true, h: false, i: false, l: false };
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 4. CHƯƠNG 4: VƯƠNG HẠO & HỢP GIẢI ROBINSON (ttnt-logic-prover)
  // =========================================================================
  const LOGIC_DEMOS = {
    wh_ok: {
      name: 'Vương Hạo · Bài chuẩn FIT NEU (ĐÚNG)',
      desc: 'Chứng minh GT = {a, b}, (a ∧ b) → c, (b ∧ c) → d ⇒ d',
      steps: [
        {
          rule: 'Bước 0 · Thiết lập bài toán',
          lines: [{ text: 'a, b, (a ∧ b) → c, (b ∧ c) → d  ⇒  d', status: 'work' }],
          note: 'Đặt toàn bộ giả thiết ở Vế Trái (VT, ngăn cách dấu phẩy = phép VÀ), đặt kết luận ở Vế Phải (VP, dấu phẩy = phép HOẶC).',
        },
        {
          rule: 'Bước 1 · Khử phép kéo theo (p → q ≡ ¬p ∨ q)',
          lines: [{ text: 'a, b, ¬(a ∧ b) ∨ c, ¬(b ∧ c) ∨ d  ⇒  d', status: 'work' }],
          note: 'Biến đổi mọi dấu → bằng quy tắc p → q ≡ ¬p ∨ q để chỉ còn ¬, ∧, ∨.',
        },
        {
          rule: 'Bước 2 · Tách nhánh dấu ∨ ở VT (mệnh đề thứ 3)',
          lines: [
            { text: 'Nhánh 1: a, b, ¬(a ∧ b), ¬(b ∧ c) ∨ d  ⇒  d', status: 'work' },
            { text: 'Nhánh 2: a, b, c, ¬(b ∧ c) ∨ d  ⇒  d', status: 'work' },
          ],
          note: 'Gặp phép TUYỂN (∨) ở Vế Trái -> PHẢI TÁCH thành 2 nhánh con. Để bài toán đúng thì CẢ 2 nhánh phải đúng!',
        },
        {
          rule: 'Bước 3 · Chuyển vế ¬(a ∧ b) sang VP & Tách nhánh',
          lines: [
            { text: 'Nhánh 1a (tách a∧b ở VP): a, b, ... ⇒ d, a   [VT ∩ VP = {a} ≠ ∅ -> ĐÚNG]', status: 'ok' },
            { text: 'Nhánh 1b (tách a∧b ở VP): a, b, ... ⇒ d, b   [VT ∩ VP = {b} ≠ ∅ -> ĐÚNG]', status: 'ok' },
            { text: 'Nhánh 2: a, b, c, ¬(b ∧ c) ∨ d  ⇒  d', status: 'work' },
          ],
          note: 'Chuyển ¬(a ∧ b) từ VT sang VP bỏ dấu ¬ thành (a ∧ b). Gặp ∧ ở VP -> tách thành 2 nhánh con chứa a và b; cả hai đều trùng với VT nên ĐÚNG!',
        },
        {
          rule: 'Bước 4 · Tách tiếp ¬(b ∧ c) ∨ d ở Nhánh 2 -> HOÀN TẤT',
          lines: [
            { text: 'Nhánh 1a & 1b: Đều ĐÚNG (trùng a, b)', status: 'ok' },
            { text: 'Nhánh 2a (tách b∧c ở VP): a, b, c ⇒ d, b  và  a, b, c ⇒ d, c   [ĐÚNG]', status: 'ok' },
            { text: 'Nhánh 2b: a, b, c, d ⇒ d   [VT ∩ VP = {d} ≠ ∅ -> ĐÚNG]', status: 'ok' },
          ],
          note: 'TẤT CẢ mọi nhánh lá đều có VT ∩ VP ≠ ∅ -> Kết luận {d} được CHỨNG MINH ĐÚNG!',
        },
      ],
    },
    wh_fail: {
      name: 'Vương Hạo · Phản ví dụ (SAI)',
      desc: 'Kiểm tra a ∨ b ⇒ a (Hiểu khi nào kết luận KHÔNG chứng minh được)',
      steps: [
        {
          rule: 'Bước 0 · Thiết lập bài toán',
          lines: [{ text: 'a ∨ b  ⇒  a', status: 'work' }],
          note: 'Giả sử chỉ biết "a đúng HOẶC b đúng", liệu có suy ra chắc chắn "a đúng" không?',
        },
        {
          rule: 'Bước 1 · Gặp ∨ ở VT -> Tách thành 2 nhánh',
          lines: [
            { text: 'Nhánh 1: a ⇒ a   [VT ∩ VP = {a} ≠ ∅ -> ĐÚNG]', status: 'ok' },
            { text: 'Nhánh 2: b ⇒ a   [VT ∩ VP = ∅ -> KHÔNG ĐÚNG!]', status: 'fail' },
          ],
          note: 'Nhánh 1 đúng nhưng Nhánh 2 không còn phép toán nào để tách mà VT ∩ VP = ∅. Vương Hạo yêu cầu MỌI nhánh đều đúng -> Kết luận KHÔNG ĐƯỢC CHỨNG MINH (sai khi a=False, b=True)!',
        },
      ],
    },
    robinson: {
      name: 'Hợp giải Robinson · Phản chứng (FIT NEU)',
      desc: 'Chứng minh GT = {a, b}, a∧b→c, b∧c→d suy ra d bằng cách thêm ¬d tìm mâu thuẫn',
      steps: [
        {
          rule: 'Bước 0 · Đưa GT và PHỦ ĐỊNH KL (¬d) về dạng chuẩn tuyển literal',
          lines: [
            { text: '(1) a    (2) b    (3) ¬a ∨ ¬b ∨ c    (4) ¬b ∨ ¬c ∨ d    (5) ¬d  [Phủ định KL!]', status: 'work' },
          ],
          note: 'Bẫy hay quên nhất của Robinson: PHẢI thêm phủ định của kết luận (¬d) vào tập mệnh đề rồi đi tìm câu rỗng ∅ (mâu thuẫn)!',
        },
        {
          rule: 'Bước 1 · Hợp giải (4) và (5) — Khử cặp đối ngẫu (d, ¬d)',
          lines: [
            { text: '(4) ¬b ∨ ¬c ∨ [d]   +   (5) [¬d]   ==>   (6) ¬b ∨ ¬c', status: 'work' },
          ],
          note: 'Gộp 2 mệnh đề và gạch bỏ cặp đối ngẫu d và ¬d.',
        },
        {
          rule: 'Bước 2 · Hợp giải (6) và (2) — Khử cặp đối ngẫu (b, ¬b)',
          lines: [
            { text: '(6) [¬b] ∨ ¬c   +   (2) [b]   ==>   (7) ¬c', status: 'work' },
          ],
          note: 'Khử b và ¬b, thu gọn còn đúng 1 literal: ¬c.',
        },
        {
          rule: 'Bước 3 · Hợp giải (3) với (7), rồi (1), rồi (2)',
          lines: [
            { text: '(3) ¬a ∨ ¬b ∨ [c]  +  (7) [¬c]  ==>  (8) ¬a ∨ ¬b', status: 'work' },
            { text: '(8) [¬a] ∨ ¬b  +  (1) [a]  ==>  (9) ¬b', status: 'work' },
          ],
          note: 'Tiếp tục khử tuần tự c và a để thu được ¬b.',
        },
        {
          rule: 'Bước 4 · Xuất hiện MÂU THUẪN -> Điều phải chứng minh!',
          lines: [
            { text: '(9) [¬b]   +   (2) [b]   ==>   ∅ (CÂU RỖNG / MÂU THUẪN!)', status: 'ok' },
          ],
          note: 'Giả sử ¬d dẫn tới mâu thuẫn (b và ¬b cùng đúng) -> Giả sử sai -> Vậy kết luận {d} CHẮC CHẮN ĐÚNG!',
        },
      ],
    },
  };

  function mountLogicProver(host) {
    const st = { mode: 'wh_ok', idx: 0 };

    function draw() {
      const demo = LOGIC_DEMOS[st.mode];
      if (st.idx >= demo.steps.length) st.idx = demo.steps.length - 1;
      const cur = demo.steps[st.idx];

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Trình chạy Chứng minh tự động Vương Hạo &amp; Robinson</div>
              <div class="vis-sub">${esc(demo.desc)}</div>
            </div>
            <div class="vis-tabs">
              ${Object.entries(LOGIC_DEMOS)
                .map(([k, v]) => `<button class="vis-tab ${st.mode === k ? 'active' : ''}" data-mode="${k}">${esc(v.name)}</button>`)
                .join('')}
            </div>
          </div>

          <div class="vis-proof-stage">
            <div class="tag tag-primary" style="margin-bottom:0.55rem;">${esc(cur.rule)}</div>
            <div class="stack-sm">
              ${cur.lines
                .map(
                  (ln) => `
                  <div class="vis-proof-line ${ln.status}">
                    <span class="mono">${esc(ln.text)}</span>
                  </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="vis-controls">
            <div class="row">
              <button class="btn btn-outline btn-sm" data-act="prev" ${st.idx === 0 ? 'disabled' : ''}>← Bước trước</button>
              <button class="btn btn-primary btn-sm" data-act="next" ${st.idx >= demo.steps.length - 1 ? 'disabled' : ''}>Bước sau →</button>
              <button class="btn btn-ghost btn-sm" data-act="reset">Về Bước 0</button>
            </div>
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">Bước ${st.idx + 1} / ${demo.steps.length}</span>
          </div>

          <div class="vis-step-note">${esc(cur.note)}</div>
        </div>
      `;

      host.querySelectorAll('[data-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          st.mode = b.getAttribute('data-mode');
          st.idx = 0;
          draw();
        })
      );
      host.querySelector('[data-act="prev"]')?.addEventListener('click', () => {
        st.idx = Math.max(0, st.idx - 1);
        draw();
      });
      host.querySelector('[data-act="next"]')?.addEventListener('click', () => {
        st.idx = Math.min(demo.steps.length - 1, st.idx + 1);
        draw();
      });
      host.querySelector('[data-act="reset"]')?.addEventListener('click', () => {
        st.idx = 0;
        draw();
      });
    }

    draw();
  }

  // =========================================================================
  // 5. CHƯƠNG 5: SUY DIỄN TIẾN / LÙI & HỆ SỐ TIN CẬY CF (ttnt-inference-sim)
  // =========================================================================
  const INF_STEPS = {
    forward: {
      title: 'Suy diễn tiến (Data-Driven · Bài 2 FIT NEU)',
      goal: 'g',
      rules: [
        { id: 'r1', text: 'a -> c' },
        { id: 'r2', text: 'b -> d' },
        { id: 'r3', text: 'c -> e' },
        { id: 'r4', text: 'a ∧ d -> e' },
        { id: 'r5', text: 'b ∧ c -> f' },
        { id: 'r6', text: 'e ∧ f -> g' },
      ],
      steps: [
        { facts: ['a', 'b'], sat: ['r1', 'r2'], fired: null, used: [], note: 'Khởi tạo GT = {a, b}, cần chứng minh g. Kiểm tra các luật có vế trái nằm trong GT -> tập xung đột SAT = {r1, r2}.' },
        { facts: ['a', 'b', 'c'], sat: ['r2', 'r3', 'r5'], fired: 'r1', used: ['r1'], note: 'Bắn r1 (a -> c): bổ sung c vào GT = {a, b, c}. Giờ có thêm r3 và r5 thỏa mãn!' },
        { facts: ['a', 'b', 'c', 'e'], sat: ['r2', 'r5'], fired: 'r3', used: ['r1', 'r3'], note: 'Bắn r3 (c -> e): bổ sung e vào GT = {a, b, c, e} (nếu chọn ưu tiên r2 trước vẫn ra d rồi e, kết quả đều như nhau).' },
        { facts: ['a', 'b', 'c', 'e', 'f'], sat: ['r2', 'r6'], fired: 'r5', used: ['r1', 'r3', 'r5'], note: 'Bắn r5 (b ∧ c -> f): bổ sung f vào GT = {a, b, c, e, f}. Lúc này cả e và f đều có -> r6 sẵn sàng!' },
        { facts: ['a', 'b', 'c', 'e', 'f', 'g'], sat: [], fired: 'r6', used: ['r1', 'r3', 'r5', 'r6'], note: 'Bắn r6 (e ∧ f -> g): thu được g ∈ GT -> DỪNG! Đã chứng minh {g} thành công bằng tối thiểu 4 luật (r1, r3, r5, r6).' },
      ],
    },
    backward: {
      title: 'Suy diễn lùi (Goal-Driven · Bài 3 FIT NEU)',
      goal: 's',
      rules: [
        { id: 'r1', text: 't -> q' },
        { id: 'r2', text: 'q ∧ r -> s' },
      ],
      steps: [
        { facts: ['t', 'r'], goals: ['s'], proven: [], fired: null, note: 'Xuất phát từ ĐÍCH cần chứng minh {s} với GT = {t, r}. Kiểm tra s có trong GT chưa -> Chưa có.' },
        { facts: ['t', 'r'], goals: ['q', 'r'], proven: [], fired: 'r2', note: 'Tìm luật có vế phải là s -> khớp r2 (q ∧ r -> s). Quy bài toán về 2 đích con: cần chứng minh cả q VÀ r.' },
        { facts: ['t', 'r'], goals: ['q'], proven: ['r'], fired: 'r2', note: 'Kiểm tra đích con r: thấy r ∈ GT = {t, r} -> r ĐÚNG ngay! Chỉ còn phải chứng minh đích con q.' },
        { facts: ['t', 'r'], goals: ['t'], proven: ['r'], fired: 'r1', note: 'Tìm luật có vế phải là q -> khớp r1 (t -> q). Quy đích con q về đích con t.' },
        { facts: ['t', 'r'], goals: [], proven: ['t', 'q', 'r', 's'], fired: 'r1', note: 'Thấy t ∈ GT -> t ĐÚNG -> suy ngược lên q ĐÚNG -> cả q và r đều ĐÚNG -> Đích gốc {s} ĐƯỢC CHỨNG MINH!' },
      ],
    },
  };

  function mountInferenceSim(host) {
    const st = { mode: 'forward', idx: 0, mb: 0.85, md: 0.25 };

    function draw() {
      const m = INF_STEPS[st.mode];
      if (st.idx >= m.steps.length) st.idx = m.steps.length - 1;
      const cur = m.steps[st.idx];
      const cf = st.mb - st.md;
      const cfPct = ((cf + 1) / 2) * 100;
      const cfLabel =
        cf > 0.6 ? 'Tin tưởng mạnh vào giả thuyết' : cf > 0.1 ? 'Nghiêng về tin giả thuyết' : cf < -0.6 ? 'Bác bỏ mạnh giả thuyết' : cf < -0.1 ? 'Nghiêng về bác bỏ' : 'Chưa đủ bằng chứng kết luận';

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng Suy diễn Tiến / Lùi &amp; Hệ số tin cậy CF</div>
              <div class="vis-sub">${esc(m.title)}</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.mode === 'forward' ? 'active' : ''}" data-mode="forward">Suy diễn tiến (GT → KL)</button>
              <button class="vis-tab ${st.mode === 'backward' ? 'active' : ''}" data-mode="backward">Suy diễn lùi (KL → GT)</button>
            </div>
          </div>

          <div class="vis-inf-grid">
            <div class="vis-panel">
              <div class="vis-panel-lbl">Tập luật sản xuất (R)</div>
              <div class="stack-sm">
                ${m.rules
                  .map((r) => {
                    const isFired = cur.fired === r.id;
                    const isUsed = cur.used && cur.used.includes(r.id);
                    const isSat = cur.sat && cur.sat.includes(r.id);
                    let cls = 'vis-rule';
                    if (isFired) cls += ' fired';
                    else if (isUsed) cls += ' used';
                    else if (isSat) cls += ' sat';
                    return `<div class="${cls} mono"><strong>${r.id}:</strong> ${esc(r.text)} ${isFired ? '<span class="tag tag-primary">Đang dùng</span>' : isSat ? '<span class="tag">Khớp SAT</span>' : ''}</div>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="vis-panel">
              <div class="vis-panel-lbl">Bộ nhớ sự kiện (GT) ${st.mode === 'backward' ? '&amp; Ngăn xếp mục tiêu' : ''}</div>
              <div class="row" style="margin-bottom:0.55rem;">
                <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">GT:</span>
                ${cur.facts.map((f) => `<span class="tag ${f === m.goal ? 'tag-success' : 'tag-primary'} mono">${esc(f)}</span>`).join('')}
              </div>
              ${
                st.mode === 'backward'
                  ? `<div class="row" style="margin-bottom:0.55rem;">
                       <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">Đích còn cần chứng minh:</span>
                       ${cur.goals.length ? cur.goals.map((g) => `<span class="tag tag-warning mono">${esc(g)}</span>`).join('') : '<span class="tag tag-success">Rỗng (Hoàn tất!)</span>'}
                     </div>
                     <div class="row">
                       <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">Đã chứng minh:</span>
                       ${cur.proven.length ? cur.proven.map((p) => `<span class="tag tag-success mono">${esc(p)}</span>`).join('') : '<span class="tag">Chưa có</span>'}
                     </div>`
                  : `<div class="row">
                       <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">Đích cần tới:</span>
                       <span class="tag ${cur.facts.includes(m.goal) ? 'tag-success' : 'tag-warning'} mono">${esc(m.goal)} ${cur.facts.includes(m.goal) ? '(ĐÃ ĐẠT!)' : '(chưa có)'}</span>
                     </div>`
              }
            </div>
          </div>

          <div class="vis-controls">
            <div class="row">
              <button class="btn btn-outline btn-sm" data-act="prev" ${st.idx === 0 ? 'disabled' : ''}>← Bước trước</button>
              <button class="btn btn-primary btn-sm" data-act="next" ${st.idx >= m.steps.length - 1 ? 'disabled' : ''}>Bước sau →</button>
              <button class="btn btn-ghost btn-sm" data-act="reset">Đặt lại</button>
            </div>
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">Bước ${st.idx + 1} / ${m.steps.length}</span>
          </div>

          <div class="vis-step-note">${esc(cur.note)}</div>

          <div class="vis-divider"></div>
          <div style="font-size:0.85rem;font-weight:700;margin-bottom:0.45rem;">Thử kéo công thức Hệ số tin cậy: CF(h, e) = MB(h, e) − MD(h, e) ∈ [-1; 1]</div>
          <div class="vis-slider-grid">
            <label class="vis-slider-item">
              <span>Độ tin cậy MB = <strong class="mono">${st.mb.toFixed(2)}</strong></span>
              <input type="range" min="0" max="1" step="0.05" value="${st.mb}" data-cf="mb" />
            </label>
            <label class="vis-slider-item">
              <span>Độ không tin cậy MD = <strong class="mono">${st.md.toFixed(2)}</strong></span>
              <input type="range" min="0" max="1" step="0.05" value="${st.md}" data-cf="md" />
            </label>
          </div>
          <div class="vis-cf-bar-wrap">
            <div class="row-between" style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.25rem;">
              <span>-1.0 (Bác bỏ)</span>
              <strong style="color:var(--text);font-size:0.88rem;">CF = ${st.mb.toFixed(2)} − ${st.md.toFixed(2)} = <span class="mono" style="color:var(--primary);">${cf >= 0 ? '+' : ''}${cf.toFixed(2)}</span> (${cfLabel})</strong>
              <span>+1.0 (Tin hoàn toàn)</span>
            </div>
            <div class="vis-cf-track">
              <div class="vis-cf-mid"></div>
              <div class="vis-cf-dot" style="left:${cfPct.toFixed(1)}%;"></div>
            </div>
          </div>
        </div>
      `;

      host.querySelectorAll('[data-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          st.mode = b.getAttribute('data-mode');
          st.idx = 0;
          draw();
        })
      );
      host.querySelector('[data-act="prev"]')?.addEventListener('click', () => {
        st.idx = Math.max(0, st.idx - 1);
        draw();
      });
      host.querySelector('[data-act="next"]')?.addEventListener('click', () => {
        st.idx = Math.min(m.steps.length - 1, st.idx + 1);
        draw();
      });
      host.querySelector('[data-act="reset"]')?.addEventListener('click', () => {
        st.idx = 0;
        draw();
      });
      host.querySelectorAll('[data-cf]').forEach((inp) =>
        inp.addEventListener('input', () => {
          st[inp.getAttribute('data-cf')] = parseFloat(inp.value);
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 6. CHƯƠNG 6A: MÔ PHỎNG 1 NƠ-RON NHÂN TẠO & RÀO PHÂN TÁCH TUYẾN TÍNH (ttnt-ann-sim)
  // =========================================================================
  const ANN_PRESETS = {
    AND: { w1: 1, w2: 1, theta: 1.5, target: [0, 0, 0, 1], desc: 'AND: chỉ ra 1 khi cả x1=1 và x2=1 (Net = 2 >= 1.5).' },
    OR: { w1: 1, w2: 1, theta: 0.5, target: [0, 1, 1, 1], desc: 'OR: ra 1 khi ít nhất một đầu vào = 1 (Net >= 1 >= 0.5).' },
    NOT: { w1: -1, w2: 0, theta: -0.5, target: [1, 1, 0, 0], desc: 'NOT (theo x1, bỏ qua x2 vì w2=0): x1=0 -> Net=0>=-0.5 (ra 1); x1=1 -> Net=-1<-0.5 (ra 0).' },
    XOR: { w1: 1, w2: 1, theta: 0.5, target: [0, 1, 1, 0], desc: 'Bẫy kinh điển XOR: kéo w1, w2, θ cỡ nào cũng KHÔNG vẽ nổi 1 đường thẳng tách 2 điểm (0,1),(1,0) khỏi (0,0),(1,1) -> Perceptron 1 lớp bất lực, cần mạng nhiều lớp (BPNN)!' },
  };

  function mountAnnSim(host) {
    const st = { preset: 'AND', x1: 1, x2: 1, w1: 1, w2: 1, theta: 1.5 };

    function draw() {
      const net = st.w1 * st.x1 + st.w2 * st.x2;
      const out = net >= st.theta ? 1 : 0;
      const pr = ANN_PRESETS[st.preset];
      const combos = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ];

      // 2D decision boundary w1*x1 + w2*x2 = theta on [0..1]x[0..1] mapped to SVG (40..170, 165..35)
      const mapX = (x) => 45 + x * 120;
      const mapY = (y) => 165 - y * 120;
      let lineSVG = '';
      if (Math.abs(st.w2) > 0.05) {
        const yAt0 = (st.theta - st.w1 * -0.25) / st.w2;
        const yAt1 = (st.theta - st.w1 * 1.25) / st.w2;
        lineSVG = `<line x1="${mapX(-0.25)}" y1="${mapY(yAt0).toFixed(1)}" x2="${mapX(1.25)}" y2="${mapY(yAt1).toFixed(1)}" stroke="var(--primary)" stroke-width="2.5" stroke-dasharray="5 3" />`;
      } else if (Math.abs(st.w1) > 0.05) {
        const xv = st.theta / st.w1;
        lineSVG = `<line x1="${mapX(xv).toFixed(1)}" y1="20" x2="${mapX(xv).toFixed(1)}" y2="180" stroke="var(--primary)" stroke-width="2.5" stroke-dasharray="5 3" />`;
      }

      let matchCount = 0;
      const rowsHTML = combos
        .map(([a, b], idx) => {
          const n = st.w1 * a + st.w2 * b;
          const o = n >= st.theta ? 1 : 0;
          const tgt = pr.target[idx];
          const ok = o === tgt;
          if (ok) matchCount++;
          const active = a === st.x1 && b === st.x2;
          return `<tr style="${active ? 'background:var(--primary-soft);' : ''}">
            <td class="mono">${a}</td>
            <td class="mono">${b}</td>
            <td class="mono">${n.toFixed(1)}</td>
            <td class="mono"><strong>${o}</strong></td>
            <td class="mono">${tgt} ${ok ? '✓' : '✗'}</td>
          </tr>`;
        })
        .join('');

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng Nơ-ron nhân tạo &amp; Rào phân tách tuyến tính</div>
              <div class="vis-sub">Bấm đổi đầu vào x1, x2 hoặc kéo trọng số w1, w2, ngưỡng θ để hiểu bản chất AND / OR / NOT và vì sao Perceptron 1 lớp không học được XOR</div>
            </div>
            <div class="vis-tabs">
              ${Object.keys(ANN_PRESETS)
                .map((k) => `<button class="vis-tab ${st.preset === k ? 'active' : ''}" data-pre="${k}">Cổng ${k}</button>`)
                .join('')}
            </div>
          </div>

          <div class="vis-dual-grid">
            <div class="vis-svg-wrap">
              <svg viewBox="0 0 360 205" class="vis-svg" role="img" aria-label="Sơ đồ 1 Nơ-ron nhân tạo">
                <defs>
                  <marker id="arr-ann" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" />
                  </marker>
                </defs>
                <!-- Inputs clickable -->
                <g class="vis-click" data-toggle="x1">
                  <circle cx="48" cy="58" r="22" fill="${st.x1 ? 'var(--primary)' : 'var(--bg-muted)'}" stroke="var(--primary)" stroke-width="2" />
                  <text x="48" y="55" text-anchor="middle" font-size="10" fill="${st.x1 ? '#fff' : 'var(--text-muted)'}">x1</text>
                  <text x="48" y="69" text-anchor="middle" font-size="14" font-weight="800" fill="${st.x1 ? '#fff' : 'var(--text)'}">${st.x1}</text>
                </g>
                <g class="vis-click" data-toggle="x2">
                  <circle cx="48" cy="146" r="22" fill="${st.x2 ? 'var(--primary)' : 'var(--bg-muted)'}" stroke="var(--primary)" stroke-width="2" />
                  <text x="48" y="143" text-anchor="middle" font-size="10" fill="${st.x2 ? '#fff' : 'var(--text-muted)'}">x2</text>
                  <text x="48" y="157" text-anchor="middle" font-size="14" font-weight="800" fill="${st.x2 ? '#fff' : 'var(--text)'}">${st.x2}</text>
                </g>

                <!-- Weights -->
                <line x1="70" y1="64" x2="144" y2="95" stroke="var(--primary)" stroke-width="2.2" marker-end="url(#arr-ann)" />
                <text x="108" y="70" text-anchor="middle" class="vis-edge-lbl mono">w1=${st.w1.toFixed(1)}</text>

                <line x1="70" y1="140" x2="144" y2="110" stroke="var(--primary)" stroke-width="2.2" marker-end="url(#arr-ann)" />
                <text x="108" y="142" text-anchor="middle" class="vis-edge-lbl mono">w2=${st.w2.toFixed(1)}</text>

                <!-- Neuron Soma -->
                <circle cx="182" cy="102" r="36" fill="var(--bg-surface)" stroke="var(--primary)" stroke-width="2.5" />
                <text x="182" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">Net = ${net.toFixed(1)}</text>
                <text x="182" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary)">θ = ${st.theta.toFixed(1)}</text>

                <!-- Output -->
                <line x1="218" y1="102" x2="274" y2="102" stroke="${out ? 'var(--success)' : 'var(--text-muted)'}" stroke-width="2.4" marker-end="url(#arr-ann)" />
                <text x="246" y="92" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${net >= st.theta ? 'Net ≥ θ' : 'Net < θ'}</text>

                <rect x="280" y="76" width="66" height="52" rx="12" fill="${out ? 'var(--success-soft)' : 'var(--bg-muted)'}" stroke="${out ? 'var(--success)' : 'var(--border-strong)'}" stroke-width="2.5" />
                <text x="313" y="97" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">out</text>
                <text x="313" y="116" text-anchor="middle" font-size="18" font-weight="800" fill="${out ? 'var(--success)' : 'var(--text)'}">${out}</text>
              </svg>
            </div>

            <div class="vis-svg-wrap">
              <svg viewBox="0 0 215 205" class="vis-svg" role="img" aria-label="Mặt phẳng phân tách tuyến tính">
                <clipPath id="ann-clip"><rect x="20" y="15" width="180" height="175" /></clipPath>
                <line x1="45" y1="165" x2="188" y2="165" stroke="var(--border-strong)" stroke-width="1.5" />
                <line x1="45" y1="165" x2="45" y2="22" stroke="var(--border-strong)" stroke-width="1.5" />
                <text x="188" y="182" text-anchor="end" font-size="10.5" fill="var(--text-muted)">x1</text>
                <text x="34" y="26" text-anchor="end" font-size="10.5" fill="var(--text-muted)">x2</text>
                <g clip-path="url(#ann-clip)">${lineSVG}</g>
                ${combos
                  .map(([a, b], idx) => {
                    const cx = mapX(a);
                    const cy = mapY(b);
                    const tgt = pr.target[idx];
                    return `
                      <circle cx="${cx}" cy="${cy}" r="10" fill="${tgt ? 'var(--success-soft)' : 'var(--bg-surface)'}" stroke="${tgt ? 'var(--success)' : 'var(--danger)'}" stroke-width="2.5" />
                      <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">${tgt}</text>
                      <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="9" fill="var(--text-muted)">(${a},${b})</text>
                    `;
                  })
                  .join('')}
              </svg>
            </div>
          </div>

          <div class="vis-slider-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
            <label class="vis-slider-item">
              <span>Trọng số w1 = <strong class="mono">${st.w1.toFixed(1)}</strong></span>
              <input type="range" min="-2" max="2" step="0.5" value="${st.w1}" data-p="w1" />
            </label>
            <label class="vis-slider-item">
              <span>Trọng số w2 = <strong class="mono">${st.w2.toFixed(1)}</strong></span>
              <input type="range" min="-2" max="2" step="0.5" value="${st.w2}" data-p="w2" />
            </label>
            <label class="vis-slider-item">
              <span>Ngưỡng θ = <strong class="mono">${st.theta.toFixed(1)}</strong></span>
              <input type="range" min="-1.5" max="2.5" step="0.5" value="${st.theta}" data-p="theta" />
            </label>
          </div>

          <div class="kb-table-wrap" style="margin-top:0.55rem;">
            <table class="kb-table">
              <thead><tr><th>x1</th><th>x2</th><th>Net = w1·x1 + w2·x2</th><th>Đầu ra nơ-ron (out)</th><th>Mục tiêu ${st.preset} (${matchCount}/4 đúng)</th></tr></thead>
              <tbody>${rowsHTML}</tbody>
            </table>
          </div>

          <div class="vis-step-note" style="margin-top:0.55rem;">${esc(pr.desc)}</div>
        </div>
      `;

      host.querySelectorAll('[data-pre]').forEach((b) =>
        b.addEventListener('click', () => {
          const k = b.getAttribute('data-pre');
          const p = ANN_PRESETS[k];
          st.preset = k;
          st.w1 = p.w1;
          st.w2 = p.w2;
          st.theta = p.theta;
          draw();
        })
      );
      host.querySelectorAll('[data-toggle]').forEach((el) =>
        el.addEventListener('click', () => {
          const k = el.getAttribute('data-toggle');
          st[k] = st[k] ? 0 : 1;
          draw();
        })
      );
      host.querySelectorAll('[data-p]').forEach((inp) =>
        inp.addEventListener('input', () => {
          st[inp.getAttribute('data-p')] = parseFloat(inp.value);
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 7. CHƯƠNG 6B: PHÒNG THÍ NGHIỆM TẬP MỜ & CHỈ SỐ MỜ (ttnt-fuzzy-sim)
  // =========================================================================
  function mountFuzzySim(host) {
    const st = {
      tab: 'index', // index | ops
      mu: [0.3, 0.9, 0.7, 0.4], // Chính xác Slide p.177 & Bài 2 FIT NEU!
      alpha: 0.5,
      opA: 0.6,
      opB: 0.5,
    };

    function draw() {
      const n = st.mu.length;
      const crisp = st.mu.map((v) => (v >= 0.5 ? 1 : 0));
      const diffs = st.mu.map((v, i) => Math.abs(v - crisp[i]));
      const dHamming = diffs.reduce((a, b) => a + b, 0);
      const nuHamming = (2 / n) * dHamming;
      const sqSum = diffs.reduce((a, b) => a + b * b, 0);
      const eEuclid = Math.sqrt(sqSum);
      const etaEuclid = (2 / Math.sqrt(n)) * eEuclid;
      const alphaCut = st.mu.map((v, i) => (v >= st.alpha ? `x${i + 1}` : null)).filter(Boolean);
      const support = st.mu.map((v, i) => (v > 0 ? `x${i + 1}` : null)).filter(Boolean);

      const barY = (v) => 170 - v * 135;

      const indexTabHTML = `
        <div class="vis-tabs" style="margin-bottom:0.55rem;">
          <button class="vis-tab" data-fpre="slide">Bài mẫu Slide p.177 (0.3, 0.9, 0.7, 0.4)</button>
          <button class="vis-tab" data-fpre="crisp">Tập rõ (0, 1, 1, 0 -> ν=0)</button>
          <button class="vis-tab" data-fpre="maxfuzzy">Mờ tối đa (0.5, 0.5, 0.5, 0.5 -> ν=1)</button>
        </div>

        <div class="vis-svg-wrap">
          <svg viewBox="0 0 600 205" class="vis-svg" role="img" aria-label="Biểu đồ Tập mờ và Tập mức alpha">
            <!-- Axes -->
            <line x1="48" y1="170" x2="565" y2="170" stroke="var(--border-strong)" stroke-width="1.6" />
            <line x1="48" y1="170" x2="48" y2="25" stroke="var(--border-strong)" stroke-width="1.6" />
            <text x="40" y="38" text-anchor="end" font-size="10" fill="var(--text-muted)">1.0</text>
            <text x="40" y="106" text-anchor="end" font-size="10" fill="var(--text-muted)">0.5</text>
            <text x="40" y="173" text-anchor="end" font-size="10" fill="var(--text-muted)">0.0</text>

            <!-- 0.5 crisp boundary -->
            <line x1="48" y1="${barY(0.5)}" x2="565" y2="${barY(0.5)}" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4 4" />
            <text x="562" y="${barY(0.5) - 4}" text-anchor="end" font-size="9.5" fill="var(--text-muted)">Ngưỡng 0.5 (tạo A_rõ)</text>

            <!-- Bars -->
            ${st.mu
              .map((v, i) => {
                const bx = 92 + i * 118;
                const y = barY(v);
                const h = 170 - y;
                const inAlpha = v >= st.alpha;
                return `
                  <rect x="${bx}" y="${y.toFixed(1)}" width="58" height="${h.toFixed(1)}" rx="6"
                    fill="${inAlpha ? 'var(--primary)' : 'var(--primary-soft)'}" stroke="var(--primary)" stroke-width="1.8" />
                  <text x="${bx + 29}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">${v.toFixed(1)}</text>
                  <text x="${bx + 29}" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">x${i + 1}</text>
                  <text x="${bx + 29}" y="199" text-anchor="middle" font-size="10" font-weight="700" fill="${crisp[i] ? 'var(--success)' : 'var(--text-muted)'}">A_rõ=${crisp[i]}</text>
                `;
              })
              .join('')}

            <!-- Alpha line -->
            <line x1="48" y1="${barY(st.alpha).toFixed(1)}" x2="565" y2="${barY(st.alpha).toFixed(1)}" stroke="var(--success)" stroke-width="2.2" />
            <rect x="478" y="${(barY(st.alpha) - 18).toFixed(1)}" width="84" height="16" rx="5" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1" />
            <text x="520" y="${(barY(st.alpha) - 7).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--success)">α = ${st.alpha.toFixed(1)}</text>
          </svg>
        </div>

        <div class="vis-slider-grid" style="grid-template-columns:repeat(auto-fit,minmax(125px,1fr));">
          ${st.mu
            .map(
              (v, i) => `
            <label class="vis-slider-item">
              <span>μ(x${i + 1}) = <strong class="mono">${v.toFixed(1)}</strong></span>
              <input type="range" min="0" max="1" step="0.1" value="${v}" data-mu="${i}" />
            </label>`
            )
            .join('')}
          <label class="vis-slider-item">
            <span style="color:var(--success);">Mức cắt α = <strong class="mono">${st.alpha.toFixed(1)}</strong></span>
            <input type="range" min="0" max="1" step="0.1" value="${st.alpha}" data-alpha="1" />
          </label>
        </div>

        <div class="vis-step-note" style="margin-top:0.65rem;">
          <div class="mono" style="font-size:0.84rem;line-height:1.7;">
            <div><strong>1. Tập rõ gần nhất (μ ≥ 0.5 -&gt; 1):</strong> A_rõ = (${crisp.join(', ')})</div>
            <div><strong>2. Tập mức α (μ ≥ ${st.alpha.toFixed(1)}):</strong> A_${st.alpha.toFixed(1)} = {${alphaCut.join(', ') || '∅'}} · <strong>Giá (μ &gt; 0):</strong> {${support.join(', ') || '∅'}}</div>
            <div><strong>3. Hamming:</strong> d = ${diffs.map((x) => x.toFixed(1)).join(' + ')} = <strong>${dHamming.toFixed(2)}</strong>  ⇒  <strong>ν(A) = (2/${n})·${dHamming.toFixed(2)} = ${nuHamming.toFixed(2)}</strong></div>
            <div><strong>4. Ơclít:</strong> e = √(${diffs.map((x) => `${x.toFixed(1)}²`).join(' + ')}) = √${sqSum.toFixed(2)} ≈ <strong>${eEuclid.toFixed(4)}</strong>  ⇒  <strong>η(A) = (2/√${n})·e ≈ ${etaEuclid.toFixed(2)}</strong></div>
          </div>
        </div>
      `;

      const a = st.opA;
      const b = st.opB;
      const notA = 1 - a;
      const unionAB = Math.max(a, b);
      const interAB = Math.min(a, b);
      const algSum = a + b - a * b;
      const algProd = a * b;
      const aUnionNotA = Math.max(a, notA);
      const aInterNotA = Math.min(a, notA);

      const opsTabHTML = `
        <div class="vis-slider-grid">
          <label class="vis-slider-item">
            <span>Độ thuộc μ_A(x) = <strong class="mono">${a.toFixed(2)}</strong></span>
            <input type="range" min="0" max="1" step="0.05" value="${a}" data-op="opA" />
          </label>
          <label class="vis-slider-item">
            <span>Độ thuộc μ_B(x) = <strong class="mono">${b.toFixed(2)}</strong></span>
            <input type="range" min="0" max="1" step="0.05" value="${b}" data-op="opB" />
          </label>
        </div>

        <div class="kb-table-wrap" style="margin-top:0.6rem;">
          <table class="kb-table">
            <thead><tr><th>Phép toán tập mờ</th><th>Công thức</th><th>Giá trị tính được</th></tr></thead>
            <tbody>
              <tr><td>Hợp (A ∪ B)</td><td class="mono">max(μ_A, μ_B)</td><td class="mono"><strong>${unionAB.toFixed(2)}</strong></td></tr>
              <tr><td>Giao (A ∩ B)</td><td class="mono">min(μ_A, μ_B)</td><td class="mono"><strong>${interAB.toFixed(2)}</strong></td></tr>
              <tr><td>Phần bù (Ā)</td><td class="mono">1 − μ_A</td><td class="mono"><strong>${notA.toFixed(2)}</strong></td></tr>
              <tr><td>Tổng đại số (A ⊕ B)</td><td class="mono">μ_A + μ_B − μ_A·μ_B</td><td class="mono"><strong>${algSum.toFixed(3)}</strong></td></tr>
              <tr><td>Tích đại số (A · B)</td><td class="mono">μ_A · μ_B</td><td class="mono"><strong>${algProd.toFixed(3)}</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div class="vis-step-note" style="margin-top:0.55rem;">
          <strong>Kiểm chứng điểm khác biệt kinh điển so với tập rõ:</strong>
          Với μ_A = <span class="mono">${a.toFixed(2)}</span> và μ_Ā = <span class="mono">${notA.toFixed(2)}</span>:
          <span class="mono">A ∪ Ā = max(${a.toFixed(2)}, ${notA.toFixed(2)}) = ${aUnionNotA.toFixed(2)} ${aUnionNotA < 1 ? '≠ 1 (≠ U!)' : '= 1'}</span> ·
          <span class="mono">A ∩ Ā = min(${a.toFixed(2)}, ${notA.toFixed(2)}) = ${aInterNotA.toFixed(2)} ${aInterNotA > 0 ? '≠ 0 (≠ ∅!)' : '= 0'}</span>.
        </div>
      `;

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Phòng thí nghiệm Tập mờ, Tập mức α &amp; Chỉ số mờ</div>
              <div class="vis-sub">Kéo thanh trượt để kiểm chứng tức thì công thức Hamming (ν), Ơclít (η), Tập mức α và Đại số tập mờ</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'index' ? 'active' : ''}" data-ftab="index">Chỉ số mờ &amp; Tập mức α</button>
              <button class="vis-tab ${st.tab === 'ops' ? 'active' : ''}" data-ftab="ops">Phép toán 2 tập mờ</button>
            </div>
          </div>
          ${st.tab === 'index' ? indexTabHTML : opsTabHTML}
        </div>
      `;

      host.querySelectorAll('[data-ftab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-ftab');
          draw();
        })
      );
      host.querySelectorAll('[data-fpre]').forEach((b) =>
        b.addEventListener('click', () => {
          const k = b.getAttribute('data-fpre');
          if (k === 'slide') st.mu = [0.3, 0.9, 0.7, 0.4];
          else if (k === 'crisp') st.mu = [0, 1, 1, 0];
          else st.mu = [0.5, 0.5, 0.5, 0.5];
          draw();
        })
      );
      host.querySelectorAll('[data-mu]').forEach((inp) =>
        inp.addEventListener('input', () => {
          st.mu[Number(inp.getAttribute('data-mu'))] = parseFloat(inp.value);
          draw();
        })
      );
      host.querySelector('[data-alpha]')?.addEventListener('input', (e) => {
        st.alpha = parseFloat(e.target.value);
        draw();
      });
      host.querySelectorAll('[data-op]').forEach((inp) =>
        inp.addEventListener('input', () => {
          st[inp.getAttribute('data-op')] = parseFloat(inp.value);
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 8. TIKT1129 CHƯƠNG 1 — KHỐI LẬP PHƯƠNG 3 CHIỀU & MÔ HÌNH TMĐT
  // =========================================================================
  const TMDT_STAGES = [
    {
      id: 'i-com',
      code: 'Giai đoạn 1 · i-Commerce',
      name: 'TMĐT Thông tin (Information)',
      desc: 'Doanh nghiệp chỉ mới đưa thông tin giới thiệu sản phẩm, bảng giá, địa chỉ liên hệ lên website tĩnh. Chưa có đặt hàng hay thanh toán trực tuyến.',
      ex: 'Website giới thiệu công ty, danh mục sản phẩm trực tuyến, gửi báo giá qua email.',
    },
    {
      id: 't-com',
      code: 'Giai đoạn 2 · t-Commerce',
      name: 'TMĐT Giao dịch (Transaction)',
      desc: 'Cho phép mua bán, đặt hàng, ký hợp đồng điện tử và thanh toán trực tuyến qua Internet (giỏ hàng, cổng thanh toán, vận đơn tự động).',
      ex: 'Shopee, Tiki, Amazon, đặt vé máy bay Vietnam Airlines thanh toán thẻ/QR.',
    },
    {
      id: 'c-biz',
      code: 'Giai đoạn 3 · c-Business',
      name: 'Kinh doanh Cộng tác (Collaboration)',
      desc: 'Mức cao nhất: tích hợp sâu TMĐT vào toàn bộ quy trình nội bộ và đối tác (ERP, SCM, CRM, EDI) để cùng thiết kế, dự báo, quản lý tồn kho theo thời gian thực.',
      ex: 'Hệ thống chuỗi cung ứng Dell/Walmart kết nối trực tiếp nhà cung cấp, sàn B2B tích hợp ERP.',
    },
  ];

  const TMDT_ACTORS = [
    { id: 'B2B', label: 'B2B (DN ↔ DN)', share: 'Chiếm ~80–85% tổng giá trị TMĐT', desc: 'Giao dịch khối lượng lớn, định kỳ, thường dùng EDI, sàn giao dịch B2B hoặc mua sắm điện tử (e-Procurement).', ex: 'Alibaba.com, Covisint, Intel cung cấp chip cho Dell.' },
    { id: 'B2C', label: 'B2C (DN → NTD)', share: 'Phổ biến nhất về số lượng người dùng', desc: 'Doanh nghiệp bán lẻ hàng hóa/dịch vụ trực tiếp cho cá nhân tiêu dùng cuối cùng qua cửa hàng trực tuyến.', ex: 'Amazon, Tiki, Thegioididong.com, Netflix.' },
    { id: 'C2C', label: 'C2C (NTD ↔ NTD)', share: 'Đấu giá & rao vặt cá nhân', desc: 'Người tiêu dùng mua bán, trao đổi trực tiếp với nhau thông qua nền tảng trung gian thu phí hoa hồng/đăng tin.', ex: 'eBay, Chợ Tốt, Facebook Marketplace, Vinted.' },
    { id: 'G2C', label: 'G2C (CP ↔ Công dân)', share: 'Chính phủ điện tử (NĐ 43/2011)', desc: 'Cơ quan nhà nước cung cấp dịch vụ công trực tuyến (mức độ 1 → 4) cho người dân: khai sinh, hộ chiếu, nộp phạt, bảo hiểm.', ex: 'Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn).' },
    { id: 'G2B', label: 'G2B (CP ↔ DN)', share: 'Đấu thầu công & Thuế điện tử', desc: 'Cơ quan nhà nước giao dịch với doanh nghiệp: kê khai nộp thuế điện tử, hải quan điện tử (VNACCS), đấu thầu mua sắm công.', ex: 'Thuedientu.gdt.gov.vn, Muasamcong.mpi.gov.vn.' },
    { id: 'C2B', label: 'C2B (NTD → DN)', share: 'Đấu giá ngược / Đặt giá', desc: 'Cá nhân chủ động đưa ra mức giá hoặc yêu cầu dịch vụ để các doanh nghiệp cạnh tranh đáp ứng; hoặc cá nhân bán sản phẩm số cho DN.', ex: 'Priceline (đặt giá phòng/vé), Freelancer, Shutterstock.' },
  ];

  function mountTmdtModelsSim(host) {
    const st = { tab: 'cube', prod: true, proc: true, agent: false, stage: 't-com', actor: 'B2B' };

    function draw() {
      const count = (st.prod ? 1 : 0) + (st.proc ? 1 : 0) + (st.agent ? 1 : 0);
      let ecType = 'Thương mại truyền thống (Traditional Commerce)';
      let orgType = 'Brick-and-mortar (Doanh nghiệp truyền thống hoàn toàn)';
      let badgeCls = 'tag';
      let exText = 'Khách đến cửa hàng sách vật lý, chọn sách giấy, trả tiền mặt và tự cầm về (0/3 chiều số hóa).';
      if (count === 3) {
        ecType = 'TMĐT thuần túy (Pure E-Commerce)';
        orgType = 'Ảo hoàn toàn (Pure-play / Virtual Organization)';
        badgeCls = 'tag tag-success';
        exText = 'Mua phần mềm, ebook, khóa học hoặc nhạc số: đặt hàng, thanh toán và tải về 100% qua mạng (3/3 chiều số hóa).';
      } else if (count > 0) {
        ecType = 'TMĐT một phần (Partial E-Commerce)';
        orgType = 'Click-and-mortar (Kết hợp trực tuyến & cửa hàng thực)';
        badgeCls = 'tag tag-primary';
        exText = 'Phổ biến nhất thực tế: đặt mua quần áo/điện thoại online (quy trình số) nhưng sản phẩm & giao vận vẫn là vật lý (1–2/3 chiều số hóa).';
      }

      const stageObj = TMDT_STAGES.find((x) => x.id === st.stage) || TMDT_STAGES[0];
      const actorObj = TMDT_ACTORS.find((x) => x.id === st.actor) || TMDT_ACTORS[0];

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng Phân loại TMĐT (3 chiều số hóa · 3 giai đoạn · Mô hình đối tượng)</div>
              <div class="vis-sub">Bấm công tắc để hiểu ngay sự khác nhau giữa TMĐT thuần túy, TMĐT một phần và Brick/Click-and-mortar</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'cube' ? 'active' : ''}" data-tab="cube">Khối 3 chiều số hóa</button>
              <button class="vis-tab ${st.tab === 'stage' ? 'active' : ''}" data-tab="stage">i → t → c &amp; Đối tượng</button>
            </div>
          </div>

          ${
            st.tab === 'cube'
              ? `
            <div class="vis-inf-grid">
              <div class="vis-panel">
                <div class="vis-panel-lbl">Bật/tắt trạng thái số hóa của 3 trục (Efraim Turban)</div>
                <div class="stack-sm">
                  <div class="row-between" style="padding:0.45rem 0.6rem;border-radius:8px;border:1px solid var(--border);background:var(--surface);">
                    <div><strong>1. Sản phẩm / Dịch vụ</strong><div style="font-size:0.76rem;color:var(--text-muted);">${st.prod ? 'Số hóa (ebook, phần mềm, nhạc số)' : 'Vật lý (sách giấy, quần áo, laptop)'}</div></div>
                    <button class="btn btn-sm ${st.prod ? 'btn-primary' : 'btn-outline'}" data-dim="prod">${st.prod ? 'Số hóa' : 'Vật lý'}</button>
                  </div>
                  <div class="row-between" style="padding:0.45rem 0.6rem;border-radius:8px;border:1px solid var(--border);background:var(--surface);">
                    <div><strong>2. Quy trình (Đặt hàng, TT)</strong><div style="font-size:0.76rem;color:var(--text-muted);">${st.proc ? 'Số hóa (đặt web, thanh toán online)' : 'Vật lý (chọn trực tiếp, thu ngân)'}</div></div>
                    <button class="btn btn-sm ${st.proc ? 'btn-primary' : 'btn-outline'}" data-dim="proc">${st.proc ? 'Số hóa' : 'Vật lý'}</button>
                  </div>
                  <div class="row-between" style="padding:0.45rem 0.6rem;border-radius:8px;border:1px solid var(--border);background:var(--surface);">
                    <div><strong>3. Đại lý / Giao nhận</strong><div style="font-size:0.76rem;color:var(--text-muted);">${st.agent ? 'Số hóa (tải qua mạng / email)' : 'Vật lý (shipper, bưu điện)'}</div></div>
                    <button class="btn btn-sm ${st.agent ? 'btn-primary' : 'btn-outline'}" data-dim="agent">${st.agent ? 'Số hóa' : 'Vật lý'}</button>
                  </div>
                </div>
              </div>

              <div class="vis-panel">
                <div class="vis-panel-lbl">Biểu diễn trực quan 3 trục (${count}/3 chiều số hóa)</div>
                <div class="vis-svg-wrap" style="padding:0.4rem;">
                  <svg viewBox="0 0 320 175" style="width:100%;max-width:320px;height:auto;display:block;margin:0 auto;">
                    <line x1="70" y1="145" x2="275" y2="145" stroke="var(--text-muted)" stroke-width="2" />
                    <line x1="70" y1="145" x2="70" y2="25" stroke="var(--text-muted)" stroke-width="2" />
                    <line x1="70" y1="145" x2="150" y2="85" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 3" />
                    <text x="278" y="149" font-size="10.5" fill="var(--text-secondary)" font-weight="700">Sản phẩm</text>
                    <text x="26" y="20" font-size="10.5" fill="var(--text-secondary)" font-weight="700">Quy trình</text>
                    <text x="155" y="83" font-size="10.5" fill="var(--text-secondary)" font-weight="700">Đại lý</text>
                    <rect x="${st.prod ? 165 : 70}" y="${st.proc ? 45 : 95}" width="85" height="50" rx="8"
                      fill="${count === 3 ? 'var(--success-soft)' : count > 0 ? 'var(--primary-soft)' : 'var(--bg-subtle)'}"
                      stroke="${count === 3 ? 'var(--success)' : count > 0 ? 'var(--primary)' : 'var(--border-strong)'}" stroke-width="2.5"
                      transform="translate(${st.agent ? 30 : 0}, ${st.agent ? -22 : 0})" />
                    <text x="${(st.prod ? 207 : 112) + (st.agent ? 30 : 0)}" y="${(st.proc ? 74 : 124) + (st.agent ? -22 : 0)}" text-anchor="middle" font-size="11.5" font-weight="800"
                      fill="${count === 3 ? 'var(--success)' : count > 0 ? 'var(--primary)' : 'var(--text-secondary)'}">
                      ${count === 3 ? 'PURE EC' : count > 0 ? 'PARTIAL EC' : 'TRUYỀN THỐNG'}
                    </text>
                  </svg>
                </div>
                <div style="margin-top:0.45rem;">
                  <span class="${badgeCls}">${esc(ecType)}</span>
                  <div style="font-size:0.84rem;font-weight:700;margin-top:0.35rem;">Loại hình DN: <span style="color:var(--primary);">${esc(orgType)}</span></div>
                  <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.2rem;">${esc(exText)}</div>
                </div>
              </div>
            </div>
          `
              : `
            <div class="vis-panel" style="margin-bottom:0.7rem;">
              <div class="vis-panel-lbl">3 Giai đoạn phát triển TMĐT (Slide Chương 1)</div>
              <div class="row" style="margin-bottom:0.55rem;">
                ${TMDT_STAGES.map((s) => `<button class="btn btn-sm ${st.stage === s.id ? 'btn-primary' : 'btn-outline'}" data-stage="${s.id}">${esc(s.code)}</button>`).join('')}
              </div>
              <div style="font-weight:700;font-size:0.9rem;">${esc(stageObj.name)}</div>
              <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:0.2rem;">${esc(stageObj.desc)}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.25rem;"><strong>Ví dụ:</strong> ${esc(stageObj.ex)}</div>
            </div>

            <div class="vis-panel">
              <div class="vis-panel-lbl">Phân loại theo Đối tượng tham gia (B · C · G)</div>
              <div class="row" style="margin-bottom:0.55rem;">
                ${TMDT_ACTORS.map((a) => `<button class="btn btn-sm ${st.actor === a.id ? 'btn-primary' : 'btn-outline'}" data-actor="${a.id}">${esc(a.id)}</button>`).join('')}
              </div>
              <div class="row-between" style="margin-bottom:0.25rem;">
                <strong style="font-size:0.9rem;">${esc(actorObj.label)}</strong>
                <span class="tag tag-primary">${esc(actorObj.share)}</span>
              </div>
              <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(actorObj.desc)}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.25rem;"><strong>Ví dụ điển hình:</strong> ${esc(actorObj.ex)}</div>
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-dim]').forEach((b) =>
        b.addEventListener('click', () => {
          const d = b.getAttribute('data-dim');
          st[d] = !st[d];
          draw();
        })
      );
      host.querySelectorAll('[data-stage]').forEach((b) =>
        b.addEventListener('click', () => {
          st.stage = b.getAttribute('data-stage');
          draw();
        })
      );
      host.querySelectorAll('[data-actor]').forEach((b) =>
        b.addEventListener('click', () => {
          st.actor = b.getAttribute('data-actor');
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 9. TIKT1129 CHƯƠNG 2 — QUY TRÌNH KÝ SỐ 9 BƯỚC & THANH TOÁN THẺ 6 BƯỚC
  // =========================================================================
  const SIG_STEPS = [
    { side: 'send', badge: 'Khởi tạo', key: 'Chưa dùng khóa', title: 'Bước 1: Soạn Thông điệp gốc (M)', desc: 'Người gửi (A) soạn hợp đồng hoặc đơn đặt hàng điện tử M ở dạng văn bản gốc (Plaintext).' },
    { side: 'send', badge: 'Hàm băm (Hash)', key: 'SHA / MD5 (1 chiều)', title: 'Bước 2: Tạo Bản tóm tắt thông điệp H(M)', desc: 'Dùng thuật toán băm 1 chiều (Hash) rút gọn thông điệp M thành chuỗi cố định gọi là Bản tóm tắt (Message Digest) H(M). Chỉ cần sửa 1 dấu phẩy trong M thì H(M) sẽ khác hoàn toàn!' },
    { side: 'send', badge: 'Tạo Chữ ký số', key: 'Khóa BÍ MẬT người gửi (Priv_A)', title: 'Bước 3: Mã hóa H(M) bằng Khóa bí mật của A', desc: 'Người gửi A mã hóa bản tóm tắt H(M) bằng KHÓA BÍ MẬT của chính mình (Priv_A) -> kết quả chính là CHỮ KÝ SỐ (Digital Signature). Vì chỉ A có Priv_A nên đảm bảo Xác thực & Chống phủ định.' },
    { side: 'send', badge: 'Tạo Phong bì số', key: 'Khóa CÔNG KHAI người nhận (Pub_B)', title: 'Bước 4: Mã hóa [M + Chữ ký số] bằng Khóa công khai của B', desc: 'Để không ai đọc trộm trên đường truyền, A gộp Thông điệp gốc M + Chữ ký số rồi mã hóa toàn bộ bằng KHÓA CÔNG KHAI của người nhận B (Pub_B) -> tạo thành PHONG BÌ SỐ (Digital Envelope).' },
    { side: 'net', badge: 'Truyền qua Internet', key: 'Môi trường công cộng', title: 'Bước 5: Gửi Phong bì số qua mạng Internet tới B', desc: 'Kẻ nghe lén trên mạng nếu bắt được gói tin cũng KHÔNG đọc được (vì thiếu Priv_B) và KHÔNG giả mạo chữ ký được (vì thiếu Priv_A).' },
    { side: 'recv', badge: 'Mở Phong bì số', key: 'Khóa BÍ MẬT người nhận (Priv_B)', title: 'Bước 6: B giải mã Phong bì số bằng Khóa bí mật của B', desc: 'Người nhận B dùng KHÓA BÍ MẬT của chính mình (Priv_B) để mở Phong bì số -> thu được Thông điệp M và Chữ ký số đính kèm. Đảm bảo Tính bí mật!' },
    { side: 'recv', badge: 'Giải mã Chữ ký', key: 'Khóa CÔNG KHAI người gửi (Pub_A)', title: 'Bước 7: Giải mã Chữ ký số bằng Khóa công khai của A', desc: 'B dùng KHÓA CÔNG KHAI của A (Pub_A — lấy từ chứng thư số CA) để giải mã Chữ ký số -> thu được Bản tóm tắt gốc #1: H1.' },
    { side: 'recv', badge: 'Băm lại kiểm chứng', key: 'Cùng hàm băm SHA / MD5', title: 'Bước 8: B tự chạy hàm băm trên thông điệp M vừa nhận', desc: 'Người nhận B tự áp dụng cùng thuật toán băm lên thông điệp M vừa nhận được -> tạo ra Bản tóm tắt #2: H2.' },
    { side: 'recv', badge: 'So sánh & Kết luận', key: 'H1 == H2 ?', title: 'Bước 9: Đối chiếu H1 với H2', desc: 'Nếu H1 === H2: khẳng định 100% thông điệp KHÔNG bị sửa đổi (Toàn vẹn) và đúng do A gửi (Xác thực + Chống phủ định). Nếu H1 ≠ H2: thông điệp đã bị thay đổi hoặc giả mạo!' },
  ];

  const PAY_STEPS = [
    { phase: 'Khởi tạo', actor: 'Khách hàng → Người bán', title: 'Bước 1: Chọn hàng & nhập thông tin thẻ', desc: 'Khách hàng chọn hàng trên website người bán, chọn thanh toán thẻ tín dụng và gửi thông tin thẻ (được mã hóa SSL/SET).' },
    { phase: 'Xác thực (Authorization)', actor: 'Người bán → Clearinghouse', title: 'Bước 2: Chuyển yêu cầu xác thực tới Trung tâm thanh toán', desc: 'Website người bán chuyển thông tin giao dịch và thẻ tới Trung tâm thanh toán / Cổng thanh toán (Clearinghouse / Payment Gateway).' },
    { phase: 'Xác thực (Authorization)', actor: 'Clearinghouse → NH Phát hành', title: 'Bước 3: Kiểm tra thẻ hợp lệ & hạn mức', desc: 'Clearinghouse chuyển tiếp tới Ngân hàng phát hành thẻ (Issuing Bank) để kiểm tra thẻ có bị khóa/giả mạo không và còn đủ hạn mức tín dụng không.' },
    { phase: 'Xác thực (Authorization)', actor: 'NH Phát hành → Người bán → Khách', title: 'Bước 4: Trả mã chấp thuận (Approval Code)', desc: 'Nếu hợp lệ, Ngân hàng phát hành tạm giữ (hold) khoản tiền và gửi mã chấp thuận ngược lại qua Clearinghouse cho Người bán -> Người bán báo "Đặt hàng thành công" và giao hàng.' },
    { phase: 'Thanh toán (Settlement)', actor: 'Người bán → NH Thanh toán ↔ NH Phát hành', title: 'Bước 5: Bù trừ & chuyển tiền thật', desc: 'Cuối ngày (theo lô), Người bán gửi yêu cầu quyết toán -> Ngân hàng phát hành chuyển tiền thực tế qua mạng thanh toán sang tài khoản Người bán tại Ngân hàng thanh toán (Acquiring Bank).' },
    { phase: 'Sao kê cuối kỳ', actor: 'NH Phát hành → Khách hàng', title: 'Bước 6: Gửi sao kê & Khách hàng hoàn trả nợ thẻ', desc: 'Cuối chu kỳ sao kê hàng tháng, Ngân hàng phát hành gửi sao kê cho chủ thẻ thanh toán lại khoản đã chi tiêu.' },
  ];

  function mountTmdtPaymentSigSim(host) {
    const st = { tab: 'sig', sigIdx: 0, payIdx: 0 };

    function draw() {
      const s = SIG_STEPS[st.sigIdx];
      const p = PAY_STEPS[st.payIdx];
      const sideHighlight = (name) => (s.side === name ? 'stroke:var(--primary);stroke-width:2.5;fill:var(--primary-soft);' : 'stroke:var(--border-strong);stroke-width:1.4;fill:var(--surface);');

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng Ký số 9 bước (Slide Bài 9) &amp; Thanh toán Thẻ trực tuyến 6 bước</div>
              <div class="vis-sub">Bấm từng bước để nhớ chắc: Ký bằng Khóa bí mật A · Bọc bằng Khóa công khai B · Không bao giờ nhầm khi đi thi!</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'sig' ? 'active' : ''}" data-tab="sig">Ký số &amp; Phong bì số (9 bước)</button>
              <button class="vis-tab ${st.tab === 'pay' ? 'active' : ''}" data-tab="pay">Thanh toán Thẻ (6 bước)</button>
            </div>
          </div>

          ${
            st.tab === 'sig'
              ? `
            <div class="vis-svg-wrap">
              <svg viewBox="0 0 640 138" style="width:100%;height:auto;display:block;">
                <rect x="12" y="14" width="195" height="110" rx="12" style="${sideHighlight('send')}" />
                <text x="110" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">NGƯỜI GỬI (A)</text>
                <text x="110" y="56" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">1. Soạn M → Băm H(M)</text>
                <text x="110" y="75" text-anchor="middle" font-size="10.5" fill="var(--primary)" font-weight="700">2. Ký = Mã hóa(H(M), Priv_A)</text>
                <text x="110" y="94" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">3. Bọc = Mã hóa(M+Ký, Pub_B)</text>
                <text x="110" y="112" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Bước 1 → 4</text>

                <rect x="237" y="34" width="166" height="70" rx="12" style="${sideHighlight('net')}" />
                <text x="320" y="62" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">MẠNG INTERNET</text>
                <text x="320" y="82" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Phong bì số đã mã hóa</text>
                <text x="320" y="96" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Bước 5</text>

                <rect x="433" y="14" width="195" height="110" rx="12" style="${sideHighlight('recv')}" />
                <text x="530" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">NGƯỜI NHẬN (B)</text>
                <text x="530" y="56" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">6. Mở bọc bằng Priv_B</text>
                <text x="530" y="75" text-anchor="middle" font-size="10.5" fill="var(--primary)" font-weight="700">7. Giải chữ ký bằng Pub_A → H1</text>
                <text x="530" y="94" text-anchor="middle" font-size="10.5" fill="var(--success)" font-weight="700">8-9. Băm M → H2 · So H1 == H2</text>
                <text x="530" y="112" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Bước 6 → 9</text>

                <line x1="208" y1="69" x2="235" y2="69" stroke="var(--primary)" stroke-width="2.5" />
                <line x1="404" y1="69" x2="431" y2="69" stroke="var(--primary)" stroke-width="2.5" />
              </svg>
            </div>

            <div class="vis-controls">
              <div class="row">
                <button class="btn btn-outline btn-sm" data-sact="prev" ${st.sigIdx === 0 ? 'disabled' : ''}>← Bước trước</button>
                <button class="btn btn-primary btn-sm" data-sact="next" ${st.sigIdx >= SIG_STEPS.length - 1 ? 'disabled' : ''}>Bước sau →</button>
                <button class="btn btn-ghost btn-sm" data-sact="reset">Đặt lại</button>
              </div>
              <div class="row">
                <span class="tag tag-primary">${esc(s.badge)}</span>
                <span class="tag tag-warning mono">${esc(s.key)}</span>
              </div>
            </div>
            <div class="vis-step-note"><strong>${esc(s.title)}:</strong> ${esc(s.desc)}</div>
          `
              : `
            <div class="vis-panel" style="margin-bottom:0.65rem;">
              <div class="row" style="gap:0.35rem;flex-wrap:wrap;margin-bottom:0.55rem;">
                ${PAY_STEPS.map((item, idx) => `<button class="btn btn-sm ${idx === st.payIdx ? 'btn-primary' : 'btn-outline'}" data-pidx="${idx}">Bước ${idx + 1}</button>`).join('')}
              </div>
              <div class="row-between" style="margin-bottom:0.3rem;">
                <strong>${esc(p.title)}</strong>
                <span class="tag tag-primary">${esc(p.phase)}</span>
              </div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.35rem;">Luồng: <strong class="mono">${esc(p.actor)}</strong></div>
              <div class="vis-step-note" style="margin-top:0;">${esc(p.desc)}</div>
            </div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">
              <strong>Mẹo nhớ nhanh thi trắc nghiệm:</strong> Xác thực (Authorization) = kiểm tra thẻ hợp lệ &amp; số dư/hạn mức · Thanh toán (Settlement) = chuyển tiền thật giữa 2 ngân hàng · Thẻ <strong>Charge Card</strong> (VD: American Express) bắt buộc trả hết toàn bộ cuối kỳ, không có hạn mức trả góp như Credit Card!
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-sact]').forEach((b) =>
        b.addEventListener('click', () => {
          const a = b.getAttribute('data-sact');
          if (a === 'prev' && st.sigIdx > 0) st.sigIdx--;
          if (a === 'next' && st.sigIdx < SIG_STEPS.length - 1) st.sigIdx++;
          if (a === 'reset') st.sigIdx = 0;
          draw();
        })
      );
      host.querySelectorAll('[data-pidx]').forEach((b) =>
        b.addEventListener('click', () => {
          st.payIdx = Number(b.getAttribute('data-pidx'));
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 10. TIKT1129 CHƯƠNG 3 — MÁY TÍNH E-MARKETING (CTR/CPC/CPM/CPA) & AIDA/AISAS
  // =========================================================================
  function mountTmdtMarketingSim(host) {
    const st = { tab: 'kpi', imp: 50000, clicks: 1500, orders: 60, budget: 6000000 };

    function fmtVnd(n) {
      if (!isFinite(n)) return '—';
      return Math.round(n).toLocaleString('vi-VN') + ' đ';
    }

    function draw() {
      const ctr = st.imp > 0 ? (st.clicks / st.imp) * 100 : 0;
      const cr = st.clicks > 0 ? (st.orders / st.clicks) * 100 : 0;
      const cpc = st.clicks > 0 ? st.budget / st.clicks : 0;
      const cpm = st.imp > 0 ? st.budget / (st.imp / 1000) : 0;
      const cpa = st.orders > 0 ? st.budget / st.orders : 0;

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Máy tính chỉ số Quảng cáo Trực tuyến &amp; So sánh AIDA / AISAS / 4P–4C</div>
              <div class="vis-sub">Kéo thanh trượt để hiểu bản chất CTR, CR, CPC, CPM, CPA và phân biệt ngay AIDA vs AISAS</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'kpi' ? 'active' : ''}" data-tab="kpi">Tính CTR / CPC / CPM / CPA</button>
              <button class="vis-tab ${st.tab === 'funnel' ? 'active' : ''}" data-tab="funnel">AIDA vs AISAS &amp; 4P → 4C</button>
            </div>
          </div>

          ${
            st.tab === 'kpi'
              ? `
            <div class="vis-slider-grid">
              <label class="vis-slider-item">
                <span>Lượt hiển thị (Impressions): <strong class="mono">${st.imp.toLocaleString('vi-VN')}</strong></span>
                <input type="range" min="10000" max="200000" step="5000" value="${st.imp}" data-mk="imp" />
              </label>
              <label class="vis-slider-item">
                <span>Lượt nhấp (Clicks): <strong class="mono">${st.clicks.toLocaleString('vi-VN')}</strong></span>
                <input type="range" min="100" max="10000" step="100" value="${st.clicks}" data-mk="clicks" />
              </label>
              <label class="vis-slider-item">
                <span>Đơn hàng (Conversions): <strong class="mono">${st.orders.toLocaleString('vi-VN')}</strong></span>
                <input type="range" min="5" max="500" step="5" value="${st.orders}" data-mk="orders" />
              </label>
              <label class="vis-slider-item">
                <span>Ngân sách chi (VND): <strong class="mono">${fmtVnd(st.budget)}</strong></span>
                <input type="range" min="1000000" max="20000000" step="500000" value="${st.budget}" data-mk="budget" />
              </label>
            </div>

            <div class="vis-inf-grid" style="margin-top:0.65rem;">
              <div class="vis-panel">
                <div class="vis-panel-lbl">Chỉ số Hiệu quả Phễu</div>
                <div class="stack-sm">
                  <div class="row-between"><span><strong>CTR</strong> (Click / Impressions)</span><span class="tag tag-primary mono">${ctr.toFixed(2)}%</span></div>
                  <div class="row-between"><span><strong>CR</strong> (Đơn hàng / Clicks)</span><span class="tag tag-success mono">${cr.toFixed(2)}%</span></div>
                </div>
              </div>
              <div class="vis-panel">
                <div class="vis-panel-lbl">3 Mô hình Định giá Quảng cáo hay thi</div>
                <div class="stack-sm">
                  <div class="row-between"><span><strong>CPM</strong> (mỗi 1.000 hiển thị)</span><strong class="mono" style="color:var(--primary);">${fmtVnd(cpm)}</strong></div>
                  <div class="row-between"><span><strong>CPC</strong> (mỗi lượt nhấp)</span><strong class="mono" style="color:var(--primary);">${fmtVnd(cpc)}</strong></div>
                  <div class="row-between"><span><strong>CPA</strong> (mỗi đơn/hành động)</span><strong class="mono" style="color:var(--success);">${fmtVnd(cpa)}</strong></div>
                </div>
              </div>
            </div>
          `
              : `
            <div class="vis-inf-grid">
              <div class="vis-panel">
                <div class="vis-panel-lbl">AIDA (Truyền thống) vs AISAS (Thời đại Internet)</div>
                <div style="font-size:0.83rem;margin-bottom:0.45rem;">
                  <strong>AIDA:</strong> <span class="tag">Attention</span> → <span class="tag">Interest</span> → <span class="tag">Desire</span> → <span class="tag">Action</span>
                </div>
                <div style="font-size:0.83rem;margin-bottom:0.55rem;">
                  <strong>AISAS:</strong> <span class="tag">Attention</span> → <span class="tag">Interest</span> → <span class="tag tag-primary">Search</span> → <span class="tag">Action</span> → <span class="tag tag-success">Share</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-secondary);">
                  <strong>Điểm khác biệt ăn điểm:</strong> AISAS bỏ <em>Desire</em> và thêm 2 bước đặc trưng của Internet là <strong>Search</strong> (tìm review/so sánh giá trước khi mua) và <strong>Share</strong> (chia sẻ đánh giá trên MXH sau khi mua).
                </div>
              </div>
              <div class="vis-panel">
                <div class="vis-panel-lbl">Dịch chuyển Marketing Mix: 4P → 4C</div>
                <div class="stack-sm" style="font-size:0.82rem;">
                  <div class="row-between"><strong>Product (Sản phẩm)</strong><span>↔ Customer Value (Giá trị KH)</span></div>
                  <div class="row-between"><strong>Price (Giá cả)</strong><span>↔ Cost (Chi phí của KH)</span></div>
                  <div class="row-between"><strong>Place (Phân phối)</strong><span>↔ Convenience (Tiện lợi)</span></div>
                  <div class="row-between"><strong>Promotion (Xúc tiến)</strong><span>↔ Communication (Giao tiếp 2 chiều)</span></div>
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.45rem;">
                  (Mở rộng 7P cho dịch vụ thêm: <strong>People, Process, Physical Evidence</strong> · Email Marketing: <strong>Opt-in</strong> = khách chủ động đăng ký nhận thư, <strong>Opt-out</strong> = gửi trước rồi cho nút hủy!)
                </div>
              </div>
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-mk]').forEach((inp) =>
        inp.addEventListener('input', () => {
          st[inp.getAttribute('data-mk')] = Number(inp.value);
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 11. TIKT1129 CHƯƠNG 4 — SO SÁNH SSL vs SET & 5 YÊU CẦU AN NINH TMĐT
  // =========================================================================
  const SEC_PILLARS = [
    { id: 'conf', name: 'Tính bí mật (Confidentiality)', def: 'Đảm bảo thông tin chỉ được đọc bởi những người có thẩm quyền, không bị kẻ thứ ba nghe lén/xem trộm.', threat: 'Nghe lén mạng (Sniffing), đánh cắp CSDL', fix: 'Mã hóa dữ liệu (SSL/TLS, AES, RSA, Phong bì số)', trap: 'Hay nhầm với Quyền riêng tư (Privacy — quyền kiểm soát dữ liệu cá nhân của khách).' },
    { id: 'int', name: 'Tính toàn vẹn (Integrity)', def: 'Đảm bảo dữ liệu khi hiển thị trên web, trong quá trình truyền và sau khi nhận KHÔNG bị sửa đổi trái phép.', threat: 'Sửa nội dung đơn hàng/số tiền trên đường truyền (Tampering / MITM)', fix: 'Hàm băm (Hash SHA/MD5) kết hợp Chữ ký số', trap: 'BẪY FILE DOCX CŨ: File ôn thi trên mạng từng đánh nhầm định nghĩa này thành "Tính chống phủ định" — SAI! Định nghĩa "không bị thay đổi" chắc chắn là TÍNH TOÀN VẸN (Slide 155)!' },
    { id: 'avail', name: 'Tính sẵn sàng (Availability)', def: 'Đảm bảo website và hệ thống TMĐT hoạt động liên tục 24/7, phục vụ được người dùng bất cứ lúc nào cần.', threat: 'Tấn công từ chối dịch vụ (DoS / DDoS), lỗi đường truyền/server', fix: 'Tường lửa, Anti-DDoS, máy chủ dự phòng (Load Balancing/Backup)', trap: 'DoS/DDoS đánh trực tiếp vào tính Sẵn sàng, KHÔNG phải tính Bí mật.' },
    { id: 'auth', name: 'Tính xác thực (Authentication)', def: 'Khả năng xác minh chính xác danh tính của các bên tham gia giao dịch (website đúng là thật, chủ thẻ đúng là thật).', threat: 'Giả mạo website (Phishing / Spoofing), dùng thẻ đánh cắp', fix: 'Chứng thư số (CA), Chữ ký số, xác thực đa yếu tố (OTP/2FA)', trap: 'SSL thường chỉ xác thực máy chủ web; SET xác thực cả 3 bên (Khách, Người bán, Ngân hàng).' },
    { id: 'nonrep', name: 'Tính chống phủ định (Non-repudiation)', def: 'Đảm bảo người gửi hoặc người nhận KHÔNG thể chối bỏ việc mình đã gửi hoặc đã nhận một thông điệp/giao dịch.', threat: 'Khách đặt hàng/chuyển tiền xong rồi chối bảo "tôi không hề bấm mua"', fix: 'Chữ ký số gắn với Chứng thư số do tổ chức CA cấp', trap: 'Chống phủ định = không thể chối bỏ hành vi giao dịch (khác với Toàn vẹn = dữ liệu không bị sửa).' },
  ];

  function mountTmdtSecuritySim(host) {
    const st = { tab: 'proto', proto: 'ssl', pillar: 'int' };

    function draw() {
      const pil = SEC_PILLARS.find((x) => x.id === st.pillar) || SEC_PILLARS[0];
      const isSet = st.proto === 'set';

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">So sánh trực quan SSL/TLS vs SET &amp; 5 Yêu cầu An ninh TMĐT</div>
              <div class="vis-sub">Nhìn rõ đường đi của số thẻ tín dụng trong SSL vs SET và tránh bẫy nhầm giữa Toàn vẹn vs Chống phủ định</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'proto' ? 'active' : ''}" data-tab="proto">So sánh SSL vs SET</button>
              <button class="vis-tab ${st.tab === 'pillar' ? 'active' : ''}" data-tab="pillar">5 Yêu cầu An ninh</button>
            </div>
          </div>

          ${
            st.tab === 'proto'
              ? `
            <div class="row" style="margin-bottom:0.6rem;">
              <button class="btn btn-sm ${!isSet ? 'btn-primary' : 'btn-outline'}" data-proto="ssl">Giao thức SSL / TLS (Phổ biến)</button>
              <button class="btn btn-sm ${isSet ? 'btn-primary' : 'btn-outline'}" data-proto="set">Giao thức SET (Visa &amp; MasterCard)</button>
            </div>
            <div class="vis-svg-wrap">
              <svg viewBox="0 0 640 132" style="width:100%;height:auto;display:block;">
                <rect x="14" y="24" width="160" height="84" rx="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
                <text x="94" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">KHÁCH HÀNG</text>
                <text x="94" y="73" text-anchor="middle" font-size="10" fill="var(--text-secondary)">${isSet ? 'Có Chứng thư số + Ví SET' : 'Trình duyệt HTTPS (không cần CA)'}</text>
                <text x="94" y="91" text-anchor="middle" font-size="9.5" fill="var(--primary)" font-weight="700">${isSet ? 'Ký kép (Dual Signature)' : 'Mã hóa kênh truyền'}</text>

                <rect x="240" y="24" width="160" height="84" rx="10" fill="${isSet ? 'var(--success-soft)' : 'var(--warning-soft)'}" stroke="${isSet ? 'var(--success)' : 'var(--warning)'}" stroke-width="2" />
                <text x="320" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">NGƯỜI BÁN</text>
                <text x="320" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="${isSet ? 'var(--success)' : 'var(--danger)'}">${isSet ? 'CHỈ thấy đơn hàng!' : 'XEM & LƯU ĐƯỢC số thẻ!'}</text>
                <text x="320" y="90" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">${isSet ? 'KHÔNG thấy số thẻ khách' : 'Rủi ro nếu CSDL web bị hack'}</text>

                <rect x="466" y="24" width="160" height="84" rx="10" fill="var(--surface)" stroke="var(--success)" stroke-width="2" />
                <text x="546" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">NGÂN HÀNG / CỔNG TT</text>
                <text x="546" y="72" text-anchor="middle" font-size="10" fill="var(--text-secondary)">${isSet ? 'CHỈ thấy thông tin thẻ' : 'Nhận thẻ từ máy chủ bán'}</text>
                <text x="546" y="90" text-anchor="middle" font-size="9.5" fill="var(--success)" font-weight="700">${isSet ? 'KHÔNG thấy chi tiết món hàng' : 'Xác thực & thanh toán'}</text>

                <line x1="175" y1="66" x2="238" y2="66" stroke="var(--primary)" stroke-width="2.5" />
                <line x1="401" y1="66" x2="464" y2="66" stroke="var(--primary)" stroke-width="2.5" />
              </svg>
            </div>
            <div class="vis-step-note">
              ${
                isSet
                  ? '<strong>SET (Secure Electronic Transaction):</strong> Do Visa & MasterCard phát triển (cùng IBM, Microsoft, Netscape). Xác thực <strong>cả 3 bên</strong> bằng chứng thư số, tách biệt thông tin đơn hàng (người bán xem) và thông tin thẻ (ngân hàng xem) -> <strong>An toàn hơn SSL</strong> nhưng chi phí cao, cài đặt phức tạp nên ít phổ biến bằng SSL.'
                  : '<strong>SSL / TLS (Secure Sockets Layer):</strong> Do Netscape phát triển, tích hợp sẵn trong mọi trình duyệt (biểu tượng ổ khóa <code>https://</code>). Mã hóa đường truyền Client ↔ Server nhưng <strong>chủ yếu chỉ xác thực máy chủ web</strong> và <strong>máy chủ người bán vẫn nhận/lưu được số thẻ tín dụng</strong> của khách hàng!'
              }
            </div>
          `
              : `
            <div class="row" style="margin-bottom:0.6rem;">
              ${SEC_PILLARS.map((x) => `<button class="btn btn-sm ${st.pillar === x.id ? 'btn-primary' : 'btn-outline'}" data-pil="${x.id}">${esc(x.name.split(' (')[0])}</button>`).join('')}
            </div>
            <div class="vis-panel">
              <div style="font-weight:800;font-size:0.95rem;color:var(--primary);margin-bottom:0.35rem;">${esc(pil.name)}</div>
              <div style="font-size:0.86rem;margin-bottom:0.45rem;"><strong>Định nghĩa chuẩn (Slide 155):</strong> ${esc(pil.def)}</div>
              <div class="vis-inf-grid">
                <div style="font-size:0.82rem;padding:0.45rem 0.6rem;border-radius:8px;background:var(--danger-soft);"><strong>Đe dọa điển hình:</strong> ${esc(pil.threat)}</div>
                <div style="font-size:0.82rem;padding:0.45rem 0.6rem;border-radius:8px;background:var(--success-soft);"><strong>Giải pháp phòng chống:</strong> ${esc(pil.fix)}</div>
              </div>
              <div style="font-size:0.81rem;margin-top:0.5rem;padding:0.45rem 0.65rem;border-left:3px solid var(--warning);background:var(--warning-soft);border-radius:0 8px 8px 0;">
                <strong>Lưu ý đi thi:</strong> ${esc(pil.trap)}
              </div>
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-proto]').forEach((b) =>
        b.addEventListener('click', () => {
          st.proto = b.getAttribute('data-proto');
          draw();
        })
      );
      host.querySelectorAll('[data-pil]').forEach((b) =>
        b.addEventListener('click', () => {
          st.pillar = b.getAttribute('data-pil');
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 12. TIKT1129 CHƯƠNG 5 — CÀI ĐẶT WORDPRESS (XAMPP) & PHƯƠNG THỨC XÂY DỰNG WEB
  // =========================================================================
  const WP_STEPS = [
    { step: 'Bước 1', cmd: 'Cài đặt XAMPP (Apache + MySQL)', desc: 'Cài đặt máy chủ web Apache và hệ quản trị cơ sở dữ liệu MySQL (thường dùng bộ XAMPP) và khởi động cả hai dịch vụ Apache & MySQL.' },
    { step: 'Bước 2', cmd: 'Copy WordPress vào thư mục htdocs', desc: 'Giải nén và sao chép toàn bộ mã nguồn website WordPress vào thư mục gốc của Apache: C:\\xampp\\htdocs\\<ten_du_an>.' },
    { step: 'Bước 3', cmd: 'Tạo CSDL chuẩn UTF-8 (phpMyAdmin)', desc: 'Truy cập http://localhost/phpmyadmin, tạo một cơ sở dữ liệu mới cho website với bảng mã chuẩn utf8_general_ci / utf8mb4 để hiển thị đúng tiếng Việt.' },
    { step: 'Bước 4', cmd: 'Chạy trình duyệt nhập địa chỉ cài đặt', desc: 'Mở trình duyệt web và gõ http://localhost/<ten_du_an>, điền thông tin kết nối CSDL (tên DB, user root, mật khẩu trống) và thông tin tài khoản Admin.' },
    { step: 'Bước 5', cmd: 'Mở 2 trang: Nội dung & Quản trị (wp-admin)', desc: 'Sau khi hoàn tất, mở song song 2 tab: trang xem nội dung người dùng (Front-end) và trang quản trị (localhost/<ten_du_an>/wp-admin) để cài giao diện (Theme) & Plugin WooCommerce.' },
  ];

  const BUILD_METHODS = [
    { id: 'in', name: 'Tự xây dựng (Insourcing / Build in-house)', when: 'Doanh nghiệp lớn có đội ngũ CNTT mạnh, yêu cầu bảo mật & tùy biến đặc thù cao.', pros: 'Chủ động 100% mã nguồn, tích hợp sâu hệ thống nội bộ (ERP).', cons: 'Chi phí đầu tư ban đầu cao, tốn thời gian phát triển & bảo trì.' },
    { id: 'out', name: 'Thuê ngoài thiết kế (Outsourcing)', when: 'Doanh nghiệp không có đội IT chuyên sâu nhưng cần website riêng chuyên nghiệp theo yêu cầu.', pros: 'Tận dụng chuyên môn nhà cung cấp, tiết kiệm nhân lực nội bộ.', cons: 'Phụ thuộc đối tác khi nâng cấp, cần giám sát hợp đồng chặt chẽ.' },
    { id: 'lease', name: 'Thuê nền tảng (Leasing / SaaS)', when: 'Cửa hàng/DN nhỏ vốn hạn chế, muốn mở gian hàng bán ngay (Sapo, Haravan, Shopify).', pros: 'Chi phí khởi đầu rất thấp, triển khai cực nhanh, không lo hạ tầng.', cons: 'Tùy biến hạn chế, phụ thuộc nhà cung cấp, đóng phí duy trì định kỳ.' },
    { id: 'buy', name: 'Mua giải pháp đóng gói (Buy off-the-shelf)', when: 'Cần triển khai nhanh phần mềm TMĐT có sẵn tính năng chuẩn hóa.', pros: 'Nhanh hơn tự code, đã được kiểm thử rộng rãi.', cons: 'Vẫn cần tùy chỉnh cho phù hợp quy trình riêng của doanh nghiệp.' },
  ];

  function mountTmdtWebWpSim(host) {
    const st = { tab: 'wp', wpIdx: 0, method: 'in' };

    function draw() {
      const w = WP_STEPS[st.wpIdx];
      const m = BUILD_METHODS.find((x) => x.id === st.method) || BUILD_METHODS[0];

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Mô phỏng 5 bước cài đặt WordPress (Đề thi 26/11/2021) &amp; Chọn phương thức Xây dựng Web</div>
              <div class="vis-sub">Nắm chắc trình tự cài đặt WordPress trên Localhost (XAMPP) và 4 lựa chọn triển khai hệ thống TMĐT</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'wp' ? 'active' : ''}" data-tab="wp">5 Bước cài WordPress</button>
              <button class="vis-tab ${st.tab === 'build' ? 'active' : ''}" data-tab="build">Phương thức xây dựng &amp; Kiểm thử</button>
            </div>
          </div>

          ${
            st.tab === 'wp'
              ? `
            <div class="row" style="margin-bottom:0.6rem;">
              ${WP_STEPS.map((item, idx) => `<button class="btn btn-sm ${idx === st.wpIdx ? 'btn-primary' : 'btn-outline'}" data-widx="${idx}">${esc(item.step)}</button>`).join('')}
            </div>
            <div class="vis-panel">
              <div class="row-between" style="margin-bottom:0.3rem;">
                <strong>${esc(w.step)}: ${esc(w.cmd)}</strong>
                <span class="tag tag-success">${st.wpIdx + 1} / 5</span>
              </div>
              <div class="vis-step-note" style="margin-top:0.2rem;">${esc(w.desc)}</div>
              <div class="vis-controls" style="margin-top:0.6rem;">
                <div class="row">
                  <button class="btn btn-outline btn-sm" data-wact="prev" ${st.wpIdx === 0 ? 'disabled' : ''}>← Trước</button>
                  <button class="btn btn-primary btn-sm" data-wact="next" ${st.wpIdx >= WP_STEPS.length - 1 ? 'disabled' : ''}>Sau →</button>
                </div>
                <span style="font-size:0.78rem;color:var(--text-muted);">Mẹo nhớ: <strong>Apache/MySQL → htdocs → DB UTF8 → Trình duyệt → 2 trang (Xem &amp; Quản trị)</strong></span>
              </div>
            </div>
          `
              : `
            <div class="row" style="margin-bottom:0.55rem;">
              ${BUILD_METHODS.map((x) => `<button class="btn btn-sm ${st.method === x.id ? 'btn-primary' : 'btn-outline'}" data-bm="${x.id}">${esc(x.name.split(' (')[0])}</button>`).join('')}
            </div>
            <div class="vis-panel" style="margin-bottom:0.6rem;">
              <div style="font-weight:800;color:var(--primary);margin-bottom:0.25rem;">${esc(m.name)}</div>
              <div style="font-size:0.84rem;margin-bottom:0.3rem;"><strong>Khi nào chọn:</strong> ${esc(m.when)}</div>
              <div class="vis-inf-grid">
                <div style="font-size:0.81rem;padding:0.4rem 0.55rem;border-radius:8px;background:var(--success-soft);"><strong>Ưu điểm:</strong> ${esc(m.pros)}</div>
                <div style="font-size:0.81rem;padding:0.4rem 0.55rem;border-radius:8px;background:var(--warning-soft);"><strong>Nhược điểm:</strong> ${esc(m.cons)}</div>
              </div>
            </div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">
              <strong>4 loại Kiểm thử Website hay thi:</strong> <strong>Integration</strong> (tích hợp các module) · <strong>Performance</strong> (tốc độ &amp; chịu tải) · <strong>Acceptance</strong> (kiểm thử chấp nhận — có đáp ứng đúng mục tiêu kinh doanh ban đầu không) · <strong>Usability</strong> (tính dễ dùng — quy tắc <strong>không quá 3 cú nhấp chuột</strong>!).
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-widx]').forEach((b) =>
        b.addEventListener('click', () => {
          st.wpIdx = Number(b.getAttribute('data-widx'));
          draw();
        })
      );
      host.querySelectorAll('[data-wact]').forEach((b) =>
        b.addEventListener('click', () => {
          const a = b.getAttribute('data-wact');
          if (a === 'prev' && st.wpIdx > 0) st.wpIdx--;
          if (a === 'next' && st.wpIdx < WP_STEPS.length - 1) st.wpIdx++;
          draw();
        })
      );
      host.querySelectorAll('[data-bm]').forEach((b) =>
        b.addEventListener('click', () => {
          st.method = b.getAttribute('data-bm');
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // 13. TIKT1129 CHƯƠNG 6 — PHÒNG XỬ ÁN TÌNH HUỐNG LUẬT GDDT & TỔ CHỨC QUỐC TẾ
  // =========================================================================
  const LAW_CASES = [
    {
      id: 'place',
      short: 'Địa điểm gửi/nhận email',
      q: 'Giám đốc công ty trụ sở ở Hà Nội đang đi công tác ở Nhật Bản, dùng Gmail (máy chủ đặt tại Singapore) gửi đề nghị giao kết hợp đồng cho đối tác ở TP.HCM. Địa điểm gửi theo Luật GDDT là ở đâu?',
      ruling: 'Địa điểm gửi là HÀ NỘI (nơi đặt trụ sở chính của người khởi tạo).',
      cite: 'Điều 17 & Điều 19 Luật Giao dịch điện tử 51/2005/QH11',
      explain: 'Địa điểm gửi/nhận thông điệp dữ liệu được xác định là trụ sở của cơ quan/tổ chức (hoặc nơi cư trú của cá nhân), KHÔNG phụ thuộc vào vị trí đặt máy chủ hay nơi người đó đang đi công tác!',
    },
    {
      id: 'time',
      short: 'Thời điểm nhận thông điệp',
      q: 'Chào hàng điện tử được gửi vào hộp thư đến (địa chỉ email chính thức của công ty B) lúc 14:00, nhưng 16:30 nhân viên công ty B mới mở máy tính ra đọc. Thời điểm nhận theo luật là lúc nào?',
      ruling: 'Thời điểm nhận là 14:00 (khi thông điệp nhập vào hệ thống thông tin mà người nhận chỉ định/kiểm soát).',
      cite: 'Điều 19 Luật Giao dịch điện tử 51/2005/QH11',
      explain: 'Pháp luật căn cứ vào thời điểm thông điệp dữ liệu ĐÃ VÀO hệ thống thông tin thuộc quyền kiểm soát của người nhận và có thể truy cập được, KHÔNG chờ tới lúc người nhận mở đọc!',
    },
    {
      id: 'scope',
      short: 'Giao dịch KHÔNG áp dụng',
      q: 'Ông A và ông B tự soạn hợp đồng chuyển nhượng quyền sử dụng đất (hoặc di chúc, đăng ký kết hôn) qua email có chữ ký điện tử thì có thuộc phạm vi điều chỉnh của Luật GDDT 51/2005 không?',
      ruling: 'KHÔNG áp dụng! Các giao dịch này thuộc danh mục loại trừ bắt buộc của Điều 1.',
      cite: 'Điều 1 Luật Giao dịch điện tử 51/2005/QH11',
      explain: 'Luật GDDT 51/2005 KHÔNG áp dụng đối với việc cấp giấy CNQSDĐ, quyền sở hữu nhà/BĐS, văn bản thừa kế, giấy đăng ký kết hôn, quyết định ly hôn, giấy khai sinh, giấy khai tử, hối phiếu và giấy tờ có giá khác.',
    },
    {
      id: 'notify',
      short: 'Thông báo vs Đăng ký BCT',
      q: 'Một doanh nghiệp lập website để tự bán quần áo của mình, còn một doanh nghiệp khác lập sàn giao dịch cho nhiều shop vào mở gian hàng. Thủ tục với Bộ Công Thương khác nhau thế nào?',
      ruling: 'Website tự bán hàng -> THÔNG BÁO với Bộ Công Thương. Sàn giao dịch TMĐT -> ĐĂNG KÝ với Bộ Công Thương.',
      cite: 'Nghị định 52/2013/NĐ-CP về Thương mại điện tử',
      explain: 'Nhớ mẹo: Website TMĐT bán hàng (tự bán) = THÔNG BÁO (tích xanh). Website cung cấp dịch vụ TMĐT (Sàn giao dịch, khuyến mại trực tuyến, đấu giá trực tuyến) = ĐĂNG KÝ (tích đỏ).',
    },
  ];

  const INTL_ORGS = [
    { code: 'UNCITRAL', role: 'Ủy ban LHQ về Luật Thương mại Quốc tế', key: 'Ban hành Luật mẫu về TMĐT (1996) và Luật mẫu về Chữ ký điện tử (2001) — nền tảng cho Luật GDDT các nước (gồm cả VN).' },
    { code: 'OECD', role: 'Tổ chức Hợp tác & Phát triển Kinh tế', key: 'Đưa ra hướng dẫn chính sách cụ thể về ứng dụng Internet vào kinh doanh quốc tế, thuế TMĐT, bảo vệ NTD và quyền riêng tư.' },
    { code: 'WIPO', role: 'Tổ chức Sở hữu Trí tuệ Thế giới', key: 'Bảo vệ bản quyền tác giả trong môi trường số và quản lý cơ chế giải quyết tranh chấp tên miền (UDRP).' },
    { code: 'ICANN', role: 'Tổ chức Quản lý Tên miền & Địa chỉ IP', key: 'Quản lý hệ thống tên miền DNS toàn cầu (.com, .org, .vn...) và cấp phát địa chỉ IP.' },
    { code: 'WTO', role: 'Tổ chức Thương mại Thế giới', key: 'Điều phối thương mại dịch vụ quốc tế (GATS), cam kết không đánh thuế hải quan đối với truyền dẫn điện tử.' },
  ];

  function mountTmdtLawSim(host) {
    const st = { tab: 'cases', cid: 'place' };

    function draw() {
      const c = LAW_CASES.find((x) => x.id === st.cid) || LAW_CASES[0];

      host.innerHTML = `
        <div class="vis-box">
          <div class="vis-head">
            <div>
              <div class="vis-title">Phòng xử án Tình huống Luật TMĐT Việt Nam &amp; Tổ chức Pháp lý Quốc tế</div>
              <div class="vis-sub">Bấm chọn từng tình huống thực tế (rất hay ra trong câu Vận dụng Chương 6!) để xem phán quyết &amp; điều luật</div>
            </div>
            <div class="vis-tabs">
              <button class="vis-tab ${st.tab === 'cases' ? 'active' : ''}" data-tab="cases">Tình huống Luật VN</button>
              <button class="vis-tab ${st.tab === 'intl' ? 'active' : ''}" data-tab="intl">5 Tổ chức Quốc tế</button>
            </div>
          </div>

          ${
            st.tab === 'cases'
              ? `
            <div class="row" style="margin-bottom:0.6rem;">
              ${LAW_CASES.map((x) => `<button class="btn btn-sm ${st.cid === x.id ? 'btn-primary' : 'btn-outline'}" data-cid="${x.id}">${esc(x.short)}</button>`).join('')}
            </div>
            <div class="vis-panel">
              <div style="font-size:0.86rem;margin-bottom:0.5rem;"><strong>Tình huống:</strong> ${esc(c.q)}</div>
              <div style="padding:0.55rem 0.7rem;border-radius:8px;background:var(--success-soft);border-left:3px solid var(--success);margin-bottom:0.45rem;">
                <div style="font-weight:800;color:var(--success);font-size:0.88rem;">Phán quyết chuẩn: ${esc(c.ruling)}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.15rem;">Căn cứ: <strong>${esc(c.cite)}</strong></div>
              </div>
              <div style="font-size:0.83rem;color:var(--text-secondary);">${esc(c.explain)}</div>
            </div>
          `
              : `
            <div class="stack-sm">
              ${INTL_ORGS.map(
                (o) => `
                <div class="vis-panel" style="padding:0.55rem 0.75rem;">
                  <div class="row-between" style="margin-bottom:0.2rem;">
                    <strong style="color:var(--primary);">${esc(o.code)}</strong>
                    <span class="tag">${esc(o.role)}</span>
                  </div>
                  <div style="font-size:0.82rem;color:var(--text-secondary);">${esc(o.key)}</div>
                </div>
              `
              ).join('')}
            </div>
          `
          }
        </div>
      `;

      host.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => {
          st.tab = b.getAttribute('data-tab');
          draw();
        })
      );
      host.querySelectorAll('[data-cid]').forEach((b) =>
        b.addEventListener('click', () => {
          st.cid = b.getAttribute('data-cid');
          draw();
        })
      );
    }

    draw();
  }

  // =========================================================================
  // REGISTRY & MOUNT API
  // =========================================================================
  const REGISTRY = {
    'ttnt-agent-peas': mountAgentPeas,
    'ttnt-search-sim': mountSearchSim,
    'ttnt-andor-sim': mountAndOrSim,
    'ttnt-logic-prover': mountLogicProver,
    'ttnt-inference-sim': mountInferenceSim,
    'ttnt-ann-sim': mountAnnSim,
    'ttnt-fuzzy-sim': mountFuzzySim,
    'tmdt-models-sim': mountTmdtModelsSim,
    'tmdt-payment-sig-sim': mountTmdtPaymentSigSim,
    'tmdt-marketing-sim': mountTmdtMarketingSim,
    'tmdt-security-sim': mountTmdtSecuritySim,
    'tmdt-web-wp-sim': mountTmdtWebWpSim,
    'tmdt-law-sim': mountTmdtLawSim,
  };

  function mountAll(rootEl) {
    clearAllTimers();
    if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
    rootEl.querySelectorAll('[data-widget]').forEach((el) => {
      const id = el.getAttribute('data-widget');
      const fn = REGISTRY[id];
      if (typeof fn === 'function') fn(el);
    });
  }

  window.StudyVisuals = {
    REGISTRY,
    mountAll,
    unmountAll: clearAllTimers,
    runSearchTrace,
  };
})();

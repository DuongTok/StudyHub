(function () {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const DEFAULT_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
  const API_BASE = 'https://generativelanguage.googleapis.com/v1beta';

  function findChapterForQuestion(knowledge, q) {
    if (!Array.isArray(knowledge) || !knowledge.length) return null;
    if (q && q.lecture) {
      const byLec = knowledge.find(
        (ch) =>
          ch.id.includes(`lecture-${q.lecture}`) ||
          ch.id.includes(`-ch${q.lecture}-`) ||
          (ch.badge || '').includes(`Lecture ${q.lecture}`) ||
          (ch.badge || '').includes(`Chương ${q.lecture}`)
      );
      if (byLec) return byLec;
    }
    if (q && q.topic) {
      const tLow = q.topic.toLowerCase();
      const byTopic = knowledge.find((ch) => (ch.id + ' ' + ch.title).toLowerCase().includes(tLow.split('-')[0]));
      if (byTopic) return byTopic;
    }
    return knowledge[0];
  }

  function serializeChapterContext(ch, maxChars) {
    if (!ch) return 'Chưa có tài liệu tóm tắt cho chương này.';
    const cap = maxChars || 2800;
    const parts = [`[${ch.badge} — ${ch.title}]`];
    for (const sec of ch.sections || []) {
      parts.push(`\n## ${sec.heading}`);
      if (sec.summary) parts.push(sec.summary);
      if (Array.isArray(sec.points)) {
        sec.points.forEach((p) => parts.push(`- ${p}`));
      }
      if (Array.isArray(sec.steps)) {
        sec.steps.forEach((st) => {
          parts.push(`* [${st.label}] ${st.title}: ${st.detail}${st.formula ? ` (${st.formula})` : ''}`);
        });
      }
      if (sec.table && Array.isArray(sec.table.rows)) {
        parts.push('Bảng: ' + (sec.table.headers || []).join(' | '));
        sec.table.rows.forEach((r) => parts.push('  * ' + r.join(' | ')));
      }
      if (sec.code) parts.push('Lệnh mẫu:\n' + sec.code);
      if (sec.callout) parts.push(`Lưu ý (${sec.callout.title}): ${sec.callout.text}`);
    }
    const text = parts.join('\n');
    return text.length > cap ? text.slice(0, cap) + '\n...(rút gọn)' : text;
  }

  function buildQuestionContextBlock(subjectMeta, q, userSel, knowledge) {
    const ch = findChapterForQuestion(knowledge, q);
    const chText = serializeChapterContext(ch, 4500);
    const opts = (q.options || []).map((o, i) => `${LETTERS[i]}. ${o}`).join('\n');
    const corrText = (q.correct || []).map((i) => `${LETTERS[i]} (${q.options[i] || ''})`).join('; ');
    const selText =
      Array.isArray(userSel) && userSel.length
        ? userSel.map((i) => `${LETTERS[i]} (${q.options[i] || ''})`).join('; ')
        : 'Chưa chọn';

    return [
      `MÔN HỌC: ${subjectMeta?.name || ''}`,
      q.lecture ? `CHƯƠNG / LECTURE: Lecture ${q.lecture}` : '',
      `CÂU HỎI (${q.id}): ${q.question}`,
      `CÁC ĐÁP ÁN:\n${opts}`,
      `NGƯỜI HỌC ĐÃ CHỌN: ${selText}`,
      `ĐÁP ÁN ĐÚNG THEO ĐỀ: ${corrText}`,
      q.explanation ? `GIẢI THÍCH GỐC TRONG NGÂN HÀNG: ${q.explanation}` : '',
      q.examNote ? `LƯU Ý ĐÁP ÁN / BẪY ĐỀ: ${q.examNote}` : '',
      `\nTÀI LIỆU CHUẨN TRONG GIÁO TRÌNH / SLIDE CỦA CHƯƠNG NÀY:\n${chText}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  function mapGeminiError(status, errMsg) {
    if (status === 400 || status === 401 || status === 403) {
      return `API Key không hợp lệ hoặc yêu cầu bị từ chối (${status}${errMsg ? ': ' + errMsg : ''}). Hãy kiểm tra lại Gemini API Key / model trong Cài đặt AI.`;
    }
    if (status === 404) {
      return `Model hiện tại không khả dụng (${errMsg || '404'}). Hãy mở "Cài đặt AI" và bấm "Kiểm tra Key & Tải danh sách Model" để chọn model khác.`;
    }
    if (status === 429) {
      return `Đã chạm giới hạn lượt gọi miễn phí (HTTP 429 Rate Limit). Hãy đợi 30–60 giây rồi hỏi lại (hoặc chuyển sang model flash-lite nhanh hơn).`;
    }
    return `Lỗi kết nối Gemini API${status ? ` (${status})` : ''}: ${errMsg || 'Không thể kết nối mạng hoặc dịch vụ đang bận.'}`;
  }

  function buildGenerationConfig(cleanModel, responseMimeType, includeThinkingHint) {
    const cfg = {
      temperature: 0.3,
      maxOutputTokens: 1000,
    };
    if (responseMimeType) {
      cfg.responseMimeType = responseMimeType;
    }
    if (includeThinkingHint) {
      if (cleanModel.startsWith('gemini-3')) {
        cfg.thinkingConfig = { thinkingLevel: 'low' };
      } else if (cleanModel.startsWith('gemini-2.5')) {
        cfg.thinkingConfig = { thinkingBudget: 0 };
      }
    }
    return cfg;
  }

  function extractTextFromResponse(data) {
    const parts = data?.candidates?.[0]?.content?.parts || [];
    return parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
  }

  async function readSseStream(res, onChunk) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let fullText = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const delta = extractTextFromResponse(parsed);
          if (delta) {
            fullText += delta;
            if (typeof onChunk === 'function') onChunk(fullText);
          }
        } catch {}
      }
    }
    return fullText.trim();
  }

  async function callGemini({ apiKey, model, systemInstruction, contents, responseMimeType, signal, onChunk }) {
    const cleanKey = (apiKey || '').trim();
    if (!cleanKey) {
      throw new Error('Chưa nhập Gemini API Key. Hãy mở "Cài đặt AI" ở thanh bên trái để dán Key miễn phí từ Google AI Studio.');
    }
    const cleanModel = (model || DEFAULT_MODELS[0]).replace(/^models\//, '').trim();
    const useStream = typeof onChunk === 'function';

    const executeRequest = async (useThinkingHint, forceNonStream) => {
      const streaming = useStream && !forceNonStream;
      const endpoint = streaming ? ':streamGenerateContent?alt=sse' : ':generateContent';
      const url = `${API_BASE}/models/${encodeURIComponent(cleanModel)}${endpoint}`;
      const body = {
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: buildGenerationConfig(cleanModel, responseMimeType, useThinkingHint),
      };

      let res;
      try {
        res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': cleanKey,
          },
          body: JSON.stringify(body),
          signal,
        });
      } catch (err) {
        if (err && err.name === 'AbortError') {
          throw err;
        }
        throw new Error(`Không gọi được Gemini API (kiểm tra kết nối Internet): ${err.message}`);
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const errMsg = errData?.error?.message || '';
        // If a specific model rejects thinkingConfig with HTTP 400, retry once cleanly without it
        if (res.status === 400 && useThinkingHint && /thinking/i.test(errMsg)) {
          return executeRequest(false, forceNonStream);
        }
        throw new Error(mapGeminiError(res.status, errMsg));
      }

      if (streaming && res.body && typeof res.body.getReader === 'function') {
        const streamedText = await readSseStream(res, onChunk);
        if (streamedText) return streamedText;
        return executeRequest(useThinkingHint, true);
      }

      const data = await res.json().catch(() => ({}));
      const text = extractTextFromResponse(data).trim();
      if (!text) {
        throw new Error('Gemini không trả về nội dung (có thể bị giới hạn token hoặc bộ lọc an toàn).');
      }
      return text;
    };

    return executeRequest(true, false);
  }

  function normalizeAlternatingHistory(history) {
    const cleaned = [];
    for (const m of (history || []).slice(-8)) {
      const role = m.role === 'user' ? 'user' : 'model';
      if (cleaned.length && cleaned[cleaned.length - 1].role === role) {
        cleaned[cleaned.length - 1] = { role, parts: [{ text: m.text }] };
      } else {
        cleaned.push({ role, parts: [{ text: m.text }] });
      }
    }
    // Ensure the last item in history before current prompt is 'model'
    if (cleaned.length && cleaned[cleaned.length - 1].role === 'user') {
      cleaned.pop();
    }
    return cleaned;
  }

  async function askQuestion({ apiKey, model, subjectMeta, curQ, userSelectedIndices, knowledge, history, prompt, signal, onChunk }) {
    const ctxBlock = buildQuestionContextBlock(subjectMeta, curQ, userSelectedIndices, knowledge);
    const systemInstruction = [
      'Bạn là gia sư ôn thi đại học cực kỳ thông minh, súc tích và bám sát giáo trình.',
      'NGUYÊN TẮC BẮT BUỘC:',
      '1. Trả lời bằng tiếng Việt rõ ràng, chia ý ngắn gọn dễ nhớ (tối đa ~180–250 từ trừ khi người học hỏi sâu).',
      '2. Tuyệt đối bám sát TÀI LIỆU CHUẨN TRONG GIÁO TRÌNH / SLIDE và ĐÁP ÁN ĐÚNG được cung cấp. Không bịa công thức, cổng mạng hay thông số ngoài slide.',
      '3. Nếu người học chọn sai đáp án, chỉ thẳng vì sao đáp án đó sai hoặc dễ dính bẫy nào; đồng thời phân biệt ngắn với đáp án đúng.',
      '4. Kết thúc bằng 1 câu chốt "Mẹo nhớ nhanh" súc tích.',
    ].join('\n');

    const contents = [
      {
        role: 'user',
        parts: [{ text: `Ngữ cảnh câu hỏi và kiến thức chương:\n${ctxBlock}` }],
      },
      {
        role: 'model',
        parts: [{ text: 'Đã nắm rõ câu hỏi, đáp án chuẩn và tài liệu slide của chương. Bạn cần giải thích điểm nào?' }],
      },
      ...normalizeAlternatingHistory(history),
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ];

    return callGemini({ apiKey, model, systemInstruction, contents, signal, onChunk });
  }

  function fallbackNoteDraft(curQ, history) {
    const lastAi = [...(history || [])].reverse().find((m) => m.role === 'ai');
    const corrText = (curQ.correct || []).map((i) => `${LETTERS[i]}. ${curQ.options[i] || ''}`).join('; ');
    return {
      title: curQ.question.length > 72 ? curQ.question.slice(0, 72) + '…' : curQ.question,
      takeaway: (lastAi ? lastAi.text.replace(/\s+/g, ' ').slice(0, 260) : curQ.explanation) || `Đáp án đúng: ${corrText}`,
      trap: curQ.examNote || curQ.explanation || `Cần phân biệt kỹ để chọn đúng: ${corrText}`,
    };
  }

  async function extractNote({ apiKey, model, subjectMeta, curQ, knowledge, history }) {
    const ch = findChapterForQuestion(knowledge, curQ);
    const transcript = (history || [])
      .slice(-8)
      .map((m) => `${m.role === 'user' ? 'Sinh viên hỏi' : 'Gia sư AI'}: ${m.text}`)
      .join('\n\n');

    const systemInstruction = [
      'Nhiệm vụ của bạn là chắt lọc hội thoại hỏi-đáp thành 1 ghi chú ôn tập siêu cô đọng để lưu vào phần Tổng hợp kiến thức của chương.',
      'Trả về DUY NHẤT JSON hợp lệ có đúng 3 trường chuỗi:',
      '{ "title": "Tiêu đề ngắn <= 12 từ", "takeaway": "Kiến thức cốt lõi rút ra sau khi giải thích (1-3 câu súc tích, giữ nguyên thông số/lệnh chuẩn)", "trap": "Điểm dễ nhầm / bẫy trắc nghiệm cần cảnh giác khi làm bài (1 câu)" }',
    ].join('\n');

    const userPrompt = [
      `Môn: ${subjectMeta?.name || ''} | ${ch ? ch.badge : `Lecture ${curQ.lecture || '?'}`}`,
      `Câu hỏi (${curQ.id}): ${curQ.question}`,
      `Đáp án đúng: ${(curQ.correct || []).map((i) => `${LETTERS[i]}. ${curQ.options[i]}`).join('; ')}`,
      `\nHội thoại vừa trao đổi:\n${transcript}`,
    ].join('\n');

    const raw = await callGemini({
      apiKey,
      model,
      systemInstruction,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      responseMimeType: 'application/json',
    });

    try {
      const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      return {
        title: String(parsed.title || '').trim() || fallbackNoteDraft(curQ, history).title,
        takeaway: String(parsed.takeaway || '').trim() || fallbackNoteDraft(curQ, history).takeaway,
        trap: String(parsed.trap || '').trim() || fallbackNoteDraft(curQ, history).trap,
      };
    } catch {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) {
        try {
          const parsed = JSON.parse(m[0]);
          return {
            title: String(parsed.title || '').trim() || fallbackNoteDraft(curQ, history).title,
            takeaway: String(parsed.takeaway || '').trim() || fallbackNoteDraft(curQ, history).takeaway,
            trap: String(parsed.trap || '').trim() || fallbackNoteDraft(curQ, history).trap,
          };
        } catch {}
      }
      return fallbackNoteDraft(curQ, history);
    }
  }

  async function listAvailableModels(apiKey) {
    const cleanKey = (apiKey || '').trim();
    if (!cleanKey) {
      throw new Error('Vui lòng nhập Gemini API Key trước.');
    }
    const url = `${API_BASE}/models`;
    const res = await fetch(url, {
      headers: { 'x-goog-api-key': cleanKey },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(mapGeminiError(res.status, data?.error?.message));
    }
    const models = (data.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map((m) => m.name.replace(/^models\//, ''))
      .filter(
        (id) =>
          id.startsWith('gemini') &&
          !/tts|image|embedding|customtools|computer-use|robotics/i.test(id)
      );

    models.sort((a, b) => {
      const score = (id) => (id.includes('flash-lite') ? 0 : id.includes('flash') ? 1 : 2);
      return score(a) - score(b) || b.localeCompare(a);
    });
    return models.length ? models : [...DEFAULT_MODELS];
  }

  function renderMarkdownSafe(text, escFn) {
    const escaped = escFn(text || '');
    const lines = escaped.split(/\r?\n/);
    const out = [];
    let inList = false;

    const formatInline = (s) =>
      s
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    for (const line of lines) {
      const trimmed = line.trim();
      if (/^[-*]\s+/.test(trimmed)) {
        if (!inList) {
          out.push('<ul>');
          inList = true;
        }
        out.push(`<li>${formatInline(trimmed.replace(/^[-*]\s+/, ''))}</li>`);
      } else {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
        if (trimmed) {
          out.push(`<div style="margin-bottom:0.25rem;">${formatInline(trimmed)}</div>`);
        }
      }
    }
    if (inList) out.push('</ul>');
    return out.join('');
  }

  window.StudyAI = {
    DEFAULT_MODELS,
    findChapterForQuestion,
    serializeChapterContext,
    askQuestion,
    extractNote,
    fallbackNoteDraft,
    listAvailableModels,
    renderMarkdownSafe,
  };
})();

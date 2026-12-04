(function() {
  // ==========================================
  // STYLES — driven by the site's design tokens, so both themes just work
  // ==========================================
  const styles = `
    .ai-chat-widget {
      position: fixed; bottom: 20px; right: 20px;
      z-index: 35; font-family: var(--font-geist), system-ui, sans-serif;
      display: flex; flex-direction: column; align-items: flex-end; pointer-events: none;
      color: var(--ink);
    }
    @media (min-width: 768px) { .ai-chat-widget { bottom: 28px; right: 28px; } }

    .ai-chat-button-area { pointer-events: all; position: relative; display: flex; justify-content: flex-end; }

    .ai-chat-badge {
      position: absolute; bottom: 60px; right: 0;
      background: var(--raised); color: var(--ink);
      border: 1px solid var(--line); box-shadow: var(--shadow-md);
      padding: 9px 13px; border-radius: 10px;
      font-size: 0.8125rem; white-space: nowrap; pointer-events: none;
      opacity: 0; transform: translateY(6px);
      transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out);
    }
    .ai-chat-badge.visible { opacity: 1; transform: none; }

    .ai-chat-toggle-btn {
      width: 48px; height: 48px; border-radius: 999px;
      background: var(--ink); color: var(--canvas);
      border: none; box-shadow: var(--shadow-md);
      display: grid; place-items: center; padding: 0; cursor: pointer;
      transition: transform 200ms var(--ease-out), background-color 200ms var(--ease-out);
    }
    .ai-chat-toggle-btn:hover { transform: translateY(-1px); }
    .ai-chat-toggle-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

    .ai-chat-window {
      background: var(--raised); color: var(--ink);
      border: 1px solid var(--line); border-radius: 14px;
      width: 380px; max-width: calc(100vw - 40px);
      height: 560px; max-height: calc(100dvh - 120px);
      margin-bottom: 12px; display: flex; flex-direction: column; overflow: hidden;
      box-shadow: var(--shadow-lg);
      opacity: 0; transform: translateY(8px) scale(0.98); transform-origin: bottom right;
      pointer-events: none; visibility: hidden;
      transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out), visibility 0s linear 220ms;
    }
    .ai-chat-window.ai-chat-visible {
      opacity: 1; transform: none; pointer-events: all; visibility: visible;
      transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out);
    }

    .ai-chat-header {
      padding: 14px 16px 14px 18px; border-bottom: 1px solid var(--line);
      display: flex; justify-content: space-between; align-items: center;
    }
    .ai-chat-title { margin: 0; font-size: 0.9375rem; font-weight: 500; letter-spacing: -0.01em; }
    .ai-chat-sub { font-family: var(--font-geist-mono), monospace; font-size: 0.6875rem; color: var(--ink-subtle); margin-top: 2px; }
    .ai-chat-close {
      width: 32px; height: 32px; border-radius: 8px; border: 0; background: transparent;
      color: var(--ink-muted); display: grid; place-items: center; cursor: pointer;
    }
    .ai-chat-close:hover { background: var(--surface); color: var(--ink); }

    .ai-chat-messages { flex: 1; overflow-y: auto; padding: 18px; display: flex; flex-direction: column; gap: 12px; }

    .ai-chat-msg {
      max-width: 85%; padding: 10px 13px; border-radius: 12px;
      font-size: 0.875rem; line-height: 1.6; overflow-wrap: anywhere;
      animation: ai-msg-in 220ms var(--ease-out) both;
    }
    .ai-chat-msg p { margin: 0; }
    .ai-chat-msg p + p { margin-top: 0.6em; }
    @keyframes ai-msg-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }

    .ai-chat-msg.user { align-self: flex-end; background: var(--ink); color: var(--canvas); border-bottom-right-radius: 4px; }
    .ai-chat-msg.bot { align-self: flex-start; background: var(--surface); color: var(--ink); border-bottom-left-radius: 4px; }

    .ai-chat-chips-container { padding: 0 18px 14px; display: flex; flex-wrap: wrap; gap: 6px; }
    .ai-chat-chip {
      background: transparent; border: 1px solid var(--line-strong); color: var(--ink-muted);
      padding: 6px 11px; border-radius: 8px; font-size: 0.8125rem; cursor: pointer;
      font-family: inherit;
      transition: border-color 150ms, color 150ms;
    }
    .ai-chat-chip:hover { border-color: var(--ink-subtle); color: var(--ink); }

    .ai-chat-input-area { padding: 12px; border-top: 1px solid var(--line); display: flex; gap: 8px; }
    .ai-chat-input {
      flex: 1; min-width: 0; background: var(--canvas); border: 1px solid var(--line-strong); color: var(--ink);
      padding: 10px 12px; border-radius: 10px; outline: none; font-family: inherit; font-size: 0.9375rem;
    }
    .ai-chat-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    .ai-chat-send {
      background: var(--ink); color: var(--canvas); border: none; border-radius: 10px;
      width: 42px; min-width: 42px; display: grid; place-items: center; cursor: pointer;
    }
    .ai-chat-send:focus-visible, .ai-chat-chip:focus-visible, .ai-chat-close:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

    .ai-typing-indicator { display: none; align-self: flex-start; background: var(--surface); padding: 12px 14px; border-radius: 12px; gap: 4px; }
    .ai-typing-indicator.active { display: flex; }
    .ai-typing-dot { width: 5px; height: 5px; background: var(--ink-subtle); border-radius: 50%; animation: ai-typing 1.2s infinite ease-in-out both; }
    .ai-typing-dot:nth-child(2) { animation-delay: 0.15s; }
    .ai-typing-dot:nth-child(3) { animation-delay: 0.3s; }
    @keyframes ai-typing { 0%, 80%, 100% { opacity: 0.3; } 40% { opacity: 1; } }

    .ai-hidden { display: none !important; }

    @media (prefers-reduced-motion: reduce) {
      .ai-chat-widget * { animation: none !important; transition: none !important; }
    }
  `;

  const chatIconSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  const closeIconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';

  const widgetHtml = `
    <div class="ai-chat-window" id="ai-chat-window" role="dialog" aria-label="Chat with Saral's assistant" aria-hidden="true">
      <div class="ai-chat-header">
        <div>
          <h2 class="ai-chat-title">Saral's assistant</h2>
          <div class="ai-chat-sub">Answers questions about Saral's work</div>
        </div>
        <button type="button" class="ai-chat-close" id="ai-chat-close" aria-label="Close chat">${closeIconSvg}</button>
      </div>
      <div class="ai-chat-messages" id="ai-chat-messages" aria-live="polite">
        <div class="ai-chat-msg bot"><p>Hi! Ask me anything about Saral.</p></div>
      </div>
      <div class="ai-typing-indicator" id="ai-typing-indicator" aria-hidden="true"><div class="ai-typing-dot"></div><div class="ai-typing-dot"></div><div class="ai-typing-dot"></div></div>
      <div class="ai-chat-chips-container" id="ai-chat-chips">
        <button type="button" class="ai-chat-chip" data-q="What are your core skills?">Core skills</button>
        <button type="button" class="ai-chat-chip" data-q="Tell me about your projects.">Projects</button>
        <button type="button" class="ai-chat-chip" data-q="Where have you worked?">Experience</button>
      </div>
      <form class="ai-chat-input-area" id="ai-chat-form">
        <label for="ai-chat-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">Your question</label>
        <input type="text" class="ai-chat-input" id="ai-chat-input" placeholder="Ask about Saral…" autocomplete="off">
        <button type="submit" class="ai-chat-send" id="ai-chat-send" aria-label="Send">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </form>
    </div>

    <div class="ai-chat-button-area">
      <div class="ai-chat-badge" id="ai-chat-badge" aria-hidden="true">Questions? Ask my assistant</div>
      <button type="button" class="ai-chat-toggle-btn" id="ai-chat-toggle" aria-label="Open chat" aria-expanded="false" aria-controls="ai-chat-window">
        <span class="chat-icon" style="display:grid">${chatIconSvg}</span>
        <span class="close-icon" style="display:none">${closeIconSvg}</span>
      </button>
    </div>
  `;

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function init() {
    if (!document.body) { setTimeout(init, 100); return; }
    const styleTag = document.createElement('style'); styleTag.textContent = styles; document.head.appendChild(styleTag);
    const wrapper = document.createElement('div'); wrapper.className = 'ai-chat-widget'; wrapper.innerHTML = widgetHtml; document.body.appendChild(wrapper);

    const win = document.getElementById('ai-chat-window');
    const toggle = document.getElementById('ai-chat-toggle');
    const closeBtn = document.getElementById('ai-chat-close');
    const badge = document.getElementById('ai-chat-badge');
    const chatIcon = toggle.querySelector('.chat-icon');
    const closeIcon = toggle.querySelector('.close-icon');
    const form = document.getElementById('ai-chat-form');
    const input = document.getElementById('ai-chat-input');
    const msgArea = document.getElementById('ai-chat-messages');
    const chips = document.getElementById('ai-chat-chips');
    const typing = document.getElementById('ai-typing-indicator');

    let isOpen = false; let isTyping = false; const history = [];

    // Badge: show once after a short delay, then hide
    setTimeout(() => {
      if (!isOpen) {
        badge.classList.add('visible');
        setTimeout(() => badge.classList.remove('visible'), 8000);
      }
    }, 4000);

    function setOpen(next) {
      isOpen = next;
      win.classList.toggle('ai-chat-visible', isOpen);
      win.setAttribute('aria-hidden', String(!isOpen));
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close chat' : 'Open chat');
      chatIcon.style.display = isOpen ? 'none' : 'grid';
      closeIcon.style.display = isOpen ? 'grid' : 'none';
      if (isOpen) {
        badge.classList.remove('visible');
        setTimeout(() => input.focus(), 100);
      }
    }

    toggle.addEventListener('click', () => setOpen(!isOpen));
    closeBtn.addEventListener('click', () => { setOpen(false); toggle.focus(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) { setOpen(false); toggle.focus(); }
    });

    form.addEventListener('submit', (e) => { e.preventDefault(); const t = input.value.trim(); if (t) sendMessage(t); });
    chips.addEventListener('click', (e) => { const c = e.target.closest('.ai-chat-chip'); if (c) { chips.classList.add('ai-hidden'); sendMessage(c.getAttribute('data-q')); } });

    async function sendMessage(text) {
      if (isTyping) return;
      chips.classList.add('ai-hidden');
      appendMsg(text, 'user');
      input.value = '';
      history.push({ role: "user", parts: [{ text }] });
      setTyping(true);

      let botContent = "";
      let currentBotMsgEl = null;
      let buffer = ""; // Buffer to handle partial SSE chunks

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ history })
        });

        if (!res.ok) throw new Error('API Error');

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        setTyping(false);
        currentBotMsgEl = createBotMsgEl();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          // Keep the last partial line in the buffer
          buffer = lines.pop();

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6).trim();
              if (dataStr === '[DONE]') continue;
              try {
                const data = JSON.parse(dataStr);
                const part = data.candidates?.[0]?.content?.parts?.[0]?.text;
                if (part) {
                  botContent += part;
                  currentBotMsgEl.innerHTML = parseMd(botContent);
                  msgArea.scrollTop = msgArea.scrollHeight;
                }
              } catch (e) {
                // Fragmented JSON, will stay in buffer
              }
            }
          }
        }

        history.push({ role: "model", parts: [{ text: botContent }] });
      } catch (err) {
        setTyping(false);
        if (currentBotMsgEl) currentBotMsgEl.innerHTML = "<p>Sorry, I encountered an error. Please try again.</p>";
        else appendMsg("Error occurred.", "bot");
      }
    }

    function createBotMsgEl() {
      const m = document.createElement('div'); m.className = 'ai-chat-msg bot';
      m.innerHTML = '<p style="opacity:0.5">Thinking…</p>';
      msgArea.appendChild(m); msgArea.scrollTop = msgArea.scrollHeight;
      return m;
    }

    function appendMsg(t, s) {
      const m = document.createElement('div'); m.className = 'ai-chat-msg ' + s;
      if (s === 'bot') m.innerHTML = parseMd(t); else m.textContent = t;
      msgArea.appendChild(m); msgArea.scrollTop = msgArea.scrollHeight;
    }

    function setTyping(t) {
      isTyping = t; typing.classList.toggle('active', t);
      if (t) { msgArea.appendChild(typing); msgArea.scrollTop = msgArea.scrollHeight; }
    }

    function parseMd(t) {
      if (!t) return "";
      // Escape first, then apply the small markdown subset we support
      const html = escapeHtml(t)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>');
      return '<p>' + html + '</p>';
    }
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();

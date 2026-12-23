(() => {
  const root = document.querySelector('#agent-traces');
  const get = selector => root.querySelector(selector);
  const slider = get('#trace-slider');
  const [prev, next] = root.querySelectorAll('.trace-bar button');
  const jump = get('.trace-jump');
  const tabs = get('.trace-tabs');
  const el = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  function message(node, text) {
    node.replaceChildren();
    for (const part of text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)) {
      if (part.startsWith('**')) node.append(el('strong', part.slice(2,-2)));
      else if (part.startsWith('`')) node.append(el('code', part.slice(1,-1)));
      else node.append(part);
    }
  }

  const source = get('.trace-source pre');
  const copy = get('.trace-source button');
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(source.textContent);
      copy.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(source);
      copy.textContent = 'Text selected';
    }
    clearTimeout(reset);
    reset = setTimeout(() => copy.textContent = 'Copy prompt', 1800);
  };

  let task, trials;
  const play = get('.trace-play');
  const result = get('.trace-result');
  let animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let replayTimer;
  function renderResult(n) {
    clearTimeout(replayTimer);
    const steps = task.frames[n - 1];
    const path = 'media/traces/' + task.key + '/' + n;
    const speed = steps[steps.length - 1] <= 36 ? 1 : 4;
    play.textContent = animate ? 'Stop · ' + speed + '×' : 'Play · ' + speed + '×';
    result.alt = task.title + ', rollout ' + n + (animate ? ' replay' : ' final frame');
    result.src = path + '-' + steps[steps.length - 1] + '.jpg';
    if (animate) {
      // Avoid downloading intermediate GIFs while the slider moves.
      replayTimer = setTimeout(() => { result.src = path + '.gif'; }, 120);
    }
  }
  play.onclick = () => {
    animate = !animate;
    renderResult(slider.valueAsNumber);
  };
  function show(n) {
    const last = trials.length;
    slider.value = n;
    slider.style.setProperty('--progress', (n - 1) / (last - 1) * 100 + '%');
    get('output').textContent = n + ' / ' + last;
    prev.disabled = n === 1;
    next.disabled = n === last;
    renderResult(n);

    const trial = trials[n-1];
    const diff = get('.trace-weights div');
    const status = n === 1 ? 'Initial network' : trial.changes.length ? 'Network updated' : 'Network reused';
    get('.trace-weights summary').textContent = status + (n > 1 ? ' · vs. rollout ' + (n-1) : '');
    diff.replaceChildren();
    if (task.key === 'pokes') {
      get('.trace-weights summary').textContent = status + ' · ' + (n < 9 ? 'No force feedback' : n === 9 ? 'Force feedback added' : 'Force feedback active');
    }
    if (!trial.changes.length) {
      diff.append(el('p', 'All saved weights, biases and network settings match the previous rollout.'));
    }
    for (const [key, a, b, idx, oldValue, newValue] of trial.changes) {
      const row = el('p', '');
      row.append(el('code', key + ' '));
      if (idx) {
        row.append(a.toLocaleString('en-US') + ' of ' + b.toLocaleString('en-US') + ' values changed');
        row.append(el('small', 'Largest change at [' + idx.join(', ') + ']   ' + oldValue + ' → ' + newValue));
      } else {
        if (/^[Wb]/.test(key)) row.append('shape ');
        row.append(n === 1 ? b : a + ' → ' + b);
      }
      diff.append(row);
    }

    const reply = get('.trace-message');
    reply.replaceChildren();
    for (const [phase, text] of trial.messages) {
      const byline = el('div', '');
      byline.className = 'trace-byline';
      byline.append(el('strong', 'GPT-6.3 Astra'), el('span', phase + (n === last ? '' : ' ' + n)));
      const body = el('p', '');
      message(body, text);
      reply.append(byline, body);
    }
    if (!trial.messages.length) {
      const quiet = el('p', 'No message from Astra for this rollout.');
      quiet.className = 'trace-muted';
      reply.append(quiet);
    }
    jump.hidden = n === last;
    jump.onclick = () => show(n + 1);
    get('.trace-activity summary').textContent = 'Code & tool calls · ' + trial.commands + (trial.commands === 1 ? ' command' : ' commands');
    get('.trace-feedback summary').textContent = 'Simulator feedback · ' + trial.run.match(/\d+ steps?/)[0];
    for (const panel of panels) {
      panel.querySelector('div').replaceChildren();
      if (panel.open) fill(panel);
    }
  }

  // Fetch the larger command transcripts only when a reader opens a log.
  const panels = [get('.trace-activity'), get('.trace-feedback')];
  window.wispActivity = {};
  const pending = new Map();
  function load(key) {
    if (!pending.has(key)) {
      pending.set(key, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.onload = () => resolve(window.wispActivity[key]);
        script.onerror = () => { pending.delete(key); reject(new Error(key)); };
        script.src = 'site/trace-' + key + '.js';
        document.head.append(script);
      }));
    }
    return pending.get(key);
  }
  function raw(text) {
    const pre = el('pre', text);
    pre.tabIndex = 0;
    return pre;
  }
  async function fill(panel) {
    const key = task.key, n = slider.valueAsNumber;
    const body = panel.querySelector('div');
    body.textContent = 'Loading…';
    let logs;
    try {
      logs = await load(key);
    } catch {
      if (task.key === key) body.textContent = 'Could not load the log. Reopen to retry.';
      return;
    }
    if (task.key !== key || n !== slider.valueAsNumber) return;
    const log = logs[n - 1];
    if (panel === panels[1]) {
      const frames = el('div', '');
      frames.className = 'trace-frames';
      frames.replaceChildren(...task.frames[n-1].map(step => {
        const fig = el('figure', '');
        const img = new Image();
        const time = (step / 20).toFixed(1) + ' s';
        img.alt = task.title + ', rollout ' + n + ' at ' + time;
        img.src = 'media/traces/' + task.key + '/' + n + '-' + step + '.jpg';
        fig.append(img, el('figcaption', time));
        return fig;
      }));

      body.replaceChildren(frames, raw(log.find(event => event.type === 'run_trial result').out));
      return;
    }
    body.replaceChildren();
    let phase = n === 1 ? 'Before rollout 1' : 'Between rollouts ' + (n-1) + ' and ' + n;
    let heading = '';
    for (const event of log) {
      if (event.type === 'run_trial result') {
        body.append(el('p', 'run_trial() returned · See simulator feedback below'));
        phase = 'After rollout ' + n;
        continue;
      }
      if (phase !== heading) {
        body.append(el('b', phase));
        heading = phase;
      }
      if (event.type === 'shell') {
        const block = el('article', '');
        block.append(el('span', 'Shell · exit ' + event.exit), raw(event.code));
        if (event.out) {
          const output = el('details', '');
          output.append(el('summary', 'Command output'), raw(event.out));
          block.append(output);
        }
        body.append(block);
      } else if (event.type === 'message') {
        const note = el('p', '');
        message(note, event.text);
        body.append(note);
      } else if (event.type === 'view_trial result') {
        body.append(raw(event.out));
      } else {
        const args = Object.entries(event.args).map(([name,value]) => name + '=' + JSON.stringify(value));
        body.append(el('code', event.type + '(' + args.join(', ') + ')'));
        if (event.type === 'run_trial') phase = 'During rollout ' + n;
      }
    }
  }
  for (const panel of panels) panel.ontoggle = () => { if (panel.open) fill(panel); };
  function select(index) {
    task = wispTraces[index];
    trials = task.trials;
    const input = get('.trace-input');
    input.src = 'media/traces/' + task.key + '/input.jpg';
    input.alt = task.title + ' image supplied to Astra at the start of the session';
    get('.trace-analysis small').textContent = 'The scripts generated weights between rollouts. Images were analyzed offline.' +
      (task.key !== 'pokes' ? ' The final network did not use fingertip force inputs.' : '');
    [...tabs.children].forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    const plan = el('p', '');
    message(plan, task.initial);
    message(get('.trace-analysis p'), task.analysis);
    source.textContent = task.prompt;
    source.scrollTop = 0;
    copy.textContent = 'Copy prompt';
    get('.trace-plan div').replaceChildren(plan);
    root.querySelectorAll('details:not(.trace-prompt):not(.trace-analysis)').forEach(d => d.open = false);
    show(1);
  }
  prev.onclick = () => show(slider.valueAsNumber - 1);
  next.onclick = () => show(slider.valueAsNumber + 1);
  slider.oninput = () => show(slider.valueAsNumber);
  wispTraces.forEach(({title}, i) => {
    const tab = el('button', title);
    tab.type = 'button';
    tab.onclick = () => select(i);
    tabs.append(tab);
  });
  const params = new URLSearchParams(location.search);
  select(Math.max(0, wispTraces.findIndex(t => t.key === params.get('trace'))));
  const rollout = Number(params.get('rollout'));
  if (Number.isInteger(rollout) && rollout >= 1 && rollout <= trials.length) show(rollout);
  const appendix = document.getElementById('appendix');
  appendix.hidden = false;
  const anchor = location.hash === '#appendix' ? appendix : location.hash === '#agent-traces' ? root : null;
  if (anchor) {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(event, cancel, {once:true, passive:true, signal:controller.signal});
    }
    window.addEventListener('load', async () => {
      await document.fonts.ready;
      if (!controller.signal.aborted && location.hash === '#' + anchor.id) {
        anchor.scrollIntoView({behavior:'instant'});
      }
      cancel();
    }, {once:true});
  }
})();

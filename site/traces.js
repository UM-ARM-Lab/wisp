(() => {
  const root = document.querySelector('#agent-traces');
  const get = selector => root.querySelector(selector);
  const slider = get('#trace-slider');
  const [prev, next] = root.querySelectorAll('.trace-bar button');
  const ticks = get('.trace-ticks');
  const tabs = get('.trace-groups');
  const jump = get('.trace-jump');
  const el = (tag, text, className = '') => {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  };

  let task, trials, stages;
  const play = get('.trace-play');
  const result = get('.trace-result');
  let animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let replayTimer;
  function renderResult(n) {
    clearTimeout(replayTimer);
    const steps = task.frames[n - 1];
    const path = 'media/traces/' + task.key + '/' + n;
    play.textContent = animate ? 'Stop · 1×' : 'Play · 1×';
    result.alt = (task.group ? 'Real-world ' : 'Simulated ') + task.title.toLowerCase() + ', rollout ' + n + (animate ? ' replay' : ' final frame');
    result.src = path + '-' + steps[steps.length - 1] + '.jpg';
    if (animate) {
      // Avoid downloading intermediate GIFs while the slider moves.
      const still = result.src;
      replayTimer = setTimeout(() => {
        const replay = new Image();
        // Keep the still on screen until the replay is ready.
        replay.onload = () => { if (animate && result.src === still) result.src = replay.src; };
        replay.src = path + '.gif?v=6';
      }, 120);
    }
  }
  play.onclick = () => {
    animate = !animate;
    renderResult(slider.valueAsNumber);
  };
  const range = (a, b) => a === b ? 'Rollout ' + a : 'Rollouts ' + a + '–' + b;
  function show(n) {
    const last = trials.length;
    const index = stages.findIndex(stage => n <= stage.end);
    const {start, end, found, changed, updated} = stages[index];
    slider.value = n;
    slider.setAttribute('aria-valuetext', n + ' of ' + last);
    [...ticks.children].forEach((tick, i) => {
      tick.classList.toggle('current', i === n - 1);
      tick.classList.toggle('stage', i >= start - 1 && i < end);
    });
    get('output').textContent = n + ' / ' + last;
    prev.disabled = n === 1;
    next.disabled = n === last;
    renderResult(n);
    const steps = Number(trials[n-1].run.match(/(\d+) steps?/)[1]);
    get('.trace-duration').textContent = 'Rollout ' + n + ' · ' + (steps / 20).toFixed(1) + ' s';

    root.classList.toggle('trace-plain', !found);
    get('.trace-message').replaceChildren(...!found ? [] : [
      el('span', range(start, end), 'trace-range'),
      el('h4', 'Found'), el('p', found),
      el('h4', updated ? 'Changed' : changed ? 'Then' : 'Final policy'),
      el('p', changed || (task.group ? 'These weights became the final policy.' : 'Astra kept these weights.'))]);
    const following = stages[index + 1];
    jump.hidden = !following;
    if (following) {
      jump.textContent = 'Next: ' + range(following.start, following.end).toLowerCase() + ' →';
      jump.onclick = () => show(following.end);
    }
  }
  function select(index) {
    task = wispTraces[index];
    trials = task.trials;
    let start = 1;
    // Without a summary, step through the recordings one by one.
    const summary = wispSummaries[task.key] || trials.map((_, i) => [i + 1]);
    stages = summary.map(([end, found, changed]) => {
      // A key change means the network differs in the rollout that follows.
      const updated = end < trials.length && trials[end].changes.length > 0;
      const stage = {start, end, found, changed, updated};
      start = end + 1;
      return stage;
    });
    slider.max = trials.length;
    root.style.setProperty('--rollouts', trials.length);
    ticks.replaceChildren(...trials.map((_, i) =>
      el('i', '', stages.some(stage => stage.updated && stage.end === i + 1) ? 'key' : '')));
    tabs.querySelectorAll('button').forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    show(1);
  }
  prev.onclick = () => show(slider.valueAsNumber - 1);
  next.onclick = () => show(slider.valueAsNumber + 1);
  slider.oninput = () => show(slider.valueAsNumber);
  const groups = {};
  wispTraces.forEach(({title, group = 'Simulation'}, i) => {
    if (!groups[group]) {
      groups[group] = el('div', '', 'trace-tabs');
      groups[group].setAttribute('role', 'group');
      groups[group].setAttribute('aria-label', group + ' tasks');
      tabs.append(el('span', group, 'trace-group'), groups[group]);
    }
    const tab = el('button', title);
    tab.type = 'button';
    tab.onclick = () => select(i);
    groups[group].append(tab);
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

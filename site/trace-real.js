// Real-world sessions. Rollout lengths come from the recordings, at 20 control steps per second.
const realTrace = (key, title, steps) => ({
  key, title, group: 'Real world',
  frames: steps.map(n => [n]),
  trials: steps.map((n, i) => ({run: n + ' steps', changes: i ? ['weights'] : []}))
});
wispTraces.push(realTrace('real-tennis', 'Tennis ball', [58, 63, 340, 400]));
wispSummaries['real-tennis'] = [
  [1, 'The grip was too tight and pushed the ball out sideways within about a second.', 'Widened the grip.'],
  [2, 'The ball began to turn clockwise, then sank between the fingers and fell after about two seconds.', 'Set the grip between the first two widths and slowed the finger cycle.'],
  [3, 'The ball stayed in the hand but turned only slowly.', 'Made the finger strokes larger.'],
  [4, 'The larger strokes kept the ball turning for all 20 seconds.']
];

// Recordings only for now; the summary will follow.
// Source recordings: 1-7 = real_pen20_2 trials 1-7, 8 = real_pen20_2 trial 9, 9 = real_pen360_1 trial 7.
// Order given by the author; not yet confirmed against the session logs.
wispTraces.push(realTrace('real-tube', 'Tube', [83, 663, 399, 326, 500, 481, 449, 800, 800]));

// Source: real_nut_fast20_1 trials 1, 2, 3, 6, 7, 10, 11, 12, 13. Trials 4, 5, 8 and 9
// were reset incorrectly, as confirmed by the operator. Recordings only for now.
wispTraces.push(realTrace('real-nut', 'Nut', [258, 115, 386, 206, 800, 752, 506, 452, 306]));

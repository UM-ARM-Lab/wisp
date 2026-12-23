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

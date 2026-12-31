// Real-world sessions. Rollout lengths come from the recordings, at 20 control steps per second.
const realTrace = (key, title, steps) => ({
  key, title, group: 'Real world',
  frames: steps.map(n => [n]),
  trials: steps.map((n, i) => ({run: n + ' steps', changes: i ? ['weights'] : []}))
});
wispTraces.push(realTrace('real-tennis', 'Tennis ball', [58, 63, 340, 400]));
wispSummaries['real-tennis'] = [
  [1, 'The grip was too tight and pushed the ball out sideways within about a second.'],
  [2, 'A wider grip let the ball start turning clockwise, but it then sank between the fingers and fell. The right width was somewhere between the first two.'],
  [3, 'A grip between those widths kept the ball in the hand, but the finger strokes were too small to turn it quickly.'],
  [4, 'Larger strokes kept the ball turning for all 20 seconds. These weights became the final policy.']
];

// Source recordings: 1-7 = real_pen20_2 trials 1-7, 8 = real_pen20_2 trial 9,
// 9-12 = real_pen360_1 trials 1, 5, 6 and 7. Selection and order verified by the author.
wispTraces.push(realTrace('real-tube', 'Tube', [83, 663, 399, 326, 500, 481, 449, 800, 669, 722, 800, 800]));

// Source: real_nut_fast20_1 trials 1, 2, 3, 6, 7, 10, 11, 12, 13. Trials 4, 5, 8 and 9
// were reset incorrectly, as confirmed by the operator.
wispTraces.push(realTrace('real-nut', 'Nut', [258, 115, 386, 206, 800, 752, 506, 452, 306]));
wispSummaries['real-tube'] = [
  [1, 'The first push turned the tube about 25° counterclockwise. The index finger needed to pass underneath the tube to continue the turn.'],
  [2, 'The tube reached about 45°, but the index finger stayed on its starting side. It needed to curl lower to get underneath.'],
  [3, 'A lower path let the index finger cross under the tube and brought the tube close to vertical. The new grip made another push possible.'],
  [4, 'The tube passed vertical but tipped and fell as the grip changed. The ring finger and thumb needed to stay closer to the same height.'],
  [5, 'The tube reached about 110° before turning back. The ring finger was too close to the middle finger for the latter to finish its stroke.'],
  [6, 'Moving the ring finger outward gave the middle finger room to turn the tube to about 125°, but the tube then lost support on the left.'],
  [7, 'The ring finger crossed under the tube, but the tube slipped before the finger could take its weight. It needed to make contact earlier.'],
  [8, 'The hand held the tube for all 40 seconds and turned it just over 200°. A full turn would require faster finger transfers and a way to repeat the motion.'],
  [9, 'Shorter finger transfers brought the first half turn down from 30 seconds to 18. But the thumb stayed too far to the right, and the index finger came back up on the wrong side of the tube.'],
  [10, 'The index finger made it across a second time, but the tube tipped as the ring finger pulled away. The thumb needed to come in lower to support the sinking end.'],
  [11, 'Lowering the thumb kept the tube nearly level through 300°. The ring finger caught the tube on its second pass, just before the end of the run.'],
  [12, 'Giving the ring finger more clearance let the hand complete a full turn and keep going to about 375°. These weights became the final policy.']
];
wispSummaries['real-nut'] = [
  [1, 'The nut started to the left of the bolt. The small rightward motion barely moved the fingers, and the thumb was already near its joint limit.'],
  [2, 'The nut reached the bolt but tipped off as the fingers reset. The fingers needed more time to return for the next stroke.'],
  [3, 'The nut stayed over the bolt for several strokes but tilted without moving down. The thumb and middle finger needed to release it more cleanly.'],
  [4, 'The grip on the sides of the nut kept tipping it off after one or two strokes. A lighter grip higher on the nut might keep it level.'],
  [5, 'A lighter grip and a curved stroke kept the nut level and threaded it onto the bolt. These weights became the starting point for faster attempts.'],
  [6, 'A slightly deeper approach worked again with the same two-finger stroke. The other two fingers could help once the threads had caught.'],
  [7, 'The thumb and middle finger kept the nut turning while the index and ring fingers reset. The hand finished in 25.3 seconds.'],
  [8, 'Starting the second pair one cycle earlier and lengthening its stroke brought the time down to 22.6 seconds. The index finger’s stroke got shorter as the nut moved down the bolt.'],
  [9, 'Redistributing the motion across the index finger’s joints and shortening the cycle brought the time down to 15.3 seconds. These weights became the final policy.']
];

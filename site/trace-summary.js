// What Astra found in each session, condensed from its messages.
// Each entry is [last rollout it covers, summary].
const wispSummaries = {
  ball: [
    [1, 'A still grip held the ball for all 20 seconds, but the ring finger was not touching it. To turn the ball, two finger pairs would have to take turns rotating and resetting.'],
    [5, 'The ball fell within about two seconds every time, and in several starts the thumb was not touching it. The fingers needed to lift the ball as they turned it.'],
    [7, 'Adding a lift kept the ball up for 20 seconds on two starts. It turned only about 3 radians, so the stroke had to be faster and wider.'],
    [10, 'The faster, wider stroke dropped the ball once, then turned it about 4.6 and 10 radians. The best of these rollouts opened by bringing the thumb under the ball.'],
    [14, 'Opening with the thumb held the ball on five starts in a row, turning it 4.2 to 11.4 radians. That left room for a faster cycle.'],
    [18, 'A shorter cycle raised the rotation to about 13–15 radians on three starts. On the fourth, the thumb caught above the index finger and the ball fell.'],
    [21, 'A fixed thumb path with more clearance worked on two starts but lost the ball in under a second on another. The thumb had to react to the measured finger positions instead.'],
    [25, 'With a correction based on the measured thumb and index finger positions, the ball stayed up on all four starts and turned 15.3 to 16.2 radians.'],
    [29, 'Going further did not help. A faster cycle gave mixed results, and a wider stroke dropped the ball during the opening.'],
    [32, 'Astra restored the weights from rollout 22. They held the ball in 5 of 7 rollouts overall (22–25 and 30–32), and both drops came during the opening grip.']
  ],
  nut: [
    [2, 'The first rollout turned the nut about 0.85 turns. In the second, the thumb pressed on the nut throughout and braked it, so it had to move clear.'],
    [3, 'The index finger pressed hard before it started to sweep, which pushed the nut backward. The sweep had to start earlier.'],
    [4, 'Sweeping three fingers together reached about 1.5 turns.'],
    [6, 'With a faster sweep and help from the thumb, the nut turned about 1.9 and 1.3 turns. The thumb let go before the ring finger reached its peak force, so the two did not push together for long.'],
    [7, 'Lining up the thumb and ring finger gave the first rollout past the two-turn goal, at about 2.1 turns. The thumb still climbed above the nut at times.'],
    [9, 'Keeping the thumb lower, and having it push while the other fingers return, raised the result to about 2.6 turns.'],
    [11, 'Repeating the same weights gave about 1.6 and 2.7 turns, so the starting position mattered. In the slower rollout, the ring finger stalled against the nut and blocked the middle finger.'],
    [12, 'A shorter cycle made the thumb drag on its return and cut the result to about 1.1 turns.'],
    [17, 'An opening squeeze can estimate where the center of the nut is. With this centering and the original one-second cycle, all five rollouts passed two turns, averaging about 2.9.'],
    [19, 'Changing the thumb’s path and release reached about 2.2 and 2.8 turns. Most of the rotation still came from the three-finger sweep.'],
    [32, 'Pairing the middle finger with the thumb added a stronger second push to each cycle. The same weights then passed two turns in all 13 rollouts, averaging about 3.2 turns.']
  ],
  driver: [
    [2, 'After a baseline, the first moving policy kept the tip near the recess but barely turned the screw. The fingers needed to turn together, then ease their grip to return.'],
    [3, 'The screw appeared to pass one turn, but the screwdriver fell after about four seconds. The fingers were opening too far on each return.'],
    [4, 'Opening the fingers less turned the screw backward, and the forces spiked between the ring finger and thumb. The fingertips needed more space between them.'],
    [5, 'With the fingertips farther apart, the screwdriver stayed seated for all 20 seconds and turned about 1.75 turns.'],
    [7, 'A longer stroke lost the screwdriver early. The previous stroke passed one turn again, though the tool tipped late.'],
    [9, 'Two variants that shortened the time the fingers spend away from the handle lost the screwdriver, in opposite directions.'],
    [12, 'Smaller, quicker circles that stay close to the handle kept turning to the end, at about 1.4 to 1.5 turns in rollouts 10 and 11.'],
    [13, 'Moving the middle and ring fingers farther apart made the first turns faster, but the tool slipped before one full turn.'],
    [15, 'With the earlier finger spacing, one start put the thumb on the opposite side of the handle. The policy recovered but ended close to the one-turn goal.'],
    [18, 'A 10 mm stroke gave about 1.6 turns on two different grips. At 11 mm, the index finger barely touched and the screw stalled.'],
    [20, 'The 10 mm stroke had now passed one turn in four rollouts, but the index finger was in contact for only about a sixth of each.'],
    [23, 'Growing the stroke gradually after two seconds worked better than starting large. Rollout 23 passed two turns.'],
    [26, 'There was a limit to the final stroke. At 12 mm the tool was lost on a repeat, while 11 mm reached about two turns twice.'],
    [27, 'With the same 11 mm stroke, the tool slipped in the first second, before the stroke had grown. The opening motion was the weak point.'],
    [32, 'Starting with the smaller motion that had held before, the same weights appeared to pass one turn in four of the last five rollouts. The other one dropped the screwdriver early.']
  ]
};

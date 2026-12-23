// What Astra found and what it changed next, condensed from its messages in each session.
// Each entry is [last rollout it covers, found, changed]. An entry without a change ends the session.
const wispSummaries = {
  ball: [
    [1, 'A still grip held the ball for all 20 seconds, but the ring finger was not touching it.', 'Brought the ring finger in and let two finger pairs take turns rotating the ball and resetting.'],
    [5, 'The ball fell within about two seconds every time. In several starts, the thumb was not touching it.', 'Added a lift to the stroke, so the fingers raise the ball as they turn it.'],
    [7, 'The lift kept the ball up for 20 seconds on two starts, but it turned only about 3 radians, close to the half-turn goal.', 'Made the stroke faster and wider.'],
    [10, 'The faster stroke dropped the ball once, then turned it about 4.6 and 10 radians. Rollout 10 opened by bringing the thumb under the ball.', 'Kept the thumb-first opening and repeated the same weights.'],
    [14, 'The thumb-first version held the ball on five starts in a row, turning it 4.2 to 11.4 radians.', 'Shortened the cycle to turn the ball faster.'],
    [18, 'Rotation rose to about 13–15 radians on three starts. On the fourth, the thumb caught above the index finger and the ball fell.', 'Gave the thumb a fixed new path with more clearance.'],
    [21, 'The fixed path worked on two starts but lost the ball in under a second on another.', 'Replaced it with a correction that reacts to the measured thumb and index finger positions.'],
    [25, 'With the correction, the ball stayed up on all four starts and turned 15.3 to 16.2 radians.', 'Saved these weights, then tried a faster cycle and a wider stroke.'],
    [29, 'The faster cycle gave mixed results, and the wider stroke dropped the ball during the opening.', 'Restored the weights from rollout 22.'],
    [32, 'The restored weights held the ball in 5 of 7 rollouts overall (22–25 and 30–32). Both drops came during the opening grip.']
  ],
  nut: [
    [2, 'The first rollout turned the nut about 0.85 turns. In the second, the thumb pressed on the nut throughout and braked it.', 'Moved the thumb clear and alternated strokes between the index and ring fingers.'],
    [3, 'The index finger pressed hard before it started to sweep, which pushed the nut backward.', 'Started the sweep earlier and brought the middle finger back in.'],
    [4, 'Sweeping three fingers together reached about 1.5 turns.', 'Sped up the sweep and had the thumb help drive, then lift clear for the return.'],
    [6, 'The nut turned about 1.9 and 1.3 turns. The thumb let go before the ring finger reached its peak force.', 'Lined up the two fingers so they push together for longer.'],
    [7, 'This was the first rollout past the two-turn goal, at about 2.1 turns. The thumb sometimes climbed above the nut.', 'Kept the thumb lower and had it push while the other fingers return.'],
    [9, 'The nut reached about 2.6 turns.', 'Repeated the same weights to see how much the starting position matters.'],
    [11, 'The repeats split at about 1.6 and 2.7 turns. In the slower one, the ring finger stalled against the nut and blocked the middle finger.', 'Moved the ring finger’s sweep earlier and tried a shorter cycle.'],
    [12, 'The shorter cycle made the thumb drag on its return, cutting the result to about 1.1 turns.', 'Restored the one-second cycle and added an opening squeeze that estimates where the nut’s center is.'],
    [17, 'With centering, all five rollouts passed two turns, averaging about 2.9.', 'Lowered the thumb’s path and released it earlier.'],
    [19, 'The thumb adjustments reached about 2.2 and 2.8 turns. Most of the rotation still came from the three-finger sweep.', 'Paired the middle finger with the thumb for a stronger second push in each cycle.'],
    [32, 'The same weights passed two turns in all 13 rollouts, averaging about 3.2 turns.']
  ],
  driver: [
    [2, 'After a baseline, the first moving policy kept the tip near the recess but barely turned the screw.', 'Had the fingers turn together, then ease their grip for the return.'],
    [3, 'The screw appeared to pass one turn, but the screwdriver fell after about four seconds.', 'Opened the fingers less on each return.'],
    [4, 'The screw turned backward, and the forces spiked between the ring finger and thumb.', 'Spaced the fingertips farther apart and gave them more clearance on the return.'],
    [5, 'The screwdriver stayed seated for all 20 seconds and turned about 1.75 turns.', 'Tried a longer stroke.'],
    [7, 'The longer stroke lost the screwdriver early. The previous stroke passed one turn again, though the tool tipped late.', 'Shortened the time the fingers spend away from the handle.'],
    [9, 'Two variants lost the screwdriver, in opposite directions.', 'Switched to smaller, quicker circles that stay close to the handle.'],
    [12, 'The smaller strokes kept turning to the end, at about 1.4 to 1.5 turns in rollouts 10 and 11.', 'Moved the middle and ring fingers farther apart.'],
    [13, 'The first turns were faster, but the tool slipped before one full turn.', 'Returned to the earlier finger spacing.'],
    [15, 'One start put the thumb on the opposite side of the handle. The policy recovered, but ended close to the one-turn goal.', 'Made the stroke slightly larger at the same pace.'],
    [18, 'A 10 mm stroke gave about 1.6 turns on two different grips. At 11 mm, the index finger barely touched and the screw stalled.', 'Went back to 10 mm and tested more starts.'],
    [20, 'The 10 mm stroke had now passed one turn in four rollouts, but the index finger was in contact for only about a sixth of each.', 'Kept the opening and brought the index finger closer once the grip settles.'],
    [23, 'Growing the stroke gradually after two seconds worked better than starting large. Rollout 23 passed two turns.', 'Kept increasing the final stroke to find the limit.'],
    [26, 'A 12 mm stroke lost the tool on a repeat. An 11 mm stroke reached about two turns twice.', 'Kept the 11 mm stroke and tested it again.'],
    [27, 'The tool slipped in the first second, before the stroke had grown.', 'Started with the smaller motion that had held before, then ramped up.'],
    [32, 'The same weights appeared to pass one turn in four of the last five rollouts. The other one dropped the screwdriver early.']
  ],
  pokes: [
    [1, 'A still grip held the ball through both pushes, but the ring finger was not touching it.', 'Brought the ring finger in and alternated finger pairs, one turning while the other resets.'],
    [5, 'The ball turned but fell after 2 to 8 seconds. The index finger moved down as it pushed, and the thumb kept losing contact.', 'Added an upward push and moved the thumb closer.'],
    [8, 'The ball either sank between the fingers or rode so high that a push knocked it out.', 'Used the measured fingertip forces to adjust how much each stroke lifts the ball.'],
    [10, 'With force feedback, the ball stayed up for all 20 seconds twice, turning about 4.5 and 7.3 radians.', 'Tried a faster stroke, then a wider one with the index finger farther back.'],
    [13, 'All five rollouts with force feedback had now lasted 20 seconds. Rollout 13 was the strongest, at about 15 radians.', 'Repeated the same weights on new starts.'],
    [15, 'The ball stayed up both times but turned less, about 10.3 and 7.7 radians. The thumb moved backward during part of its push.', 'Made the thumb push earlier.'],
    [17, 'The ball stayed up, but in one rollout it lost much of its rotation after the pushes.', 'Loosened the grip so the returning fingers could release the ball.'],
    [20, 'The looser grip and new timing turned the ball less, and one version dropped it.', 'Returned to the version from rollouts 13–15.'],
    [22, 'A push knocked the ball out while the fingers were switching roles and the thumb had lost contact.', 'Used a smaller stroke that keeps the fingertips closer during the switch.'],
    [32, 'The same weights held the ball in all 10 rollouts, through all 20 pushes, turning it about 9.2 radians on average.']
  ]
};

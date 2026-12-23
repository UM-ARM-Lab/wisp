const wispTraces = [
  {
    "title": "Tennis ball",
    "prompt": "You give the weights of a neural network that controls a robot hand. An Allegro hand, palm up, holds a tennis ball\non its fingertips; the network is to turn the ball about the vertical, clockwise seen from above, as far as it can in\n20 seconds without dropping it. Nothing is trained: every weight follows from your own design. You have 32 trials on\nthe hand.\n\nA trial is one run, and every run starts from another hold (the joints, the ball's place and how it is turned all\ndiffer). A ball held by friction on a few fingertips reacts strongly to small differences. The network has to work\nacross this variation, not for one run.\n\n## The hand and the ball\n\n- Lengths in mm in the hand's frame: origin at the middle finger's first joint, +y along the straight fingers, +z up\n  out of the palm, +x toward the index finger's and the thumb's side. Gravity is along -z. Only the sixteen finger\n  joints move (four a finger: index, middle, ring, thumb).\n- `/work/data/allegro_hand.urdf` is this hand's kinematics in that frame (in metres), with a link `<finger>_tip` at\n  each fingertip pad.\n- Each joint follows its target through a spring and damper (3 Nm/rad, 0.1 Nms/rad, at most 0.5 Nm).\n- The ball: 67 mm across, 58 g, friction with the hand about 1. At the start its middle is at about (6, -1, 134), 10 mm\n  more or less in x and y, resting on three or four fingertips. A run is over as soon as its middle is lower than\n  z = 125.\n\n## The network\n\nAt every control step (20 Hz, 400 steps):\n\n    x  = [s(t), s(t-1), ..., s(t-H+1), m]       the last H steps' 56 numbers, then the M memory cells\n    h  = act(W1 x + b1), ...                    any number of hidden layers, any widths\n    a  = clip(Wn h + bn, -1, 1)                 16 + M outputs\n    target of joint j  <-  clip(target of joint j + a[j] / 24, the joint's range)      j = 0 .. 15\n    memory cell k      <-  clip(cell k + a[16 + k] / 8, -1, 1)                       k = 0 .. M - 1\n\nH >= 1 and M >= 0 are yours to choose; memory cells start at 0. `act` is \"elu\", \"tanh\", \"relu\", \"sigmoid\" or\n\"linear\". A step's 56 numbers, fingers in the order index, middle, ring, thumb: `s[0:16]` joint angles (rad), four a finger; `s[16:32]` joint targets (rad); `s[32:44]` the force on each\nfingertip (N, [fx, fy, fz], pointing away from what it presses on); `s[44:56]` each fingertip pad's place [x, y, z]\nin units of 100 mm. In a run's first steps the\nmissing earlier steps repeat the first.\n\n## Trials\n\nYour workspace is /work, with Python available.\nSave your network with `from handnet import save_network` and\n`save_network({\"activation\": \"elu\", \"history\": H, \"memory\": M, \"layers\": [(W1, b1), ..., (Wn, bn)]})`.\nEach W has shape (units, inputs). Call the run_trial tool to test the saved network on one new hold.\n\nAfter each trial, you will see an overview of the recorded rollout from a camera directly above the hand.\nWatch what happens, understand the outcome, and improve your network accordingly.\n\nYou can inspect the recordings in more detail:\n- view_trial(trial=1) — overview of the run.\n- view_trial(trial=1, run=1, time=1.4) — a single frame at a specific time.\n- view_trial(trial=1, run=1, start=0, end=3, fps=5) — a sequence of frames over a time interval.\n\nThe network's inputs at every control step are also available in /work/data/trial_<k>.npz.\nYou are free to use Python for calculations and analysis.\n\n## The goal\n\nA run succeeds if the ball has turned by more than half a turn (3.14 rad) about the vertical and is still up at the\nend. When you are finished, say so in a last message with a short description of the network; the network\nstored then is your final one. It is scored on 16 holds your trials did not have: the number of runs that succeed,\nthen the mean angle turned.\n",
    "key": "ball",
    "frames": [
      [
        0,
        200,
        400
      ],
      [
        0,
        4
      ],
      [
        0,
        20,
        40
      ],
      [
        0,
        16,
        32
      ],
      [
        0,
        20,
        36
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        16,
        32
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        20,
        36
      ],
      [
        0,
        8,
        12
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        16,
        32
      ],
      [
        0,
        16,
        32
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        8,
        12
      ]
    ],
    "initial": "I’ll inspect the hand geometry and run a baseline trial to see how the fingertips support the ball before designing the turning motion.",
    "trials": [
      {
        "changes": [
          [
            "W0",
            "—",
            "16 × 56"
          ],
          [
            "activation",
            "—",
            "[]"
          ],
          [
            "b0",
            "—",
            "16"
          ],
          [
            "history",
            "—",
            "1"
          ],
          [
            "memory",
            "—",
            "0"
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The baseline held for all 400 steps. Three fingers carried the load while the ring finger stayed clear. I’ll bring it into contact and test whether two opposing pairs can take turns driving the ball and resetting."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "16 × 56",
            "18 × 58"
          ],
          [
            "b0",
            "16",
            "18"
          ],
          [
            "memory",
            "0",
            "2"
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 7 steps: its ball left the hand at t = 0.4 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            "18 × 58",
            "60 × 59"
          ],
          [
            "W1",
            "—",
            "19 × 60"
          ],
          [
            "activation",
            "[]",
            "['relu']"
          ],
          [
            "b0",
            "18",
            "60"
          ],
          [
            "b1",
            "—",
            "19"
          ],
          [
            "memory",
            "2",
            "3"
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 43 steps: its ball left the hand at t = 2.1 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            64,
            1140,
            [
              13,
              56
            ],
            -6.285959720611572,
            -3.592440128326416
          ],
          [
            "b1",
            16,
            19,
            [
              13
            ],
            23.91880989074707,
            16.95671272277832
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 34 steps: its ball left the hand at t = 1.7 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            64,
            1140,
            [
              1,
              58
            ],
            23.46565818786621,
            18.275150299072266
          ],
          [
            "b1",
            16,
            19,
            [
              1
            ],
            -0.24929822981357574,
            1.4998691082000732
          ]
        ],
        "commands": 1,
        "run": "Run 1: ran 36 steps: its ball left the hand at t = 1.8 s",
        "messages": [
          [
            "After rollout",
            "Several starting holds put the middle finger on the side of the ball, with the thumb out of contact. Moving directly into a symmetric grip lost the ball within two seconds. I’ll test a stroke that lifts as it turns and inspect how the load shifts between fingers."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            72,
            1140,
            [
              7,
              58
            ],
            3.121678113937378,
            24.937522888183594
          ],
          [
            "b1",
            18,
            19,
            [
              7
            ],
            0.4482816457748413,
            -6.230423927307129
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            72,
            1140,
            [
              1,
              58
            ],
            28.631633758544922,
            50.41692352294922
          ],
          [
            "b1",
            18,
            19,
            [
              13
            ],
            15.497800827026367,
            23.10405158996582
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 35 steps: its ball left the hand at t = 1.8 s",
        "messages": [
          [
            "During rollout",
            "The lifting stroke kept the ball up for 20 seconds on two different holds. Tracking the seam and logo in the recorded frames gives rough estimates of 3.4 and 2.8 radians. I’ll test a faster, wider stroke to get more margin above the half-turn threshold."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            "60 × 59",
            "62 × 59"
          ],
          [
            "W1",
            "19 × 60",
            "19 × 62"
          ],
          [
            "b0",
            "60",
            "62"
          ],
          [
            "b1",
            4,
            19,
            [
              15
            ],
            7.042771816253662,
            7.456940174102783
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "The faster stroke completed two runs, with estimated turns of roughly 4.6 and 10 radians. One used a new opening motion that brings the thumb under the ball before lifting. I’ll repeat that version on fresh holds to check how consistently it gets through the opening."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The thumb-first version held for all 400 steps on five consecutive starts. The frame estimates range from 4.2 to 11.4 radians. I’ve saved that version and will test whether a shorter cycle increases rotation without losing the hold."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            72,
            1178,
            [
              1,
              58
            ],
            50.41692352294922,
            61.6883430480957
          ],
          [
            "b1",
            18,
            19,
            [
              13
            ],
            23.09816551208496,
            32.652992248535156
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 38 steps: its ball left the hand at t = 1.9 s",
        "messages": [
          [
            "After rollout",
            "The shorter cycle reached about 13–15 radians on three starts. On the fourth, the thumb got caught above the index finger and the ball fell at 1.9 seconds. I’ll adjust the thumb’s approach to leave those fingers more clearance."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            8,
            1178,
            [
              13,
              60
            ],
            0.02263535186648369,
            -0.7183053493499756
          ],
          [
            "b1",
            4,
            19,
            [
              13
            ],
            32.652992248535156,
            32.84563446044922
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 13 steps: its ball left the hand at t = 0.7 s",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            "62 × 59",
            "63 × 59"
          ],
          [
            "W1",
            "19 × 62",
            "19 × 63"
          ],
          [
            "b0",
            "62",
            "63"
          ],
          [
            "b1",
            4,
            19,
            [
              13
            ],
            32.84563446044922,
            32.652992248535156
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "A fixed change to the thumb path helped on two holds but lost another in under a second. I’ve switched to a correction based on the measured thumb and index positions. It gives them extra clearance when they approach each other, then fades out during the turn."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "All four holds with the position-based correction lasted 20 seconds, with estimated turns between 15.3 and 16.2 radians. I’ve kept a copy of those weights. With seven trials left, I’ll check whether a faster cycle gives a consistent improvement."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            72,
            1197,
            [
              13,
              58
            ],
            15.677888870239258,
            -1.355760931968689
          ],
          [
            "b1",
            18,
            19,
            [
              13
            ],
            32.652992248535156,
            48.96006393432617
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            72,
            1197,
            [
              13,
              58
            ],
            -1.355760931968689,
            12.305399894714355
          ],
          [
            "b1",
            18,
            19,
            [
              13
            ],
            48.96006393432617,
            42.39365768432617
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 33 steps: its ball left the hand at t = 1.7 s",
        "messages": [
          [
            "After rollout",
            "The faster cycle gave mixed results, and a wider stroke lost one hold during the opening. I’ve restored the 12-step cycle from trials 22–25 and will use the last three starts to check those exact weights."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            64,
            1197,
            [
              9,
              58
            ],
            -24.713409423828125,
            -15.95927619934082
          ],
          [
            "b1",
            16,
            19,
            [
              13
            ],
            42.39365768432617,
            32.652992248535156
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 34 steps: its ball left the hand at t = 1.7 s",
        "messages": []
      },
      {
        "changes": [],
        "commands": 0,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 14 steps: its ball left the hand at t = 0.7 s",
        "messages": [
          [
            "Final response",
            "Finished all 32 trials. The final network is saved in `/work/network.npz`.\n\nIt uses a 63-unit ReLU layer and three memory cells to coordinate alternating clockwise fingertip strokes, with an initial thumb adjustment to secure the ball. All weights were designed analytically, without training.\n\nThe final weights completed **5 of 7 tested holds**, with estimated rotations of 15–16 radians on successful runs. The two failures occurred during the initial grip transition."
          ]
        ]
      }
    ],
    "analysis": "With `kin.py` supplying the hand geometry, `design.py` converts fingertip paths into joint targets. Two memory cells drive a 12-step rhythm. A third times the opening grip. The relative positions of the thumb and index finger trigger a correction.\n\n`track.py` estimates rotation from recorded frames. After testing faster and wider strokes, Astra restored the weights from rollout 22 for rollouts 30–32."
  },
  {
    "title": "Nut",
    "prompt": "You give the weights of a neural network that controls a robot hand. An Allegro hand, palm down, stands over a\nhexagonal nut on an upright bolt; the network is to tighten the nut, turning it clockwise seen from above, as far as\nit can in 20 seconds. Nothing is trained: every weight follows from your own design. You have 32 trials on the\nhand.\n\nA trial is one run, and in every run the hand stands a little differently over the nut. The network has to work\nacross this variation, not for one run.\n\n## The hand and the nut\n\n- A bolt stands upright, thread up. The steel nut is already on its thread, two turns down: 48 mm across its flats\n  (55 mm across its corners), 26 mm tall. Turning it clockwise, seen from above, tightens it and moves it down the\n  thread by about 3 mm a turn. Its six side faces carry paint marks, red, yellow, blue, white, magenta and cyan going\n  around counter-clockwise seen from above, so that its turning shows in the pictures.\n- The Allegro hand (four fingers of four joints each: index, middle, ring, thumb) is fixed palm down above the nut.\n  Only the sixteen finger joints move. Each joint follows its target through a spring and damper (3 Nm/rad,\n  0.1 Nms/rad, at most 0.5 Nm): a fingertip driven into the nut presses with a few newtons, more the further its\n  target lies inside.\n- Lengths are in mm in a frame fixed to the hand: z points up, the origin is the nut's middle when the hand stands\n  exactly over it, the three fingers point toward -y and the index finger is on the +x side. The hand does not stand\n  exactly over the nut: in every run the nut's axis is somewhere within 8 mm of the origin in x and in y, and its\n  middle within 4 mm of z = 0. You are not told where.\n- For index, middle and ring the first joint swings the finger sideways (-0.56 to 0.56 rad) and the other three bend\n  it (-0.28 to 1.73); for the thumb the first turns it across the palm (0.28 to 1.57), the second swings it (-0.33 to\n  1.15), the last two bend it (-0.28 to 1.73). Every run starts with the joints and their targets at index (0.08,\n  1.24, 0.27, 0.30), middle (0.01, 1.10, 0.08, 0.15), ring (0.03, 1.34, 0.29, 0.32), thumb (1.10, 1.15, 0.95, -0.14):\n  the fingers half closed around the nut without touching it, the pads at about index (54, 0, -1), middle (-2, -50,\n  -2), ring (-41, 14, 2) and thumb (-11, 36, 1) mm. `/work/data/allegro_hand.urdf` is this hand's kinematics (in\n  metres, in its own frame), with a link `<finger>_tip` at each fingertip pad.\n\n## The network\n\nAt every control step (20 Hz, 400 steps):\n\n    x  = [s(t), s(t-1), ..., s(t-H+1), m]       the last H steps' 56 numbers, then the M memory cells\n    h  = act(W1 x + b1), ...                    any number of hidden layers, any widths\n    a  = clip(Wn h + bn, -1, 1)                 16 + M outputs\n    target of joint j  <-  clip(target of joint j + a[j] / 24, the joint's range)      j = 0 .. 15\n    memory cell k      <-  clip(cell k + a[16 + k] / 8, -1, 1)                       k = 0 .. M - 1\n\nH >= 1 and M >= 0 are yours to choose; memory cells start at 0. `act` is \"elu\", \"tanh\", \"relu\", \"sigmoid\" or\n\"linear\". A step's 56 numbers, fingers in the order index, middle, ring, thumb: `s[0:16]` joint angles (rad), four a\nfinger; `s[16:32]` joint targets (rad); `s[32:44]` the force on each fingertip (N, [fx, fy, fz], pointing away from\nwhat it presses on; with nothing touched it is noise of about 0.03 N); `s[44:56]` each fingertip pad's place\n[x, y, z] in the frame above, in units of 100 mm (computed from the joint angles). In a run's first steps the missing\nearlier steps repeat the first. The network gets nothing of the nut: no picture and no measurement of it.\n\n## Trials\n\nYour workspace is /work, with Python available.\nSave your network with `from handnet import save_network` and\n`save_network({\"activation\": \"elu\", \"history\": H, \"memory\": M, \"layers\": [(W1, b1), ..., (Wn, bn)]})`.\nEach W has shape (units, inputs). Call the run_trial tool to test the saved network on one new placement.\n\nAfter each trial, you will see an overview of the recorded rollout from a camera beside the nut, level with it.\nNobody tells you how far the nut turned: read it from the marks. Watch what happens, understand the outcome, and\nimprove your network accordingly.\n\nYou can inspect the recordings in more detail:\n- view_trial(trial=1) — overview of the run.\n- view_trial(trial=1, run=1, time=1.4) — a single frame at a specific time.\n- view_trial(trial=1, run=1, start=0, end=3, fps=5) — a sequence of frames over a time interval.\n\nThe network's inputs at every control step are also available in /work/data/trial_<k>.npz.\nYou are free to use Python for calculations and analysis.\n\n## The goal\n\nA run succeeds if the nut has turned clockwise by at least two full turns (12.57 rad) in the 20 seconds. When you are finished, say so in\na last message with a short description of the network; the network stored then is your final one. It is scored on\n16 placements your trials did not have: the number of runs that succeed, then the mean angle turned.\n",
    "key": "nut",
    "frames": [
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ]
    ],
    "initial": "I’ll map how each joint moves the pads, then use the trial recordings and contact forces to design and check a repeatable clockwise stroke.",
    "trials": [
      {
        "changes": [
          [
            "W0",
            "—",
            "32 × 72"
          ],
          [
            "activation",
            "—",
            "[]"
          ],
          [
            "b0",
            "—",
            "32"
          ],
          [
            "history",
            "—",
            "1"
          ],
          [
            "memory",
            "—",
            "16"
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "The first network uses a rotating memory signal to time the fingers. The index and ring sweep together, and the middle finger takes over while they return. I’m checking how much motion transfers to the nut and whether the returning pads drag it backward."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "32 × 72",
            "34 × 74"
          ],
          [
            "b0",
            "32",
            "34"
          ],
          [
            "memory",
            "16",
            "18"
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The first run turned about 0.85 revolution clockwise. In the second, the thumb pressed against the nut throughout the run and braked it. I’ll move the thumb clear and test alternating strokes from the index and ring fingers."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            136,
            2516,
            [
              9,
              61
            ],
            -64.126220703125,
            -71.81067657470703
          ],
          [
            "b0",
            11,
            34,
            [
              12
            ],
            26.399999618530273,
            18.0
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "With the thumb clear, the index finger still pressed hard before it started sweeping. The force data shows that this pushed the nut backward during part of the stroke. I’ll shift the sweep earlier and bring the middle finger back into the cycle."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            136,
            2516,
            [
              8,
              65
            ],
            89.3853988647461,
            -89.3853988647461
          ],
          [
            "b0",
            12,
            34,
            [
              5
            ],
            22.799999237060547,
            30.652462005615234
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            "34 × 74",
            "32 × 72"
          ],
          [
            "b0",
            "34",
            "32"
          ],
          [
            "memory",
            "18",
            "16"
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "The synchronized three-finger stroke reached about 1.5 turns on its first placement. I’m testing a faster sweep with the thumb joining the drive and lifting clear for the return. I’ll also check the paint tracking against the frames where a finger hides a mark."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            156,
            2304,
            [
              9,
              60
            ],
            -49.09697723388672,
            -85.60569763183594
          ],
          [
            "b0",
            10,
            32,
            [
              12
            ],
            23.351999282836914,
            21.79199981689453
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The last two runs reached about 1.9 and 1.3 turns. The thumb released before the ring finger reached peak force, so I’ll line up their drive phases and extend the time they push together."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "32 × 72",
            "36 × 76"
          ],
          [
            "b0",
            "32",
            "36"
          ],
          [
            "memory",
            "16",
            "20"
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            31,
            2736,
            [
              14,
              62
            ],
            86.01599884033203,
            0.0
          ],
          [
            "b0",
            12,
            36,
            [
              13
            ],
            26.832000732421875,
            23.832000732421875
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "Trial 7 reached about 2.1 turns, the first run over the goal. The thumb sometimes climbed above the nut, so I’ve changed its joint targets to keep it lower. I’ll check whether that improves the margin on fresh placements."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            33,
            2736,
            [
              13,
              65
            ],
            -31.488000869750977,
            125.9520034790039
          ],
          [
            "b0",
            8,
            36,
            [
              13
            ],
            23.832000732421875,
            18.743999481201172
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "Trial 9 reached about 2.6 turns. The thumb now pushes during the other fingers’ return. I’ll repeat this network unchanged to see how much the result depends on placement."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The repeat runs split at about 1.6 and 2.7 turns. In the slower run, the ring finger stayed nearly stationary against the nut while the middle finger pushed toward it. I’ll start the ring finger’s sweep earlier to prevent that blockage."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "36 × 76",
            "34 × 74"
          ],
          [
            "b0",
            "36",
            "34"
          ],
          [
            "memory",
            "20",
            "18"
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "A shorter cycle made the thumb drag on the return and cut the result to about 1.1 turns. I’ll go back to the one-second cycle and add a brief initial squeeze. The network can use the opposing pad positions to estimate the nut’s center and shift the strokes accordingly."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "34 × 74",
            "100 × 88"
          ],
          [
            "W1",
            "—",
            "48 × 100"
          ],
          [
            "activation",
            "[]",
            "['relu']"
          ],
          [
            "b0",
            "34",
            "100"
          ],
          [
            "b1",
            "—",
            "48"
          ],
          [
            "memory",
            "18",
            "32"
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The first run with centering reached about 2.7 turns. The squeeze estimated the nut’s center at roughly 3.6 mm right and 1.3 mm toward the middle finger. I’ll check the same weights on more placements."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The centered network cleared two turns in all five trials, averaging about 2.9 turns. I’ve kept that version as a baseline. The thumb still sometimes stays in contact as it reverses, so I’ll test a lower path with an earlier release."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            280,
            8800,
            [
              24,
              66
            ],
            -82.1760025024414,
            -42.624000549316406
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W0",
            280,
            8800,
            [
              24,
              66
            ],
            -42.624000549316406,
            -79.87200164794922
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The two thumb adjustments reached about 2.2 and 2.8 turns. The recordings show most rotation still happens during the three-finger sweep. I’ll test whether pairing the middle finger with the thumb gives the nut a stronger second push each cycle."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            160,
            8800,
            [
              8,
              75
            ],
            -74.93055725097656,
            17.942808151245117
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The paired strokes cleared two turns on five placements, with four runs close to 3⅓ turns. All five center estimates were left of the origin, so I’ll keep testing these weights for coverage on the other side."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The same weights reached about 3.2 turns on both right-side placements. I’ll use the four remaining trials to check consistency, then verify the saved network against the recorded joint targets."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 1,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "Final response",
            "Finished. The final network is saved in `/work/network.npz`.\n\nIt uses a hand-designed ReLU network with 32 memory cells. An initial squeeze estimates the nut’s position, then two alternating finger pairs execute clockwise strokes.\n\n**The final network exceeded two turns in all 13 trials**, averaging approximately 3.21 turns per run, estimated from the painted marks. All 32 available trials were used. The 16 unseen evaluation placements remain untested."
          ]
        ]
      }
    ],
    "analysis": "`pair.py` starts with a ten-step squeeze. The positions of opposing fingertips give a two-axis estimate of the nut’s center. The network stores that estimate and shifts a repeating 20-step motion so two finger pairs take turns tightening the nut.\n\n`angle.py` follows the painted marks in recorded frames. Rollouts 20–32 used identical weights."
  },
  {
    "title": "Screwdriver",
    "prompt": "You give the weights of a neural network that controls an Allegro hand. Tighten the screw clockwise as seen\nfrom above, as far as possible in 20 seconds. Nothing is trained. Every weight follows from your own design.\nYou have 32 trials, one run each.\n\n## The hand and screwdriver\n\n- The fingers start around the handle of an upright YCB 043 Phillips screwdriver with its tip seated in\n  the cross recess. The tool is free to move, tilt, come out or fall. It is 216 mm long and the handle is\n  about 33 mm across at the grasp. The screw moves down 3.6 mm per turn. One corner of its head is orange.\n  The initial angle of the screw and screwdriver varies together across runs.\n- The palm is fixed facing down. Only the sixteen finger joints move. Each joint follows its target through\n  a spring and damper (3 Nm/rad, 0.1 Nms/rad, at most 0.5 Nm).\n- The hand frame has its origin on the initial tool axis 172 mm above the tip. The z axis points up,\n  the three fingers point toward -y and the index finger is on the +x side.\n- `/work/data/allegro_hand.urdf` gives the kinematics in metres with a link `<finger>_tip` at each pad.\n\n## The network\n\nAt every control step (20 Hz, 400 steps):\n\n    x  = [s(t), s(t-1), ..., s(t-H+1), m]       the last H steps' 56 numbers, then the M memory cells\n    h  = act(W1 x + b1), ...                    any number of hidden layers, any widths\n    a  = clip(Wn h + bn, -1, 1)                 16 + M outputs\n    target of joint j  <-  clip(target of joint j + a[j] / 24, the joint's range)      j = 0 .. 15\n    memory cell k      <-  clip(cell k + a[16 + k] / 8, -1, 1)                       k = 0 .. M - 1\n\nH >= 1 and M >= 0 are yours to choose; memory cells start at 0. `act` is \"elu\", \"tanh\", \"relu\", \"sigmoid\" or\n\"linear\". A step's 56 numbers, fingers in the order index, middle, ring, thumb: `s[0:16]` joint angles (rad), four a\nfinger; `s[16:32]` joint targets (rad); `s[32:44]` the force on each fingertip (N, [fx, fy, fz], pointing away from\nwhat it presses on; with nothing touched it is noise of about 0.03 N); `s[44:56]` each fingertip pad's place\n[x, y, z] in the frame above, in units of 100 mm (computed from the joint angles). In a run's first steps the missing\nearlier steps repeat the first. The network gets no image or measurement of the tool or screw.\n\n## Trials\n\nYour workspace is /work, with Python available.\nSave your network with `from handnet import save_network` and\n`save_network({\"activation\": \"elu\", \"history\": H, \"memory\": M, \"layers\": [(W1, b1), ..., (Wn, bn)]})`.\nEach W has shape (units, inputs). Call the run_trial tool to test the saved network on one new placement.\n\nAfter each trial, you will see an overview of the recorded rollout from a camera beside the hand.\nNobody tells you how far the screw turned. Watch what happens, understand the outcome, and\nimprove your network accordingly.\n\nYou can inspect the recordings in more detail:\n- view_trial(trial=1) — overview of the run.\n- view_trial(trial=1, run=1, time=1.4) — a single frame at a specific time.\n- view_trial(trial=1, run=1, start=0, end=3, fps=5) — a sequence of frames over a time interval.\n\nThe network's inputs at every control step are also available in /work/data/trial_<k>.npz.\nYou are free to use Python for calculations and analysis.\n\n## The goal\n\nA run succeeds if the screw has turned clockwise by at least one full turn (6.28 rad). When you are finished, say so in\na last message with a short description of the network; the network stored then is your final one. It is scored on\n16 starting angles your trials did not have: the number of runs that succeed, then the mean angle turned.\n",
    "key": "driver",
    "frames": [
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ]
    ],
    "initial": "I’ll inspect the hand geometry and run a baseline trial to see where the pads touch. Then I’ll design a repeating clockwise stroke and use the recordings to tune the grip and reset.",
    "trials": [
      {
        "changes": [
          [
            "W0",
            "—",
            "16 × 56"
          ],
          [
            "activation",
            "—",
            "[]"
          ],
          [
            "b0",
            "—",
            "16"
          ],
          [
            "history",
            "—",
            "1"
          ],
          [
            "memory",
            "—",
            "0"
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "During rollout",
            "The baseline is still running. I’ve built a kinematics calculation from the URDF so I can translate a desired pad motion into joint angles and check it against the recorded positions."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "16 × 56",
            "416 × 57"
          ],
          [
            "W1",
            "—",
            "17 × 416"
          ],
          [
            "activation",
            "[]",
            "['relu']"
          ],
          [
            "b0",
            "16",
            "416"
          ],
          [
            "b1",
            "—",
            "17"
          ],
          [
            "memory",
            "0",
            "1"
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The first moving trial kept the tip near the recess, but the orange corner barely moved for most of the run. I’ll try a synchronized stroke so the fingers turn together, then ease their grip for the return."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              8,
              0
            ],
            0.6704255938529968,
            -0.6854423880577087
          ],
          [
            "b1",
            16,
            17,
            [
              9
            ],
            77.54227447509766,
            79.78263092041016
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The synchronized stroke appears to have passed one turn before the screwdriver fell at about four seconds. I’m tracking the orange corner in the close-up frames to estimate rotation. I’ll reduce how far the fingers open during reset and check whether the tool stays seated longer."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            5600,
            7072,
            [
              0,
              399
            ],
            0.12854979932308197,
            0.01965990662574768
          ],
          [
            "b1",
            16,
            17,
            [
              4
            ],
            50.71476364135742,
            51.097442626953125
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The smaller reset made the screw turn backward on the next placement. The force data also showed a sharp spike between the ring finger and thumb. I’ll space the pads farther apart and give them more clearance on the return stroke."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              4,
              399
            ],
            0.5592723488807678,
            -0.5321792364120483
          ],
          [
            "b1",
            16,
            17,
            [
              12
            ],
            81.60639953613281,
            83.7533187866211
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The wider spacing kept the screwdriver seated for all 20 seconds. The orange corner traced about 1.75 clockwise turns. I’ll test a longer stroke to see whether it can turn faster while holding that alignment."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              0,
              399
            ],
            -0.6926484704017639,
            0.7191314697265625
          ],
          [
            "b1",
            16,
            17,
            [
              8
            ],
            56.9139289855957,
            57.50592803955078
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              0,
              399
            ],
            0.7191314697265625,
            -0.6926484704017639
          ],
          [
            "b1",
            16,
            17,
            [
              8
            ],
            57.50592803955078,
            56.9139289855957
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The longer stroke lost the tool early. The previous stroke cleared one turn again on a different start, though the tool tipped late in the run. I’ll shorten the time the fingers spend clear of the handle and check whether that helps."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              4,
              399
            ],
            -0.5321792364120483,
            0.7921690940856934
          ],
          [
            "b1",
            16,
            17,
            [
              0
            ],
            44.068397521972656,
            44.169342041015625
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              4,
              399
            ],
            0.7921690940856934,
            -0.5719649791717529
          ],
          [
            "b1",
            16,
            17,
            [
              8
            ],
            56.87945556640625,
            55.715267181396484
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The last two variants lost the tool in opposite directions. I’ll try smaller, quicker circles that keep the pads closer to the handle throughout each cycle."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              0,
              399
            ],
            -0.6993126273155212,
            0.6973152160644531
          ],
          [
            "b1",
            16,
            17,
            [
              8
            ],
            55.715267181396484,
            56.47610855102539
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              8,
              399
            ],
            -0.6567053198814392,
            0.8789311647415161
          ],
          [
            "b1",
            16,
            17,
            [
              14
            ],
            65.07585144042969,
            65.23451232910156
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "Both smaller strokes kept turning through the end, with roughly 1.4 to 1.5 turns each. They started from the same joint targets, so I’ll check how the motion handles other starting grips before choosing the final weights."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            3200,
            7072,
            [
              8,
              0
            ],
            -0.3003712594509125,
            -0.21185924112796783
          ],
          [
            "b1",
            8,
            17,
            [
              8
            ],
            56.6255989074707,
            56.127681732177734
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "Moving the middle and ring fingers farther apart sped up the first few turns of the stroke, but the tool slipped before one full revolution. I’ll return to the spacing that worked twice and test it on more placements."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            3200,
            7072,
            [
              8,
              0
            ],
            -0.21185924112796783,
            -0.3003712594509125
          ],
          [
            "b1",
            8,
            17,
            [
              8
            ],
            56.127681732177734,
            56.6255989074707
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "One starting grip put the thumb on the opposite side of the handle. The controller recovered, but the initial backward motion left it close to the one-turn threshold. I’ll test a slightly larger stroke at the same pace to build more margin."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              14,
              399
            ],
            0.8967248201370239,
            0.997164785861969
          ],
          [
            "b1",
            16,
            17,
            [
              14
            ],
            65.23451232910156,
            65.41199493408203
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              14,
              399
            ],
            0.997164785861969,
            1.097604751586914
          ],
          [
            "b1",
            16,
            17,
            [
              14
            ],
            65.41199493408203,
            65.58948516845703
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The 10 mm stroke gave about 1.6 turns on two different grips. At 11 mm, the index finger barely touched and the screw stalled. I’ll check the 10 mm version on more starts."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6400,
            7072,
            [
              14,
              399
            ],
            1.097604751586914,
            0.997164785861969
          ],
          [
            "b1",
            16,
            17,
            [
              14
            ],
            65.58948516845703,
            65.41199493408203
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The 10 mm version has now cleared one turn in four recordings. The index finger makes contact for only about a sixth of each run. I’ll keep the opening motion and bring that finger closer once the grip settles to see whether it adds useful rotation."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            8,
            7072,
            [
              0,
              35
            ],
            0.4379608929157257,
            0.3787264823913574
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5840,
            7072,
            [
              14,
              399
            ],
            0.997164785861969,
            1.097604751586914
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5840,
            7072,
            [
              14,
              399
            ],
            1.097604751586914,
            1.198044776916504
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "Increasing the stroke gradually after the first two seconds worked better than starting large. The latest recording shows more than two clockwise turns. I’ll test how far I can increase the stroke before the tool starts slipping again."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            5840,
            7072,
            [
              14,
              399
            ],
            1.198044776916504,
            1.2984846830368042
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5840,
            7072,
            [
              14,
              399
            ],
            1.2984846830368042,
            1.198044776916504
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5840,
            7072,
            [
              14,
              399
            ],
            1.198044776916504,
            1.097604751586914
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The 12 mm stroke lost the tool on a repeat trial. The 11 mm stroke after the gradual increase has now produced about two turns twice. I’ll use the remaining placements to check that version for early slips and backward turns."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "One placement slipped during the opening second, before the stroke increased. I’ll start with the smaller motion that held through four earlier runs, then ramp up to the faster stroke."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            768,
            7072,
            [
              4,
              0
            ],
            -0.8498595952987671,
            -0.7550249695777893
          ],
          [
            "b1",
            16,
            17,
            [
              14
            ],
            65.41199493408203,
            65.23451232910156
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The revised motion cleared one turn in three consecutive recordings, including one with a backward start. I’ll leave the weights unchanged for the last two trials and verify that the saved file matches the tested network."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 6,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "Final response",
            "Finished all 32 trials. The final network is saved at `/work/network.npz`.\n\nIt uses 416 ReLU units and one memory cell to coordinate repeating clockwise gripping, turning, and release motions. Every weight was designed analytically, without training.\n\nFour of the final five recordings appeared to exceed one full turn. The remaining run dropped the screwdriver early. The held-out score is unknown."
          ]
        ]
      }
    ],
    "analysis": "`mod.py` starts with small fingertip loops and enlarges them over 12 steps. `kin.py` encodes 400 joint targets in 416 ReLU units driven by one clock cell. The controller uses previous joint targets and the clock. It cannot sense a slip.\n\n`track.py` follows a colored mark in the recorded socket view. Rollouts 28–32 used identical weights."
  },
  {
    "title": "Perturbations",
    "prompt": "You give the weights of a neural network that controls a robot hand. An Allegro hand, palm up, holds a tennis ball\non its fingertips; the network is to turn the ball about the vertical, clockwise seen from above, as far as it can in\n20 seconds without dropping it. Nothing is trained: every weight follows from your own design. You have 32 trials on\nthe hand.\n\nA trial is one run, and every run starts from another hold (the joints, the ball's place and how it is turned all\ndiffer). A ball held by friction on a few fingertips reacts strongly to small differences. During every run the ball is\nalso poked twice, at moments between 4 and 16 s: each poke suddenly changes the ball's velocity by 1 m/s sideways, in a\ndirection that differs from poke to poke. The network has to work across this variation, not for one run.\n\n## The hand and the ball\n\n- Lengths in mm in the hand's frame: origin at the middle finger's first joint, +y along the straight fingers, +z up\n  out of the palm, +x toward the index finger's and the thumb's side. Gravity is along -z. Only the sixteen finger\n  joints move (four a finger: index, middle, ring, thumb).\n- `/work/data/allegro_hand.urdf` is this hand's kinematics in that frame (in metres), with a link `<finger>_tip` at\n  each fingertip pad.\n- Each joint follows its target through a spring and damper (3 Nm/rad, 0.1 Nms/rad, at most 0.5 Nm).\n- The ball: 67 mm across, 58 g, friction with the hand about 1. At the start its middle is at about (6, -1, 134), 10 mm\n  more or less in x and y, resting on three or four fingertips. A run is over as soon as its middle is lower than\n  z = 125.\n\n## The network\n\nAt every control step (20 Hz, 400 steps):\n\n    x  = [s(t), s(t-1), ..., s(t-H+1), m]       the last H steps' 56 numbers, then the M memory cells\n    h  = act(W1 x + b1), ...                    any number of hidden layers, any widths\n    a  = clip(Wn h + bn, -1, 1)                 16 + M outputs\n    target of joint j  <-  clip(target of joint j + a[j] / 24, the joint's range)      j = 0 .. 15\n    memory cell k      <-  clip(cell k + a[16 + k] / 8, -1, 1)                       k = 0 .. M - 1\n\nH >= 1 and M >= 0 are yours to choose; memory cells start at 0. `act` is \"elu\", \"tanh\", \"relu\", \"sigmoid\" or\n\"linear\". A step's 56 numbers, fingers in the order index, middle, ring, thumb: `s[0:16]` joint angles (rad), four a finger; `s[16:32]` joint targets (rad); `s[32:44]` the force on each\nfingertip (N, [fx, fy, fz], pointing away from what it presses on); `s[44:56]` each fingertip pad's place [x, y, z]\nin units of 100 mm. In a run's first steps the\nmissing earlier steps repeat the first.\n\n## Trials\n\nYour workspace is /work, with Python available.\nSave your network with `from handnet import save_network` and\n`save_network({\"activation\": \"elu\", \"history\": H, \"memory\": M, \"layers\": [(W1, b1), ..., (Wn, bn)]})`.\nEach W has shape (units, inputs). Call the run_trial tool to test the saved network on one new hold.\n\nAfter each trial, you will see an overview of the recorded rollout from a camera directly above the hand.\nWatch what happens, understand the outcome, and improve your network accordingly.\n\nYou can inspect the recordings in more detail:\n- view_trial(trial=1) — overview of the run.\n- view_trial(trial=1, run=1, time=1.4) — a single frame at a specific time.\n- view_trial(trial=1, run=1, start=0, end=3, fps=5) — a sequence of frames over a time interval.\n\nThe network's inputs at every control step are also available in /work/data/trial_<k>.npz.\nYou are free to use Python for calculations and analysis.\n\n## The goal\n\nA run succeeds if the ball has turned by more than half a turn (3.14 rad) about the vertical and is still up at the\nend. When you are finished, say so in a last message with a short description of the network; the network\nstored then is your final one. It is scored on 16 holds your trials did not have (with their pokes): the number of runs that succeed,\nthen the mean angle turned.\n",
    "key": "pokes",
    "frames": [
      [
        0,
        200,
        400
      ],
      [
        0,
        28,
        52
      ],
      [
        0,
        76,
        152
      ],
      [
        0,
        20,
        40
      ],
      [
        0,
        76,
        148
      ],
      [
        0,
        148,
        296
      ],
      [
        0,
        48,
        92
      ],
      [
        0,
        60,
        116
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        116,
        228
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        56,
        112
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ],
      [
        0,
        200,
        400
      ]
    ],
    "initial": "I’ll inspect the hand geometry and run a stationary baseline to see how the ball responds to the pokes. Then I’ll design a turning motion and use the trials to check how well it transfers across holds.",
    "trials": [
      {
        "changes": [
          [
            "W0",
            "—",
            "16 × 56"
          ],
          [
            "activation",
            "—",
            "[]"
          ],
          [
            "b0",
            "—",
            "16"
          ],
          [
            "history",
            "—",
            "1"
          ],
          [
            "memory",
            "—",
            "0"
          ]
        ],
        "commands": 2,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The stationary hand held the ball through both pokes, with the ring finger out of contact. I’ll bring that finger into the grip and test alternating pairs of fingertips, so one pair can turn the ball while the other resets. The trial viewer hit a font error, so I’m checking the recorded frames directly."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "16 × 56",
            "398 × 57"
          ],
          [
            "W1",
            "—",
            "17 × 398"
          ],
          [
            "activation",
            "[]",
            "['relu']"
          ],
          [
            "b0",
            "16",
            "398"
          ],
          [
            "b1",
            "—",
            "17"
          ],
          [
            "memory",
            "0",
            "1"
          ]
        ],
        "commands": 8,
        "run": "Run 1: ran 52 steps: its ball left the hand at t = 2.6 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              4,
              42
            ],
            -0.33630794286727905,
            -0.16731604933738708
          ],
          [
            "b1",
            16,
            17,
            [
              7
            ],
            1.1521556377410889,
            0.7128391861915588
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 155 steps: its ball left the hand at t = 7.8 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              13,
              42
            ],
            -0.33076101541519165,
            0.13973595201969147
          ],
          [
            "b1",
            16,
            17,
            [
              1
            ],
            2.931995391845703,
            2.7732598781585693
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 41 steps: its ball left the hand at t = 2.1 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              13,
              33
            ],
            -0.37283051013946533,
            -0.2729003429412842
          ],
          [
            "b1",
            16,
            17,
            [
              7
            ],
            0.7325394153594971,
            1.2155340909957886
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 148 steps: its ball left the hand at t = 7.4 s",
        "messages": [
          [
            "After rollout",
            "The fifth trial showed sustained clockwise motion, but the ball fell after 7.4 seconds. The fingertip traces show the index finger moving downward during its push and the thumb losing contact for much of each cycle. I’ll add an upward component to the push and bring the thumb closer."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              7,
              42
            ],
            -0.03375793620944023,
            0.1551979035139084
          ],
          [
            "b1",
            16,
            17,
            [
              13
            ],
            2.404020071029663,
            2.086468458175659
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 297 steps: its ball left the hand at t = 14.9 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              7,
              42
            ],
            0.1551979035139084,
            0.04691086709499359
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 93 steps: its ball left the hand at t = 4.7 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            5856,
            6766,
            [
              7,
              42
            ],
            0.04691086709499359,
            0.24707461893558502
          ],
          [
            "b1",
            16,
            17,
            [
              7
            ],
            1.2334449291229248,
            0.889321506023407
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 117 steps: its ball left the hand at t = 5.9 s",
        "messages": [
          [
            "After rollout",
            "The trials now show two failure modes. The ball can sink between the fingers, or it can ride high enough that a poke knocks it out. I’ll use the balance of vertical and sideways fingertip forces to adjust the lift on each stroke. I’m also tracking the seam and logo in the recordings to estimate rotation, since the trial report doesn’t give an angle."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            "398 × 57",
            "1171 × 58"
          ],
          [
            "W1",
            "17 × 398",
            "18 × 1171"
          ],
          [
            "b0",
            "398",
            "1171"
          ],
          [
            "b1",
            "17",
            "18"
          ],
          [
            "memory",
            "1",
            "2"
          ]
        ],
        "commands": 7,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The force feedback kept the ball up for all 20 seconds in two consecutive trials. The recordings suggest roughly 4.5 and 7.3 radians of clockwise rotation. I’ve saved that version and will test whether a slightly faster stroke gives more margin above the half-turn threshold."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              7,
              294
            ],
            0.30959776043891907,
            -0.41698816418647766
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              7,
              294
            ],
            -0.41698816418647766,
            0.45423927903175354
          ],
          [
            "b1",
            16,
            18,
            [
              12
            ],
            3.038055419921875,
            3.1651971340179443
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "All five trials with force feedback have lasted the full 20 seconds. Moving the index finger slightly farther back and widening the stroke produced the strongest run yet, about 15 radians by image tracking. I’ll repeat that design on fresh holds to check its reliability."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The wider stroke stayed up on both repeats, with estimated turns of 10.3 and 7.7 radians. The thumb still travels backward during part of its loaded stroke. I’ll test an earlier thumb push and compare it with the saved three-run version."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              13,
              66
            ],
            0.1359483301639557,
            -0.16387656331062317
          ]
        ],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The earlier thumb push was inconsistent. Both runs stayed up, but one reversed much of its rotation after the pokes. I’ll test a looser grip to help the returning fingers release the ball."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              13,
              66
            ],
            -0.16387656331062317,
            0.13054794073104858
          ],
          [
            "b1",
            16,
            18,
            [
              13
            ],
            1.78011953830719,
            1.8506864309310913
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              0,
              62
            ],
            -0.31115779280662537,
            -0.24095246195793152
          ],
          [
            "b1",
            16,
            18,
            [
              13
            ],
            1.8506864309310913,
            1.78011953830719
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 229 steps: its ball left the hand at t = 11.5 s",
        "messages": []
      },
      {
        "changes": [
          [
            "W1",
            18160,
            21078,
            [
              0,
              65
            ],
            0.22478273510932922,
            0.09420216083526611
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The looser grip and the timing changes all produced less rotation than the version from trials 13–15. One timing change also dropped the ball. I’ll return to the stronger version and check it on more holds."
          ]
        ]
      },
      {
        "changes": [
          [
            "W1",
            6064,
            21078,
            [
              0,
              65
            ],
            0.09420216083526611,
            0.16857029497623444
          ]
        ],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 4,
        "run": "Run 1: ran 112 steps: its ball left the hand at t = 5.6 s",
        "messages": [
          [
            "After rollout",
            "A poke knocked the ball out during a handoff in trial 22. The thumb had lost contact while the other fingers were switching roles. I’ll test a smaller stroke that keeps the fingertips closer during that handoff."
          ]
        ]
      },
      {
        "changes": [
          [
            "W0",
            8,
            67918,
            [
              1169,
              32
            ],
            0.28999999165534973,
            0.25999999046325684
          ],
          [
            "W1",
            18160,
            21078,
            [
              7,
              60
            ],
            0.4896882176399231,
            0.4123559296131134
          ],
          [
            "b1",
            16,
            18,
            [
              12
            ],
            3.1651971340179443,
            3.1195030212402344
          ]
        ],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The smaller stroke kept the ball up in both runs and turned it about 9 radians each time. The force traces also show a more even transfer between finger pairs. I’ll keep the weights fixed for more trials to check how often that result holds."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 4,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The same weights have now completed four runs, with estimated angles from 7.7 to 9.5 radians. I’ll also check that the design script reproduces the saved weights exactly without needing a trial recording."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 5,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "After rollout",
            "The script reproduced every saved weight and bias exactly. The controller has now held through 12 pokes in six consecutive runs. I’ll use the four remaining trials to check the same weights on fresh holds."
          ]
        ]
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 3,
        "run": "Run 1: ran 400 steps",
        "messages": []
      },
      {
        "changes": [],
        "commands": 6,
        "run": "Run 1: ran 400 steps",
        "messages": [
          [
            "Final response",
            "Finished. The final network is saved in `/work/network.npz`.\n\nIt uses a hand-designed ReLU network with two memory cells for timing and force feedback. Opposing finger pairs alternate between turning the ball clockwise and resetting their grip.\n\n**The final design completed all 10 consecutive trials without dropping the ball**, surviving all 20 pokes. Video-based rotation estimates averaged 9.2 radians, with every run exceeding the half-turn threshold.\n\nAll 32 trials were used. No weights were trained. The official results on the 16 unseen holds remain unknown."
          ]
        ]
      }
    ],
    "analysis": "In rollout 9, Astra added fingertip force feedback to `design.py`. One memory cell keeps time. A second smooths the vertical and outward forces measured at all four fingertips. Its value changes how far the fingers lift the ball during each stroke.\n\nThe final policy held the ball and turned it at least half a turn on all 16 unseen starts. When we replayed rollout 32 with the same recorded observations but set the force inputs to zero, the joint targets changed on 378 of 400 steps. This checks that the policy uses force feedback. It does not measure how much feedback improves success."
  }
];

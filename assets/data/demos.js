window.DEMOS = {
 "c12_exo": {
  "key": "c12_exo",
  "clip": "C12",
  "view": "exo",
  "category": "C",
  "camera": "zed_cam1",
  "ace_take": "take-000422",
  "title": "Water the potted plant on the island from the yellow mug",
  "summary": "Standing at the kitchen island, the left hand picks up the yellow minion mug next to the small potted plant, lifts it over the plant, tilts it and pours water onto the plant, then brings the mug back upright, still holding it.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 7.0,
  "frames": 141,
  "actions": [
   {
    "t": [
     0.0,
     1.75
    ],
    "do": "pick",
    "object": "minion_mug",
    "hand": "left"
   },
   {
    "t": [
     1.75,
     7.0
    ],
    "do": "pour",
    "object": "minion_mug",
    "hand": "left",
    "target": "potted_plant"
   }
  ],
  "cpu_min": 14.54,
  "wall_min": 19.7,
  "repair_rounds": 1,
  "mapping": {
   "full": 3,
   "approx": 3,
   "none": 0
  },
  "cannot_see": [
   "the front of the back counter (hidden by the camera angle; filled with the library counter model, walnut fronts)",
   "the far (west) side of the island and the dining table's legs",
   "the TV screen detail and the area behind the camera (south)",
   "the mug's contents (water assumed, level 0.6 -> 0.2)",
   "the right hand's exact contact with the mug handle at t=0 (partly occluded)"
  ],
  "deviations": [
   "object state: the mug is already in the person's hands at t=0; it starts on the island next to the plant and is picked first (rule D5) - affects event 1",
   "one hand instead of two: at t=0-0.5 s both hands hold the mug (right on the handle); written as a left-hand pick only (two hands on one small object, D11)",
   "free right hand resting on the island top written as the arm at rest (no surface-rest action; steadying fails IK, D10)",
   "the sustained ~5 s tilt is one pour action whose full tilt lasts ~2.6-5.7 s in its window (pour's fixed phase split)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 5 variants (pick window 2.0 / 2.5 / 3.0 s, end hold, plant offset); kept v3 (pick 2.0 s)"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "timing fidelity: pick 1.5 / 1.75 s so the tilt starts earlier (video tilts at ~1.6 s); kept v2 (pick 1.75 s, no stretch)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "pick 0-2.5, pour 2.5-7.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 81
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "pick 0-3.0, pour 3.0-7.0",
    "verify": false,
    "failed_checks": [
     "liquid_stream_source (frame 94)"
    ],
    "dynamics": "not run",
    "wall_s": 39
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "pick 0-2.0, pour 2.0-7.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 82
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "pick 0-2.5, pour 2.5-6.5, hold 6.5-7.0",
    "verify": false,
    "failed_checks": [
     "liquid_stream_source (frame 84)"
    ],
    "dynamics": "not run",
    "wall_s": 59
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "pick 0-2.5, pour 2.5-7.0, plant 0.09 m right / 0.12 m in",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 77
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "pick 0-1.5, pour 1.5-7.0 (planner stretched 1.25x)",
    "verify": false,
    "failed_checks": [
     "liquid_stream_source (frame 84)"
    ],
    "dynamics": "not run",
    "wall_s": 101
   },
   {
    "round": 1,
    "variant": "v2",
    "params": "pick 0-1.75, pour 1.75-7.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 84
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0259,
   "torque_ratio_max": 0.4524,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.5333,
   "residual_max": 0.0,
   "max_hand_load_N": 15.05,
   "finger_torque_ratio_max": 0.2996,
   "mass_kg": 34.394,
   "frames": 141
  }
 },
 "nc14_exo": {
  "key": "nc14_exo",
  "clip": "NC14",
  "view": "exo",
  "category": "C",
  "camera": "zed_cam1",
  "ace_take": "take-000037",
  "title": "Put a green block and then a yellow block into a steel tray on the kitchen island",
  "summary": "Walk along the aisle to the island, turn to it, move the lime-green block into the steel tray with the right hand, pause, then move the yellow block into the tray beside it.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 21.85,
  "frames": 438,
  "actions": [
   {
    "t": [
     0.0,
     2.25
    ],
    "do": "walk"
   },
   {
    "t": [
     2.25,
     3.0
    ],
    "do": "pick",
    "object": "green_block",
    "hand": "right"
   },
   {
    "t": [
     3.0,
     3.75
    ],
    "do": "place",
    "object": "green_block",
    "hand": "right",
    "on": "steel_tray"
   },
   {
    "t": [
     3.75,
     5.25
    ],
    "do": "hold"
   },
   {
    "t": [
     5.25,
     5.75
    ],
    "do": "pick",
    "object": "yellow_block",
    "hand": "right"
   },
   {
    "t": [
     5.75,
     6.5
    ],
    "do": "place",
    "object": "yellow_block",
    "hand": "right",
    "on": "steel_tray"
   },
   {
    "t": [
     6.5,
     7.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 24.9,
  "wall_min": 32.8,
  "repair_rounds": 1,
  "mapping": {
   "full": 7,
   "approx": 1,
   "none": 0
  },
  "cannot_see": [
   "the pick moments are partly hidden by the person's head / arm (picks inferred from the block in the hand at 3.0 s / 6.0 s and the before / after states)",
   "the blocks' start positions are visible only in the first second (then hidden by the body)",
   "whether the yellow block rests on the green one or only touches it",
   "the front of the back counter (hidden by appliances)",
   "the room south of / behind the camera (where the walk starts) and the west part beyond the white table",
   "the island's west side"
  ],
  "deviations": [
   "event 'place yellow block' (5.75-6.5 s): written beside the green block in the tray (0.12 m apart) instead of partly on top of it - stacking is not supported and the frames are ambiguous"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 4 variants (tray as object + top pinch / side wrap / tray as furniture / stance 6 cm right); v1 (faithful: tray object, top pinch) passed"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic (S5) repair: the dark glass cabinet and the grey cabinet at the far end rendered as empty open frames -> closed boxes; robot task unchanged"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "what": "tray = box object with the steel-tray mesh, blocks grasp = top, stance (0.21, 0.0, 180)",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 272
   },
   {
    "round": 0,
    "variant": "v2",
    "what": "as v1, blocks by side wrap",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "detail": "right middle finger 2.5 cm into the yellow block at frame 157 (picking the green one)",
    "dynamics": "not run",
    "wall_s": 421
   },
   {
    "round": 0,
    "variant": "v3",
    "what": "as v1, tray as a static cabinet-furniture surface",
    "verify": true,
    "failed_checks": [],
    "dynamics": "failed (MuJoCo)",
    "wall_s": 218
   },
   {
    "round": 0,
    "variant": "v4",
    "what": "as v1, stance 6 cm further right",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 294
   },
   {
    "round": 1,
    "variant": "v1",
    "what": "r0 v1 + far-end cabinets as closed boxes",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 271
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0223,
   "torque_ratio_max": 0.6671,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.4469,
   "residual_max": 0.0,
   "max_hand_load_N": 4.02,
   "finger_torque_ratio_max": 0.0989,
   "mass_kg": 34.394,
   "frames": 438
  }
 },
 "b05_exo": {
  "key": "b05_exo",
  "clip": "B05",
  "view": "exo",
  "category": "B",
  "camera": "zed_cam1",
  "ace_take": "take-000162",
  "title": "open and close the microwave door with the left hand",
  "summary": "walk along the aisle to the microwave on the wall counter, pull its door open by the handle with the left hand, hold it open, swing it closed again",
  "flags": "",
  "src_dur": 10.0,
  "g1_dur": 16.2,
  "frames": 325,
  "actions": [
   {
    "t": [
     0.0,
     3.0
    ],
    "do": "walk"
   },
   {
    "t": [
     3.0,
     6.5
    ],
    "do": "open",
    "hand": "left",
    "fixture": "microwave_door"
   },
   {
    "t": [
     6.5,
     7.0
    ],
    "do": "hold"
   },
   {
    "t": [
     7.0,
     10.0
    ],
    "do": "close",
    "hand": "left",
    "fixture": "microwave_door"
   }
  ],
  "cpu_min": 12.93,
  "wall_min": 21,
  "repair_rounds": 0,
  "mapping": {
   "full": 6,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "inside of the microwave (contents, if any) - nothing modelled inside",
   "the wall counter's front below the microwave (written white)",
   "the room behind the camera (south end): no wall written there",
   "the person's right hand after ~2 s (out of frame at the image bottom)",
   "exact door opening angle (~85-90 deg seen from above; written 70, the limit is 80)"
  ],
  "deviations": [
   "door opened to 70 deg instead of ~85-90 deg (door_open_deg_max 80)",
   "the ~4 s rest of the left hand on the closed handle before pulling is part of the open action's approach (merged events, approx M14)",
   "the rest on the closed door after closing is part of the close action's release (merged events, approx M14)",
   "G1 stands south of the handle turned 40 deg toward the hinge (handle_stance) while the person stood facing the camera with the microwave on their left (stance only, the hand and door motion are the same)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run: 5 parallel variants over the stance from handle_stance (heading 20 / 40 deg), opening 60 / 70 deg and the start distance; kept v5 (start 1.1 m up the aisle as in the video, stance [0.74, -0.32, 40], 70 deg)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "start [0.5,0.45,-90], stance [0.69,-0.22,40], open 70",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "ZMP less than 0.01 m inside the support on 2 frames (min -0.0057 m)"
    ]
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "start [0.5,0.45,-90], stance [0.69,-0.37,20], open 70",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": []
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "start [0.5,0.45,-90], stance [0.64,-0.27,40], open 70",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "joint torque above 80% of the URDF limit on 1 frame (83%, waist_pitch_joint)",
     "hand checks failed on simulated fingers: hand_vs_held_objects"
    ]
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "start [0.5,0.45,-90], stance [0.69,-0.27,40], open 60",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": []
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "start [0.5,0.8,-90], stance [0.74,-0.32,40], open 70",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "kept": true
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0197,
   "torque_ratio_max": 0.7757,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.6016,
   "residual_max": 0.0,
   "max_hand_load_N": 6.0,
   "finger_torque_ratio_max": 0.0309,
   "mass_kg": 34.394,
   "frames": 325
  }
 },
 "nb02_exo": {
  "key": "nb02_exo",
  "clip": "NB02",
  "view": "exo",
  "category": "B",
  "camera": "zed_cam0",
  "ace_take": "take-000445",
  "title": "Open both wardrobe doors",
  "summary": "Walk along the foot of the bed to the wardrobe, open its left door with the left hand, look inside, then open its right door with the right hand.",
  "flags": "",
  "src_dur": 6.0,
  "g1_dur": 23.2,
  "frames": 465,
  "actions": [
   {
    "t": [
     0.0,
     2.0
    ],
    "do": "walk"
   },
   {
    "t": [
     2.0,
     3.0
    ],
    "do": "open",
    "hand": "left",
    "fixture": "left_door"
   },
   {
    "t": [
     3.0,
     4.0
    ],
    "do": "hold"
   },
   {
    "t": [
     4.0,
     5.0
    ],
    "do": "walk"
   },
   {
    "t": [
     5.0,
     6.0
    ],
    "do": "open",
    "hand": "right",
    "fixture": "right_door"
   }
  ],
  "cpu_min": 123.0,
  "wall_min": 52,
  "repair_rounds": 2,
  "mapping": {
   "full": 3,
   "approx": 1,
   "none": 0
  },
  "cannot_see": [
   "inside the wardrobe and what the left hand does there from 3 to 5 s (hidden by the open door)",
   "the room behind the camera and the camera-side end of the wardrobe (filled with a closed wardrobe section and a wall)",
   "what stands behind the partition beyond the TV and sofa (only partly visible through the slots)",
   "the far kitchen's exact depth"
  ],
  "deviations": [
   "left door opened 75 deg instead of about 90+ deg (capability limit 80 deg; 78 deg failed IK)",
   "3-5 s: the person stands with the left hand raised at the open door / inside the wardrobe; written as hold (1 s) plus a step back (0.2 m) and an in-place turn toward the right door (G1 needs it so the left hand clears the open door panel); the hand-inside-the-wardrobe is dropped (M6 approx)",
   "the door handles at the seam are 0.18 m apart (real: about 0.08 m) so that the open thumb of one hand does not touch the other handle"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": "1/5 (v2)",
    "failed": [
     "ik_error (v1, v3, v4, v5)"
    ],
    "dyn": false,
    "issues": [
     "v2: hand_vs_held_objects, the left thumb on the right door's handle (handles 9 cm apart at the seam); waist_pitch torque 84%"
    ],
    "change": "first faithful version: one stance at the door seam, turning toward each hinge (5 stance and heading variants)"
   },
   {
    "round": 1,
    "verify": "5/5",
    "failed": [],
    "dyn": false,
    "issues": [
     "all: hand_vs_held_objects, the left hand against the open left door panel during the turn between the doors (-1 cm, 4 frames)"
    ],
    "change": "handles moved apart (inset 0.07-0.085 from the free edges), plus standoff, opening and stance variants"
   },
   {
    "round": 2,
    "verify": "3/5 (v1, v4, v5)",
    "failed": [
     "ik_error (v2, v3: left door at 78 deg)"
    ],
    "dyn": "v5 true",
    "issues": [
     "v1, v4: hand_vs_held_objects remained"
    ],
    "change": "a step back before the turn (back 0.12 / 0.2) and a wider left door opening (75-78 deg)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "stance (0.05,0.05), headings 120/60",
    "verify": false,
    "failed_checks": [
     "ik_error 1.28 f320"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "stance (0,0.05), headings 130/50",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: hand_vs_held_objects (thumb on the other handle), torque 84%"
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "headings 110/70, right door 50 deg",
    "verify": false,
    "failed_checks": [
     "ik_error 9.7 f446"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "stance (0,0), left door 70 deg, handle at 0.95 m",
    "verify": false,
    "failed_checks": [
     "ik_error 5.8 f198"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "stance (-0.05,0.05), headings 125/55",
    "verify": false,
    "failed_checks": [
     "ik_error 1.02 f384"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "r0_v2 + handle inset 0.07",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: hand_vs_held_objects (left hand vs the left door panel, f295-298)"
   },
   {
    "round": 1,
    "variant": "v2",
    "params": "inset 0.085",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: same"
   },
   {
    "round": 1,
    "variant": "v3",
    "params": "inset 0.07, standoff 0.09",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: same"
   },
   {
    "round": 1,
    "variant": "v4",
    "params": "inset 0.07, doors 60/50 deg",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: same (palm)"
   },
   {
    "round": 1,
    "variant": "v5",
    "params": "inset 0.07, stance y 0.08",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: same"
   },
   {
    "round": 2,
    "variant": "v1",
    "params": "r1_v1 + back 0.12 before the turn",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: 1 issue (hand_vs_held_objects)"
   },
   {
    "round": 2,
    "variant": "v2",
    "params": "left door 78 deg",
    "verify": false,
    "failed_checks": [
     "ik_error 1.17 f256"
    ],
    "dynamics": null
   },
   {
    "round": 2,
    "variant": "v3",
    "params": "left door 78 deg + back 0.12",
    "verify": false,
    "failed_checks": [
     "ik_error 1.36 f253"
    ],
    "dynamics": null
   },
   {
    "round": 2,
    "variant": "v4",
    "params": "headings 120/60 + back 0.12",
    "verify": true,
    "failed_checks": [],
    "dynamics": "not feasible: 1 issue (hand_vs_held_objects)"
   },
   {
    "round": 2,
    "variant": "v5",
    "params": "left door 75 deg + back 0.2 before the turn",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0164,
   "torque_ratio_max": 0.7803,
   "torque_worst_joint": "waist_roll_joint",
   "velocity_ratio_max": 0.6016,
   "residual_max": 0.0,
   "max_hand_load_N": 6.0,
   "finger_torque_ratio_max": 0.0352,
   "mass_kg": 34.394,
   "frames": 465
  }
 },
 "nc06_exo": {
  "key": "nc06_exo",
  "clip": "NC06",
  "view": "exo",
  "category": "C",
  "camera": "zed_cam3",
  "ace_take": "take-000358",
  "title": "Take the lid off the saucepan and lift the saucepan",
  "summary": "Right hand lifts the glass lid off the saucepan by its top and sets it on the counter, then grips the saucepan handle, lifts the pan out toward the sink, holds it and puts it back on its spot.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 15.85,
  "frames": 318,
  "actions": [
   {
    "t": [
     0.0,
     0.75
    ],
    "do": "hold"
   },
   {
    "t": [
     0.75,
     2.0
    ],
    "do": "pick",
    "object": "dome_grip",
    "hand": "right"
   },
   {
    "t": [
     2.0,
     3.25
    ],
    "do": "place",
    "object": "dome_grip",
    "hand": "right",
    "on": "wall_counter"
   },
   {
    "t": [
     3.25,
     4.5
    ],
    "do": "pick",
    "object": "handle_grip",
    "hand": "right"
   },
   {
    "t": [
     4.5,
     6.0
    ],
    "do": "hold"
   },
   {
    "t": [
     6.0,
     7.0
    ],
    "do": "place",
    "object": "handle_grip",
    "hand": "right",
    "on": "wall_counter"
   }
  ],
  "cpu_min": 75.3,
  "wall_min": 36.3,
  "repair_rounds": 3,
  "mapping": {
   "full": 2,
   "approx": 5,
   "none": 0
  },
  "cannot_see": [
   "the near (camera-side) end of the counter and what is beneath / left of the camera",
   "the counter's cabinet fronts below the top (hidden by the person and the angle)",
   "whether water runs while the pan is under the spout",
   "the far side of the island and the room behind the sofa (filled with walls at the scene bounds)",
   "the inside of the pan except green vegetables"
  ],
  "deviations": [
   "E1 (0-0.75 s): the right hand rests on the pan handle at t=0; written with the hand free (hold) because an object cannot start in a hand (D5)",
   "E5 (4.5-6.0 s): pan held out over the sink under the spout -> hold in the planner's carry pose in front of / beside the sink, not over the basin (no 'hold at xy'; fill needs a cup and a lever hand); rinse / fill / drain not visible and not modelled",
   "E4-E6 grasp / identity layout: the saucepan's handle is turned to point to the robot's right (pan body left of the handle) instead of at the person, and gripped palm-down (grasp = top on the handle proxy); the handle-toward-the-robot layouts passed verify but failed the co-simulation grip (r1_v4, r2_v1, r3_v2)",
   "E2-E3: lid set down right-behind the pan instead of front-right (the front spot lies where the hand passes when it turns to the turned handle)",
   "Saucepan body and lid dome are render-only (no collision); at t=0 the lid dome is drawn low inside the pan because its knob proxy stands on the counter",
   "Left hand raised to the counter edge (no object contact) kept at rest"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dyn": null,
    "issues": null,
    "change": "faithful first version; 5 variants: stance standoff 0.20 / 0.26 / 0.30 / 0.24 (+3.0x picks) / pan lateral 0.14"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": false,
    "issues": [
     "joint speed above the URDF limit on 6 frames",
     "handle_grip: grasp short on 16 frames, drift 661.6 mm, tilt 173.0 deg, end speed 0.000 m/s",
     "final trajectory (simulated fingers): hand checks failed: ['hand_vs_held_objects', 'hand_joint_speed_urdf'] (dynamics/mujoco/hand_check.json)"
    ],
    "change": "handle proxy lowered to 0.05 m (below the knob) and moved to 0.10 m from the edge, knob 0.16 m behind it; variants of stance and lid drop point"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": false,
    "issues": [
     "handle_grip: grasp short on 1 frames, drift 89.3 mm, tilt 23.1 deg, end speed 0.000 m/s"
    ],
    "change": "r1_v4 base: lighter pan proxy, or handle turned across the robot (hand closes across its 4 cm side, rule D12)"
   },
   {
    "round": 3,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "palm-down (top) grasp on the handle: turned handle (v1, passes) / handle toward the robot (v2)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "r0_v1",
    "params": {
     "standoff": 0.2,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.08,
     "body_off": 0.154,
     "stance": [
      -0.0,
      -0.2,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.08
     ],
     "lid_xy": [
      0.1,
      0.234
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 44,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r0_v1/runs/prompt_s01-84d5b5ef",
    "started": "2026-11-11T19:34:47+08:00"
   },
   {
    "round": 0,
    "variant": "r0_v2",
    "params": {
     "standoff": 0.26,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.08,
     "body_off": 0.154,
     "stance": [
      -0.0,
      -0.26,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.08
     ],
     "lid_xy": [
      0.1,
      0.234
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 71,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r0_v2/runs/prompt_s01-4556397e",
    "started": "2026-11-11T19:34:47+08:00"
   },
   {
    "round": 0,
    "variant": "r0_v3",
    "params": {
     "standoff": 0.3,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.08,
     "body_off": 0.154,
     "stance": [
      -0.0,
      -0.3,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.08
     ],
     "lid_xy": [
      0.1,
      0.234
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 148,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r0_v3/runs/prompt_s01-152d0b02",
    "started": "2026-11-11T19:34:47+08:00"
   },
   {
    "round": 0,
    "variant": "r0_v4",
    "params": {
     "standoff": 0.24,
     "lateral": 0.1,
     "ts_pick": 3.0,
     "ts_place": 3.0,
     "ts_pan_place": 3.5,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.08,
     "body_off": 0.154,
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.08
     ],
     "lid_xy": [
      0.1,
      0.234
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 49,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r0_v4/runs/prompt_s01-a7528027",
    "started": "2026-11-11T19:34:47+08:00"
   },
   {
    "round": 0,
    "variant": "r0_v5",
    "params": {
     "standoff": 0.2,
     "lateral": 0.14,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.08,
     "body_off": 0.154,
     "stance": [
      -0.0,
      -0.2,
      90.0
     ],
     "grip_xy": [
      0.14,
      0.08
     ],
     "lid_xy": [
      0.14,
      0.234
     ],
     "lid_to": [
      0.3,
      0.11
     ]
    },
    "wall_s": 44,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r0_v5/runs/prompt_s01-e6bb9d5d",
    "started": "2026-11-11T19:34:47+08:00"
   },
   {
    "round": 1,
    "variant": "r1_v1",
    "params": {
     "standoff": 0.3,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "stance": [
      -0.0,
      -0.3,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 378,
    "exit": "143",
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r1_v1/runs/prompt_s01-1aa7edda",
    "note": "stopped by me (kill_variant.sh) to keep within the load limit / budget",
    "started": "2026-11-11T19:39:43+08:00"
   },
   {
    "round": 1,
    "variant": "r1_v2",
    "params": {
     "standoff": 0.26,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.2,
     "lid_edge": 0.12,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "stance": [
      -0.0,
      -0.26,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.3,
      0.12
     ]
    },
    "wall_s": 375,
    "exit": "0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "joint speed above the URDF limit on 6 frames",
     "handle_grip: grasp short on 16 frames, drift 661.6 mm, tilt 173.0 deg, end speed 0.000 m/s",
     "final trajectory (simulated fingers): hand checks failed: ['hand_vs_held_objects', 'hand_joint_speed_urdf'] (dynamics/mujoco/hand_check.json)"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r1_v2/runs/prompt_s01-743ca533",
    "started": "2026-11-11T19:39:43+08:00"
   },
   {
    "round": 1,
    "variant": "r1_v3",
    "params": {
     "standoff": 0.3,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.2,
     "lid_edge": 0.12,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "stance": [
      -0.0,
      -0.3,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.3,
      0.12
     ]
    },
    "wall_s": 382,
    "exit": "143",
    "verify_passed": true,
    "failed_checks": [],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r1_v3/runs/prompt_s01-5762ec1a",
    "note": "stopped by me (kill_variant.sh) to keep within the load limit / budget",
    "started": "2026-11-11T19:39:43+08:00"
   },
   {
    "round": 1,
    "variant": "r1_v4",
    "params": {
     "standoff": 0.24,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.22,
     "lid_edge": 0.1,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.32,
      0.1
     ]
    },
    "wall_s": 290,
    "exit": "0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "handle_grip: grasp short on 1 frames, drift 95.8 mm, tilt 25.1 deg, end speed 0.000 m/s"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r1_v4/runs/prompt_s01-38e77df5",
    "started": "2026-11-11T19:39:43+08:00"
   },
   {
    "round": 1,
    "variant": "r1_v5",
    "params": {
     "standoff": 0.3,
     "lateral": 0.1,
     "ts_pick": 3.0,
     "ts_place": 3.0,
     "ts_pan_place": 3.5,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "stance": [
      -0.0,
      -0.3,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.26,
      0.11
     ]
    },
    "wall_s": 214,
    "exit": "2",
    "verify_passed": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r1_v5/runs/prompt_s01-bb92013a",
    "started": "2026-11-11T19:39:43+08:00"
   },
   {
    "round": 2,
    "variant": "r2_v1",
    "params": {
     "standoff": 0.24,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.22,
     "lid_edge": 0.1,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "pan_mass": 0.3,
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.32,
      0.1
     ]
    },
    "wall_s": 289,
    "exit": "0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "handle_grip: grasp short on 1 frames, drift 89.3 mm, tilt 23.1 deg, end speed 0.000 m/s"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r2_v1/runs/prompt_s01-91358a36",
    "started": "2026-11-11T19:47:31+08:00"
   },
   {
    "round": 2,
    "variant": "r2_v2",
    "params": {
     "standoff": 0.24,
     "lateral": 0.2,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.11,
     "body_off": 0.16,
     "grip_h": 0.05,
     "turn": 1,
     "lid_to": [
      0.24,
      0.28
     ],
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.2,
      0.11
     ],
     "lid_xy": [
      0.04,
      0.11
     ]
    },
    "wall_s": 602,
    "exit": "143",
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r2_v2/runs/prompt_s01-eae61214",
    "note": "stopped by me (kill_variant.sh) to keep within the load limit / budget",
    "started": "2026-11-11T19:47:31+08:00"
   },
   {
    "round": 2,
    "variant": "r2_v3",
    "params": {
     "standoff": 0.24,
     "lateral": 0.2,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.11,
     "body_off": 0.16,
     "grip_h": 0.05,
     "turn": 1,
     "lid_to": [
      0.24,
      0.28
     ],
     "pan_mass": 0.35,
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.2,
      0.11
     ],
     "lid_xy": [
      0.04,
      0.11
     ]
    },
    "wall_s": 606,
    "exit": "143",
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r2_v3/runs/prompt_s01-9aa210af",
    "note": "stopped by me (kill_variant.sh) to keep within the load limit / budget",
    "started": "2026-11-11T19:47:31+08:00"
   },
   {
    "round": 2,
    "variant": "r2_v4",
    "params": {
     "standoff": 0.24,
     "lateral": 0.16,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.12,
     "body_off": 0.16,
     "grip_h": 0.05,
     "turn": 1,
     "lid_to": [
      0.22,
      0.29
     ],
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.16,
      0.12
     ],
     "lid_xy": [
      0.0,
      0.12
     ]
    },
    "wall_s": 610,
    "exit": "143",
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r2_v4/runs/prompt_s01-80e4d628",
    "note": "stopped by me (kill_variant.sh) to keep within the load limit / budget",
    "started": "2026-11-11T19:47:31+08:00"
   },
   {
    "round": 3,
    "variant": "r3_v1",
    "params": {
     "standoff": 0.24,
     "lateral": 0.2,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.16,
     "lid_edge": 0.11,
     "grip_edge": 0.11,
     "body_off": 0.16,
     "grip_h": 0.05,
     "turn": 1,
     "lid_to": [
      0.24,
      0.28
     ],
     "pan_grasp": "top",
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.2,
      0.11
     ],
     "lid_xy": [
      0.04,
      0.11
     ]
    },
    "wall_s": 135,
    "exit": "0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r3_v1/runs/prompt_s01-70c245da",
    "started": "2026-11-11T19:54:10+08:00"
   },
   {
    "round": 3,
    "variant": "r3_v2",
    "params": {
     "standoff": 0.24,
     "lateral": 0.1,
     "ts_pick": 2.4,
     "ts_place": 2.4,
     "ts_pan_place": 3.0,
     "lid_dx": 0.22,
     "lid_edge": 0.1,
     "grip_edge": 0.1,
     "body_off": 0.16,
     "grip_h": 0.05,
     "pan_grasp": "top",
     "stance": [
      -0.0,
      -0.24,
      90.0
     ],
     "grip_xy": [
      0.1,
      0.1
     ],
     "lid_xy": [
      0.1,
      0.26
     ],
     "lid_to": [
      0.32,
      0.1
     ]
    },
    "wall_s": 254,
    "exit": "0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "joint torque above 80% of the URDF limit on 2 frames (max 80%, right_hand_thumb_1_joint)",
     "handle_grip: grasp short on 71 frames, drift 2.6 mm, tilt 0.1 deg, end speed 0.000 m/s",
     "final trajectory (simulated fingers): hand checks failed: ['hand_vs_held_objects', 'hand_vs_free_objects'] (dynamics/mujoco/hand_check.json)"
    ],
    "run_dir": "/home/ma-user/work/users/z00650985/OURS_EVAL/sessions/b6_NC06/exo/vrun_r3_v2/runs/prompt_s01-2496caad",
    "started": "2026-11-11T19:54:10+08:00"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0245,
   "torque_ratio_max": 0.6478,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.5264,
   "residual_max": 0.0,
   "max_hand_load_N": 24.8,
   "finger_torque_ratio_max": 0.5858,
   "mass_kg": 34.394,
   "frames": 318
  }
 },
 "c06_exo": {
  "key": "c06_exo",
  "clip": "C06",
  "view": "exo",
  "category": "C",
  "camera": "zed_cam1",
  "ace_take": "take-000193",
  "title": "tip tea from a tin into a mug at the island",
  "summary": "At the kitchen island the left hand picks up a blue tea tin next to a white mug, holds it tilted over the mug to tip its contents in, then puts the tin down further left on the island near the thermos; the right hand stays by the mug.",
  "flags": "",
  "src_dur": 11.0,
  "g1_dur": 12.5,
  "frames": 251,
  "actions": [
   {
    "t": [
     0.0,
     2.5
    ],
    "do": "pick",
    "object": "tea_tin",
    "hand": "left"
   },
   {
    "t": [
     2.5,
     8.5
    ],
    "do": "pour",
    "object": "tea_tin",
    "hand": "left",
    "target": "white_mug"
   },
   {
    "t": [
     8.5,
     11.0
    ],
    "do": "place",
    "object": "tea_tin",
    "hand": "left",
    "on": "island"
   }
  ],
  "cpu_min": 18.3,
  "wall_min": 16.3,
  "repair_rounds": 0,
  "mapping": {
   "full": 2,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "the hands at the front of the body are partly hidden by the torso: whether the right hand holds the mug's handle or only rests beside it",
   "whether the tin's lid is opened and what comes out (tea leaves presumably)",
   "the wall counter's fronts (seen only from above), the room behind the camera (west end) and the far side of the island; walls and floor beyond the camera filled as plain walls / carpet"
  ],
  "deviations": [
   "pour event (2.9-9.3 s): dry contents (tea) tipped from a tin written as a liquid pour from a cup-kind tin into the mug (M10 approx)",
   "right hand: possibly steadying the mug in the video; written as the free hand at rest (steadying fails IK, D10)",
   "tea tin identity: square blue-grey labelled tin rendered with a round dark canister mesh (closest class / instance in the library)",
   "lift of the tin to above the mug merged into the pour's approach phase"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run: 5 parallel variants (timing split, drop point of the tin, stance offset); kept v1"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "stance at x=0; tin (-0.15,0.10) -> (-0.32,0.12); mug (0,0.14); pick/pour/place 2.5/6.0/2.5 s; pour level 0.2",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "wall_s": 191,
    "cpu_s": 199.0,
    "kept": true
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "as v1, timing 3.0/5.0/3.0",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "wall_s": 197,
    "cpu_s": 203.8
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "as v2, tin put down at (-0.40,0.14)",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "joint torque above 80% of the URDF limit on 1 frames (max 82%, waist_pitch_joint)"
    ],
    "wall_s": 204,
    "cpu_s": 211.6
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "as v2, stance 0.08 m to the robot's left, tin put down 0.36 m left of the mug",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "wall_s": 260,
    "cpu_s": 266.7
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "tin (-0.17,0.11) -> (-0.30,0.11), mug (0.02,0.15), timing 3.0/5.5/2.5, pour level 0.25",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "wall_s": 210,
    "cpu_s": 217.8
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.021,
   "torque_ratio_max": 0.6395,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.4807,
   "residual_max": 0.0,
   "max_hand_load_N": 13.82,
   "finger_torque_ratio_max": 0.2614,
   "mass_kg": 34.394,
   "frames": 251
  }
 },
 "d01_exo": {
  "key": "d01_exo",
  "clip": "D01",
  "view": "exo",
  "category": "D",
  "camera": "zed_cam4",
  "ace_take": "take-000009",
  "title": "Carry the steel carafe from the counter to the dining table",
  "summary": "At the kitchen counter the person takes the stainless carafe from in front of the coffee machine with the left hand, turns, walks down the aisle between counter and island, round the island's near end and up to the dining table, and stands at the table holding the carafe.",
  "flags": "",
  "src_dur": 10.0,
  "g1_dur": 20.5,
  "frames": 411,
  "actions": [
   {
    "t": [
     0.0,
     3.0
    ],
    "do": "pick",
    "object": "steel_carafe",
    "hand": "left"
   },
   {
    "t": [
     3.0,
     9.25
    ],
    "do": "walk"
   },
   {
    "t": [
     9.25,
     10.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 16.5,
  "wall_min": 32.5,
  "repair_rounds": 1,
  "mapping": {
   "full": 4,
   "approx": 3,
   "none": 0
  },
  "cannot_see": [
   "the carafe at 8.3-10 s (hidden by the person's body): whether it is put down on the table",
   "what the hand does at the coffee machine 0.8-2.75 s (dispensing or just holding)",
   "the camera-side (south) end of the room and the wall behind the camera; filled with nothing (open)",
   "behind the partition (TV, wardrobe): not modelled, >3 m from the path"
  ],
  "deviations": [
   "event 0-0.8 s (step along the counter to the coffee machine) merged into the start stance",
   "event 0.8-2.75 s (hand on the carafe at the coffee machine) merged into the pick approach (M22-like touch not expressible)",
   "event 9.25-10 s: possible put-down on the table not written (hidden); written as hold (v4 B)",
   "south-west dining chair removed: the robot carrying the carafe cannot stand between the two south chairs (precheck: no clear stance); the person stood just east of it",
   "pink towel on the counter drawer handle and the wall cabinet / washing machine at the counter's far end not modelled (a walnut box instead)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 2 variants (v1 goal x 2.75 / v4 goal x 2.80, standoff 0.24, via 2.6); both pass"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic (S5) repair: dish soap bottle decor from the pink cleaner to the yellow mustard-bottle mesh"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "params": {
     "drop": [
      "chair_sw"
     ],
     "gx": 2.75
    }
   },
   {
    "round": 0,
    "variant": "v4",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "params": {
     "drop": [
      "chair_sw"
     ],
     "gx": 2.8,
     "gst": 0.24,
     "via2": [
      2.6,
      -1.3
     ]
    }
   },
   {
    "round": 0,
    "variant": "v2/v3 (not launched)",
    "verify": null,
    "failed_checks": [
     "precheck: no stance between the two south chairs keeps knees/torso/hands clear"
    ],
    "dynamics": null,
    "params": {
     "tlen": 1.6,
     "chairs_x": [
      2.57,
      3.73
     ]
    }
   },
   {
    "round": 1,
    "variant": "v1",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "params": "r0 v1 + yellow dish-soap bottle"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0173,
   "torque_ratio_max": 0.539,
   "torque_worst_joint": "left_hand_thumb_1_joint",
   "velocity_ratio_max": 0.2421,
   "residual_max": 0.0,
   "max_hand_load_N": 29.02,
   "finger_torque_ratio_max": 0.539,
   "mass_kg": 34.394,
   "frames": 411
  }
 },
 "d06_ego": {
  "key": "d06_ego",
  "clip": "D06",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000033",
  "title": "Carry the white cutting board from the island to the counter by the sink",
  "summary": "Walk up to the white island, grip the white plastic cutting board at its left and right edges with both hands and lift it, turn round towards the wall counter, carry it back along the aisle and put it down on the counter between the sink and the coffee machine.",
  "flags": "",
  "src_dur": 13.0,
  "g1_dur": 21.2,
  "frames": 425,
  "actions": [
   {
    "t": [
     0.0,
     2.5
    ],
    "do": "walk"
   },
   {
    "t": [
     2.5,
     5.5
    ],
    "do": "pick",
    "object": "white_cutting_board",
    "hand": "both"
   },
   {
    "t": [
     5.5,
     10.25
    ],
    "do": "walk"
   },
   {
    "t": [
     10.25,
     13.0
    ],
    "do": "place",
    "object": "white_cutting_board",
    "hand": "both",
    "on": "counter_main"
   }
  ],
  "cpu_min": 46.7,
  "wall_min": 29,
  "repair_rounds": 1,
  "mapping": {
   "full": 5,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "the room behind the person at the start (where the sink end of the aisle is relative to the start point - inferred from the walk back)",
   "the far side of the island and under the counters",
   "whether the board was slid towards the body before the lift (1.5-5.5 s, hands and board barely move)",
   "the exact heading at the pick: the head turns while the body faces the island end - chose a stance facing the island's long side near its end",
   "room height and walls above the camera view"
  ],
  "deviations": [
   "grasp type: the person pinches the thin board's short edges; G1 grips a 6 cm planning box with both palms (two-hand minimum height), the board is rendered as its 1.3 cm mesh at the box bottom (body thinner than the grip box: hands sit up to 4.7 cm above the board top in the render)",
   "the 1.25-5.5 s grip phase (possible small slide towards the body) is part of the two-hand pick, not a separate relocate"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 5 variants (base / back 0.3 / earlier timing split / smaller board / standoff 0.24) - all pass; v3 kept"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic (S5) repair: coffee machine instance changed to the black boxy capsule machine (objaverse/d5ed1efe62cb469084ca6946616035e8), red cup moved clear of it; timing of r0 v3"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "base: t walk 0-2.75, pick 2.75-5.75, walk 5.75-10.5 (back 0.2), place 10.5-13",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 536,
    "cpu_s": 543.3
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "back 0.3",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 538,
    "cpu_s": 545.9
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "t walk 0-2.5, pick 2.5-5.5, walk 5.5-10.25, place 10.25-13",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 285,
    "cpu_s": 303.3
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "board 0.34 x 0.24, edge 0.15",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 563,
    "cpu_s": 574.2
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "stance standoff 0.24",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 547,
    "cpu_s": 561.8
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "r0 v3 + black capsule coffee machine, red cup moved",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 258,
    "cpu_s": 275.9
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0177,
   "torque_ratio_max": 0.5081,
   "torque_worst_joint": "left_hip_pitch_joint",
   "velocity_ratio_max": 0.6484,
   "residual_max": 0.0,
   "max_hand_load_N": 5.69,
   "finger_torque_ratio_max": 0.2332,
   "mass_kg": 34.394,
   "frames": 425
  }
 },
 "nd02_ego": {
  "key": "nd02_ego",
  "clip": "ND02",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000385",
  "title": "Take the coffee cup from the coffee machine to the island",
  "summary": "Left hand takes the steel cup from under the capsule coffee machine, the person turns round and walks along the aisle to the island, sets the cup down near the island's corner and lets go.",
  "flags": "",
  "src_dur": 12.0,
  "g1_dur": 17.5,
  "frames": 351,
  "actions": [
   {
    "t": [
     0.0,
     2.5
    ],
    "do": "pick",
    "object": "steel_cup",
    "hand": "left"
   },
   {
    "t": [
     2.5,
     4.75
    ],
    "do": "walk"
   },
   {
    "t": [
     4.75,
     8.5
    ],
    "do": "walk"
   },
   {
    "t": [
     8.5,
     11.5
    ],
    "do": "place",
    "object": "steel_cup",
    "hand": "left",
    "on": "island"
   },
   {
    "t": [
     11.5,
     12.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 49.5,
  "wall_min": 29,
  "repair_rounds": 1,
  "mapping": {
   "full": 4,
   "approx": 1,
   "none": 0
  },
  "cannot_see": [
   "the person's body and feet only partly (stance distances estimated from the counter edges in view)",
   "the island's east end and its south side clearly only at the end (f43-f47); its length is an estimate",
   "the room behind the camera at the start; the ceiling and the east wall (filled as plain walls)",
   "the cup's handle orientation and contents depth; whether the right hand touches the island top at 11-12 s (it seems to hover / rest beside the cup, modelled as free)",
   "the floor area under the island and back counter (toe kicks assumed)"
  ],
  "deviations": [
   "event 'set the cup down and keep the hand on it (5.75-10.5 s)' + 'release (10.5 s)': written as one place action 8.5-11.5 s (video time) - the cup touches down near the end of the window instead of at 5.75 s (approx, M3/M6)",
   "cup at t=0: the hand is already on the cup in the first frame; the cup starts on the counter and the pick includes the approach (D5)",
   "cup start just in front of the coffee machine instead of under its spout (the machine is a box; its render model shows its own cup under the spout)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 5 variants (timing split, step-back 0.2-0.3, cup size, island standoff); all pass"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "orchestration refinement: the single walk split into step back + left turn to face the aisle, then the walk west to the island (as observed); 3 timing variants; all pass"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "pick 2.5, walk 5.0 (back 0.2), hold 0.5, place 3.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 240,
    "cpu_s": 334.2
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "pick 2.5, walk 5.5 (back 0.25), place 3.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 247,
    "cpu_s": 342.9
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "pick 3.0, walk 5.0, place 3.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 261,
    "cpu_s": 353.9
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "pick 2.5, walk 5.5 (back 0.3), place 3.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 256,
    "cpu_s": 348.9
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "as v1, cup r 0.034 h 0.075, island standoff 0.22",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 251,
    "cpu_s": 347.2
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "pick 2.5, step back 0.2 + turn to face west 2.25, walk to island 3.75, place 3.0, hold 0.5",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 312,
    "cpu_s": 390.7,
    "delivered": true
   },
   {
    "round": 1,
    "variant": "v2",
    "params": "as r1 v1 with turn 2.0 / walk 4.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 345,
    "cpu_s": 436.4
   },
   {
    "round": 1,
    "variant": "v3",
    "params": "as r1 v1 with step back 0.25",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 338,
    "cpu_s": 415.5
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0218,
   "torque_ratio_max": 0.4663,
   "torque_worst_joint": "left_hand_thumb_1_joint",
   "velocity_ratio_max": 0.2868,
   "residual_max": 0.0,
   "max_hand_load_N": 20.4,
   "finger_torque_ratio_max": 0.4663,
   "mass_kg": 34.394,
   "frames": 351
  }
 },
 "nc02_ego": {
  "key": "nc02_ego",
  "clip": "NC02",
  "view": "ego",
  "category": "C",
  "camera": "homie_front_left",
  "ace_take": "take-000250",
  "title": "Pick up a small potted plant from the floor and put it on the round side table by the bed",
  "summary": "Walks forward, bends and picks up a small potted plant lying on the carpet (left hand, right hand helping), stands holding it, walks to the round marble side table at the head of the bed and sets it down with the left hand.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 18.9,
  "frames": 379,
  "actions": [
   {
    "t": [
     0.0,
     1.25
    ],
    "do": "walk"
   },
   {
    "t": [
     1.25,
     3.25
    ],
    "do": "pick",
    "object": "potted_plant",
    "hand": "left"
   },
   {
    "t": [
     3.25,
     4.25
    ],
    "do": "hold"
   },
   {
    "t": [
     4.25,
     5.0
    ],
    "do": "walk"
   },
   {
    "t": [
     5.0,
     6.75
    ],
    "do": "place",
    "object": "potted_plant",
    "hand": "left",
    "on": "round_side_table"
   },
   {
    "t": [
     6.75,
     7.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 112.6,
  "wall_min": 45,
  "repair_rounds": 2,
  "mapping": {
   "full": 5,
   "approx": 3,
   "none": 0
  },
  "cannot_see": [
   "the ceiling and most walls (camera looks down)",
   "what is behind the person and the far side of the room",
   "the exact item on top of the acrylic nightstand",
   "the dark object at the lower right (written as a low dark bench)",
   "the pot's true size (estimated about 7 cm)",
   "the room's exact dimensions (scaled 0.8x)"
  ],
  "deviations": [
   "pick (1.25-3.25 s): the plant lies on the floor; G1 picks it from a 0.45 m carpet-coloured stand (M20; the stand is added to the scene)",
   "pick / hold (1.0-4.25 s): the person grips the pot with both hands (left on the rim, right cupping); G1 uses the left hand only (D11 / M18)",
   "interaction object potted_plant: planned as a pot primitive with the library plant mesh render-only (the category + mesh-hull version planned but its grip was short in the co-simulation); the leaves are not collided",
   "end (6.75-7.0 s): turning away after the release written as hold"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "ik_error",
     "foot_slip"
    ],
    "dyn": null,
    "issues": [],
    "change": "first full run, 5 variants (plant class / grasp / step back)"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": false,
    "issues": [
     "potted_plant: grasp short on 180 frames, drift 0.1 mm"
    ],
    "change": "first walk slower / shorter (start 0.2 m closer passed verify)"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "grip variants: pot planned as a primitive pot_plant with the plant mesh render-only passed dynamics"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "what": "category plant asset 34 (whole-plant hull), side wrap, back 0.2",
    "verify": false,
    "failed_checks": [
     "ik_error",
     "foot_slip"
    ],
    "dynamics": null,
    "note": "frame 18, first walk"
   },
   {
    "round": 0,
    "variant": "v2",
    "what": "as v1, no step back",
    "verify": null,
    "failed_checks": [],
    "dynamics": null,
    "note": "killed (same first-walk failure pending)"
   },
   {
    "round": 0,
    "variant": "v3",
    "what": "as v1, grasp top",
    "verify": false,
    "failed_checks": [
     "ik_error",
     "foot_slip"
    ],
    "dynamics": null,
    "note": "frame 18, first walk"
   },
   {
    "round": 0,
    "variant": "v4",
    "what": "pot_plant primitive + plant 34 render model",
    "verify": null,
    "failed_checks": [],
    "dynamics": null,
    "note": "killed (same first-walk failure pending)"
   },
   {
    "round": 0,
    "variant": "v5",
    "what": "category plant asset 36",
    "verify": null,
    "failed_checks": [
     "plan: no asset of category plant fits"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v1",
    "what": "first walk time_scale 2.0",
    "verify": false,
    "failed_checks": [
     "ik_error",
     "foot_slip"
    ],
    "dynamics": null,
    "note": "frame 22"
   },
   {
    "round": 1,
    "variant": "v2",
    "what": "start 0.2 m closer (0.26 m first walk), time_scale 2.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": false,
    "note": "grasp short 180 frames"
   },
   {
    "round": 1,
    "variant": "v3",
    "what": "v1 + render-model plant",
    "verify": false,
    "failed_checks": [
     "ik_error",
     "foot_slip"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v4",
    "what": "first walk time_scale 3.0",
    "verify": false,
    "failed_checks": [
     "ik_error",
     "foot_slip"
    ],
    "dynamics": null
   },
   {
    "round": 2,
    "variant": "v1",
    "what": "r1_v2 + pot_plant primitive with plant 34 render model, mass 0.25",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "note": "FINAL"
   },
   {
    "round": 2,
    "variant": "v2",
    "what": "r1_v2 with mass 0.15",
    "verify": true,
    "failed_checks": [],
    "dynamics": false,
    "note": "grasp short 36 frames"
   },
   {
    "round": 2,
    "variant": "v3",
    "what": "r2_v1 with mass 0.15",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 2,
    "variant": "v4",
    "what": "r1_v2 with grasp top",
    "verify": true,
    "failed_checks": [],
    "dynamics": false,
    "note": "grasp short 233 frames"
   },
   {
    "round": 2,
    "variant": "v5",
    "what": "r1_v2 with pot radius 0.040",
    "verify": true,
    "failed_checks": [],
    "dynamics": false,
    "note": "grasp short 180 frames"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0201,
   "torque_ratio_max": 0.7137,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.3943,
   "residual_max": 0.0,
   "max_hand_load_N": 9.38,
   "finger_torque_ratio_max": 0.2031,
   "mass_kg": 34.394,
   "frames": 379
  }
 },
 "nd14_ego": {
  "key": "nd14_ego",
  "clip": "ND14",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000028",
  "title": "carry the potted cactus from the coffee table to the island",
  "summary": "Left hand picks the small potted cactus from the orange coffee table in front of the yellow sofa, the person turns left, walks to the white island and puts it down.",
  "flags": "",
  "src_dur": 10.0,
  "g1_dur": 16.5,
  "frames": 331,
  "actions": [
   {
    "t": [
     0.0,
     2.75
    ],
    "do": "pick",
    "object": "cactus",
    "hand": "left"
   },
   {
    "t": [
     2.75,
     4.0
    ],
    "do": "walk"
   },
   {
    "t": [
     4.0,
     7.25
    ],
    "do": "walk"
   },
   {
    "t": [
     7.25,
     10.0
    ],
    "do": "place",
    "object": "cactus",
    "hand": "left",
    "on": "island"
   }
  ],
  "cpu_min": 23.45,
  "wall_min": 26.4,
  "repair_rounds": 0,
  "mapping": {
   "full": 6,
   "approx": 0,
   "none": 0
  },
  "cannot_see": [
   "anything behind the person and the east side of the room (south and east walls filled in as plain walls)",
   "the floor plan scale: the head camera looks steeply down, distances are estimated from the walk (shrunk about 0.6x)",
   "the person's whole body and stance distance to the furniture",
   "the far side of the island and the space between the island and the back counter (seen only from the front)",
   "whether the black square on the back counter is a sink or a hob",
   "the plant type in detail: small green cactus in a white pot (low-res, partly in the hand)"
  ],
  "deviations": [
   "turn (2.75-4.0 s): a 0.25 m step back added before the left turn - turning on the spot right at the coffee table was rejected by the planner (knees / hands not clear)",
   "cactus: rendered as a small leafy plant in a light pot (no small cactus in a white pot in the library)",
   "environment: faucet behind the sink and the pink towel on the back counter front not modelled (small, untouched)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run: 5 parallel variants (single walk / separate turn + walk / top grasp / room 0.3 m closer / longer pick+place, thinner pot); 4 of 5 pass, r0_v2 delivered"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "what": "pick 3 s, one walk 4 s (allow_stretch), place 3 s",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "g1_s": 13.5,
    "wall_s": 283,
    "cpu_s": 264.4
   },
   {
    "round": 0,
    "variant": "v2",
    "what": "pick 2.75 s, turn on the spot with 0.25 m step back 1.25 s, walk 3.25 s, place 2.75 s (all walks allow_stretch)",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "g1_s": 15.0,
    "wall_s": 338,
    "cpu_s": 306.7,
    "delivered": true
   },
   {
    "round": 0,
    "variant": "v3",
    "what": "v1 with grasp = top",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": false,
    "dynamics_issues": [
     "cactus: grasp short on 0 frames, drift 9.6 mm, tilt 6.5 deg"
    ],
    "g1_s": 13.5,
    "wall_s": 185,
    "cpu_s": 175.8
   },
   {
    "round": 0,
    "variant": "v4",
    "what": "v1 with the kitchen side 0.3 m closer",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "g1_s": 13.0,
    "wall_s": 387,
    "cpu_s": 350.2
   },
   {
    "round": 0,
    "variant": "v5",
    "what": "pick 3.25 s, walk 3.25 s, place 3.5 s, pot radius 0.035",
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "dynamics_issues": [],
    "g1_s": 14.5,
    "wall_s": 338,
    "cpu_s": 310.0
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0223,
   "torque_ratio_max": 0.6672,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.3584,
   "residual_max": 0.0,
   "max_hand_load_N": 7.97,
   "finger_torque_ratio_max": 0.1773,
   "mass_kg": 34.394,
   "frames": 331
  }
 },
 "nc14_ego": {
  "key": "nc14_ego",
  "clip": "NC14",
  "view": "ego",
  "category": "C",
  "camera": "homie_front_left",
  "ace_take": "take-000037",
  "title": "Turn to the counter and put the green and the yellow block into the steel tray",
  "summary": "Walking along the aisle the person turns left to the white counter, picks the green block with the right hand and puts it into the small steel tray, then picks the yellow block further right and puts it into the tray next to the green one.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 18.5,
  "frames": 371,
  "actions": [
   {
    "t": [
     0.0,
     1.75
    ],
    "do": "walk"
   },
   {
    "t": [
     1.75,
     2.5
    ],
    "do": "pick",
    "object": "green_block",
    "hand": "right"
   },
   {
    "t": [
     2.5,
     4.0
    ],
    "do": "place",
    "object": "green_block",
    "hand": "right",
    "on": "steel_tray"
   },
   {
    "t": [
     4.0,
     5.25
    ],
    "do": "pick",
    "object": "yellow_block",
    "hand": "right"
   },
   {
    "t": [
     5.25,
     6.5
    ],
    "do": "place",
    "object": "yellow_block",
    "hand": "right",
    "on": "steel_tray"
   },
   {
    "t": [
     6.5,
     7.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 39.9,
  "wall_min": 26,
  "repair_rounds": 1,
  "mapping": {
   "full": 6,
   "approx": 1,
   "none": 0
  },
  "cannot_see": "behind the person and the room west of the start (no wall modelled there); the far end of the cooktop counter and what is under the counters; the exact depth of the steel dish (seen from above); the height of the white desk relative to the counter (written 0.62 like a desk); the person's feet during the turn (step length estimated)",
  "deviations": [
   "steel tray modelled as a dynamic box object with the library tray mesh as its render model (no category: the tray category fit rejects a 3.5 cm deep dish of this size)",
   "toy blocks written as primitive cubes (no library class)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dyn": null,
    "issues": [],
    "change": "first full run, 5 variants (stance, grasp style, tray position, timing); all failed verify: the right index finger touches the green block in the tray while placing the yellow one (drop points 10 cm apart)"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "tray 2 cm longer (0.24 m) and drop points 15 cm apart, tray 4 cm nearer the body (r0 v4 layout); v1 and v2 pass, v3 (side-by-side drops) fails ik_error"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "what": "baseline: stance x 0, top pinch, tray x -0.20, drops 10 cm apart",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dynamics": null,
    "wall_s": 162
   },
   {
    "round": 0,
    "variant": "v2",
    "what": "stance 5 cm right",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dynamics": null,
    "wall_s": 390
   },
   {
    "round": 0,
    "variant": "v3",
    "what": "side wrap for both blocks",
    "verify": null,
    "failed_checks": [
     "(killed while re-planning after 698 s, no result)"
    ],
    "dynamics": null,
    "wall_s": 698
   },
   {
    "round": 0,
    "variant": "v4",
    "what": "tray 4 cm nearer the body (x -0.16)",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dynamics": null,
    "wall_s": 180
   },
   {
    "round": 0,
    "variant": "v5",
    "what": "all actions ~25 % slower",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null,
    "wall_s": 225
   },
   {
    "round": 1,
    "variant": "v1",
    "what": "r0 v4 + tray 0.24 m long, drops 15 cm apart",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 254
   },
   {
    "round": 1,
    "variant": "v2",
    "what": "r1 v1 + yellow block 3 cm closer",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 261
   },
   {
    "round": 1,
    "variant": "v3",
    "what": "r1 v1 with the tray turned, drops left / right",
    "verify": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics": null,
    "wall_s": 206
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0207,
   "torque_ratio_max": 0.7799,
   "torque_worst_joint": "right_wrist_pitch_joint",
   "velocity_ratio_max": 0.4548,
   "residual_max": 0.0,
   "max_hand_load_N": 3.18,
   "finger_torque_ratio_max": 0.0783,
   "mass_kg": 34.394,
   "frames": 371
  }
 },
 "d04_ego": {
  "key": "d04_ego",
  "clip": "D04",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000030",
  "title": "Carry the yellow mug from the desk to the kitchen counter",
  "summary": "Right hand picks the yellow mug off the office desk, the robot steps back, turns left, walks round the south end of the kitchen island into the aisle and puts the mug on the sink counter just right of the sink.",
  "flags": "",
  "src_dur": 9.0,
  "g1_dur": 24.2,
  "frames": 485,
  "actions": [
   {
    "t": [
     0.0,
     2.0
    ],
    "do": "pick",
    "object": "yellow_mug",
    "hand": "right"
   },
   {
    "t": [
     2.0,
     7.5
    ],
    "do": "walk"
   },
   {
    "t": [
     7.5,
     9.0
    ],
    "do": "place",
    "object": "yellow_mug",
    "hand": "right",
    "on": "sink_counter"
   }
  ],
  "cpu_min": 61.6,
  "wall_min": 32,
  "repair_rounds": 2,
  "mapping": {
   "full": 3,
   "approx": 0,
   "none": 0
  },
  "cannot_see": [
   "the room behind the wearer and most of the area right of the desk (armchair and grey frame only partly visible)",
   "the far (north) end of the island and counter - tall cabinet position estimated",
   "the wall with grey doors seen only obliquely - modelled as a plain south wall",
   "exact island length and aisle width (from perspective only)"
  ],
  "deviations": [],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 5 variants (stance, step back, via, time_scale)"
   },
   {
    "round": 1,
    "verify": null,
    "failed": [],
    "dyn": null,
    "issues": [],
    "change": "semantic (S5) repair: bottle / towel instances by look; stopped by me after the r0 keyframes showed the sink hidden by the counter model (superseded by round 2)"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic (S5) repair: round 1's decor + no render model on the sink counter (its model hid the sink cut-out) and on the desk (wood-look model vs white top in the video)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": {},
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 0,
    "variant": "v2",
    "params": {
     "back": 0.3,
     "via": [
      [
       -1.85,
       -0.8
      ]
     ],
     "standoff": 0.22
    },
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 0,
    "variant": "v3",
    "params": {
     "pick_ts": 2.0,
     "place_ts": 2.4
    },
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 0,
    "variant": "v4",
    "params": {
     "at": -0.1,
     "place_y": 0.35,
     "place_edge": 0.11
    },
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 0,
    "variant": "v5",
    "params": {
     "standoff": 0.19,
     "place_lat": 0.1,
     "pick_ts": 1.8,
     "place_ts": 2.2
    },
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 1,
    "variant": "v1",
    "params": {},
    "verify": null,
    "failed_checks": [],
    "dynamics": "killed (superseded)"
   },
   {
    "round": 1,
    "variant": "v2",
    "params": {
     "pick_ts": 2.0,
     "place_ts": 2.4
    },
    "verify": null,
    "failed_checks": [],
    "dynamics": "killed (superseded)"
   },
   {
    "round": 2,
    "variant": "v1",
    "params": {},
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "delivered": true
   },
   {
    "round": 2,
    "variant": "v2",
    "params": {
     "pick_ts": 2.0,
     "place_ts": 2.4
    },
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0175,
   "torque_ratio_max": 0.51,
   "torque_worst_joint": "right_hip_pitch_joint",
   "velocity_ratio_max": 0.2445,
   "residual_max": 0.0,
   "max_hand_load_N": 4.96,
   "finger_torque_ratio_max": 0.0921,
   "mass_kg": 34.394,
   "frames": 485
  }
 },
 "nb09_ego": {
  "key": "nb09_ego",
  "clip": "NB09",
  "view": "ego",
  "category": "B",
  "camera": "homie_front_left",
  "ace_take": "take-000036",
  "title": "Put the bamboo lid on the steel food container with both hands",
  "summary": "Standing at a long white table, the person turns left to a flat bamboo lid lying on the table, lifts it with both hands, turns back to the open stainless food container in front of the start position and lays the lid on it, keeping both hands on the lid to the end.",
  "flags": "",
  "src_dur": 7.0,
  "g1_dur": 26.75,
  "frames": 536,
  "actions": [
   {
    "t": [
     0.0,
     1.75
    ],
    "do": "walk"
   },
   {
    "t": [
     1.75,
     3.0
    ],
    "do": "pick",
    "object": "bamboo_lid",
    "hand": "both"
   },
   {
    "t": [
     3.0,
     4.25
    ],
    "do": "walk"
   },
   {
    "t": [
     4.25,
     7.0
    ],
    "do": "place",
    "object": "bamboo_lid",
    "hand": "both",
    "on": "steel_container"
   }
  ],
  "cpu_min": 56.5,
  "wall_min": 27,
  "repair_rounds": 2,
  "mapping": {
   "full": 4,
   "approx": 1,
   "none": 0
  },
  "cannot_see": [
   "the person's feet: whether they stepped or only turned to the lid (written as a sidestep)",
   "behind the person and the far left of the room (dark): left as open floor, no left wall",
   "table legs / under the work table: black metal legs assumed",
   "the far room beyond about 4 m (red object, back corner) only as dark shapes: not modelled",
   "what is inside the container (yellow, green, pink blocks): seen at the start, not modelled"
  ],
  "deviations": [
   "E5: the person keeps both hands on the laid lid (pressing / aligning it) for 2 s; written as the tail of the place window (the hands release at the end), pressing not expressible (approx, M6/M22)",
   "E1/E3: the person turns the body toward the lid and back; G1 steps back 0.25 m and sidesteps 0.46 m facing the table each way (a turn next to the table sweeps the free hand into the container, rule D13)",
   "bamboo_lid / steel_container: classes kept, looks from other library classes (wooden board, steel tray) because the library has no separate lid or open food container",
   "the coloured blocks inside the container are not modelled (never touched in the window)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dyn": null,
    "issues": [],
    "change": "first full run, 5 variants (stance distance, lid orientation, slower timing, lid height); all: the right wrist / palm sweeps into steel_container by 3.5 cm while the robot turns for the 0.36 m sidestep"
   },
   {
    "round": 1,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dyn": null,
    "issues": [],
    "change": "lid-container gap 0.46-0.58 m, container 2 cm narrower; still 2.8-3.5 cm into the container during the turn (v2, v4 stopped early once the cause was clear)"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "step back 0.25 m before each sidestep (back = 0.25), gap 0.46 m: both variants pass; v1 kept"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "gap 0.36, standoff 0.205",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035 steel_container right_wrist",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "standoff 0.24, edge 0.14",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "lid 0.26 across x 0.20 deep",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "time_scale pick 3.0 / place 1.4 / walk 1.4",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "lid h 0.07, mass 0.25, container h 0.06",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035 bamboo_lid",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "gap 0.46",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v2",
    "params": "gap 0.52, container -0.03",
    "verify": null,
    "failed_checks": [
     "killed by me during planning"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v3",
    "params": "gap 0.46, container -0.03, standoff 0.24, edge 0.14",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.028",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v4",
    "params": "gap 0.58, container -0.03",
    "verify": null,
    "failed_checks": [
     "killed by me during planning"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v5",
    "params": "gap 0.46, container -0.03, slower pick / place",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects -0.035",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 2,
    "variant": "v1",
    "params": "gap 0.46, container -0.03, back 0.25",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   },
   {
    "round": 2,
    "variant": "v2",
    "params": "gap 0.46, container -0.03, back 0.25, standoff 0.24, edge 0.14",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0184,
   "torque_ratio_max": 0.5147,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.6287,
   "residual_max": 0.0,
   "max_hand_load_N": 3.11,
   "finger_torque_ratio_max": 0.1475,
   "mass_kg": 34.394,
   "frames": 536
  }
 },
 "c07_ego": {
  "key": "c07_ego",
  "clip": "C07",
  "view": "ego",
  "category": "C",
  "camera": "homie_front_left",
  "ace_take": "take-000241",
  "title": "Hold the black cup and pick up the shaker",
  "summary": "Standing at the white table, the right hand grasps the black cup and keeps it; the left hand picks up the small glass shaker, holds it up for a moment and puts it back where it was.",
  "flags": "",
  "src_dur": 9.0,
  "g1_dur": 11.15,
  "frames": 224,
  "actions": [
   {
    "t": [
     0.0,
     2.5
    ],
    "do": "pick",
    "object": "black_cup",
    "hand": "right"
   },
   {
    "t": [
     2.5,
     5.0
    ],
    "do": "pick",
    "object": "spice_shaker",
    "hand": "left"
   },
   {
    "t": [
     5.0,
     6.0
    ],
    "do": "hold"
   },
   {
    "t": [
     6.0,
     9.0
    ],
    "do": "place",
    "object": "spice_shaker",
    "hand": "left",
    "on": "work_table"
   }
  ],
  "cpu_min": 103.5,
  "wall_min": 32.7,
  "repair_rounds": 3,
  "mapping": {
   "full": 3,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "the room behind and beside the person (only what is in front: work table, back counter, washer, tall unit, marble table)",
   "the person's legs / feet and the floor near them (stance taken as standing still at the edge)",
   "the underside of the work table (legs assumed)",
   "the shaker's full shape (seen mostly from above: dark cap; clear body only while held)",
   "whether the cup is lifted a little or stays on the table (hand wraps it; position stays the same)",
   "what was put back exactly where (shaker ends within a few cm of its start)"
  ],
  "deviations": [
   "right hand's grip on the black cup: grasp type changed from a side grip around the cup (cup kept standing on the table) to a top / rim grasp that lifts it into the carry pose; the side-wrap version failed the right-arm IK in 11 variants; the cup cannot start in the hand (D5) so it is picked at 0-2.5 s",
   "concurrent hand events serialised (M18): right cup contact from 0 s first, the left reach moved from 0.75 s to 2.5 s",
   "shaker 'turned / inspected in the hand' (1.75-7.0) written as hold in the carry pose (M19 approx)",
   "left place window 6.0-9.0 widened from the observed 7.0-7.5 (D1 timing; not a semantic change)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "ik_error"
    ],
    "dyn": null,
    "issues": [],
    "change": "faithful: right pick of the black cup 0-2.5 s (kept held), left pick of the shaker, hold, left place back; variants: timing 2.5/3.0 s, shaker lateral 0.14, standoff 0.22, shaker grasp top. All fail ik_error of the RIGHT arm from frame 52 (right after the cup pick, carry pose), sustained ~8 mm"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "faithful: standoff 0.17, objects closer to the centre / edge 0.12, asymmetric laterals (all ik_error frame 52 or not finished); v4 = degraded per D10: right hand left free (cup stays on the table), left hold 0-0.75, pick 0.75-3.75, hold 3.75-6.0, place 6.0-9.0 -> PASS verify + dynamics feasible (kept as fallback, superseded by r3_v1)"
   },
   {
    "round": 2,
    "verify": false,
    "failed": [
     "ik_error"
    ],
    "dyn": null,
    "issues": [],
    "change": "faithful with a settle hold after the cup pick (0.5 / 1.0 s, standoff 0.22): ik_error of the right arm persists (frame 62)"
   },
   {
    "round": 3,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "faithful with the cup picked by its rim (grasp = top): v1 PASS verify + dynamics feasible (cup pick slowed 1.25x by the planner) -> delivered; v2 (+ settle hold, standoff 0.22) see variants"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "r0_v1",
    "params": "faithful, cup 2.5 / shaker 2.5 / hold 1.0 / place 3.0",
    "wall_s": 417.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r0_v1_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=15.680563 (<= 1 (residual / tolerance)) frame 52 | pick (action 1) stretched 1.56x | 415s"
   },
   {
    "round": 0,
    "variant": "r0_v2",
    "params": "faithful, 3.0 / 3.0 / 0.5 / 2.5",
    "wall_s": 416.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r0_v2_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=15.708318 (<= 1 (residual / tolerance)) frame 62 | pick (action 1) stretched 1.56x | 416s"
   },
   {
    "round": 0,
    "variant": "r0_v3",
    "params": "faithful, lateral 0.14",
    "wall_s": 404.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r0_v3_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=15.574344 (<= 1 (residual / tolerance)) frame 52 | pick (action 1) stretched 1.56x | 404s"
   },
   {
    "round": 0,
    "variant": "r0_v4",
    "params": "faithful, standoff 0.22",
    "wall_s": 146.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r0_v4_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=12.9756 (<= 1 (residual / tolerance)) frame 52 | 145s"
   },
   {
    "round": 0,
    "variant": "r0_v5",
    "params": "faithful, shaker grasp top",
    "wall_s": 509.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r0_v5_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=15.941597 (<= 1 (residual / tolerance)) frame 52 | pick (action 1) stretched 1.56x | 509s"
   },
   {
    "round": 1,
    "variant": "r1_v1",
    "params": "faithful, standoff 0.17",
    "wall_s": 396.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r1_v1_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=13.241318 (<= 1 (residual / tolerance)) frame 52 | pick (action 1) stretched 1.56x | 395s"
   },
   {
    "round": 1,
    "variant": "r1_v2",
    "params": "faithful, lateral 0.08, edge 0.12",
    "wall_s": 750.0,
    "verify_passed": false,
    "failed_checks": [],
    "dynamics_feasible": false,
    "result": "vrun_r1_v2_s01: failed:plan | 0s"
   },
   {
    "round": 1,
    "variant": "r1_v3",
    "params": "faithful, shaker lateral 0.16, cup 0.08",
    "wall_s": 118.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r1_v3_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=14.689008 (<= 1 (residual / tolerance)) frame 52 | 117s"
   },
   {
    "round": 1,
    "variant": "r1_v4",
    "params": "DEGRADED (D10): right hand free; hold 0.75, pick 3.0, hold 2.25, place 3.0",
    "wall_s": 113.0,
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "result": "vrun_r1_v4_s01: ok | dynamics mujoco: feasible | 112s"
   },
   {
    "round": 1,
    "variant": "r1_v5",
    "params": "faithful, shaker lateral 0.08, cup 0.16, standoff 0.17",
    "wall_s": 508.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r1_v5_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=12.603943 (<= 1 (residual / tolerance)) frame 52 | pick (action 1) stretched 1.56x | 507s"
   },
   {
    "round": 2,
    "variant": "r2_v1",
    "params": "faithful + settle hold 0.5 after the cup pick",
    "wall_s": 154.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r2_v1_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=15.928823 (<= 1 (residual / tolerance)) frame 62 | 153s"
   },
   {
    "round": 2,
    "variant": "r2_v2",
    "params": "faithful, cup pick 2.0 + settle 1.0, standoff 0.22",
    "wall_s": 391.0,
    "verify_passed": false,
    "failed_checks": [
     "ik_error"
    ],
    "dynamics_feasible": false,
    "result": "vrun_r2_v2_s01: failed:verify | verification failed: ['ik_error'] (see verify/collision_report.json) | ik_error=13.241376 (<= 1 (residual / tolerance)) frame 62 | pick (action 2) stretched 1.56x | 390s"
   },
   {
    "round": 3,
    "variant": "r3_v1",
    "params": "faithful, cup grasp top",
    "wall_s": 214.0,
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "result": "vrun_r3_v1_s01: ok | dynamics mujoco: feasible | 213s"
   },
   {
    "round": 3,
    "variant": "r3_v2",
    "params": "faithful, cup grasp top + settle 0.5, standoff 0.22",
    "wall_s": 274.0,
    "verify_passed": true,
    "failed_checks": [],
    "dynamics_feasible": true,
    "result": "vrun_r3_v2_s01: ok | dynamics mujoco: feasible | 274s"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0268,
   "torque_ratio_max": 0.7057,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.5916,
   "residual_max": 0.0,
   "max_hand_load_N": 5.06,
   "finger_torque_ratio_max": 0.0999,
   "mass_kg": 34.394,
   "frames": 224
  }
 },
 "nd08_ego": {
  "key": "nd08_ego",
  "clip": "ND08",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000136",
  "title": "Move the steel pan from the counter to the island",
  "summary": "In a galley kitchen the robot walks along the aisle, turns to the wall counter, picks up a small stainless steel pan by its rim with the left hand, turns round and puts it on the island next to a white bowl.",
  "flags": "",
  "src_dur": 6.0,
  "g1_dur": 19.0,
  "frames": 381,
  "actions": [
   {
    "t": [
     0.0,
     1.75
    ],
    "do": "walk"
   },
   {
    "t": [
     1.75,
     3.0
    ],
    "do": "pick",
    "object": "steel_rim_grip",
    "hand": "left"
   },
   {
    "t": [
     3.0,
     4.25
    ],
    "do": "walk"
   },
   {
    "t": [
     4.25,
     5.25
    ],
    "do": "place",
    "object": "steel_rim_grip",
    "hand": "left",
    "on": "island"
   },
   {
    "t": [
     5.25,
     6.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 27.4,
  "wall_min": 29,
  "repair_rounds": 1,
  "mapping": {
   "full": 3,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "everything behind the start position (the aisle's other end, what is behind the person)",
   "the far end of the wall counter run beyond the fridge and the room walls on the island side beyond the lounge",
   "the near end of the wall counter (a black object with a yellow label and a round white item at the bottom-left of f00 could not be identified; not modelled)",
   "the exact release of the pan (the left hand still rests on the rim at 5.75 s)"
  ],
  "deviations": [
   "steel pan written as a handle proxy: a rim grip box is planned, the pan body is render-only (no collision); 0.12 m around the body kept free (events pick / carry / place)",
   "pan class: library tray instance (flat stainless tray with handles stretched to 5 cm) for a deeper straight-walled steel pan",
   "pick / place windows stretched 2.4x / 3.0x and the turn-round walk 5.2x via time_scale (G1 needs 18.1 s for the 6 s window)",
   "final hold: the person keeps the hand on the rim after setting it down; the robot releases and holds"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 5 variants (side wrap / top pinch / stance 0.24 / narrow grip + 1.3x slower / split step-back walk): all 5 pass"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic repair (S5 look) of r0 v2: black box coffee machine instance instead of a steel drip machine, greyer floor colour; plan unchanged"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "what": "side wrap on a 6 x 5 x 6 cm rim grip",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 303
   },
   {
    "round": 0,
    "variant": "v2",
    "what": "top pinch on the rim grip (as observed)",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 225
   },
   {
    "round": 0,
    "variant": "v3",
    "what": "stances 0.24 m from the edges, back 0.2",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 304
   },
   {
    "round": 0,
    "variant": "v4",
    "what": "5 x 4 x 7 cm grip, all actions 1.3x slower",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 417
   },
   {
    "round": 0,
    "variant": "v5",
    "what": "step back, then a separate turn + step to the island",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 362
   },
   {
    "round": 1,
    "variant": "v1",
    "what": "r0 v2 + black coffee machine instance + greyer floor (render only)",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 167
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0197,
   "torque_ratio_max": 0.4794,
   "torque_worst_joint": "right_ankle_pitch_joint",
   "velocity_ratio_max": 0.4219,
   "residual_max": 0.0,
   "max_hand_load_N": 15.41,
   "finger_torque_ratio_max": 0.36,
   "mass_kg": 34.394,
   "frames": 381
  }
 },
 "d12_ego": {
  "key": "d12_ego",
  "clip": "D12",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000208",
  "title": "Pick up the white cup from the dining table and carry it to the sink counter",
  "summary": "The right hand picks up a small white cup from the near corner of the marble dining table; the person steps back, turns left, walks past the west chairs and around the west end of the kitchen island into the aisle, turns to face the sink counter between the sink and the coffee machine and stands there still holding the cup.",
  "flags": "",
  "src_dur": 11.0,
  "g1_dur": 28.55,
  "frames": 572,
  "actions": [
   {
    "t": [
     0.0,
     2.75
    ],
    "do": "pick",
    "object": "white_cup",
    "hand": "right"
   },
   {
    "t": [
     2.75,
     4.25
    ],
    "do": "walk"
   },
   {
    "t": [
     4.25,
     9.0
    ],
    "do": "walk"
   },
   {
    "t": [
     9.0,
     10.25
    ],
    "do": "walk"
   },
   {
    "t": [
     10.25,
     11.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 67.1,
  "wall_min": 26,
  "repair_rounds": 0,
  "mapping": {
   "full": 5,
   "approx": 0,
   "none": 0
  },
  "cannot_see": [
   "the area behind the person (south) and the start position's surroundings outside the head camera's downward view",
   "the east part of the room beyond the island's east end (only a wall corner)",
   "the far east end of the sink counter (filled with the appliances seen at 9-10.75 s)",
   "the cup's handle side and its exact contents (seen from above only)",
   "whether the cup is put down after 10.75 s (the window ends with it held over the counter edge)"
  ],
  "deviations": [
   "grasp type: the cup is pinched near the rim from above-side in the video, the spec uses the planner's side wrap (events 0-2.75 s and the carry)",
   "timing: the three walks are allow_stretch (G1 7.0 / 13.75 / 3.75 s for video 1.5 / 4.75 / 1.25 s); the G1 episode is 28.55 s for the 11 s window (G1 walking speed, not a semantic change)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run, 8 parallel variants; kept v1 (the base spec)"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "knobs": "base: back 0.2, two via points x -1.05, pick time_scale 1.2, final stance (-0.15, 2.945)",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 271,
    "cpu_s": 438.7
   },
   {
    "round": 0,
    "variant": "v2",
    "knobs": "back 0.3",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 315,
    "cpu_s": 511.2
   },
   {
    "round": 0,
    "variant": "v3",
    "knobs": "pick time_scale 1.5",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 335,
    "cpu_s": 526.8
   },
   {
    "round": 0,
    "variant": "v4",
    "knobs": "first walk goes all the way west, one via point",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 309,
    "cpu_s": 487.7
   },
   {
    "round": 0,
    "variant": "v5",
    "knobs": "v4 + back 0.3 + pick time_scale 1.5",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 424,
    "cpu_s": 593.9
   },
   {
    "round": 0,
    "variant": "v6",
    "knobs": "final standoff 0.23, aisle y 2.68",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 305,
    "cpu_s": 471.2
   },
   {
    "round": 0,
    "variant": "v7",
    "knobs": "start x 0.15 (cup 5 cm further in), back 0.3",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 307,
    "cpu_s": 489.7
   },
   {
    "round": 0,
    "variant": "v8",
    "knobs": "cup radius 0.034, back 0.3, pick time_scale 1.5",
    "verify": true,
    "failed_checks": [],
    "dynamics": true,
    "wall_s": 324,
    "cpu_s": 507.1
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0193,
   "torque_ratio_max": 0.4625,
   "torque_worst_joint": "left_hip_pitch_joint",
   "velocity_ratio_max": 0.2908,
   "residual_max": 0.0,
   "max_hand_load_N": 6.72,
   "finger_torque_ratio_max": 0.1152,
   "mass_kg": 34.394,
   "frames": 572
  }
 },
 "d09_ego": {
  "key": "d09_ego",
  "clip": "D09",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000070",
  "title": "Carry the yellow mug from the table to the island",
  "summary": "Left hand picks up the yellow mug from the marble table, the person turns left, walks along the table to the white island and puts the mug down near its edge.",
  "flags": "",
  "src_dur": 10.0,
  "g1_dur": 15.5,
  "frames": 311,
  "actions": [
   {
    "t": [
     0.0,
     0.75
    ],
    "do": "hold"
   },
   {
    "t": [
     0.75,
     3.75
    ],
    "do": "pick",
    "object": "yellow_mug",
    "hand": "left"
   },
   {
    "t": [
     3.75,
     7.5
    ],
    "do": "walk"
   },
   {
    "t": [
     7.5,
     10.0
    ],
    "do": "place",
    "object": "yellow_mug",
    "hand": "left",
    "on": "island"
   }
  ],
  "cpu_min": 39.4,
  "wall_min": 28,
  "repair_rounds": 1,
  "mapping": {
   "full": 3,
   "approx": 0,
   "none": 0,
   "rows": {
    "pick": "M2",
    "turn + walk while holding": "M4/M1",
    "place": "M3"
   }
  },
  "cannot_see": [
   "the room behind the person at the start (the head camera looks forward / down)",
   "the exact gap between the table's end and the island (seen only obliquely while walking)",
   "the right end of the island and of the back counter (only partly in view)",
   "the mug release (the hand is still at the mug at 9.75 s)",
   "how far the person really walked (no external view): estimated ~1.1 m from the table edge geometry"
  ],
  "deviations": [
   "none semantic: same object, same hand, same events and order. G1-ization only: step back 0.2 m before the turn, walk stretched 3.75 -> 7.75 s (allow_stretch, v6 D2), heights scaled to the robot",
   "environment: the near-side chair left of the person at the start is not modelled (it stands on the walking route; the person passed it, a pushed-in chair would overlap the table top)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "first full run: 5 variants (stance / step-back / timing split / table length); 4 ran and all passed, v3 rejected by lint before planning (two far-side chairs overlapped on the shorter table)"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "semantic (render-only) repair after the r0 self-check: laptop turned 180 deg so its screen faces the person, ring mat made black, tissue box / pink cup / red cup as colour-matched primitive boxes instead of wrong-coloured library meshes"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "table 1.5 m, gap 0.40, end stance x 0.0, back 0.2, pick 0.75-3.75, walk 3.75-7.5, place 7.5-10",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 302,
    "walk_g1_s": 7.75
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "as v1, pick 0.5-3.5, walk 3.5-7.0, place 7.0-10.0",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 556
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "table 1.3 m, walk 3.5, place 2.75",
    "verify": null,
    "failed_checks": [
     "lint: chair_far_left / chair_far_right overlap"
    ],
    "dynamics": "not run",
    "wall_s": 0
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "back 0.3, end stance x -0.1",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 282
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "no step back, end stance x -0.1, walk 3.5, place 2.75",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 469
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "r0 v1 + render-only clutter fixes",
    "verify": true,
    "failed_checks": [],
    "dynamics": "feasible",
    "wall_s": 303,
    "walk_g1_s": 7.75
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0213,
   "torque_ratio_max": 0.4626,
   "torque_worst_joint": "right_ankle_pitch_joint",
   "velocity_ratio_max": 0.3604,
   "residual_max": 0.0,
   "max_hand_load_N": 5.49,
   "finger_torque_ratio_max": 0.1135,
   "mass_kg": 34.394,
   "frames": 311
  }
 },
 "nd06_ego": {
  "key": "nd06_ego",
  "clip": "ND06",
  "view": "ego",
  "category": "D",
  "camera": "homie_front_left",
  "ace_take": "take-000073",
  "title": "Take a mug from the island to the water dispenser",
  "summary": "The person turns to the island, picks up a white mug with the left hand, turns around to the back counter and holds the mug under the outlet of the water dispenser.",
  "flags": "",
  "src_dur": 8.0,
  "g1_dur": 13.0,
  "frames": 261,
  "actions": [
   {
    "t": [
     0.0,
     1.5
    ],
    "do": "walk"
   },
   {
    "t": [
     1.5,
     3.75
    ],
    "do": "pick",
    "object": "mug",
    "hand": "left"
   },
   {
    "t": [
     3.75,
     7.5
    ],
    "do": "walk"
   },
   {
    "t": [
     7.5,
     8.0
    ],
    "do": "hold"
   }
  ],
  "cpu_min": 54.8,
  "wall_min": 34,
  "repair_rounds": 2,
  "mapping": {
   "full": 2,
   "approx": 2,
   "none": 0
  },
  "cannot_see": [
   "the galley end behind the person (only the coffee-machine end is visible): end beyond -x left open, no wall modelled there",
   "the person's body and feet positions (stances inferred from the camera motion)",
   "whether water is dispensed (no button press or water visible in the window) and whether the mug touches the counter under the outlet: written as held",
   "the lounge far side (TV stand, pillar, window details) only seen briefly and blurred: not modelled except the window wall"
  ],
  "deviations": [
   "pick/carry/hold of the mug: side wrap of the mug body instead of the observed handle grip (grasp type changed, M2 approx)",
   "hold at the dispenser: the mug stays in the planner's carry pose in front of the dispenser instead of exactly under its outlet (M6 approx)"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dyn": null,
    "issues": [],
    "change": "first run, 5 variants (base / back stance 0.28 / aisle 1.0 / mug closer / no step back); all failed only in frames 0-26: the start pose stood against the island while facing along the aisle, right hand 10 cm inside the island and on the mug"
   },
   {
    "round": 1,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "robot starts in the middle of the aisle (y=0) instead of 0.25 m from the island; same 5 variations; all 5 pass"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "S5 look repair (decor only): tissue box and toy block as plain coloured boxes (auto-picked cracker-box / crate meshes looked wrong), canisters steel instead of white"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "params": "base",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v2",
    "params": "st_back=0.28",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v3",
    "params": "aisle=1.0 back=0.3",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v4",
    "params": "mug_lat=0.06 st_island=0.24",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v5",
    "params": "back=0",
    "verify": false,
    "failed_checks": [
     "robot_vs_objects",
     "robot_vs_static",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v1",
    "params": "start_y=0 (base)",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 1,
    "variant": "v2",
    "params": "start_y=0 st_back=0.28",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 1,
    "variant": "v3",
    "params": "start_y=0 aisle=1.0 back=0.3",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 1,
    "variant": "v4",
    "params": "start_y=0 start_yaw=0",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 1,
    "variant": "v5",
    "params": "start_y=-0.05 mug_lat=0.06 st_island=0.24",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   },
   {
    "round": 2,
    "variant": "v1",
    "params": "r1_v1 + decor looks",
    "verify": true,
    "failed_checks": [],
    "dynamics": true
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0229,
   "torque_ratio_max": 0.4532,
   "torque_worst_joint": "left_ankle_pitch_joint",
   "velocity_ratio_max": 0.3563,
   "residual_max": 0.0,
   "max_hand_load_N": 5.64,
   "finger_torque_ratio_max": 0.1169,
   "mass_kg": 34.394,
   "frames": 261
  }
 },
 "c12_ego": {
  "key": "c12_ego",
  "clip": "C12",
  "view": "ego",
  "category": "C",
  "camera": "homie_front_left",
  "ace_take": "take-000422",
  "title": "water the small plant on the table with the yellow cup",
  "summary": "Standing at the long white table. The right hand releases the small leafy plant it has just set down (a short adjust); the left hand, holding the yellow minion-style cup, brings it to the plant and tilts it over the plant, pouring water onto it, and keeps pouring to the end of the clip.",
  "flags": "unexpressible_events",
  "src_dur": 7.0,
  "g1_dur": 9.5,
  "frames": 191,
  "actions": [
   {
    "t": [
     0.0,
     1.25
    ],
    "do": "pick",
    "object": "yellow_cup",
    "hand": "left"
   },
   {
    "t": [
     1.25,
     7.0
    ],
    "do": "pour",
    "object": "yellow_cup",
    "hand": "left",
    "target": "plant"
   }
  ],
  "cpu_min": 132.9,
  "wall_min": 43.5,
  "repair_rounds": 2,
  "mapping": {
   "full": 2,
   "approx": 1,
   "none": 2
  },
  "cannot_see": [
   "the floor and anything behind / beside the person",
   "the work table's legs and both ends",
   "the pot of the plant (hidden by leaves)",
   "the lower part of the cup at t=0 (hand)",
   "room walls other than the far window wall; furniture at the top-left / top-right corners (dark items, only partly in frame, not modelled)"
  ],
  "deviations": [
   "yellow_cup: already in the left hand at t=0; it starts on the table under the hand and is picked (0-1.25 s) (D5)",
   "plant: the right hand's release / adjust of the plant (0-0.75 s) is dropped - degraded after 13 failed faithful full runs (4-6 mm finger graze of the plant's leaf hull, IK misses); the plant is only the pour target",
   "small head / torso turn (0-1 s) not expressed: the robot starts squared up to the table",
   "pour: the planner returns the cup upright at 95 % of the pour window; in the video it stays tilted to the end"
  ],
  "rounds": [
   {
    "round": 0,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error",
     "object_moves_only_when_grasped",
     "object_supported_or_grasped"
    ],
    "dyn": null,
    "issues": [],
    "change": "5 faithful variants: pick cup / relocate plant order, stance, timing, spots; right-hand plant relocate misses (IK) when done after the pick; relocate-first only grazes the plant (6 mm)"
   },
   {
    "round": 1,
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dyn": null,
    "issues": [],
    "change": "relocate first; slimmer plant, spots nearer the edge, top grasp of the plant: best leaves a 4-5 mm thumb graze of the plant on approach / release"
   },
   {
    "round": 2,
    "verify": true,
    "failed": [],
    "dyn": true,
    "issues": [],
    "change": "degraded (after 13 failed faithful runs): right-hand plant release dropped -> r2_v1/v2/v5 pass; faithful primitive / terracotta plant variants miss only by ik_error 1.48 / 1.016. Kept r2_v5"
   }
  ],
  "variants": [
   {
    "round": 0,
    "variant": "v1",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error",
     "object_moves_only_when_grasped",
     "object_supported_or_grasped"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v2",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v3",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error",
     "object_moves_only_when_grasped",
     "object_supported_or_grasped"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v4",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error",
     "object_moves_only_when_grasped",
     "object_supported_or_grasped"
    ],
    "dynamics": null
   },
   {
    "round": 0,
    "variant": "v5",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error",
     "object_moves_only_when_grasped",
     "object_supported_or_grasped"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v1",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects",
     "ik_error"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v2",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v3",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v4",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 1,
    "variant": "v5",
    "verify": false,
    "failed": [
     "robot_vs_objects",
     "hand_vs_free_objects"
    ],
    "dynamics": null
   },
   {
    "round": 2,
    "variant": "v1",
    "verify": true,
    "failed": [],
    "dynamics": true,
    "note": "degraded, slim plant"
   },
   {
    "round": 2,
    "variant": "v2",
    "verify": true,
    "failed": [],
    "dynamics": true,
    "note": "degraded, slim plant, pick 3.0 s"
   },
   {
    "round": 2,
    "variant": "v3",
    "verify": false,
    "failed": [
     "ik_error"
    ],
    "dynamics": null,
    "note": "faithful, primitive pot plant"
   },
   {
    "round": 2,
    "variant": "v4",
    "verify": false,
    "failed": [
     "ik_error"
    ],
    "dynamics": null,
    "note": "faithful, terracotta plant mesh (ik 1.016)"
   },
   {
    "round": 2,
    "variant": "v5",
    "verify": true,
    "failed": [],
    "dynamics": true,
    "note": "degraded, plant at its estimated size - DELIVERED"
   }
  ],
  "dyn": {
   "zmp_margin_min_m": 0.0227,
   "torque_ratio_max": 0.5357,
   "torque_worst_joint": "waist_pitch_joint",
   "velocity_ratio_max": 0.2079,
   "residual_max": 0.0,
   "max_hand_load_N": 9.97,
   "finger_torque_ratio_max": 0.1947,
   "mass_kg": 34.394,
   "frames": 191
  }
 }
};

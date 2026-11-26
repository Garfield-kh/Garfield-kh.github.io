var SHOW_H3 = true;
var SHOW_VIEWS = true;
var SHOW_IDS = false;
var V = "videos/";
var STATS = [
 {
  "value": 14923,
  "format": "int",
  "label": "real-video clips"
 },
 {
  "value": 112,
  "format": "1",
  "label": "hours of video"
 },
 {
  "value": 5.66,
  "format": "2",
  "suffix": "M",
  "label": "frames"
 },
 {
  "value": 3,
  "format": "int",
  "label": "domains"
 },
 {
  "text": "185 / 142 / 866",
  "label": "gold proxies: driving / outdoor / indoor"
 }
];
var WALL = {
 "real": "wall_real.mp4",
 "proxy": "wall_proxy.mp4",
 "cols": 7,
 "rows": 4,
 "period": 7500,
 "colDelay": 270,
 "rowDelay": 100
};
var DATASET = {
 "replacedBy": "ds3",
 "videos": [
  "drv_11_real.mp4",
  "drv_11_proxy.mp4",
  "drv_11_top.mp4",
  "drv_06_real.mp4",
  "drv_06_proxy.mp4",
  "drv_06_top.mp4",
  "drv_12_real.mp4",
  "drv_12_proxy.mp4",
  "drv_12_top.mp4",
  "drv_04_real.mp4",
  "drv_04_proxy.mp4",
  "drv_04_top.mp4",
  "drv_14_real.mp4",
  "drv_14_proxy.mp4",
  "drv_14_top.mp4",
  "drv_10_real.mp4",
  "drv_10_proxy.mp4",
  "drv_10_top.mp4",
  "drv_16_real.mp4",
  "drv_16_proxy.mp4",
  "drv_16_top.mp4",
  "drv_17_real.mp4",
  "drv_17_proxy.mp4",
  "drv_17_top.mp4",
  "drv_18_real.mp4",
  "drv_18_proxy.mp4",
  "drv_18_top.mp4",
  "drv_20_real.mp4",
  "drv_20_proxy.mp4",
  "drv_20_top.mp4",
  "drv_22_real.mp4",
  "drv_22_proxy.mp4",
  "drv_22_top.mp4",
  "drv_24_real.mp4",
  "drv_24_proxy.mp4",
  "drv_24_top.mp4",
  "drv_25_real.mp4",
  "drv_25_proxy.mp4",
  "drv_25_top.mp4",
  "drv_26_real.mp4",
  "drv_26_proxy.mp4",
  "drv_26_top.mp4",
  "drv_28_real.mp4",
  "drv_28_proxy.mp4",
  "drv_28_top.mp4",
  "out_03_real.mp4",
  "out_03_proxy.mp4",
  "out_03_view.mp4",
  "out_01_real.mp4",
  "out_01_proxy.mp4",
  "out_01_view.mp4",
  "out_06_real.mp4",
  "out_06_proxy.mp4",
  "out_06_view.mp4",
  "out_12_real.mp4",
  "out_12_proxy.mp4",
  "out_12_view.mp4",
  "out_17_real.mp4",
  "out_17_proxy.mp4",
  "out_17_view.mp4",
  "out_18_real.mp4",
  "out_18_proxy.mp4",
  "out_18_view.mp4",
  "out_21_real.mp4",
  "out_21_proxy.mp4",
  "out_21_view.mp4",
  "out_29_real.mp4",
  "out_29_proxy.mp4",
  "out_29_view.mp4",
  "out_31_real.mp4",
  "out_31_proxy.mp4",
  "out_31_view.mp4",
  "out_32_real.mp4",
  "out_32_proxy.mp4",
  "out_32_view.mp4",
  "out_37_real.mp4",
  "out_37_proxy.mp4",
  "out_37_view.mp4",
  "out_39_real.mp4",
  "out_39_proxy.mp4",
  "out_39_view.mp4",
  "out_40_real.mp4",
  "out_40_proxy.mp4",
  "out_40_view.mp4",
  "out_41_real.mp4",
  "out_41_proxy.mp4",
  "out_41_view.mp4",
  "out_43_real.mp4",
  "out_43_proxy.mp4",
  "out_43_view.mp4",
  "in_03_real.mp4",
  "in_03_proxy.mp4",
  "in_03_view.mp4",
  "in_01_real.mp4",
  "in_01_proxy.mp4",
  "in_01_view.mp4",
  "in_05_real.mp4",
  "in_05_proxy.mp4",
  "in_05_view.mp4",
  "in_02_real.mp4",
  "in_02_proxy.mp4",
  "in_02_view.mp4",
  "in_07_real.mp4",
  "in_07_proxy.mp4",
  "in_07_view.mp4",
  "in_08_real.mp4",
  "in_08_proxy.mp4",
  "in_08_view.mp4",
  "in_09_real.mp4",
  "in_09_proxy.mp4",
  "in_09_view.mp4",
  "in_11_real.mp4",
  "in_11_proxy.mp4",
  "in_11_view.mp4",
  "in_06_real.mp4",
  "in_06_proxy.mp4",
  "in_06_view.mp4",
  "in_14_real.mp4",
  "in_14_proxy.mp4",
  "in_14_view.mp4",
  "in_16_real.mp4",
  "in_16_proxy.mp4",
  "in_16_view.mp4",
  "in_17_real.mp4",
  "in_17_proxy.mp4",
  "in_17_view.mp4",
  "in_18_real.mp4",
  "in_18_proxy.mp4",
  "in_18_view.mp4",
  "in_19_real.mp4",
  "in_19_proxy.mp4",
  "in_19_view.mp4",
  "in_20_real.mp4",
  "in_20_proxy.mp4",
  "in_20_view.mp4"
 ]
};
var HD_VIDEOS = [
 "clip_real.mp4",
 "percep_depth.mp4",
 "percep_seg.mp4",
 "percep_inst.mp4",
 "percep_boxes.mp4",
 "clip_init.mp4",
 "clip_gold.mp4",
 "clip_auto.mp4",
 "scale_mosaic.mp4"
];
var USE_TEXT = {
 "p2v": "Generate a video that follows the proxy: its objects, their motion and the camera path.",
 "v2p": "Recover an editable proxy from posed video in one forward pass.",
 "editing": "Change objects, motion or the camera in the proxy, then regenerate the video.",
 "loop": "Predict a proxy from a real clip, edit it, and generate a scenario that was never recorded.",
 "h3": "MiniMax-H3, a much larger commercial video model, receives the same proxy rendering and first frame and runs with its official weights and default settings. These clips show cases where its output departs from the proxy."
};
var COL = {
 "proxy": "Proxy (input)",
 "multi": "Baseline (multi-domain)",
 "drv": "Baseline (driving-only)",
 "fun": "Wan2.2-Fun (depth)",
 "wan": "Wan2.2",
 "h3": "MiniMax-H3",
 "real": "Real video"
};
var ALL = [
 "proxy",
 "multi",
 "drv",
 "fun",
 "wan",
 "h3",
 "real"
];
var P2V_GROUPS = [
 {
  "tab": "Driving",
  "items": [
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_01_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_01_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_01_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_01_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_01_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_01_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_01_real.mp4"
     }
    ],
    "title": "PhysicalAI-AV"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_02_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_02_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_02_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_02_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_02_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_02_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_02_real.mp4"
     }
    ],
    "title": "Waymo"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_03_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_03_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_03_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_03_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_03_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_03_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_03_real.mp4"
     }
    ],
    "title": "nuScenes"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_04_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_04_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_04_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_04_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_04_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_04_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_04_real.mp4"
     }
    ],
    "title": "nuScenes"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_06_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_06_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_06_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_06_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_06_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_06_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_06_real.mp4"
     }
    ],
    "title": "nuScenes"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_driving_09_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_driving_09_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_driving_09_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_driving_09_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_driving_09_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_driving_09_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_driving_09_real.mp4"
     }
    ],
    "title": "Waymo"
   }
  ]
 },
 {
  "tab": "Outdoor",
  "items": [
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_02_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_02_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_02_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_02_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_02_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_02_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_02_real.mp4"
     }
    ],
    "title": "Cafe terrace"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_04_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_04_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_04_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_04_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_04_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_04_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_04_real.mp4"
     }
    ],
    "title": "Example"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_06_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_06_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_06_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_06_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_06_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_06_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_06_real.mp4"
     }
    ],
    "title": "Example"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_07_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_07_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_07_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_07_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_07_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_07_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_07_real.mp4"
     }
    ],
    "title": "Example"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_11_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_11_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_11_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_11_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_11_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_11_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_11_real.mp4"
     }
    ],
    "title": "Example"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_outdoor_12_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_outdoor_12_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_outdoor_12_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_outdoor_12_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_outdoor_12_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_outdoor_12_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_outdoor_12_real.mp4"
     }
    ],
    "title": "Example"
   }
  ]
 },
 {
  "tab": "Indoor",
  "items": [
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_01_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_01_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_01_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_01_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_01_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_01_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_01_real.mp4"
     }
    ],
    "title": "Nymeria · kitchen and living room"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_02_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_02_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_02_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_02_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_02_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_02_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_02_real.mp4"
     }
    ],
    "title": "Nymeria · living room"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_03_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_03_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_03_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_03_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_03_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_03_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_03_real.mp4"
     }
    ],
    "title": "Nymeria · dining area"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_04_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_04_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_04_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_04_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_04_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_04_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_04_real.mp4"
     }
    ],
    "title": "Nymeria"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_07_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_07_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_07_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_07_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_07_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_07_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_07_real.mp4"
     }
    ],
    "title": "Nymeria"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_indoor_10_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_indoor_10_multi.mp4"
     },
     {
      "label": "Baseline (driving-only)",
      "src": "p2v_indoor_10_drv.mp4"
     },
     {
      "label": "Wan2.2-Fun (depth)",
      "src": "p2v_indoor_10_fun.mp4"
     },
     {
      "label": "Wan2.2",
      "src": "p2v_indoor_10_wan.mp4"
     },
     {
      "label": "MiniMax-H3",
      "src": "p2v_indoor_10_h3.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_indoor_10_real.mp4"
     }
    ],
    "title": "Nymeria"
   }
  ]
 },
 {
  "tab": "Other datasets",
  "note": "Eight external public datasets that are not used for training; the multi-domain baseline is applied without further training.",
  "items": [
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_other_01_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_other_01_multi.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_other_01_real.mp4"
     }
    ],
    "title": "Oxford Spires"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_other_02_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_other_02_multi.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_other_02_real.mp4"
     }
    ],
    "title": "DL3DV"
   },
   {
    "cols": [
     {
      "label": "Proxy (input)",
      "src": "p2v_other_03_proxy.mp4"
     },
     {
      "label": "Baseline (multi-domain)",
      "src": "p2v_other_03_multi.mp4"
     },
     {
      "label": "Real video",
      "src": "p2v_other_03_real.mp4"
     }
    ],
    "title": "Aria Digital Twin"
   }
  ]
 }
];
var H3_ITEMS = [
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_driving_04_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_driving_04_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_driving_04_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_driving_04_real.mp4"
   }
  ],
  "title": "Driving · nuScenes",
  "caption": "The ego car is stationary in the proxy. MiniMax-H3 drives forward into the intersection; the baseline stays in place."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_driving_05_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_driving_05_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_driving_05_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_driving_05_real.mp4"
   }
  ],
  "title": "Driving · Waymo",
  "caption": "The ego car waits before a crosswalk in the proxy. MiniMax-H3 turns right and moves forward from frame 18."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_driving_06_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_driving_06_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_driving_06_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_driving_06_real.mp4"
   }
  ],
  "title": "Driving · Waymo",
  "caption": "Static camera in the proxy. MiniMax-H3 drifts forward and misses the pedestrian entering on the right (frames 36 to 48)."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_driving_01_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_driving_01_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_driving_01_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_driving_01_real.mp4"
   }
  ],
  "title": "Driving · Waymo",
  "caption": "A car on the front right comes close from frame 33. In MiniMax-H3 the corresponding car stays far away; the baseline follows the proxy."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_driving_03_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_driving_03_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_driving_03_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_driving_03_real.mp4"
   }
  ],
  "title": "Driving · PhysicalAI-AV · night",
  "caption": "MiniMax-H3 adds parked cars on the left curb (frames 19 to 28) that are in neither the proxy nor the real video."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_outdoor_01_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_outdoor_01_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_outdoor_01_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_outdoor_01_real.mp4"
   }
  ],
  "title": "Outdoor",
  "caption": "The proxy shows a tree and a rock in a park. After frame 6, MiniMax-H3 shows a parking lot."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_outdoor_02_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_outdoor_02_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_outdoor_02_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_outdoor_02_real.mp4"
   }
  ],
  "title": "Outdoor · night",
  "caption": "The proxy looks across the river at a tower. From frame 18, MiniMax-H3 switches to a different riverside view."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_indoor_01_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_indoor_01_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_indoor_01_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_indoor_01_real.mp4"
   }
  ],
  "title": "Indoor",
  "caption": "The proxy camera turns to the living room with two people (frames 30 to 42). MiniMax-H3 stays on the kitchen counter."
 },
 {
  "cols": [
   {
    "label": "Proxy (input)",
    "src": "h3_indoor_03_proxy.mp4"
   },
   {
    "label": "MiniMax-H3",
    "src": "h3_indoor_03_h3.mp4"
   },
   {
    "label": "Baseline (multi-domain)",
    "src": "h3_indoor_03_multi.mp4"
   },
   {
    "label": "Real video",
    "src": "h3_indoor_03_real.mp4"
   }
  ],
  "title": "Indoor",
  "caption": "The proxy camera turns left toward the bookshelf. MiniMax-H3 turns right toward the window."
 }
];
var H3_GROUPS = [
 {
  "label": "Driving",
  "idx": [
   0,
   1,
   2,
   3,
   4
  ]
 },
 {
  "label": "Outdoor",
  "idx": [
   5,
   6
  ]
 },
 {
  "label": "Indoor",
  "idx": [
   7,
   8
  ]
 }
];
var EDIT_GROUPS = [
 {
  "label": "Driving",
  "items": [
   {
    "title": "Driving · Waymo",
    "label": "Traffic jam",
    "type": "object",
    "original": {
     "proxy": "edit_driving_02_orig_proxy.mp4",
     "gen": "edit_driving_02_orig_gen.mp4",
     "real": "edit_driving_02_orig_real.mp4"
    },
    "proxy": "edit_driving_02_e1_proxy.mp4",
    "gen": "edit_driving_02_e1_gen.mp4"
   },
   {
    "title": "Driving · Waymo",
    "label": "Rear-end collision",
    "type": "motion",
    "original": {
     "proxy": "edit_driving_03_orig_proxy.mp4",
     "gen": "edit_driving_03_orig_gen.mp4",
     "real": "edit_driving_03_orig_real.mp4"
    },
    "proxy": "edit_driving_03_e1_proxy.mp4",
    "gen": "edit_driving_03_e1_gen.mp4"
   },
   {
    "title": "Driving · nuScenes",
    "label": "Crossing car",
    "type": "object",
    "original": {
     "proxy": "edit_driving_05_orig_proxy.mp4",
     "gen": "edit_driving_05_orig_gen.mp4",
     "real": "edit_driving_05_orig_real.mp4"
    },
    "proxy": "edit_driving_05_e1_proxy.mp4",
    "gen": "edit_driving_05_e1_gen.mp4"
   },
   {
    "title": "Driving · Waymo",
    "label": "Cut-in",
    "type": "motion",
    "original": {
     "proxy": "edit_driving_07_orig_proxy.mp4",
     "gen": "edit_driving_07_orig_gen.mp4",
     "real": "edit_driving_07_orig_real.mp4"
    },
    "proxy": "edit_driving_07_e1_proxy.mp4",
    "gen": "edit_driving_07_e1_gen.mp4"
   },
   {
    "title": "Driving · Waymo",
    "label": "Car speeds away",
    "type": "motion",
    "original": {
     "proxy": "edit_driving_10_orig_proxy.mp4",
     "gen": "edit_driving_10_orig_gen.mp4"
    },
    "proxy": "edit_driving_10_e1_proxy.mp4",
    "gen": "edit_driving_10_e1_gen.mp4"
   },
   {
    "title": "Driving · nuScenes",
    "label": "Add a car",
    "type": "object",
    "original": {
     "proxy": "edit_driving_13_orig_proxy.mp4",
     "gen": "edit_driving_13_orig_gen.mp4"
    },
    "proxy": "edit_driving_13_e1_proxy.mp4",
    "gen": "edit_driving_13_e1_gen.mp4"
   },
   {
    "title": "Driving · Waymo",
    "label": "Ego lane change",
    "type": "camera",
    "original": {
     "proxy": "edit_driving_14_orig_proxy.mp4",
     "gen": "edit_driving_14_orig_gen.mp4"
    },
    "proxy": "edit_driving_14_e1_proxy.mp4",
    "gen": "edit_driving_14_e1_gen.mp4"
   }
  ]
 },
 {
  "label": "Outdoor",
  "items": [
   {
    "title": "Outdoor · town square",
    "label": "Raised camera",
    "type": "camera",
    "original": {
     "proxy": "edit_outdoor_01_orig_proxy.mp4",
     "gen": "edit_outdoor_01_orig_gen.mp4",
     "real": "edit_outdoor_01_orig_real.mp4"
    },
    "proxy": "edit_outdoor_01_e1_proxy.mp4",
    "gen": "edit_outdoor_01_e1_gen.mp4"
   },
   {
    "title": "Outdoor · town square",
    "label": "Push-in camera",
    "type": "camera",
    "original": {
     "proxy": "edit_outdoor_03_orig_proxy.mp4",
     "gen": "edit_outdoor_03_orig_gen.mp4",
     "real": "edit_outdoor_03_orig_real.mp4"
    },
    "proxy": "edit_outdoor_03_e1_proxy.mp4",
    "gen": "edit_outdoor_03_e1_gen.mp4"
   },
   {
    "title": "Outdoor · town square",
    "label": "Turn camera left",
    "type": "camera",
    "original": {
     "proxy": "edit_outdoor_10_orig_proxy.mp4",
     "gen": "edit_outdoor_10_orig_gen.mp4"
    },
    "proxy": "edit_outdoor_10_e1_proxy.mp4",
    "gen": "edit_outdoor_10_e1_gen.mp4"
   },
   {
    "title": "Outdoor",
    "label": "Panning camera",
    "type": "camera",
    "original": {
     "proxy": "edit_outdoor_11_orig_proxy.mp4",
     "gen": "edit_outdoor_11_orig_gen.mp4"
    },
    "proxy": "edit_outdoor_11_e1_proxy.mp4",
    "gen": "edit_outdoor_11_e1_gen.mp4"
   }
  ]
 },
 {
  "label": "Indoor",
  "items": [
   {
    "title": "Indoor · Nymeria",
    "label": "Add a person",
    "type": "object",
    "original": {
     "proxy": "edit_indoor_01_orig_proxy.mp4",
     "gen": "edit_indoor_01_orig_gen.mp4",
     "real": "edit_indoor_01_orig_real.mp4"
    },
    "proxy": "edit_indoor_01_e1_proxy.mp4",
    "gen": "edit_indoor_01_e1_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Turns back and approaches",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_02_orig_proxy.mp4",
     "gen": "edit_indoor_02_orig_gen.mp4",
     "real": "edit_indoor_02_orig_real.mp4"
    },
    "proxy": "edit_indoor_02_e1_proxy.mp4",
    "gen": "edit_indoor_02_e1_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Turns back at the TV",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_01_orig_proxy.mp4",
     "gen": "edit_indoor_01_orig_gen.mp4",
     "real": "edit_indoor_01_orig_real.mp4"
    },
    "proxy": "edit_indoor_01_e2_proxy.mp4",
    "gen": "edit_indoor_01_e2_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Turns back to the coffee table",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_02_orig_proxy.mp4",
     "gen": "edit_indoor_02_orig_gen.mp4",
     "real": "edit_indoor_02_orig_real.mp4"
    },
    "proxy": "edit_indoor_02_e2_proxy.mp4",
    "gen": "edit_indoor_02_e2_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Walks to the shelf",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_03_orig_proxy.mp4",
     "gen": "edit_indoor_03_orig_gen.mp4",
     "real": "edit_indoor_03_orig_real.mp4"
    },
    "proxy": "edit_indoor_03_e1_proxy.mp4",
    "gen": "edit_indoor_03_e1_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Crosses to the sofa",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_07_orig_proxy.mp4",
     "gen": "edit_indoor_07_orig_gen.mp4"
    },
    "proxy": "edit_indoor_07_e1_proxy.mp4",
    "gen": "edit_indoor_07_e1_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Remove the TV",
    "type": "object",
    "original": {
     "proxy": "edit_indoor_09_orig_proxy.mp4",
     "gen": "edit_indoor_09_orig_gen.mp4"
    },
    "proxy": "edit_indoor_09_e1_proxy.mp4",
    "gen": "edit_indoor_09_e1_gen.mp4"
   },
   {
    "title": "Indoor · Nymeria",
    "label": "Walks up to the wearer",
    "type": "motion",
    "original": {
     "proxy": "edit_indoor_10_orig_proxy.mp4",
     "gen": "edit_indoor_10_orig_gen.mp4"
    },
    "proxy": "edit_indoor_10_e1_proxy.mp4",
    "gen": "edit_indoor_10_e1_gen.mp4"
   }
  ]
 }
];
var LOOP_ITEMS = [
 {
  "tab": "nuScenes",
  "real": "loop_01_real.mp4",
  "proxy": "loop_01_proxy.mp4",
  "endings": [
   {
    "label": "Insert a car",
    "eproxy": "loop_01_insert_eproxy.mp4",
    "gen": "loop_01_insert_gen.mp4"
   },
   {
    "label": "Cut-in",
    "eproxy": "loop_01_cutin_eproxy.mp4",
    "gen": "loop_01_cutin_gen.mp4"
   },
   {
    "label": "Hard brake",
    "eproxy": "loop_01_brake_eproxy.mp4",
    "gen": "loop_01_brake_gen.mp4"
   }
  ]
 },
 {
  "tab": "Waymo",
  "real": "loop_02_real.mp4",
  "proxy": "loop_02_proxy.mp4",
  "endings": [
   {
    "label": "Insert a car",
    "eproxy": "loop_02_insert_eproxy.mp4",
    "gen": "loop_02_insert_gen.mp4"
   },
   {
    "label": "Hard brake",
    "eproxy": "loop_02_brake_eproxy.mp4",
    "gen": "loop_02_brake_gen.mp4"
   }
  ]
 },
 {
  "tab": "nuScenes",
  "real": "loop_03_real.mp4",
  "proxy": "loop_03_proxy.mp4",
  "endings": [
   {
    "label": "Cut-in",
    "eproxy": "loop_03_cutin_eproxy.mp4",
    "gen": "loop_03_cutin_gen.mp4"
   }
  ]
 },
 {
  "tab": "nuScenes",
  "real": "loop_04_real.mp4",
  "proxy": "loop_04_proxy.mp4",
  "endings": [
   {
    "label": "Turning car",
    "eproxy": "loop_04_turn_eproxy.mp4",
    "gen": "loop_04_turn_gen.mp4"
   }
  ]
 },
 {
  "tab": "nuScenes",
  "real": "loop_05_real.mp4",
  "proxy": "loop_05_proxy.mp4",
  "endings": [
   {
    "label": "Insert a car",
    "eproxy": "loop_05_insert_eproxy.mp4",
    "gen": "loop_05_insert_gen.mp4"
   },
   {
    "label": "Cut-in",
    "eproxy": "loop_05_cutin_eproxy.mp4",
    "gen": "loop_05_cutin_gen.mp4"
   }
  ]
 },
 {
  "tab": "Waymo",
  "real": "loop_06_real.mp4",
  "proxy": "loop_06_proxy.mp4",
  "endings": [
   {
    "label": "Insert a car",
    "eproxy": "loop_06_insert_eproxy.mp4",
    "gen": "loop_06_insert_gen.mp4"
   },
   {
    "label": "Hard brake",
    "eproxy": "loop_06_brake_eproxy.mp4",
    "gen": "loop_06_brake_gen.mp4"
   }
  ]
 },
 {
  "tab": "nuScenes",
  "real": "loop_09_real.mp4",
  "proxy": "loop_09_proxy.mp4",
  "endings": [
   {
    "label": "Cut-in",
    "eproxy": "loop_09_cutin_eproxy.mp4",
    "gen": "loop_09_cutin_gen.mp4"
   }
  ]
 },
 {
  "tab": "nuScenes",
  "real": "loop_12_real.mp4",
  "proxy": "loop_12_proxy.mp4",
  "endings": [
   {
    "label": "Insert a car",
    "eproxy": "loop_12_insert_eproxy.mp4",
    "gen": "loop_12_insert_gen.mp4"
   }
  ]
 },
 {
  "tab": "Waymo",
  "real": "loop_14_real.mp4",
  "proxy": "loop_14_proxy.mp4",
  "endings": [
   {
    "label": "Rear-end collision",
    "eproxy": "loop_14_rearend_eproxy.mp4",
    "gen": "loop_14_rearend_gen.mp4"
   }
  ]
 },
 {
  "tab": "Waymo",
  "real": "loop_15_real.mp4",
  "proxy": "loop_15_proxy.mp4",
  "endings": [
   {
    "label": "Rear-end collision",
    "eproxy": "loop_15_rearend_eproxy.mp4",
    "gen": "loop_15_rearend_gen.mp4"
   }
  ]
 }
];
var V2P_CAPTION = "Each column shows the camera view (top) and an orbit view of the same proxy (bottom); the red marker is the camera.";
var V2P_GROUPS = [
 {
  "tab": "Driving",
  "items": [
   {
    "title": "Waymo",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_09_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_09_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_09_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_09_gold.mp4"
     }
    ]
   },
   {
    "title": "Waymo",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_19_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_19_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_19_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_19_gold.mp4"
     }
    ]
   },
   {
    "title": "Waymo",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_04_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_04_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_04_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_04_gold.mp4"
     }
    ]
   },
   {
    "title": "nuScenes",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_08_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_08_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_08_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_08_gold.mp4"
     }
    ]
   },
   {
    "title": "PhysicalAI-AV",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_01_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_01_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_01_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_01_gold.mp4"
     }
    ]
   },
   {
    "title": "nuScenes",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_03_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_03_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_03_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_03_gold.mp4"
     }
    ]
   },
   {
    "title": "Waymo",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_11_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_11_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_11_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_11_gold.mp4"
     }
    ]
   },
   {
    "title": "Waymo",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_14_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_14_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_14_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_14_gold.mp4"
     }
    ]
   },
   {
    "title": "nuScenes",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_driving_18_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_driving_18_multi.mp4"
     },
     {
      "label": "Baseline (driving-only), predicted",
      "src": "v2p_driving_18_drv.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_driving_18_gold.mp4"
     }
    ]
   }
  ]
 },
 {
  "tab": "Outdoor",
  "items": [
   {
    "title": "Example",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_outdoor_02_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_outdoor_02_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_outdoor_02_gold.mp4"
     }
    ]
   },
   {
    "title": "Example",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_outdoor_04_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_outdoor_04_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_outdoor_04_gold.mp4"
     }
    ]
   },
   {
    "title": "Example",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_outdoor_06_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_outdoor_06_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_outdoor_06_gold.mp4"
     }
    ]
   }
  ]
 },
 {
  "tab": "Indoor",
  "items": [
   {
    "title": "Nymeria",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_indoor_01_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_indoor_01_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_indoor_01_gold.mp4"
     }
    ]
   },
   {
    "title": "Nymeria",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_indoor_03_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_indoor_03_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_indoor_03_gold.mp4"
     }
    ]
   },
   {
    "title": "Nymeria",
    "cols": [
     {
      "label": "Input video",
      "src": "v2p_indoor_05_input.mp4"
     },
     {
      "label": "Baseline (multi-domain), predicted",
      "src": "v2p_indoor_05_multi.mp4"
     },
     {
      "label": "Gold proxy",
      "src": "v2p_indoor_05_gold.mp4"
     }
    ]
   }
  ]
 }
];
var VIEWS_TAB = {
 "title": "Re-shoot from any camera",
 "intro": "These clips are rendered by MiniMax-H3 from our proxies.",
 "use": "Render the proxy from a camera that was never there, then generate video from that view."
};
var VIEWS_NOTE = "The first frame of each generated clip is drawn by an image generation model from the front-view frame and the rendered proxy.";
var VIEWS_MODES = [
 {
  "tab": "Chase camera",
  "items": [
   {
    "label": "nuScenes, Boston",
    "title": "nuScenes · downtown Boston, road works",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_01_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_01_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_01_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo, palm avenue",
    "title": "Waymo · palm-lined avenue",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_02_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_02_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_02_gen.mp4"
     }
    ]
   },
   {
    "label": "PhysicalAI-AV, Paris",
    "title": "PhysicalAI-AV · Paris street",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_03_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_03_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_03_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_04_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_04_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_04_gen.mp4"
     }
    ]
   },
   {
    "label": "nuScenes, Singapore",
    "title": "nuScenes · Singapore avenue",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_05_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_05_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_05_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_follow_07_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_follow_07_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_follow_07_gen.mp4"
     }
    ]
   }
  ]
 },
 {
  "tab": "Orbit camera",
  "items": [
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_01_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_01_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_01_gen.mp4"
     }
    ]
   },
   {
    "label": "Argoverse 2",
    "title": "Argoverse 2",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_02_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_02_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_02_gen.mp4"
     }
    ]
   },
   {
    "label": "nuScenes, Boston",
    "title": "nuScenes · downtown Boston, road works",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_03_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_03_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_03_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_04_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_04_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_04_gen.mp4"
     }
    ]
   },
   {
    "label": "nuScenes",
    "title": "nuScenes",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_05_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_05_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_05_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo · suburban arterial road",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_orbit_06_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_orbit_06_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_orbit_06_gen.mp4"
     }
    ]
   }
  ]
 },
 {
  "tab": "Rise to bird’s-eye view",
  "items": [
   {
    "label": "nuScenes, Boston",
    "title": "nuScenes · Boston bridge",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_bev_01_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_bev_01_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_bev_01_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo, palm avenue",
    "title": "Waymo · palm-lined avenue",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_bev_02_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_bev_02_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_bev_02_gen.mp4"
     }
    ]
   },
   {
    "label": "nuScenes, Singapore",
    "title": "nuScenes · Singapore avenue",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_bev_03_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_bev_03_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_bev_03_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_bev_04_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_bev_04_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_bev_04_gen.mp4"
     }
    ]
   },
   {
    "label": "Waymo",
    "title": "Waymo",
    "cols": [
     {
      "label": "Real video (front camera)",
      "src": "views_bev_05_real.mp4"
     },
     {
      "label": "Proxy, new camera",
      "src": "views_bev_05_proxy.mp4"
     },
     {
      "label": "MiniMax-H3, new camera",
      "src": "views_bev_05_gen.mp4"
     }
    ]
   }
  ]
 }
];
var ARCH_VIDEOS = [
 "p2v_driving_01_proxy.mp4",
 "p2v_driving_01_multi.mp4",
 "p2v_driving_01_real.mp4",
 "v2p_driving_03_input.mp4",
 "v2p_driving_03_multi.mp4",
 "v2p_driving_03_gold.mp4"
];

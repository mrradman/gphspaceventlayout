/*
 * GPHS PAC — items that can be placed in the layout tool, and their categories.
 * Last edited with the editor (Items & categories tab) on 14/12/2026, 12:32:56 pm; it saves straight into this file.
 *
 * Item fields: id (fixed key used in saved layouts), name, category, w × h (mm), max (null = no limit),
 * draw (chair | table | rostra | lectern | mic | box | round | label), defRot (0 = faces up/north, 90 = faces the stage),
 * cloth (black tablecloth available, one per item), free (may be placed anywhere, not checked against rooms),
 * tag (short text shown on it), color (for mic / box / round), desc (tooltip).
 */
window.PAC = window.PAC || {};

PAC.INVENTORY_DEFAULT = {
  "version": 1,
  "categories": [
    "Seating",
    "Tables",
    "Staging",
    "AV",
    "Notes"
  ],
  "items": [
    {
      "id": "chair",
      "name": "Chair",
      "category": "Seating",
      "w": 450,
      "h": 500,
      "max": 236,
      "draw": "chair",
      "defRot": 90,
      "desc": "450 c/c, no arms, link in groups of 4–16"
    },
    {
      "id": "plasticChair",
      "name": "Plastic chair",
      "category": "Seating",
      "w": 450,
      "h": 460,
      "max": 50,
      "draw": "chair",
      "defRot": 0,
      "color": "#bfdbfe",
      "rooms": [
        "lc"
      ],
      "desc": "Learning Centres only · not linked"
    },
    {
      "id": "table1500",
      "name": "Table 1500 × 750",
      "category": "Tables",
      "w": 1500,
      "h": 750,
      "max": 20,
      "draw": "table",
      "defRot": 0,
      "cloth": true,
      "desc": "Black tablecloth available"
    },
    {
      "id": "table600",
      "name": "Table 600 × 600",
      "category": "Tables",
      "w": 600,
      "h": 600,
      "max": 110,
      "draw": "table",
      "defRot": 0,
      "cloth": true,
      "desc": "Black tablecloth available"
    },
    {
      "id": "rostra",
      "name": "Rostra 2.4 × 1.8 m",
      "category": "Staging",
      "w": 1800,
      "h": 2400,
      "max": 1,
      "draw": "rostra",
      "defRot": 270,
      "desc": "Stage platform",
      "rooms": [
        "stage"
      ]
    },
    {
      "id": "lectern",
      "name": "Lectern + mic",
      "category": "AV",
      "w": 600,
      "h": 500,
      "max": 1,
      "draw": "lectern",
      "defRot": 270
    },
    {
      "id": "micHandheld",
      "name": "Handheld mic",
      "category": "AV",
      "w": 380,
      "h": 380,
      "max": 4,
      "draw": "mic",
      "defRot": 0,
      "tag": "HH",
      "color": "#c2410c",
      "rooms": [
        "hall",
        "stage"
      ]
    },
    {
      "id": "micLapel",
      "name": "Lapel mic",
      "category": "AV",
      "w": 380,
      "h": 380,
      "max": 2,
      "draw": "mic",
      "defRot": 0,
      "tag": "LP",
      "color": "#7c3aed",
      "rooms": [
        "hall",
        "stage"
      ]
    },
    {
      "id": "micHeadset",
      "name": "Headset mic",
      "category": "AV",
      "w": 380,
      "h": 380,
      "max": 2,
      "draw": "mic",
      "defRot": 0,
      "tag": "HS",
      "color": "#0f766e",
      "rooms": [
        "hall",
        "stage"
      ]
    },
    {
      "id": "label",
      "name": "Text label",
      "category": "Notes",
      "w": 0,
      "h": 0,
      "max": null,
      "draw": "label",
      "defRot": 0,
      "free": true
    }
  ]
};

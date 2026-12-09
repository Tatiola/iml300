// Window hotspots on the 1920x1080 drawing (pixel boxes, converted to % at render) and the room each opens.
export type Room = { id: string; floor: string; text: string; px: [number, number, number, number] };

export const IMG_W = 1920;
export const IMG_H = 1080;

export const rooms: Room[] = [
  // Floor 2 — lower square windows
  { id: "f2-kapi", floor: "Floor 2", px: [505, 715, 48, 52], text: "he just got rejected from Kapi,\nhe really wanted it but is relieved rush is over." },
  { id: "f2-uncle", floor: "Floor 2", px: [672, 715, 48, 55], text: "their uncle passed away,\nthey hadn't seen the uncle in months,\nthey sit on their bed, scrolling through old photos." },
  { id: "f2-date", floor: "Floor 2", px: [1135, 735, 42, 48], text: "she just came home from her first date,\nshe definitely won't be going on a second with him." },
  // Floor 3 — upper square windows
  { id: "f3-fafsa", floor: "Floor 3", px: [505, 640, 48, 52], text: "they just checked fafsa,\nthey got half what they got last year.\nthinking about transferring." },
  { id: "f3-brother", floor: "Floor 3", px: [752, 650, 45, 50], text: "he's on the phone with his little brother,\nholding back tears,\nhe misses him." },
  { id: "f3-apartment", floor: "Floor 3", px: [1185, 668, 42, 50], text: "he's on the phone with his friend planning for which apartment their gonna have together next year" },
  // Floor 4 — arched windows
  { id: "f4-walk", floor: "Floor 4", px: [490, 555, 32, 55], text: "she's taking a study break with her roommate!\nputting on shoes for a nighttime walk." },
  { id: "f4-laundry", floor: "Floor 4", px: [700, 548, 32, 60], text: "he's asleep on his bed,\nsharing space with his unfolded laundry from earlier." },
  { id: "f4-situationship", floor: "Floor 4", px: [1095, 578, 32, 50], text: "she's on the phone with her long-distance, low committment, situationship,\nwill they ever become official?" },
  // Floor 5 — the big tower window: the question back to whoever is looking
  { id: "f5-tower", floor: "Floor 5", px: [950, 565, 90, 80], text: "what are you currently experiencing in college?\ndo you feel like you're alone in this struggle?" },
];

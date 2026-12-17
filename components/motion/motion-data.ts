/*
  /motion/ projects: the nine from the old public/motion/index.html, copy
  as Dawood rewrote it in the Step 3.3 review.

  `confirmed: false` = client work Dawood confirms one by one before it is
  shown (Step 3.1 review: Ring Tok, QUANTUM, Philco Bicycles). Those are not
  rendered until he says yes; flip the flag to show one.

  `still`: a 4:5 frame (at least 1200x1500, no burned-in text, no real people's
  faces for event work), extracted from his MP4s and approved by him. None yet,
  so every card shows the navy placeholder.
*/
export type MotionItem = {
  id: string;
  label: string;
  title: string;
  body: string;
  href: string;
  confirmed: boolean;
  still?: { base: string; alt: string };
};

export const MOTION_ITEMS: MotionItem[] = [
  { id: "ringtok", label: "Mobile app features", title: "Ring Tok videos", body: "Mobile application feature videos and walkthroughs.", href: "https://www.youtube.com/@ringtok3297/videos", confirmed: false },
  { id: "neeo", label: "Mobile app features", title: "NEEO mobile app", body: "Feature walkthrough videos for the NEEO mobile app.", href: "https://www.youtube.com/@neeo1939/featured", confirmed: true },
  { id: "gather", label: "Mobile app features", title: "Gather Labs", body: "Feature walkthroughs for a live streaming and dating app.", href: "https://www.youtube.com/@gather-datingandlivestreaming/featured", confirmed: true },
  { id: "quantum", label: "Documentary videos", title: "QUANTUM", body: "Documentary video.", href: "https://youtu.be/NInJxiYBt2s", confirmed: false },
  { id: "explainer", label: "2D explainer video", title: "2D explainer video", body: "A 2D explainer video about a company's services.", href: "https://youtu.be/PkpODOZ9aMM", confirmed: true },
  { id: "events", label: "Video editing", title: "Party & event video editing", body: "Highlight edits from parties and events.", href: "https://www.youtube.com/@eventshighlightsbyetilab6915", confirmed: true },
  { id: "grid", label: "Social media animation", title: "Mr. Mahir: Guess & Win contest", body: "Contest promo animation for Mr. Mahir's social media, made at Mahir Company.", href: "https://youtu.be/v8YV310-6VE", confirmed: true },
  { id: "promo", label: "Promotion & ads", title: "Company promotion video", body: "A promotional video presenting a company.", href: "https://youtu.be/IjEDtKuTtq0", confirmed: true },
  { id: "philco", label: "Video animation", title: "Philco Bicycles product cycle", body: "Video animation for bicycle product cycle.", href: "https://www.youtube.com/@philcobicycles/videos", confirmed: false },
];

export const SHOWN = MOTION_ITEMS.filter((m) => m.confirmed);

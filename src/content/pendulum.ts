/**
 * "Pendulum wipe — Let's talk!" (src/components/home/PendulumTalk.tsx).
 * The string is a moving split line: left of it shows the answer, right of it shows the current question.
 * The question changes while it is fully hidden (bob at the right extreme), so every return swing wipes in
 * the next one. Each question is at most two lines; "\n" sets the line break so both layers stay centred.
 */
export const pendulum = {
  questions: [
    "INVESTMENT\nPURPOSE?",
    "PLOT OR\nVILLA?",
    "FIRST\nHOME?",
    "IS IT RERA\nAPPROVED?",
    "WHICH AREA\nIS GROWING?",
    "NEED A\nHOME LOAN?",
    "SELLING YOUR\nPROPERTY?",
    "COMMERCIAL\nSPACE?",
  ],
  answer: "LET'S TALK!",
  tagline: "Plots · Homes · Apartments · Commercial",
  /** Read by screen readers instead of the animated headline */
  srSentence: "Have a property question? Let's talk.",
  whatsappText: "Hi Max Realty, I have a question.",
  cta: "Chat on WhatsApp",
};

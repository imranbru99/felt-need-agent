export const BOTH_LINES = "BOTH_LINES";
export const BOTH_FILLED = "Both lines are filled.";
export const LINE_OPEN = "One line is still open.";

export type LinePair = {
  felt: string;
  need: string;
};

export function lineText(value: string) {
  return value.trim();
}

export function bothFilled(pair: LinePair) {
  return lineText(pair.felt).length > 0 && lineText(pair.need).length > 0;
}

export function sentenceFor(pair: LinePair) {
  return bothFilled(pair) ? BOTH_FILLED : LINE_OPEN;
}

export const COLUMNS = [
  {
    key: "felt" as const,
    label: "I felt",
    side: "Rose, on the left",
    hint: "Write the feeling in your own words. Leave the line blank if you are not ready to name it.",
  },
  {
    key: "need" as const,
    label: "I need",
    side: "Slate, on the right",
    hint: "Write the need in your own words. Leave the line blank if you are not ready to name it.",
  },
] as const;

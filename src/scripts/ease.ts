export const EASE = [0.22, 1, 0.36, 1] as const;

export const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

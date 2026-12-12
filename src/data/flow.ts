// ce qu'il faut pour dessiner un schéma et y faire circuler des messages

export type Box = { id: string; name: string; sub: string; x: number; y: number; w: number };
export type Point = [number, number];

// un cadre qui regroupe plusieurs boîtes du même programme
export type Frame = { label: string; labelX: number; x: number; y: number; w: number; h: number };

export type Step = {
  path: Point[];
  boxes: string[];
  message: string;
  text: string;
  payload: string;
};

export type Scenario = { id: string; title: string; steps: Step[] };

export type Flow = {
  id: string;
  title: string;
  intro: string;
  label: string;
  viewBox: string;
  boxes: Box[];
  frames?: Frame[];
  links: Point[][];
  scenarios: Scenario[];
};

export const BOX_H = 56;

export const back = (path: Point[]) => [...path].reverse();

export enum Color {
  RED = "RED",
  BLUE = "BLUE",
  GREEN = "GREEN",
  YELLOW = "YELLOW",
}

export enum Action {
  SKIP = "SKIP",
  REVERSE = "REVERSE",
  DRAW_2 = "DRAW_2",
  WILD = "WILD",
  WILD_DRAW_4 = "WILD_DRAW_4",
}

export interface Card {
  id: string;
  color: Color;
  value: number | Action;
}

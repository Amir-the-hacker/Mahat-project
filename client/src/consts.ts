export interface ButtonConfig {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  label: string;
  cornerRadius?: number;
  image?: string;
  textX?: number;
  textY?: number;
  fontSize?: number;
  fontFamily?: string;
}

export type OneButtonConfigProperty<T> = {
  [Key in keyof T]-?: { [P in Key]: T[P] };
}[keyof T];


export const SCREEN_WIDTH = 320;
export const SCREEN_HEIGHT = 240;
export const GRID_SIZE: number = 10;

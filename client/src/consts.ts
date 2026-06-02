export interface ButtonConfig {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  label: string;
  cornerRadius?: number;
}

export type OneButtonConfigProperty<T> = {
  [Key in keyof T]-?: { [P in Key]: T[P] };
}[keyof T];

export const updateButtonInList = (
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>,
  id: string,
  updates: Partial<ButtonConfig>,
) => {
  setButtons((prevButtons) =>
    prevButtons.map((button) =>
      button.id === id ? { ...button, ...updates } : button,
    ),
  );
};
export const isButtonPlacementValid = (
  buttons: ButtonConfig[],
  buttonId: string,
  updates: Partial<ButtonConfig>,
) => {
  const currentButton = buttons.find((b) => b.id === buttonId);
  if (!currentButton) return true;

  // Ensure we are doing math, not string concatenation
  const nextButton = {
    ...currentButton,
    width: Number(updates.width ?? currentButton.width),
    height: Number(updates.height ?? currentButton.height),
    x: Number(currentButton.x),
    y: Number(currentButton.y),
  };

  const nextEndX = nextButton.x + nextButton.width;
  const nextEndY = nextButton.y + nextButton.height;

  return buttons.every((otherButton) => {
    if (otherButton.id === buttonId) return true;

    const otherEndX = otherButton.x + otherButton.width;
    const otherEndY = otherButton.y + otherButton.height;

    const isOverlapping =
      nextButton.x < otherEndX &&
      nextEndX > otherButton.x &&
      nextButton.y < otherEndY &&
      nextEndY > otherButton.y;

    return !isOverlapping;
  });
};
export const SCREEN_WIDTH = 320;
export const SCREEN_HEIGHT = 240;
export const GRID_SIZE: number = 10;

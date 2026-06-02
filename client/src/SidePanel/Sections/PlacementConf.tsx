import React from "react";
import { ButtonConfig, SCREEN_WIDTH, SCREEN_HEIGHT } from "@/consts";
import ButtonFormSlider from "@/ButtonForm/ButtonFormSlider";
import { handleUpdate } from "@/utils";

interface PlacementConfProps {
  selectedButton: ButtonConfig;
  buttons: ButtonConfig[];
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const PlacementConf = ({ selectedButton, buttons, setButtons }: PlacementConfProps) => {
  return (
    <div className="space-y-4">
      <ButtonFormSlider
        property="width"
        selectedButton={selectedButton}
        onUpdate={(e) => handleUpdate(buttons, selectedButton.id, setButtons, { width: e.width }, true)}
        max={SCREEN_WIDTH}
        min={10}
      />
      <ButtonFormSlider
        property="height"
        selectedButton={selectedButton}
        onUpdate={(e) => handleUpdate(buttons, selectedButton.id, setButtons, { height: e.height }, true)}
        max={SCREEN_HEIGHT}
        min={10}
      />
    </div>
  );
};

export default PlacementConf;

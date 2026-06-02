import React from "react";
import { ButtonConfig, isButtonPlacementValid } from "../consts";
import { Label } from "@/components/ui/label";

import ButtonFormSlider from "./ButtonFormSlider";
import { updateButtonInList } from "@/consts"; // Import the utility
import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger,
} from "@/components/ui/color-picker";
interface SidePanelProps {
  selectedButton: ButtonConfig | null;
  buttons: ButtonConfig[];
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const SidePanel = ({ selectedButton, setButtons, buttons }: SidePanelProps) => {
  if (!selectedButton) {
    return (
      <div className="w-1/4 rounded-2xl bg-gray-900 p-6 text-gray-400 italic">
        Select a button to edit properties
      </div>
    );
  }

  // Centralized handler for this specific selected button
  const handleUpdate = (
    updates: Partial<ButtonConfig>,
    checkValid?: boolean,
  ) => {
    if (checkValid) {
      // Check if the NEW state (updates) would be valid
      const isValid = isButtonPlacementValid(
        buttons,
        selectedButton.id,
        updates,
      );

      // If it's going to collide, just stop here
      if (!isValid) return;
    }

    // Only update once!
    updateButtonInList(setButtons, selectedButton.id, updates);
  };

  return (
    <div className="w-1/4 rounded-2xl bg-gray-900 p-6 text-white shadow-xl">
      <h2 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">
        Properties
      </h2>

      <div className="space-y-6">
        <div>
          <Label className="text-gray-400 text-xs uppercase tracking-wider">
            Label
          </Label>
          <p className="text-lg font-medium">{selectedButton.label}</p>
        </div>

        {/* Use the shared Slider component */}
        <ButtonFormSlider
          property="cornerRadius"
          selectedButton={selectedButton}
          onUpdate={handleUpdate}
        />
        <ButtonFormSlider
          property="width"
          selectedButton={selectedButton}
          onUpdate={(width) => handleUpdate(width, true)}
          max={320}
        />
        <ButtonFormSlider
          property="height"
          selectedButton={selectedButton}
          onUpdate={handleUpdate}
          max={240}
        />

        {/* Color Picker using the same handler */}
        <div className="space-y-3">
          <Label className="text-gray-400 text-xs uppercase tracking-wider">
            Color
          </Label>
          <ColorPicker
            key={selectedButton.id}
            value={selectedButton.color}
            onValueChange={(newColor) =>
              updateButtonInList(setButtons, selectedButton.id, {
                color: newColor,
              })
            }
            inline
            defaultFormat="hex"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ColorPickerSwatch className="size-8" />

                <span className="font-medium text-sm">Selected Color</span>
              </div>

              <div className="flex flex-col gap-4 rounded-lg border p-4">
                <ColorPickerArea />

                <div className="flex items-center gap-2">
                  <ColorPickerEyeDropper />

                  <div className="flex flex-1 flex-col gap-2">
                    <ColorPickerHueSlider />

                    <ColorPickerAlphaSlider />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ColorPickerFormatSelect />

                  <ColorPickerInput />
                </div>
              </div>
            </div>
          </ColorPicker>
        </div>
      </div>
    </div>
  );
};

export default SidePanel;

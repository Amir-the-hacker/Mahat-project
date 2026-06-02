import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ButtonConfig } from "@/consts";
import ButtonFormSlider from "@/ButtonForm/ButtonFormSlider";
import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
} from "@/components/ui/color-picker";
import { updateButtonInList } from "@/utils";

interface DesignConfProps {
  selectedButton: ButtonConfig;
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const DesignConf = ({ selectedButton, setButtons }: DesignConfProps) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-gray-700/60 overflow-hidden">
      {/* Header toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-800/60 hover:bg-gray-800 transition-colors cursor-pointer"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
          Design
        </span>
        <ChevronDown
          className={`size-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Body */}
      {open && (
        <div className="px-4 pb-4 pt-3 space-y-4 bg-gray-900/40">
          <ButtonFormSlider
            property="cornerRadius"
            selectedButton={selectedButton}
            onUpdate={(e) =>
              updateButtonInList(setButtons, selectedButton.id, { cornerRadius: e.cornerRadius })
            }
          />

          {/* Color Picker */}
          <div className="space-y-2">
            <span className="text-gray-400 text-xs uppercase tracking-wider">Color</span>
            <ColorPicker
              key={selectedButton.id}
              value={selectedButton.color}
              onValueChange={(newColor) =>
                updateButtonInList(setButtons, selectedButton.id, { color: newColor })
              }
              inline
              defaultFormat="hex"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <ColorPickerSwatch className="size-8" />
                  <span className="font-medium text-sm">Selected Color</span>
                </div>
                <div className="flex flex-col gap-4 rounded-lg border border-gray-700 p-3">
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
      )}
    </div>
  );
};

export default DesignConf;

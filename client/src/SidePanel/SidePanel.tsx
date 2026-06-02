import React from "react";
import { Upload, Trash2 } from "lucide-react";
import { ButtonConfig } from "../consts";
import { Label } from "@/components/ui/label";

import ButtonFormSlider from "../ButtonForm/ButtonFormSlider";
import { updateButtonInList } from "@/utils"; // Import the utility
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
import { Input } from "@/components/ui/input";
import { handleUpdate } from "@/utils";
import TextConf from "./Sections/TextConf";
import DesignConf from "./Sections/DesignConf";
import PlacementConf from "./Sections/PlacementConf";
import ImageConf from "./Sections/ImageConf";
interface SidePanelProps {
  selectedButton: ButtonConfig | null;
  buttons: ButtonConfig[];
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const SidePanel = ({ selectedButton, setButtons, buttons }: SidePanelProps) => {
  if (!selectedButton) {
    return (
      <div className="flex-1 rounded-2xl bg-gray-900 p-6 text-gray-400 italic">
        Select a button to edit properties
      </div>
    );
  }

  // return (
  //   <div className="flex flex-1 flex-col gap-4 bg-gray-900 p-6 text-white shadow-xl h-full rounded-2xl">
  //     <DesignConf buttons={buttons} selectedButton={selectedButton} setButtons={setButtons} />
  //     <TextConf buttons={buttons} selectedButton={selectedButton} setButtons={setButtons} />
  //     <PlacementConf buttons={buttons} selectedButton={selectedButton} setButtons={setButtons} />
  //     <ImageConf buttons={buttons} selectedButton={selectedButton} setButtons={setButtons} />
  //   </div>
  // )

  return (
    <div className="flex-1 rounded-2xl bg-gray-900 p-6 text-white shadow-xl">
      <h2 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">
        Properties
      </h2>

      <div className="space-y-6">
        <div>
          <Label className="text-gray-400 text-xs uppercase tracking-wider">
            Label
          </Label>
          <Input
            value={selectedButton.label}
            onChange={(e) => handleUpdate(buttons, selectedButton.id, setButtons, { label: e.target.value }, true)}
            className="text-lg font-medium mt-2"
            type="text"
          />
        </div>

        {/* Text Position Sliders */}
        <ButtonFormSlider
          property="textX"
          selectedButton={selectedButton}
          onUpdate={(e) => updateButtonInList(setButtons, selectedButton.id, { textX: e.textX })}
          min={0}
          max={selectedButton.width - 10}
          step={1}
        />
        <ButtonFormSlider
          property="textY"
          selectedButton={selectedButton}
          onUpdate={(e) => updateButtonInList(setButtons, selectedButton.id, { textY: e.textY })}
          min={0}
          max={selectedButton.height - 10}
          step={1}
        />

        {/* Image/GIF Upload Section */}
        <div className="space-y-3">
          <Label className="text-gray-400 text-xs uppercase tracking-wider">
            Button Icon (PNG / GIF)
          </Label>
          {selectedButton.image ? (
            <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
              <div className="relative group size-12 rounded border border-gray-700 bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selectedButton.image}
                  alt="preview"
                  className="size-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 truncate">Current Icon</p>
                <p className="text-xs text-gray-500 font-mono">Base64 Source</p>
              </div>
              <button
                onClick={() => updateButtonInList(setButtons, selectedButton.id, { image: undefined })}
                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all active:scale-95 cursor-pointer"
                title="Remove image"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-700 hover:border-gray-500 rounded-xl cursor-pointer hover:bg-gray-800/30 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="size-6 text-gray-400 mb-2" />
                <p className="text-xs font-semibold text-gray-400">Click to upload</p>
                <p className="text-[10px] text-gray-500 mt-1">PNG or GIF up to 5MB</p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/png, image/gif"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      if (event.target?.result) {
                        updateButtonInList(setButtons, selectedButton.id, {
                          image: event.target.result as string,
                        });
                      }
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
          )}
        </div>

        {/* Use the shared Slider component */}
        <ButtonFormSlider
          property="cornerRadius"
          selectedButton={selectedButton}
          onUpdate={(e) => updateButtonInList(setButtons, selectedButton.id, { cornerRadius: e.cornerRadius })}
        />
        <ButtonFormSlider
          property="width"
          selectedButton={selectedButton}
          onUpdate={(e) => handleUpdate(buttons, selectedButton.id, setButtons, { width: e.width }, true)}
          max={320}
          min={10}
        />
        <ButtonFormSlider
          property="height"
          selectedButton={selectedButton}
          onUpdate={(e) => handleUpdate(buttons, selectedButton.id, setButtons, { height: e.height }, true)}
          max={240}
          min={10}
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

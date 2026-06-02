import React, { useState } from "react";
import { ChevronDown, Upload, Trash2 } from "lucide-react";
import { ButtonConfig } from "@/consts";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import ButtonFormSlider from "@/ButtonForm/ButtonFormSlider";
import { handleUpdate, updateButtonInList } from "@/utils";

interface TextConfProps {
  selectedButton: ButtonConfig;
  buttons: ButtonConfig[];
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const TextConf = ({ selectedButton, buttons, setButtons }: TextConfProps) => {
  const [open, setOpen] = useState(true);

  const handleFontUpload = (file: File) => {
    const fontName = file.name.replace(/\.[^/.]+$/, ""); // strip extension
    const url = URL.createObjectURL(file);
    const fontFace = new FontFace(fontName, `url(${url})`);
    fontFace.load().then((loaded) => {
      document.fonts.add(loaded);
      updateButtonInList(setButtons, selectedButton.id, { fontFamily: fontName });
    });
  };

  return (
    <div className="rounded-xl border border-gray-700/60 overflow-hidden">
      {/* Header toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-800/60 hover:bg-gray-800 transition-colors cursor-pointer"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
          Text
        </span>
        <ChevronDown
          className={`size-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Body */}
      {open && (
        <div className="px-4 pb-4 pt-3 space-y-4 bg-gray-900/40">
          {/* Label */}
          <div className="space-y-2">
            <Label className="text-gray-400 text-xs uppercase tracking-wider">Label</Label>
            <Input
              value={selectedButton.label}
              onChange={(e) =>
                handleUpdate(buttons, selectedButton.id, setButtons, { label: e.target.value }, true)
              }
              className="text-sm font-medium"
              type="text"
            />
          </div>

          {/* Font size */}
          <ButtonFormSlider
            property="fontSize"
            selectedButton={selectedButton}
            onUpdate={(e) =>
              updateButtonInList(setButtons, selectedButton.id, { fontSize: e.fontSize })
            }
            min={6}
            max={72}
            step={1}
          />

          {/* Text X / Y */}
          <ButtonFormSlider
            property="textX"
            selectedButton={selectedButton}
            onUpdate={(e) =>
              updateButtonInList(setButtons, selectedButton.id, { textX: e.textX })
            }
            min={0}
            max={selectedButton.width - 10}
            step={1}
          />
          <ButtonFormSlider
            property="textY"
            selectedButton={selectedButton}
            onUpdate={(e) =>
              updateButtonInList(setButtons, selectedButton.id, { textY: e.textY })
            }
            min={0}
            max={selectedButton.height - 10}
            step={1}
          />

          {/* Font upload */}
          <div className="space-y-2">
            <Label className="text-gray-400 text-xs uppercase tracking-wider">Font</Label>
            {selectedButton.fontFamily ? (
              <div className="flex items-center gap-3 bg-gray-800/50 px-3 py-2 rounded-lg border border-gray-700/50">
                <span
                  className="flex-1 text-sm truncate"
                  style={{ fontFamily: selectedButton.fontFamily }}
                >
                  {selectedButton.fontFamily}
                </span>
                <button
                  onClick={() =>
                    updateButtonInList(setButtons, selectedButton.id, { fontFamily: undefined })
                  }
                  className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all active:scale-95 cursor-pointer"
                  title="Remove font"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex items-center gap-3 w-full px-3 py-2.5 border border-dashed border-gray-700 hover:border-gray-500 rounded-xl cursor-pointer hover:bg-gray-800/30 transition-all">
                <Upload className="size-4 text-gray-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-gray-400">Upload font</p>
                  <p className="text-[10px] text-gray-500">.ttf or .otf</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept=".ttf,.otf,.woff,.woff2"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFontUpload(file);
                  }}
                />
              </label>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TextConf;

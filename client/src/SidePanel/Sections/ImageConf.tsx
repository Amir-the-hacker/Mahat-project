import React from "react";
import { Upload, Trash2 } from "lucide-react";
import { ButtonConfig } from "@/consts";
import { Label } from "@/components/ui/label";
import { updateButtonInList } from "@/utils";

interface ImageConfProps {
  selectedButton: ButtonConfig;
  setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>;
}

const ImageConf = ({ selectedButton, setButtons }: ImageConfProps) => {
  return (
    <div className="space-y-2">
      <Label className="text-gray-400 text-xs uppercase tracking-wider">
        Button Icon (PNG / GIF)
      </Label>
      {selectedButton.image ? (
        <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
          <div className="size-12 rounded border border-gray-700 bg-black flex items-center justify-center overflow-hidden shrink-0">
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
            onClick={() =>
              updateButtonInList(setButtons, selectedButton.id, { image: undefined })
            }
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
  );
};

export default ImageConf;

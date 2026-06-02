import { ButtonConfig, GRID_SIZE } from "@/consts";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface ButtonFormSliderProps {
  selectedButton: ButtonConfig;
  property: keyof ButtonConfig;
  onUpdate: (updates: Partial<ButtonConfig>) => void; // Generic update handler
  min?: number;
  max?: number;
  step?: number;
}

const ButtonFormSlider = ({
  selectedButton,
  property,
  onUpdate,
  min = 0,
  max = 100,
  step = GRID_SIZE,
}: ButtonFormSliderProps) => {
  const currentValue = (selectedButton[property] as number) ?? 0;

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <Label
          htmlFor={property}
          className="text-gray-400 text-xs uppercase tracking-wider"
        >
          {property}
        </Label>
        <span className="text-sm font-mono bg-gray-800 px-2 py-1 rounded">
          {currentValue}px
        </span>
      </div>
      <Slider
        id={property}
        min={min}
        max={max}
        step={step}
        value={[currentValue]}
        onValueChange={(values) => {
          onUpdate({ [property]: values[0] });
        }}
        className="cursor-pointer"
      />
    </div>
  );
};

export default ButtonFormSlider;

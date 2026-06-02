import React, { Dispatch, useState, useEffect, useRef } from "react";
import { Stage, Layer, Rect, Line, Group, Text } from "react-konva";
import Konva from "konva";
import { ButtonConfig, SCREEN_HEIGHT, SCREEN_WIDTH, GRID_SIZE } from "@/consts";

const randomColor = () =>
  `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;

interface ScreenDesignerProps {
  buttons: ButtonConfig[];
  setButtons: Dispatch<React.SetStateAction<ButtonConfig[] | null>>;
  setSelectedButtonId: Dispatch<React.SetStateAction<string | null>>;
}

const ScreenDesigner = ({
  buttons,
  setButtons,
  setSelectedButtonId,
}: ScreenDesignerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);

  // Responsive scaling logic
  useEffect(() => {
    if (!containerRef.current) return;

    const updateScale = () => {
      if (containerRef.current) {
        // p-4 is 16px, so 32px total horizontal padding
        const containerWidth = containerRef.current.offsetWidth - 100;
        setScale(containerWidth / SCREEN_WIDTH);
      }
    };

    const resizeObserver = new ResizeObserver(() => updateScale());
    resizeObserver.observe(containerRef.current);
    updateScale();

    return () => resizeObserver.disconnect();
  }, []);

  const snapToGrid = (val: number) => Math.round(val / GRID_SIZE) * GRID_SIZE;

  const renderGrid = () => {
    const lines = [];
    for (let i = 0; i <= SCREEN_WIDTH / GRID_SIZE; i++) {
      lines.push(
        <Line
          key={`v-${i}`}
          points={[i * GRID_SIZE, 0, i * GRID_SIZE, SCREEN_HEIGHT]}
          stroke="#2c3e50"
          strokeWidth={0.5 / scale}
          listening={false}
        />,
      );
    }
    for (let j = 0; j <= SCREEN_HEIGHT / GRID_SIZE; j++) {
      lines.push(
        <Line
          key={`h-${j}`}
          points={[0, j * GRID_SIZE, SCREEN_WIDTH, j * GRID_SIZE]}
          stroke="#2c3e50"
          strokeWidth={0.5 / scale}
          listening={false}
        />,
      );
    }
    return lines;
  };

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>, id: string) => {
    const newButtons = buttons.map((btn) => {
      const newX = Math.max(
        0,
        Math.min(e.target.x(), SCREEN_WIDTH - btn.width),
      );
      const newY = Math.max(
        0,
        Math.min(e.target.y(), SCREEN_HEIGHT - btn.height),
      );

      if (btn.id === id) {
        return { ...btn, x: snapToGrid(newX), y: snapToGrid(newY) };
      }
      return btn;
    });
    setButtons(newButtons);
  };

  return (
    <div
      ref={containerRef}
      className="mx-auto w-4/5 rounded-2xl bg-gray-900 p-4"
    >
      {/* Container for the Stage with Tailwind borders */}
      <div className="mx-auto block w-fit overflow-hidden border-2 border-gray-600">
        <div className="border-4 border-amber-400">
          <Stage
            width={SCREEN_WIDTH * scale}
            height={SCREEN_HEIGHT * scale}
            scaleX={scale}
            scaleY={scale}
            className="bg-black"
          >
            <Layer>
              {renderGrid()}
              {buttons.map((button) => (
                <Group
                  key={button.id}
                  x={button.x}
                  y={button.y}
                  draggable
                  onDragEnd={(e) => handleDragEnd(e, button.id)}
                  onClick={() => {
                    console.log("ayo");
                    setSelectedButtonId(button.id);
                  }}
                >
                  <Rect
                    width={button.width}
                    height={button.height}
                    fill={button.color}
                    stroke="#fff"
                    strokeWidth={1 / scale}
                    // Use the property from state, default to 0 if undefined
                    cornerRadius={button.cornerRadius ?? 0}
                  />
                  <Text
                    width={button.width}
                    text={button.label}
                    fill="white"
                    fontSize={10}
                    padding={5}
                    wrap="word"
                    align="center"
                    listening={false}
                  />
                </Group>
              ))}
            </Layer>
          </Stage>
        </div>
      </div>

      {/* Controls Section */}
      <div className="mt-4 flex justify-center">
        <button
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white shadow-lg transition-all hover:bg-blue-500 active:scale-95"
          onClick={() => {
            const newButtonId = `btn-${buttons.length + 1}`;
            const newButtonName = `new button ${buttons.length + 1}`;
            setButtons([
              ...buttons,
              {
                id: newButtonId,
                x: 0,
                y: 0,
                width: 5 * GRID_SIZE,
                height: 5 * GRID_SIZE,
                color: randomColor(),
                label: newButtonName,
                cornerRadius: 4,
              },
            ]);
            setSelectedButtonId(newButtonId);
          }}
        >
          Add Button
        </button>
      </div>
    </div>
  );
};

export default ScreenDesigner;

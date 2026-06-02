import React, { Dispatch, useState, useEffect, useRef } from "react";
import { Stage, Layer, Rect, Line, Group, Text, Image as KonvaImage } from "react-konva";
import Konva from "konva";
import { toast } from "sonner";
import { ButtonConfig, SCREEN_HEIGHT, SCREEN_WIDTH, GRID_SIZE } from "@/consts";
import { handleUpdate, isButtonPlacementCollide, findValidPosition } from "@/utils";

const randomColor = () =>
  `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;

const ButtonImage = ({ url, width, height }: { url: string; width: number; height: number }) => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!url) {
      setImage(null);
      return;
    }
    const img = new window.Image();
    img.src = url;
    img.onload = () => setImage(img);
  }, [url]);

  if (!image) return null;

  const size = Math.min(width, height) * 0.5;
  const x = (width - size) / 2;
  const y = (height - size) / 2 - 4;

  return (
    <KonvaImage
      image={image}
      x={x}
      y={y}
      width={size}
      height={size}
      listening={false}
    />
  );
};


interface ScreenDesignerProps {
  buttons: ButtonConfig[];
  setButtons: Dispatch<React.SetStateAction<ButtonConfig[]>>;
  selectedButtonId: string | null;
  setSelectedButtonId: Dispatch<React.SetStateAction<string | null>>;
}

const ScreenDesigner = ({
  buttons,
  setButtons,
  selectedButtonId,
  setSelectedButtonId,
}: ScreenDesignerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);

  // Responsive scaling logic
  useEffect(() => {
    if (!containerRef.current) return;

    const updateScale = () => {
      if (containerRef.current) {
        // Max width: 2/3 of the browser width
        const maxWidth = window.innerWidth * (2 / 3);
        // Max height: 4/5 of the browser height
        const maxHeight = window.innerHeight * (2 / 3);

        // Calculate scale to fit width and height respectively
        const scaleWidth = (maxWidth - 100) / SCREEN_WIDTH;
        const scaleHeight = maxHeight / SCREEN_HEIGHT;

        // Take the smaller scale to ensure it fits both constraints and maintains aspect ratio
        setScale(Math.min(scaleWidth, scaleHeight));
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

    setSelectedButtonId(id);

    const button = buttons.find((b) => b.id === id);
    if (!button) return;

    const newX = snapToGrid(Math.max(
      0,
      Math.min(e.target.x(), SCREEN_WIDTH - button.width)),
    );
    const newY = snapToGrid(Math.max(
      0,
      Math.min(e.target.y(), SCREEN_HEIGHT - button.height)),
    );

    // Check if the new position would overlap with another button
    const isValid = isButtonPlacementCollide(buttons, id, { x: newX, y: newY });

    if (!isValid) {
      // Reset the Konva node back to the original position from React state
      e.target.x(button.x);
      e.target.y(button.y);
      return;
    }

    e.target.x(newX);
    e.target.y(newY);

    handleUpdate(buttons, id, setButtons, { x: newX, y: newY }, false);
  };

  return (
    <div
      ref={containerRef}
      className="
      rounded-2xl bg-gray-900 p-6"
    >
      {/* Container for the Stage with Tailwind borders */}
      <div className="block w-fit overflow-hidden border-2 border-gray-600">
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
                  {button.image && (
                    <ButtonImage
                      url={button.image}
                      width={button.width}
                      height={button.height}
                    />
                  )}
                  <Text
                    x={button.textX ?? 0}
                    y={button.textY ?? 0}
                    width={button.width - (button.textX ?? 0)}
                    height={button.height - (button.textY ?? 0)}
                    text={button.label}
                    fill="white"
                    fontSize={10}
                    padding={4}
                    wrap="word"
                    align="left"
                    listening={false}
                  />
                </Group>
              ))}
            </Layer>
          </Stage>
        </div>
      </div>

      {/* Controls Section */}
      <div className="mt-4 flex justify-center gap-3">
        <button
          className="rounded-lg bg-red-600 px-6 py-2 font-medium text-white shadow-lg transition-all hover:bg-red-500 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          onClick={() => {
            if (selectedButtonId) {
              setButtons(buttons.filter((b) => b.id !== selectedButtonId));
              setSelectedButtonId(null);
            }
          }}
          disabled={!selectedButtonId}
        >
          Remove Button
        </button>
        <button
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white shadow-lg transition-all hover:bg-blue-500 active:scale-95"
          onClick={() => {
            const newWidth = 5 * GRID_SIZE;
            const newHeight = 5 * GRID_SIZE;
            const position = findValidPosition(buttons, newWidth, newHeight);

            if (!position) {
              toast.error("No space available", {
                description: "The screen is full. Remove or resize existing buttons to make room.",
              });
              return;
            }

            const newButtonId = `btn-${buttons.length + 1}`;
            const newButtonName = `new button ${buttons.length + 1}`;
            setButtons([
              ...buttons,
              {
                id: newButtonId,
                x: position.x,
                y: position.y,
                width: newWidth,
                height: newHeight,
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


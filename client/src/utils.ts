import { ButtonConfig, GRID_SIZE, SCREEN_HEIGHT, SCREEN_WIDTH } from "@/consts";

export const isButtonPlacementCollide = (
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
        x: Number(updates.x ?? currentButton.x),
        y: Number(updates.y ?? currentButton.y),
        label: String(updates.label ?? currentButton.label),
    };

    const nextEndX = nextButton.x + nextButton.width;
    const nextEndY = nextButton.y + nextButton.height;

    if (nextEndX > SCREEN_WIDTH) {
        return false;
    }
    if (nextEndY > SCREEN_HEIGHT) {
        return false;
    }
    if (nextButton.x < 0) {
        return false;
    }
    if (nextButton.y < 0) {
        return false;
    }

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

/**
 * For a given dimension (width or height), find the maximum valid value
 * by clamping to screen bounds and other buttons' edges.
 * Returns the value snapped to GRID_SIZE.
 */
const findMaxValidDimension = (
    buttons: ButtonConfig[],
    buttonId: string,
    dimension: "width" | "height",
    requestedValue: number,
): number => {
    const currentButton = buttons.find((b) => b.id === buttonId);
    if (!currentButton) return requestedValue;

    const pos = dimension === "width" ? currentButton.x : currentButton.y;
    const screenLimit = dimension === "width" ? SCREEN_WIDTH : SCREEN_HEIGHT;

    // Start with the screen boundary as the max
    let maxDim = screenLimit - pos;

    // Check each other button to see if it limits our dimension further
    for (const other of buttons) {
        if (other.id === buttonId) continue;

        if (dimension === "width") {
            // Only consider buttons that vertically overlap with ours
            const verticalOverlap =
                currentButton.y < other.y + other.height &&
                currentButton.y + currentButton.height > other.y;

            if (verticalOverlap && other.x > currentButton.x) {
                // This button is to our right and vertically overlapping
                maxDim = Math.min(maxDim, other.x - currentButton.x);
            }
        } else {
            // Only consider buttons that horizontally overlap with ours
            const horizontalOverlap =
                currentButton.x < other.x + other.width &&
                currentButton.x + currentButton.width > other.x;

            if (horizontalOverlap && other.y > currentButton.y) {
                // This button is below and horizontally overlapping
                maxDim = Math.min(maxDim, other.y - currentButton.y);
            }
        }
    }

    // Snap to grid
    maxDim = Math.floor(maxDim / GRID_SIZE) * GRID_SIZE;

    // Clamp the requested value: at least GRID_SIZE, at most maxDim
    return Math.max(GRID_SIZE, Math.min(requestedValue, maxDim));
};

// Centralized handler for this specific selected button
export const handleUpdate = (
    buttons: ButtonConfig[],
    selectedButtonId: string,
    setButtons: React.Dispatch<React.SetStateAction<ButtonConfig[]>>,
    updates: Partial<ButtonConfig>,
    checkValid?: boolean,
) => {
    if (checkValid) {
        // Check if the NEW state (updates) would be valid
        const isValid = isButtonPlacementCollide(
            buttons,
            selectedButtonId,
            updates,
        );

        // If it's going to collide, clamp width/height to max valid values
        if (!isValid) {
            const hasWidthUpdate = updates.width !== undefined;
            const hasHeightUpdate = updates.height !== undefined;

            // Only clamp for width/height changes; for other invalid updates just reject
            if (!hasWidthUpdate && !hasHeightUpdate) return;

            const clampedUpdates = { ...updates };

            if (hasWidthUpdate) {
                clampedUpdates.width = findMaxValidDimension(
                    buttons,
                    selectedButtonId,
                    "width",
                    updates.width!,
                );
            }
            if (hasHeightUpdate) {
                clampedUpdates.height = findMaxValidDimension(
                    buttons,
                    selectedButtonId,
                    "height",
                    updates.height!,
                );
            }

            // Verify the clamped update is actually valid before applying
            const clampedValid = isButtonPlacementCollide(
                buttons,
                selectedButtonId,
                clampedUpdates,
            );
            if (!clampedValid) return;

            updateButtonInList(setButtons, selectedButtonId, clampedUpdates);
            return;
        }
    }

    // Only update once!
    updateButtonInList(setButtons, selectedButtonId, updates);
};

/**
 * Scans the grid for a valid position to place a new button of the given size.
 * Returns { x, y } if found, or null if the screen is full.
 */
export const findValidPosition = (
    buttons: ButtonConfig[],
    width: number,
    height: number,
): { x: number; y: number } | null => {
    // Scan every grid-aligned position on the screen
    for (let y = 0; y <= SCREEN_HEIGHT - height; y += GRID_SIZE) {
        for (let x = 0; x <= SCREEN_WIDTH - width; x += GRID_SIZE) {
            const endX = x + width;
            const endY = y + height;

            const hasCollision = buttons.some((btn) => {
                const btnEndX = btn.x + btn.width;
                const btnEndY = btn.y + btn.height;

                return (
                    x < btnEndX &&
                    endX > btn.x &&
                    y < btnEndY &&
                    endY > btn.y
                );
            });

            if (!hasCollision) {
                return { x, y };
            }
        }
    }

    return null;
};

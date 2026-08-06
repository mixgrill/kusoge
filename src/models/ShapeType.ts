export const ShapeType = {
    AREA: 1,
    LINE: 2,
} as const;

export type ShapeType = typeof ShapeType[keyof typeof ShapeType];

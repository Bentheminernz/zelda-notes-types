export type Position = readonly [x: number, y: number, z: number];

export interface CircularRegion {
    center: Position;
    radius: number;
}

export interface SphereRegionArea extends CircularRegion {
    shape: "sphere";
}

export interface BoxRegionArea {
    shape: "box";
    center: Position;
    halfExtents: Position;
    rotationY: number;
}

export interface CylinderRegionArea {
    shape: "cylinder";
    center: Position;
    radius: number;
    halfHeight: number;
}

export interface CapsuleRegionArea {
    shape: "capsule";
    center: Position;
    radius: number;
    halfHeight: number;
}

export type RegionArea = SphereRegionArea | BoxRegionArea | CylinderRegionArea | CapsuleRegionArea;

export function sphere(center: Position, radius: number): SphereRegionArea {
    return { shape: "sphere", center, radius };
}

export function box(center: Position, halfExtents: Position, rotationY: number): BoxRegionArea {
    return { shape: "box", center, halfExtents, rotationY };
}

export function cylinder(center: Position, radius: number, halfHeight: number): CylinderRegionArea {
    return { shape: "cylinder", center, radius, halfHeight };
}

export function capsule(center: Position, radius: number, halfHeight: number): CapsuleRegionArea {
    return { shape: "capsule", center, radius, halfHeight };
}

/** Checks a position against one 3D region volume. */
export function isWithinRegionArea(position: Position, area: RegionArea): boolean {
    const deltaX = position[0] - area.center[0];
    const deltaY = position[1] - area.center[1];
    const deltaZ = position[2] - area.center[2];

    if (area.shape === "sphere") {
        return deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ <= area.radius * area.radius;
    }

    if (area.shape === "box") {
        const cosine = Math.cos(area.rotationY);
        const sine = Math.sin(area.rotationY);
        const localX = cosine * deltaX - sine * deltaZ;
        const localZ = sine * deltaX + cosine * deltaZ;
        return Math.abs(localX) <= area.halfExtents[0]
            && Math.abs(deltaY) <= area.halfExtents[1]
            && Math.abs(localZ) <= area.halfExtents[2];
    }

    if (area.shape === "cylinder") {
        return deltaX * deltaX + deltaZ * deltaZ <= area.radius * area.radius
            && Math.abs(deltaY) <= area.halfHeight;
    }

    const nearestY = Math.max(-area.halfHeight, Math.min(deltaY, area.halfHeight));
    const distanceFromSegmentY = deltaY - nearestY;
    return deltaX * deltaX + distanceFromSegmentY * distanceFromSegmentY + deltaZ * deltaZ
        <= area.radius * area.radius;
}

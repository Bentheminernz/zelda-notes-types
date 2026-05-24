import { PathSegment, ZeldaNotesDeploymentAction, ZeldaNotesDeploymentRoute } from "./types";

type CompiledSegment = string | { param: string; value: string | number };

/**
 * Compiles a flat array of route segments into Next.js's native nested layout array structure.
 */
function compileNextStateTree(segments: CompiledSegment[]): string {
    // Build the tree from the deepest node up (inside-out)
    let currentChildren: any = ["__PAGE__", {}, null, null];

    // Loop backwards through the path segments to nest them properly
    for (let i = segments.length - 1; i >= 0; i--) {
        const seg = segments[i];
        
        if (typeof seg === 'object') {
            // Dynamic parameter node format: [["key", "value", "d"], { children }, null, null]
            currentChildren = [
                [seg.param, String(seg.value), "d"],
                { children: currentChildren },
                null,
                null
            ];
        } else {
            // Standard static segment node format: ["segmentName", { children }, null, null, true]
            currentChildren = [
                seg,
                { children: currentChildren },
                null,
                null,
                true
            ];
        }
    }

    // Next.js trees always wrap the root layout at the top level
    const fullTree = ["", { children: currentChildren }, null, null, true];
    
    return encodeURIComponent(JSON.stringify(fullTree));
}

/**
 * Higher-order helper to construct a route layout context (RSC / Page requests)
 */
export function createRoute(segments: PathSegment[]): ZeldaNotesDeploymentRoute {
    return {
        stateTree: (params) => {
            const resolved = segments.map(seg => {
                if (typeof seg === 'object') {
                    // Pull the value from params using the key, or fall back to the placeholder text
                    const value = params?.[seg.param] ?? seg.placeholder;
                    return { param: seg.param, value };
                }
                return seg;
            });
            return compileNextStateTree(resolved);
        }
    };
}

/**
 * Higher-order helper to construct an action configuration (Mutations with action hashes)
 */
export function createAction(actionId: string, segments: PathSegment[]): ZeldaNotesDeploymentAction {
    return {
        action: actionId,
        // Reuses the exact same resolution engine via createRoute
        stateTree: createRoute(segments).stateTree
    };
}
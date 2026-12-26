import { LATEST_DEPLOYMENT_ID, ZELDA_NOTES_DEPLOYMENTS, WEBSERVICE_BASE_URL } from "./deployments";
import {
    PathSegment,
    ZeldaNotesDeployment,
    ZeldaNotesDeploymentAction,
    ZeldaNotesDeploymentRoute,
    ZeldaNotesPorterSessionAction,
} from "./types";

type CompiledSegment = string | { param: string; value: string | number };

function compileNextStateTree(segments: CompiledSegment[]): string {
    let currentChildren: any = ["__PAGE__", {}, null, null];

    for (let i = segments.length - 1; i >= 0; i--) {
        const seg = segments[i];

        if (typeof seg === 'object') {
            currentChildren = [
                [seg.param, String(seg.value), "d"],
                { children: currentChildren },
                null,
                null
            ];
        } else {
            currentChildren = [
                seg,
                { children: currentChildren },
                null,
                null,
                true
            ];
        }
    }

    const fullTree = ["", { children: currentChildren }, null, null, true];

    return encodeURIComponent(JSON.stringify(fullTree));
}

/** Helper to construct a route state tree function from an array of path segments, which can include dynamic parameters.
 * @param segments An array of path segments, where each segment is either a string or an object with a `param` name and a `placeholder` value for dynamic segments.
 * @returns A ZeldaNotesDeploymentRoute with a stateTree function that generates the correct Next.js state tree string when given parameter values.
 */
export function createRoute(
    segments: PathSegment[],
    apiSegments?: PathSegment[]
): ZeldaNotesDeploymentRoute {
    return {
        stateTree: (params) => {
            const resolved = segments.map(seg => {
                if (typeof seg === 'object') {
                    const value = params?.[seg.param] ?? seg.placeholder;
                    return { param: seg.param, value };
                }
                return seg;
            });
            return compileNextStateTree(resolved);
        },
        buildUrl: (params, includeBaseURL = false) => {
            const parts = (apiSegments ?? segments).map(seg => {
                if (typeof seg === 'object') {
                    const value = params?.[seg.param] ?? seg.placeholder;
                    return value;
                }
                return seg;
            });
            const url = `${WEBSERVICE_BASE_URL}/${parts.join("/")}`;
            return includeBaseURL ? url : url.replace(WEBSERVICE_BASE_URL, "");
        }
    };
}

/** Helper to construct a ZeldaNotesDeploymentAction from an action ID and an array of path segments.
 * @param actionId The unique identifier for the action, as defined in the Zelda Notes deployment.
 * @param segments An array of path segments for the action's route, which can include dynamic parameters.
 * @returns A ZeldaNotesDeploymentAction with the specified action ID and a stateTree function generated from the segments.
 */
export function createAction(actionId: string, segments: PathSegment[]): ZeldaNotesDeploymentAction {
    return {
        action: actionId,
        stateTree: createRoute(segments).stateTree,
        buildUrl: createRoute(segments).buildUrl
    };
}

/** Creates an action shared by the BotW and TotK complete-guide routes. */
export function createPorterSessionAction(actionId: string): ZeldaNotesPorterSessionAction {
    const getRoute = (gameId: '0' | '1' | '2') => {
        const game = gameId === '0' ? 'botw' : gameId === '1' ? 'totk' : 'oot';
        return createRoute([game, 'complete-guide']);
    };

    return {
        action: actionId,
        stateTree: (gameId) => getRoute(gameId).stateTree(),
        buildUrl: (gameId, includeBaseURL = false) => getRoute(gameId).buildUrl(undefined, includeBaseURL),
    };
}

/** Retrieve a deployment by its unique ID. Returns null if not found.
 * @param deploymentId The unique identifier of the deployment to retrieve.
 * @returns The ZeldaNotesDeployment object if found, or null if no deployment with the given ID exists.
 */
export function getDeploymentById(deploymentId: string): ZeldaNotesDeployment | null {
    return ZELDA_NOTES_DEPLOYMENTS[deploymentId] || null;
}

/** Retrieve the latest deployment based on the predefined LATEST_DEPLOYMENT_ID. Throws an error if the latest deployment is not found.
 * @returns The ZeldaNotesDeployment object for the latest deployment.
 * @throws Error if the latest deployment with the specified ID is not found in the deployments record.
 */
export function getLatestDeployment(): ZeldaNotesDeployment {
    const deployment = getDeploymentById(LATEST_DEPLOYMENT_ID);
    if (!deployment) {
        throw new Error(`Latest deployment with ID ${LATEST_DEPLOYMENT_ID} not found.`);
    }
    return deployment;
}

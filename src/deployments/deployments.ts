import { ZeldaNotesDeployment } from "./types";
import { createAction, createRoute } from "./utils";

/** As of 2025-05-24 */
export const LATEST_DEPLOYMENT_ID = "72978481aab8f03268925558c47b325382da17a2";

export function getDeploymentById(deploymentId: string): ZeldaNotesDeployment | null {
    return ZELDA_NOTES_DEPLOYMENTS[deploymentId] || null;
}

export function getLatestDeployment(): ZeldaNotesDeployment {
    const deployment = getDeploymentById(LATEST_DEPLOYMENT_ID);
    if (!deployment) {
        throw new Error(`Latest deployment with ID ${LATEST_DEPLOYMENT_ID} not found.`);
    }
    return deployment;
}

export const ZELDA_NOTES_DEPLOYMENTS: Record<string, ZeldaNotesDeployment> = {
    "72978481aab8f03268925558c47b325382da17a2": {
        deploymentId: "72978481aab8f03268925558c47b325382da17a2",
        routes: {
            getTotkAmiibo: createRoute(["totk", "amiibo"])
        },
        actions: {
            getTotkAmiiboDetail: createAction(
                "6066b5d360aec3ac8795813b8733eae25fe4ec08d2", 
                ["totk", "amiibo", { param: "id", placeholder: "DYNAMIC_ID" }]
            )
        }
    }
};
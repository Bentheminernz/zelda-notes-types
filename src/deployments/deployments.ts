import { ZeldaNotesDeployment } from "./types";
import { createAction, createRoute } from "./utils";

/** As of 2026-05-24 */
export const LATEST_DEPLOYMENT_ID = "72978481aab8f03268925558c47b325382da17a2";

/** A record of all known Zelda Notes deployments, dated from 2026-05-24 onwards. */
export const ZELDA_NOTES_DEPLOYMENTS: Record<string, ZeldaNotesDeployment> = {
    "72978481aab8f03268925558c47b325382da17a2": {
        deploymentId: "72978481aab8f03268925558c47b325382da17a2",
        routes: {
            getTotkAmiibo: createRoute(["totk"]),
            getTotkAchievementDetail: createRoute([
                "totk",
                "profile",
                "achievement",
                { param: "achievementId", placeholder: "DYNAMIC_ACHIEVEMENT_ID" }
            ]),
            getTotkPlayReport: createRoute(["totk", "play-report"]),
            getTotkSchemaStones: createRoute(["totk"])
        },
        actions: {
            getTotkAmiiboDetail: createAction(
                "6066b5d360aec3ac8795813b8733eae25fe4ec08d2", 
                ["totk", "amiibo", { param: "id", placeholder: "DYNAMIC_ID" }]
            ),
            sendTotkSchemaStoneToConsole: createAction(
                "40da0e5e657474f67acf66e54a644abb27bc411a2b",
                ["totk", "schema-stones", "my", { param: "id", placeholder: "DYNAMIC_ID" }]
            )
        }
    }
};
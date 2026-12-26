import { ZeldaNotesDeployment } from "./types";
import { createAction, createPorterSessionAction, createRoute } from "./utils";

/** As of 2026-08-03 */
export const LATEST_DEPLOYMENT_ID = "7a585a9634cb6548b3c453939fc761e6b728d317";

export const WEBSERVICE_BASE_URL = "https://api.lp1.87abc152.srv.nintendo.net";

// removed all previous ones since I'm still adding routes and actions, and i cant retrospectively add them
export const ZELDA_NOTES_DEPLOYMENTS: Record<string, ZeldaNotesDeployment> = {
  "7a585a9634cb6548b3c453939fc761e6b728d317": {
    deploymentId: "7a585a9634cb6548b3c453939fc761e6b728d317",
    deploymentDate: "2026-11-04T06:20:34Z",
    routes: {
      getTotkAmiibo: createRoute(["totk"], ["totk", "amiibo"]),
      getTotkAchievementDetail: createRoute([
        "totk",
        "profile",
        "achievement",
        { param: "achievementId", placeholder: "DYNAMIC_ACHIEVEMENT_ID" }
      ]),
      getTotkPlayReport: createRoute(["totk", "play-report"]),
      getTotkSchemaStones: createRoute(["totk"], ["totk", "schema-stones", "my"]),
      getTotkItemExchangeBoxes: createRoute(["totk"], ["totk", "item-exchange", "boxes", "my"]),
      getTotkVoiceMemories: createRoute(["totk"], ["totk", "voice-memory"]),
      getTotkCompleteGuide: createRoute(["totk"], ["totk", "complete-guide"]),
      getBotwProfile: createRoute(["botw", "profile"]),
      getBotwCompleteGuide: createRoute(["botw"], ["botw", "complete-guide"])
    },
    actions: {
      getTotkAmiiboDetail: createAction(
        "6066b5d360aec3ac8795813b8733eae25fe4ec08d2",
        ["totk", "amiibo", { param: "id", placeholder: "DYNAMIC_ID" }]
      ),
      sendTotkSchemaStoneToConsole: createAction(
        "40da0e5e657474f67acf66e54a644abb27bc411a2b",
        ["totk", "schema-stones", "my", { param: "id", placeholder: "DYNAMIC_ID" }]
      ),
      favouriteTotkSchemaStone: createAction(
        "403395f6beecdcd64f875f062d85bc3bcf8fda828a",
        ["totk", "schema-stones", "my"]
      ),
      createPorterSession: createPorterSessionAction(
        "70133dd2eb7d5126fda8aa9c8ff56d5a0376deadba"
      ),
      acknowledgePorterSession: createPorterSessionAction(
        "400d043452ef637b91e45e5861062b9677aa6fbf22"
      ),
      endPorterSession: createPorterSessionAction(
        "70610b1c9c921932c897ffa511487e10eb0b1f06a2"
      ),
      ootUploadScreenShots: createAction(
        "uploadScreenShotsAction",
        ["oot", "album", "import"]
      )
    }
  }
};

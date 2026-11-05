import { ZeldaNotesDeployment } from "./types";
import { createAction, createPorterSessionAction, createRoute } from "./utils";

/** As of 2026-08-03 */
export const LATEST_DEPLOYMENT_ID = "783666f6880ab3979bdc7b15f8ad24f544e472e5";

export const WEBSERVICE_BASE_URL = "https://api.lp1.87abc152.srv.nintendo.net";

/** A record of all known Zelda Notes deployments, dated from 2026-05-24 onwards. */
export const ZELDA_NOTES_DEPLOYMENTS: Record<string, ZeldaNotesDeployment> = {
  "00c5aa87895e5348d190329235eda31aeb725717": {
    deploymentId: "00c5aa87895e5348d190329235eda31aeb725717",
    deploymentDate: "2026-08-27T05:52:28Z",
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
      )
    }
  },
  "783666f6880ab3979bdc7b15f8ad24f544e472e5": {
    deploymentId: "783666f6880ab3979bdc7b15f8ad24f544e472e5",
    deploymentDate: "2026-08-03T05:47:24Z",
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
      )
      // Actions im unsure about
      // 604c7b3181c5e3d9a2957cc7c3b4107f4160cd5bc7 - /complete-guide - Something to do with a voice navigation
      // 780b495f4eed286a74f5233c201312ee8fe324aafd - /complete-guide - Something to do with voice memory
    }
  },
  "72978481aab8f03268925558c47b325382da17a2": {
    deploymentId: "72978481aab8f03268925558c47b325382da17a2",
    deploymentDate: "2026-05-20T01:12:13Z",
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
      // The 2 below are from 783666f6880ab3979bdc7b15f8ad24f544e472e5
      createPorterSession: createPorterSessionAction(
        "70133dd2eb7d5126fda8aa9c8ff56d5a0376deadba"
      ),
      acknowledgePorterSession: createPorterSessionAction(
        "400d043452ef637b91e45e5861062b9677aa6fbf22"
      ),
      endPorterSession: createPorterSessionAction(
        "70610b1c9c921932c897ffa511487e10eb0b1f06a2"
      )
    }
  }
};

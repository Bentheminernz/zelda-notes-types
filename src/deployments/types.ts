/** Represents a Zelda Notes deployment with its unique ID and associated routes and actions. */
export interface ZeldaNotesDeployment {
  deploymentId: string;
  deploymentDate: string;
  routes: {
    /** /totk/amiibo */
    getTotkAmiibo: ZeldaNotesDeploymentRoute;
    /** /totk/profile/achievement/{achievementId} */
    getTotkAchievementDetail: ZeldaNotesDeploymentRoute;
    /** /totk/play-report */
    getTotkPlayReport: ZeldaNotesDeploymentRoute;
    /** /totk/schema-stones/my */
    getTotkSchemaStones: ZeldaNotesDeploymentRoute;
    /** /totk/item-exchange/boxes/my */
    getTotkItemExchangeBoxes: ZeldaNotesDeploymentRoute;
    /** /totk/voice-memory */
    getTotkVoiceMemories: ZeldaNotesDeploymentRoute;
    /** /totk/complete-guide */
    getTotkCompleteGuide: ZeldaNotesDeploymentRoute;
    /** /botw/profile */
    getBotwProfile: ZeldaNotesDeploymentRoute;
    /** /botw/complete-guide */
    getBotwCompleteGuide: ZeldaNotesDeploymentRoute;
  },
  actions: {
    /** /totk/amiibo/{id} */
    getTotkAmiiboDetail: ZeldaNotesDeploymentAction;
    /** /totk/schema-stones/my/{id} */
    sendTotkSchemaStoneToConsole: ZeldaNotesDeploymentAction;
    /** /totk/schema-stones/my */
    favouriteTotkSchemaStone: ZeldaNotesDeploymentAction;
    /** /{game}/complete-guide */
    createPorterSession: ZeldaNotesPorterSessionAction;
    /** /{game}/complete-guide */
    acknowledgePorterSession: ZeldaNotesPorterSessionAction;
    /** /{game}/complete-guide */
    endPorterSession: ZeldaNotesPorterSessionAction;
    /** /totk/album/import */
    ootUploadScreenShots: ZeldaNotesDeploymentAction;
  }
}

/** Represents a route within a Zelda Notes deployment, with a function to generate its state tree. */
export interface ZeldaNotesDeploymentRoute {
    stateTree: (params?: Record<string, string | number>) => string;
    buildUrl: (params?: Record<string, string>, includeBaseURL?: boolean) => string;
}

/** A path segment can be a static string or a dynamic parameter with a placeholder value. */
export type PathSegment = string | { param: string; placeholder: string };

/** Represents an action within a Zelda Notes deployment, which includes an action ID and a function to generate its state tree. */
export interface ZeldaNotesDeploymentAction {
    action: string;
    stateTree: (params?: Record<string, string | number>) => string;
    buildUrl: (params?: Record<string, string>, includeBaseURL?: boolean) => string;
}

/** A shared porter-session action routed to BotW (`0`) or TotK (`1`). */
export interface ZeldaNotesPorterSessionAction {
    action: string;
    stateTree: (gameId: '0' | '1' | '2') => string;
    buildUrl: (gameId: '0' | '1' | '2', includeBaseURL?: boolean) => string;
}

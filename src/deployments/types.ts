export interface ZeldaNotesDeployment {
    deploymentId: string;
    routes: {
        /** /totk/amiibo */
        getTotkAmiibo: ZeldaNotesDeploymentRoute;
    },
    actions: {
        /** /totk/amiibo/{id} */
        getTotkAmiiboDetail: ZeldaNotesDeploymentAction;
    }
}

export interface ZeldaNotesDeploymentRoute {
    stateTree: (params?: Record<string, string | number>) => string;
}

export type PathSegment = string | { param: string; placeholder: string };

export interface ZeldaNotesDeploymentAction {
    action: string;
    stateTree: (params?: Record<string, string | number>) => string;
}
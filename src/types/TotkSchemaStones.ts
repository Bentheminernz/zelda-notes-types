interface TotkSchemaStone {
    schemaStoneId: string;
    isFavorite: boolean;
    createdAt: string;
    addedFrom: TotkSchemaStoneAddedFrom;
    language: string;
    designerName: string;
    nplnUserId: string;
}

// TODO: check this is all the fields
enum TotkSchemaStoneAddedFrom {
    Game = "game",
    Porter = "porter",
}

interface TotkSchemaStonesResponse {
    isSuccess: boolean;
    data: TotkSchemaStone[];
}

export type {
    TotkSchemaStone,
    TotkSchemaStoneAddedFrom,
    TotkSchemaStonesResponse,
};
export enum GameId {
  /** The Legend of Zelda: Breath of the Wild */
  botw = '0',
  /** The Legend of Zelda: Tears of the Kingdom */
  totk = '1',
  /** The Legend of Zelda: Ocarina of Time */
  oot = '2',
}

export type SerializedByteArray = Record<`${number}`, number>;

export interface MapSyncOpenMessage {
  messageType: 'open';
}

export interface MapSyncStartMessage {
  messageType: 'map_sync_start_ack';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: GameId;
  porterSessionId: string;
  gameSessionId: string;
}

export type TotkPlayerLevel = 'Ground' | 'Sky' | 'Underground';
export type TotkPlayerLayer = TotkPlayerLevel;

/** The Player Layer the **user** should see */
export type TotkVisiblePlayerLayer = 'Surface' | 'Sky' | 'Depths';

interface MapSyncPlayerInfoMessageBase {
  messageType: 'map_sync_player_info';
  messageRequestId: string;
  needsAck: true;
  timestamp: string;
  porterSessionId: string;
  gameSessionId: string;
  playerPos: [number, number, number];
  playerFront: [number, number, number];
}

export interface BotwMapSyncPlayerInfoMessage extends MapSyncPlayerInfoMessageBase {
  gameId: GameId.botw;
  playerLayer?: never;
}

export interface TotkMapSyncPlayerInfoMessage extends MapSyncPlayerInfoMessageBase {
  gameId: GameId.totk;
  playerLayer: TotkPlayerLayer;
}

export interface OotMapSyncPlayerInfoMessage extends MapSyncPlayerInfoMessageBase {
  gameId: GameId.oot,
  zoneId: string;
  stageId: string;
  playerLayer?: never;
  researchActorExists: string;
  isChild: boolean;
  isStopped: boolean;
  isIndoor: false;
}

export type MapSyncPlayerInfoMessage =
  | BotwMapSyncPlayerInfoMessage
  | TotkMapSyncPlayerInfoMessage
  | OotMapSyncPlayerInfoMessage;

interface MapSyncSaveDataFlagsMessageBase {
  messageType: 'update_save_data_flags';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  porterSessionId: string;
  gameSessionId: string;
  location: SerializedByteArray;
  hiddenKorok: SerializedByteArray;
  enemyLive: SerializedByteArray;
  enemyDefeated: SerializedByteArray;
  enemyDefeatedStrong: SerializedByteArray;
  challenge: SerializedByteArray;
  searchableFlag: SerializedByteArray;
  eventFlag: SerializedByteArray;
}

export interface BotwMapSyncSaveDataFlagsMessage extends MapSyncSaveDataFlagsMessageBase {
  gameId: GameId.botw,
  pictureMemory: SerializedByteArray;
}

export interface TotkMapSyncSaveDataFlagsMessage extends MapSyncSaveDataFlagsMessageBase {
  gameId: GameId.totk,
  korokCarry: SerializedByteArray;
  signboard: SerializedByteArray;
  cavemaster: SerializedByteArray;
  treasureBox: SerializedByteArray;
  blueprint: SerializedByteArray;
}

export type MapSyncSaveDataFlagsMessage =
  | BotwMapSyncSaveDataFlagsMessage
  | TotkMapSyncSaveDataFlagsMessage;

export type ConciergeTargetType =
  | 'Location'
  | 'Enemy'
  | 'EnemyDefeated'
  | 'EnemyDefeatedStrong'
  | 'VoiceMemory'
  | 'PictureMemory'
  | 'HiddenKorok'
  | 'Challenge'
  | 'Signboard'
  | 'Cavemaster'
  | 'TreasureBox'
  | 'Blueprint'
  | 'KorokCarry'
  | 'NoSaveDataFlag';

export interface ConciergeVoiceInfoMessage {
  messageType: 'concierge_voice_info';
  messageRequestId: string;
  needsAck: true;
  timestamp: string;
  gameId: GameId.botw | GameId.totk;
  porterSessionId: string;
  gameSessionId: string;
  targetType: ConciergeTargetType;
  targetId: number;
  voiceId: number;
  currentRelayPoint: string | null;
  currentRelayLayer: string | null;
}

export interface MemoryPlayMessage {
  messageType: 'memory_play';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: GameId.botw | GameId.totk;
  porterSessionId: string;
  gameSessionId: string;
  memoryId: number;
  memoryText: string;
}

export interface ConciergeCompleteMessage {
  messageType: 'concierge_complete';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: GameId.botw | GameId.totk;
  porterSessionId: string;
  gameSessionId: string;
  targetType: ConciergeTargetType;
  targetId: number;
}

export interface MemoryStopMessage {
  messageType: 'memory_stop';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: GameId.botw | GameId.totk;
  porterSessionId: string;
  gameSessionId: string;
}

export interface GossipResearchStoneMessage {
  messageType: 'gossip_research_stone_action';
  messageRequestId: string;
  needsAck: false; // check
  timestamp: string;
  gameId: GameId.oot;
  porterSessionId: string;
  gameSessionId: string;
  stoneId: string;
  actionId: string;
}

export type MapSyncMessage =
  | MapSyncOpenMessage
  | MapSyncStartMessage
  | MapSyncPlayerInfoMessage
  | MapSyncSaveDataFlagsMessage
  | ConciergeVoiceInfoMessage
  | MemoryPlayMessage
  | ConciergeCompleteMessage
  | MemoryStopMessage
  | GossipResearchStoneMessage;

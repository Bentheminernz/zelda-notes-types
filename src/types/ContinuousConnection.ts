enum GameId {
  /** The Legend of Zelda: Breath of the Wild */
  botw = '0',
  /** The Legend of Zelda: Tears of the Kingdom */
  totk = '1'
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
  gameId: '0';
  playerLayer?: never;
}

export interface TotkMapSyncPlayerInfoMessage extends MapSyncPlayerInfoMessageBase {
  gameId: '1';
  playerLayer: TotkPlayerLayer;
}

export type MapSyncPlayerInfoMessage =
  | BotwMapSyncPlayerInfoMessage
  | TotkMapSyncPlayerInfoMessage;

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
  gameId: '0';
  pictureMemory: SerializedByteArray;
}

export interface TotkMapSyncSaveDataFlagsMessage extends MapSyncSaveDataFlagsMessageBase {
  gameId: '1';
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
  gameId: '0' | '1';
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
  gameId: '0' | '1';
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
  gameId: '0' | '1';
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
  gameId: '0' | '1';
  porterSessionId: string;
  gameSessionId: string;
}

export type MapSyncMessage =
  | MapSyncOpenMessage
  | MapSyncStartMessage
  | MapSyncPlayerInfoMessage
  | MapSyncSaveDataFlagsMessage
  | ConciergeVoiceInfoMessage
  | MemoryPlayMessage
  | ConciergeCompleteMessage
  | MemoryStopMessage;

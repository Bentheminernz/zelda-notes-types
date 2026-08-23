export type SerializedByteArray = Record<`${number}`, number>;

export interface MapSyncOpenMessage {
  messageType: 'open';
}

export interface MapSyncStartMessage {
  messageType: 'map_sync_start_ack';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: string;
  porterSessionId: string;
  gameSessionId: string;
}

export interface MapSyncPlayerInfoMessage {
  messageType: 'map_sync_player_info';
  messageRequestId: string;
  needsAck: true;
  timestamp: string;
  gameId: string;
  porterSessionId: string;
  gameSessionId: string;
  playerPos: [number, number, number];
  playerFront: [number, number, number];
}

export interface MapSyncSaveDataFlagsMessage {
  messageType: 'update_save_data_flags';
  messageRequestId: string;
  needsAck: false;
  timestamp: string;
  gameId: string;
  porterSessionId: string;
  gameSessionId: string;

  pictureMemory: SerializedByteArray;
  location: SerializedByteArray;
  hiddenKorok: SerializedByteArray;
  enemyLive: SerializedByteArray;
  enemyDefeated: SerializedByteArray;
  enemyDefeatedStrong: SerializedByteArray;
  challenge: SerializedByteArray;
  searchableFlag: SerializedByteArray;
  eventFlag: SerializedByteArray;
}

export interface ConciergeVoiceInfoMessage {
  messageType: 'concierge_voice_info';
  messageRequestId: string;
  needsAck: true;
  timestamp: string;
  gameId: string;
  porterSessionId: string;
  gameSessionId: string;
  targetType: 'VoiceMemory';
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
  gameId: string;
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
  gameId: string;
  porterSessionId: string;
  gameSessionId: string;
  targetType: 'VoiceMemory';
  targetId: number;
}

export type MapSyncMessage =
  | MapSyncOpenMessage
  | MapSyncStartMessage
  | MapSyncPlayerInfoMessage
  | MapSyncSaveDataFlagsMessage
  | ConciergeVoiceInfoMessage
  | MemoryPlayMessage
  | ConciergeCompleteMessage;

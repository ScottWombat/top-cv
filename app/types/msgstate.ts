
export enum MsgState {
    Idle = "IDLE", Valid = "VALID", Invalid = "INVALID"
}

declare global {
  // Makes the type and value available globally
  var MsgState: typeof import('./msgstate').MsgState;
}

// Assign it to the global object at runtime
globalThis.MsgState = MsgState;

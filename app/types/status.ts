export enum Status {
  Pending ="PENDING",
  Active = "ACTIVE",
  Closed =  "CLOSED",
} 
declare global {
  // Makes the type and value available globally
  var Status: typeof import('./status').Status;
}

// Assign it to the global object at runtime
globalThis.Status = Status;




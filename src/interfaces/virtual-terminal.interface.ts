export interface CreateVirtualTerminalRequest {
  name: string;
  destinations: Array<{ target: string; name?: string; [key: string]: any }>;
  split_code?: string;
  metadata?: Record<string, any>;
}

export interface ListVirtualTerminalsRequest {
  perPage?: number;
  page?: number;
}

export interface UpdateVirtualTerminalRequest {
  name: string;
}

export interface AssignVirtualTerminalDestinationsRequest {
  destinations: Array<{ target: string; name?: string; [key: string]: any }>;
}

export interface UnassignVirtualTerminalDestinationsRequest {
  targets: Array<{ target: string; [key: string]: any }>;
}

export interface VirtualTerminalSplitCodeRequest {
  split_code: string;
}

export interface SendTerminalEventRequest {
  type: string;
  action: string;
  data: Record<string, any>;
}

export interface UpdateTerminalRequest {
  name?: string;
  address?: string;
}

export interface ListTerminalsRequest {
  next?: string;
  previous?: string;
  per_page?: number;
}

export interface TerminalDeviceRequest {
  serial_number: string;
}

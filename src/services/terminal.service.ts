import { BaseService, route } from '../base.service';
import {
  ListTerminalsRequest,
  PaystackModuleOptions,
  SendTerminalEventRequest,
  TerminalDeviceRequest,
  UpdateTerminalRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class TerminalService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async sendEvent(terminalId: string, data: SendTerminalEventRequest): Promise<PaystackResponse> {
    return this.post(route`/terminal/${terminalId}/event`, data);
  }

  async eventStatus(terminalId: string, eventId: string): Promise<PaystackResponse> {
    return this.get(route`/terminal/${terminalId}/event/${eventId}`);
  }

  async presence(terminalId: string): Promise<PaystackResponse> {
    return this.get(route`/terminal/${terminalId}/presence`);
  }

  async list(params?: ListTerminalsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/terminal', params);
  }

  async fetch(terminalId: string): Promise<PaystackResponse> {
    return this.get(route`/terminal/${terminalId}`);
  }

  async update(terminalId: string, data: UpdateTerminalRequest): Promise<PaystackResponse> {
    return this.put(route`/terminal/${terminalId}`, data);
  }

  async commissionDevice(data: TerminalDeviceRequest): Promise<PaystackResponse> {
    return this.post('/terminal/commission_device', data);
  }

  async decommissionDevice(data: TerminalDeviceRequest): Promise<PaystackResponse> {
    return this.post('/terminal/decommission_device', data);
  }
}

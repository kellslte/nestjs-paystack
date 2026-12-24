import { BaseService, route } from '../base.service';
import {
  AssignVirtualTerminalDestinationsRequest,
  CreateVirtualTerminalRequest,
  ListVirtualTerminalsRequest,
  PaystackModuleOptions,
  UnassignVirtualTerminalDestinationsRequest,
  UpdateVirtualTerminalRequest,
  VirtualTerminalSplitCodeRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class VirtualTerminalService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateVirtualTerminalRequest): Promise<PaystackResponse> {
    return this.post('/virtual_terminal', data);
  }

  async list(params?: ListVirtualTerminalsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/virtual_terminal', params);
  }

  async fetch(code: string): Promise<PaystackResponse> {
    return this.get(route`/virtual_terminal/${code}`);
  }

  async update(code: string, data: UpdateVirtualTerminalRequest): Promise<PaystackResponse> {
    return this.put(route`/virtual_terminal/${code}`, data);
  }

  async deactivate(code: string): Promise<PaystackResponse> {
    return this.put(route`/virtual_terminal/${code}/deactivate`);
  }

  async assignDestinations(
    code: string,
    data: AssignVirtualTerminalDestinationsRequest,
  ): Promise<PaystackResponse> {
    return this.post(route`/virtual_terminal/${code}/destination/assign`, data);
  }

  async unassignDestinations(
    code: string,
    data: UnassignVirtualTerminalDestinationsRequest,
  ): Promise<PaystackResponse> {
    return this.post(route`/virtual_terminal/${code}/destination/unassign`, data);
  }

  async addSplitCode(
    code: string,
    data: VirtualTerminalSplitCodeRequest,
  ): Promise<PaystackResponse> {
    return this.put(route`/virtual_terminal/${code}/split_code`, data);
  }

  async removeSplitCode(
    code: string,
    data: VirtualTerminalSplitCodeRequest,
  ): Promise<PaystackResponse> {
    return this.delete(route`/virtual_terminal/${code}/split_code`, data);
  }
}

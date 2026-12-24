import { BaseService, route } from '../base.service';
import {
  AddEvidenceRequest,
  AddEvidenceResponse,
  FetchDisputeResponse,
  ListDisputesRequest,
  ListDisputesResponse,
  PaystackModuleOptions,
  ResolveDisputeRequest,
  UpdateDisputeRequest,
  UpdateDisputeResponse,
} from '../interfaces';

export class DisputeService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async list(params?: ListDisputesRequest): Promise<ListDisputesResponse | any> {
    return this.get<ListDisputesResponse>('/dispute', params);
  }

  async export(params?: ListDisputesRequest): Promise<any> {
    return this.get('/dispute/export', params);
  }

  async fetch(id: number): Promise<FetchDisputeResponse | any> {
    return this.get<FetchDisputeResponse>(route`/dispute/${id}`);
  }

  async listByTransaction(transactionId: number): Promise<ListDisputesResponse | any> {
    return this.get<ListDisputesResponse>(route`/dispute/transaction/${transactionId}`);
  }

  async update(id: number, data: UpdateDisputeRequest): Promise<UpdateDisputeResponse | any> {
    return this.put<UpdateDisputeResponse>(route`/dispute/${id}`, data);
  }

  async getUploadUrl(id: number): Promise<any> {
    return this.get(route`/dispute/${id}/upload_url`);
  }

  async resolve(id: number, data: ResolveDisputeRequest): Promise<any> {
    return this.put(route`/dispute/${id}/resolve`, data);
  }

  async addEvidence(id: number, data: AddEvidenceRequest): Promise<AddEvidenceResponse | any> {
    return this.post<AddEvidenceResponse>(route`/dispute/${id}/evidence`, data);
  }
}

import { BaseService, route } from '../base.service';
import {
  CheckSlugAvailabilityResponse,
  CreatePageRequest,
  CreatePageResponse,
  FetchPageResponse,
  ListPagesRequest,
  ListPagesResponse,
  PaystackModuleOptions,
  UpdatePageRequest,
  UpdatePageResponse,
} from '../interfaces';

export class PageService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreatePageRequest): Promise<CreatePageResponse | any> {
    return this.post<CreatePageResponse>('/page', data);
  }

  async list(params?: ListPagesRequest): Promise<ListPagesResponse | any> {
    return this.get<ListPagesResponse>('/page', params);
  }

  async fetch(idOrSlug: string | number): Promise<FetchPageResponse | any> {
    return this.get<FetchPageResponse>(route`/page/${idOrSlug}`);
  }

  async update(
    idOrSlug: string | number,
    data: UpdatePageRequest,
  ): Promise<UpdatePageResponse | any> {
    return this.put<UpdatePageResponse>(route`/page/${idOrSlug}`, data);
  }

  async checkSlug(slug: string): Promise<CheckSlugAvailabilityResponse | any> {
    return this.get<CheckSlugAvailabilityResponse>(route`/page/check_slug_availability/${slug}`);
  }

  async addProducts(id: number, products: Array<number | string>): Promise<any> {
    return this.post(route`/page/${id}/product`, { products });
  }
}

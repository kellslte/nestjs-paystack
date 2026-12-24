export interface RegisterApplePayDomainRequest {
  domainName: string;
}

export interface ListApplePayDomainsRequest {
  use_cursor?: boolean;
  next?: string;
  previous?: string;
}

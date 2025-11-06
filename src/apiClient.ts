import { APIRequestContext, request } from '@playwright/test';

export class ApiClient {
  private contextPromise: Promise<APIRequestContext>;

  constructor(baseURL: string) {
    this.contextPromise = request.newContext({ baseURL });
  }

  async get(endpoint: string, headers?: any) {
    const context = await this.contextPromise;
    return context.get(endpoint, { headers });
  }

  async post(endpoint: string, data: any, headers?: any) {
    const context = await this.contextPromise;
    return context.post(endpoint, { data, headers });
  }

  async put(endpoint: string, data: any, headers?: any) {
    const context = await this.contextPromise;
    return context.put(endpoint, { data, headers });
  }

  async delete(endpoint: string, headers?: any) {
    const context = await this.contextPromise;
    return context.delete(endpoint, { headers });
  }
}

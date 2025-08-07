/**
 * HTTP TypeScript type definitions
 */

// HTTP client configuration
export interface ClientOptions {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  retries?: number;
  retryDelay?: number;
  validateStatus?: (status: number) => boolean;
}

export interface RequestConfig extends ClientOptions {
  method?: HttpMethod;
  url?: string;
  data?: any;
  params?: Record<string, any>;
  responseType?: ResponseType;
  signal?: AbortSignal;
}

// HTTP methods
export type HttpMethod = 
  | 'GET' 
  | 'POST' 
  | 'PUT' 
  | 'DELETE' 
  | 'PATCH' 
  | 'HEAD' 
  | 'OPTIONS';

export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer' | 'stream';

// Response types
export interface HttpResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  config: RequestConfig;
}

export interface HttpError extends Error {
  code?: string;
  status?: number;
  response?: HttpResponse;
  config?: RequestConfig;
  isAxiosError?: boolean;
}

// HTTP client interfaces
export interface BaseHttpClient {
  request<T = any>(config: RequestConfig): Promise<HttpResponse<T>>;
  get<T = any>(url: string, config?: RequestConfig): Promise<HttpResponse<T>>;
  post<T = any>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>>;
  put<T = any>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>>;
  delete<T = any>(url: string, config?: RequestConfig): Promise<HttpResponse<T>>;
  patch<T = any>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>>;
}

export interface HttpClient extends BaseHttpClient {
  interceptors: {
    request: InterceptorManager<RequestConfig>;
    response: InterceptorManager<HttpResponse>;
  };
  defaults: ClientOptions;
  create(config?: ClientOptions): HttpClient;
}

export interface RestClient extends BaseHttpClient {
  setBaseURL(baseURL: string): void;
  setDefaultHeaders(headers: Record<string, string>): void;
  addRequestInterceptor(interceptor: RequestInterceptor): void;
  addResponseInterceptor(interceptor: ResponseInterceptor): void;
}

export interface GraphQLClient {
  query<T = any>(query: string, variables?: Record<string, any>): Promise<GraphQLResponse<T>>;
  mutate<T = any>(mutation: string, variables?: Record<string, any>): Promise<GraphQLResponse<T>>;
  setHeader(key: string, value: string): void;
  setHeaders(headers: Record<string, string>): void;
}

export interface GraphQLResponse<T = any> {
  data?: T;
  errors?: GraphQLError[];
}

export interface GraphQLError {
  message: string;
  locations?: { line: number; column: number }[];
  path?: (string | number)[];
  extensions?: Record<string, any>;
}

// Interceptor types
export interface InterceptorManager<T> {
  use(
    onFulfilled?: (value: T) => T | Promise<T>,
    onRejected?: (error: any) => any
  ): number;
  eject(id: number): void;
}

export interface RequestInterceptor {
  (config: RequestConfig): RequestConfig | Promise<RequestConfig>;
}

export interface ResponseInterceptor {
  (response: HttpResponse): HttpResponse | Promise<HttpResponse>;
}

// Handler interfaces
export interface ResponseHandler<T = any> {
  handle(response: HttpResponse): T | Promise<T>;
}

export interface ErrorHandler {
  handle(error: HttpError): void | Promise<void>;
}

export interface RetryHandler {
  shouldRetry(error: HttpError, retryCount: number): boolean;
  getRetryDelay(retryCount: number): number;
}

// Cache types
export interface CacheOptions {
  ttl?: number;
  maxSize?: number;
  strategy?: CacheStrategy;
}

export type CacheStrategy = 'memory' | 'localStorage' | 'sessionStorage';

export interface CacheManager {
  get<T>(key: string): T | null | Promise<T | null>;
  set<T>(key: string, value: T, ttl?: number): void | Promise<void>;
  delete(key: string): void | Promise<void>;
  clear(): void | Promise<void>;
}

// Upload/Download types
export interface UploadOptions {
  onProgress?: (progress: ProgressEvent) => void;
  chunkSize?: number;
  concurrent?: boolean;
}

export interface DownloadOptions {
  onProgress?: (progress: ProgressEvent) => void;
  resumable?: boolean;
}

export interface ProgressEvent {
  loaded: number;
  total: number;
  percentage: number;
}

// Utility types
export interface HttpUtils {
  buildURL(baseURL: string, path: string, params?: Record<string, any>): string;
  parseHeaders(headers: string): Record<string, string>;
  isHttpError(error: any): error is HttpError;
  createAbortController(): AbortController;
}

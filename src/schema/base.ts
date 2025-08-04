export interface PaginatedResponse<T = any> {
  count: number;
  next?: string;
  previous?: string;
  items: T[];
}

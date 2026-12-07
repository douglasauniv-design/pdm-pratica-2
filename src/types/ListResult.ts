// Formato das listas do PocketBase: os registros vêm em "items", junto com a paginação
export type ListResult<T> = {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  items: T[];
};

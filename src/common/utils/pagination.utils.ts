interface ToPaginated<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  search?: string;
  searchBy?: string[];
  sortBy?: [string, string][];
}

export class Pagination {
  static toPaginated<T>(params: ToPaginated<T>) {
    const { data, limit, page, total, search } = params;
    const totalPages = Math.max(Math.ceil(total / limit), 1);
    return {
      data,
      meta: {
        itemsPerPage: limit,
        totalItems: total,
        currentPage: page,
        totalPages,
        sortBy: [['publishedAt', 'desc']],
        searchBy: ['title', 'summary', 'description'],
        search,
        select: [],
      },
      links: {
        current: `?page=${page}&limit=${limit}`,
        first: `?page=1&limit=${limit}`,
        previous: page > 1 ? `?page=${page - 1}&limit=${limit}` : undefined,
        next: page < totalPages ? `?page=${page + 1}&limit=${limit}` : undefined,
        last: `?page=${totalPages}&limit=${limit}`,
      },
    };
  }
}

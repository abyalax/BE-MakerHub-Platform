import { FilterOperator, PaginateConfig } from 'nestjs-paginate';
import { Category } from './entities/category.entity';

export const CATEGORY_PAGINATION_CONFIG: PaginateConfig<Category> = {
  sortableColumns: ['id', 'name', 'slug', 'createdAt', 'updatedAt'],
  searchableColumns: ['name', 'description'],
  filterableColumns: {
    name: [FilterOperator.ILIKE, FilterOperator.EQ],
    slug: [FilterOperator.ILIKE, FilterOperator.EQ],
  },
  defaultSortBy: [['name', 'ASC']],
  defaultLimit: 10,
  maxLimit: 100,
  multiWordSearch: true,
};

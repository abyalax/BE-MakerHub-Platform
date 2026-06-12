import { FilterOperator, PaginateConfig } from 'nestjs-paginate';
import { Project } from './entities/project.entity';

export const PROJECT_PAGINATION_CONFIG: PaginateConfig<Project> = {
  sortableColumns: ['id', 'title', 'slug', 'accessType', 'status', 'price', 'publishedAt', 'createdAt', 'updatedAt'],
  searchableColumns: ['title', 'summary', 'description'],
  filterableColumns: {
    title: [FilterOperator.ILIKE, FilterOperator.EQ],
    slug: [FilterOperator.ILIKE, FilterOperator.EQ],
    accessType: [FilterOperator.EQ],
    status: [FilterOperator.EQ],
  },
  defaultSortBy: [['updatedAt', 'DESC']],
  defaultLimit: 15,
  maxLimit: 100,
  relations: [
    'category',
    'mentor',
    'mentor.user',
    'coverAsset',
    'sections',
    'sections.lessons',
    'sections.lessons.videoAsset',
    'sections.lessons.assets',
  ],
  multiWordSearch: true,
};

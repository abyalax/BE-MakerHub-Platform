export interface TotalSales {
  totalSales: string;
  totalOrders: string;
}

export interface TopClass {
  class_id: string;
  class_title: string;
  totalSales: string;
  totalOrders: string;
}

export type TopClasses = TopClass[];

export interface TopCategory {
  category_id: string;
  category_name: string;
  totalSales: string;
  totalOrders: string;
}

export type TopCategories = TopCategory[];

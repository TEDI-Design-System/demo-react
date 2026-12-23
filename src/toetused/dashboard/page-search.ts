export const PAGE_SIZES = [10, 25, 50];

export const DEFAULT_PAGE = 1;

export const DEFAULT_PAGE_SIZE = 10;

export interface PageSearch {
  page?: number;
  pageSize?: number;
}

const isPage = (value: unknown): value is number => Number.isInteger(value) && Number(value) > 0;

const isPageSize = (value: unknown): value is number => PAGE_SIZES.some((size) => size === value);

export const validatePageSearch = ({ page, pageSize }: Record<string, unknown>): PageSearch => ({
  page: isPage(page) && page !== DEFAULT_PAGE ? page : undefined,
  pageSize: isPageSize(pageSize) && pageSize !== DEFAULT_PAGE_SIZE ? pageSize : undefined,
});

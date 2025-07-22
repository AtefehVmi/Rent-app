import { useMemo } from "react";

type FilterOptions = {
  searchText: string;
  filterValue: string;
  filterColumn?: string;
};

export function useFilteredData<T>(
  data: T[],
  { searchText, filterValue, filterColumn }: FilterOptions
): T[] {
  return useMemo(() => {
    if (!data || data.length === 0) return [];

    return data.filter((item) => {
      if (filterValue && filterValue !== "all") {
        if (
          !((item as any).status?.toLowerCase() === filterValue.toLowerCase())
        ) {
          return false;
        }
      }

      if (searchText && filterColumn) {
        const fieldValue = (item as any)[filterColumn];
        if (
          !fieldValue
            ?.toString()
            .toLowerCase()
            .includes(searchText.toLowerCase())
        ) {
          return false;
        }
      }

      return true;
    });
  }, [data, searchText, filterValue, filterColumn]);
}

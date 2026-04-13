# TableRenderer Component

A reusable, optimized table component built with React 18 and `@tanstack/react-table` to provide a clean, composable, and DRY solution for data tables in React applications.

## Overview

`TableRenderer` is a higher-order component designed to encapsulate common table functionality — data fetching, filtering, sorting, pagination, and expandable rows — while allowing full customization of UI parts. It promotes clean separation of concerns and minimizes duplication across table implementations.

## Architecture & Ecosystem

The component ecosystem includes:

- **`TableRenderer`**: The main wrapper that orchestrates rendering of table parts.
- **Default UI Components**:
  - `TableDefaultHead` — Renders headers with sorting and filtering controls.
  - `TableDefaultBody` — Renders table rows, including expandable sub-rows.
  - `TableDefaultBodyLoading` — Displays loading state.
  - `TableDefaultColumnFilters` — Built-in column filter UI.
- **Custom Hooks**:
  - `useFetchDataListTable` — Manages async data loading, pagination, filtering, and sorting.
  - `useTableColumnFilters` — Provides clean API for managing column filter state.
  - `useTableExpandedRows` — Handles row expansion state.

## Key Features

- **Customization**: Replace any part (head, body, filters) with custom components via props.
- **Performance**: Leverages React’s `useCallback`, `useMemo`, and `useEffect` to prevent unnecessary re-renders.
- **TypeScript-ready**: Clean, predictable interfaces (not shown, but implied by structure).
- **Theming support**: Integrates with theme context via `useCheckThemeMode`.
- **i18n ready**: Uses `useTranslation` for localization.

## Design Principles

- **DRY (Don’t Repeat Yourself)**: Centralizes table logic to avoid duplication across views.
- **SOLID**: Single Responsibility Principle applied — each hook and component has a clear, focused purpose.
- **KISS (Keep It Simple, Stupid)**: Logic is straightforward, easy to follow, and well-structured.
- **YAGNI (You Aren’t Gonna Need It)**: Only essential features are implemented; extensibility is provided without overengineering.

## Best Practices Applied

- **Modular Hooks**: Business logic is abstracted into reusable hooks.
- **Controlled Components**: Table state is managed externally and passed down, improving testability.
- **Clean Prop Handling**: Conditional rendering of custom vs. default components with type checks.
- **Error Boundaries & Logging**: Errors in data fetching are caught and logged (`logError`).
- **Immutability**: State updates use functional patterns and avoid direct mutation.

## Usage Example

```jsx
import TablePagination from '@mui/material/TablePagination';
import { getCoreRowModel, useReactTable, getPaginationRowModel } from '@tanstack/react-table';
import { useFetchDataListTable, useTableExpandedRows, useTableColumns } from '@/hooks';
import { TableRenderer } from '@/components/table';

const MyTable = () => {
  const {
    isLoading,
    filteredData,
    setFilteredData,
    pagination,
    setPagination,
    globalFilter,
    setGlobalFilter,
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    rowCount
  } = useFetchDataListTable(
    { /* config props */ },
    { /* settings */ }
  );

  const {
    expandedRows,
    setExpandedRows,
    getExpandedRowModel
  } = useTableExpandedRows();

  const { columns } = useTableColumns({ /* props */ });

  const table = useReactTable({
    data: filteredData,
    columns,
    rowCount,
    manualPagination: true,
    manualSorting: true, //use pre-sorted row model instead of sorted row model
    manualFiltering: true,
    manualExpanding: true, // If you are doing server-side expansion, you can enable manual row expansion by setting the manualExpanding option to true
    getSubRows: (row) => row.attributes.re_broascasts, // return the children array as sub-rows
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      pagination,
      sorting,
      columnFilters,
      expanded: expandedRows
    },
    autoResetPageIndex: false, //turn off auto reset of pageIndex
    onPaginationChange: setPagination,
    onExpandedChange: setExpandedRows,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters
  });

  return (
    <TableRenderer table={table} isLoading={isLoading} />
    <TablePagination /* props */ />
  );
};
```

## Why This Approach?

This component demonstrates a production-ready, scalable pattern for building tables. It reduces boilerplate, improves maintainability, and makes it easy to onboard new developers. The architecture reflects modern **best practices** and is ideal for applications with multiple data-heavy views.

Perfect for showcasing clean code, thoughtful architecture, and practical use of React patterns in a job application context.
const useTableColumnFilters = (table, fieldName) => {
  const value = table.getState().columnFilters.find(f => f.id === fieldName)?.value ?? '';
  const update = (val) => {
    table.setColumnFilters((prev) => {
      if (prev.find(f => f.id === fieldName)?.value === val) return prev;
      return [...prev.filter(f => f.id !== fieldName), { id: fieldName, value: val }];
    });
  };
  return { value, update };
};

export default useTableColumnFilters;

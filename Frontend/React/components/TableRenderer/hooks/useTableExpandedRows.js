import { useState } from 'react';
import { getExpandedRowModel } from '@tanstack/react-table';

const useTableExpandedRows = () => {
  const [expandedRows, setExpandedRows] = useState({});

  return { expandedRows, setExpandedRows, getExpandedRowModel };
};

export default useTableExpandedRows;

import { Fragment } from 'react';
import Loader from '@/components/common/Loader';

const TableDefaultBodyLoading = ({ table }) => {
  if (!table) return null;

  return (
    <Fragment>
      <tr>
        <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
          <Loader size={30} showText={false} />
        </td>
      </tr>
    </Fragment>
  );
}

export default TableDefaultBodyLoading;

import { useState } from 'react';

const useShareRecordsModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const hideModal = () => {
    setIsModalOpen(false);
  };

  return {
    isModalOpen,
    setIsModalOpen,
    showModal,
    hideModal,
  };
};

export default useShareRecordsModal;

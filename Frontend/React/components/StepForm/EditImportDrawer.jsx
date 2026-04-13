import { useState, useRef, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { handleEntityChange } from '@/lib/styles/AppReactToastify';
import { useTranslation } from '@/contexts/DictionaryContext';
import BaseDrawer from '@/components/common/BaseDrawer';
import { ImportForm } from '@/data/forms';
import { saveImport } from '@/redux/reducers/imports';
import { appendObject } from '@/utils/commonUtils';
import { log, warn } from '@/lib/log';

const getCurrentSteps = (steps, isEdit = false, isIncludeNewImport = false) => {
  if (isEdit && !isIncludeNewImport) {
    return steps.filter(s => !['data-settings', 'import-settings'].includes(s.id));
  } else if (isEdit && isIncludeNewImport) {
    return steps.filter(s => !['access-settings'].includes(s.id));
  }

  return steps;
};

const EditImportDrawer = props => {
  const {
    open,
    importData,
    isIncludeNewImport,
    systemID,
    handleClose,
    loadData
  } = props;

  const dispatch = useDispatch();
  const { t } = useTranslation();

  const isEdit = Boolean(importData?.id);
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // List of steps
  const steps = [
    { id: 'upload-file', title: t('Upload file') },
    { id: 'data-settings', title: t('Data settings') },
    { id: 'access-settings', title: t('Access settings') },
    { id: 'import-settings', title: t('Import') }
  ];

  // Reference to an internal form to force validation on it
  const formRef = useRef(null);

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }

  const handleNextStep = () => {
    if (formRef.current?.requestNextStep) {
      formRef.current.requestNextStep();
    }
  }

  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const currentSteps = useMemo(() => (
    getCurrentSteps(steps, isEdit, isIncludeNewImport)
  ), [steps, isEdit, isIncludeNewImport]);

  const isLastStep = useMemo(() => (
    currentStepIndex === currentSteps.length - 1
  ), [currentStepIndex, currentSteps]);

  const parentID = useMemo(() => (
    (isIncludeNewImport) ? (importData?.attributes?.parent_id || importData?.id || '') : ''
  ), [importData, isIncludeNewImport]);

  const drawerTitle = useMemo(() => (
    isEdit ? (isIncludeNewImport ? t('drawers.New Item', { item: t('objectsAccusative.import') }) : t('drawers.Edit Item', { item: t('objectsAccusative.import') })) : t('drawers.Add Item', { item: t('objectsAccusative.import') })
  ), [isEdit, isIncludeNewImport]);

  const drawerButtons = useMemo(() => ([
    {
      text: 'common.Previous',
      disabled: currentStepIndex === 0,
      color: currentStepIndex === 0 ? 'secondary' : 'primary',
      onClick: handlePreviousStep
    },
    {
      text: isLastStep ? (isEdit ? 'Save import' : 'Start import') : 'common.Next',
      onClick: handleNextStep
    }
  ]), [currentStepIndex, isLastStep]);

  const handleSubmit = async (data, resetCallback) => {
    log(data);
    setLoading(true);

    const {
      id,
      name: importName,
      parent_id: parentId,
      system_id: systemId,
      firstLine: includeFirstLine,
      users: selectedUsers,
      settings: selectedColumns,
      collection_name: collectionName,
      file: fileObject
    } = data;

    const users = (selectedUsers) ? JSON.parse(selectedUsers) : [];
    const columns = (selectedColumns) ? JSON.parse(selectedColumns) : [];
    const usersIds = users.map(u => Number(u.id));
    const columnsSettings = columns.map(c => ({
      column: c.column,
      name: c.name || c.column,
      type: c.type
    }));

    const formValues = {
      name: importName,
      firstLine: includeFirstLine ? 1 : 0,
      users: usersIds,
      columns: columnsSettings
    };

    if (id && !parentId) formValues.id = id;
    if (systemId) formValues.system_id = systemId;
    if (parentId) formValues.parent_id = parentId;

    const [fileWrapper] = fileObject ?? [];
    if (fileWrapper?.file instanceof File) {
      formValues.file = fileWrapper.file;
    }

    if (collectionName) {
      formValues.collection_name = collectionName;
    } else if (importData.attributes?.collection_name) {
      formValues.collection_name = importData.attributes.collection_name;
    }

    const formData = new FormData();
    Object.entries(formValues).forEach(([key, value]) => {
      if (['users', 'columns'].includes(key)) {
        appendObject(formData, value, key);
      } else {
        formData.append(key, value);
      }
    });

    await dispatch(saveImport(formData)).then((resp) => {
      if (resp?.payload?.success === true) {
        log(resp);
        handleEntityChange(t, { action: t(`notifications.${isEdit ? 'update' : 'create'}`) }, toast.success, 'success');
        loadData();
      } else {
        warn('Import have not saved');
        handleEntityChange(t, { action: t(`notifications.${isEdit ? 'update' : 'create'}`) }, toast.error, 'failed');
      }
      resetCallback?.();
      handleClose?.();
    }).catch((error) => {
      warn('Error saving import', error);
    }).finally(() => {
      setLoading(false);
    });
  };

  const onInvalid = (errors) => {
    warn('Imports form is invalid', errors);
    handleEntityChange(t, { action: t(`notifications.${isEdit ? 'update' : 'create'}`) }, toast.error, 'failed');
  }

  return (
    <BaseDrawer
      loading={loading}
      open={open}
      title={drawerTitle}
      buttons={drawerButtons}
      onClose={handleClose}
      width={{ xs: '100vw' }}
    >
      <ImportForm
        ref={formRef}
        stepIndex={currentStepIndex}
        steps={currentSteps}
        goToNextStep={goToNextStep}
        defaultValues={importData}
        isIncludeNewImport={isIncludeNewImport}
        parentId={parentID}
        systemId={systemID}
        isEdit={isEdit}
        onSubmit={handleSubmit}
        onInvalid={onInvalid}
      />
    </BaseDrawer>
  );
}

export default EditImportDrawer;

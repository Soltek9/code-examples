import { forwardRef, useImperativeHandle, useMemo } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { valibotResolver } from '@hookform/resolvers/valibot';
import {
  importUploadFileFullValidationSchema,
  importNameValidationSchema,
  importMapperValidationSchema,
  importAccessSettingsValidationSchema,
  fullValidationSchema
} from '../../validation/importsValidationSchema';
import ProgressStepIndicator from '@/components/ProgressStepIndicator';
import DynamicStepsFieldsWrapper from './DynamicStepsFieldsWrapper';

export const mapUserItem = (user) => ({
  id: user.id,
  attributes: {
    email: user.attributes?.email || user.email,
    role: (user.attributes?.role || user.role || []).map(r => ({
      name: r?.attributes?.name || '',
      is_main: r?.attributes?.is_main || 0,
      system_id: r?.attributes?.system_id
    })).filter(r => r.name && r.system_id)
  }
});

const ImportForm = forwardRef(
  (
    {
      stepIndex,
      steps,
      goToNextStep,
      defaultValues,
      isIncludeNewImport,
      parentId,
      systemId,
      isEdit,
      onSubmit,
      onInvalid
    },
    ref
  ) => {
    const getResolver = () => {
      switch (stepIndex) {
        case 0:
          if (isEdit && !isIncludeNewImport) {
            return valibotResolver(importNameValidationSchema);
          }
          return valibotResolver(importUploadFileFullValidationSchema);
        case 1:
          if (isEdit && !isIncludeNewImport) {
            valibotResolver(importAccessSettingsValidationSchema);
            return undefined;
          }
          return valibotResolver(importMapperValidationSchema);
        case 2:
          if (isEdit && isIncludeNewImport) {
            return valibotResolver(fullValidationSchema);
          }
          return valibotResolver(importAccessSettingsValidationSchema);
        case 3:
          return valibotResolver(fullValidationSchema);
        default:
          return undefined;
      }
    };

    const { id, attributes } = defaultValues || {};

    const fieldsDefaultValues = useMemo(() => ({
      id: Number(id) || '',
      parent_id: (Number(attributes?.parent_id || parentId || '') || '') ?? '',
      system_id: Number(attributes?.system_id || systemId || '') || '',
      name: attributes?.name || '',
      users: (attributes?.users?.length > 0) ? JSON.stringify(attributes?.users.map(mapUserItem)) : '',
      settings: (attributes?.settings) ? JSON.stringify(attributes?.settings) : '',
      excel_file_settings: (attributes?.settings) ? JSON.stringify({columns: attributes?.settings}) : '',
      collection_name: attributes?.collection_name || '',
      file: null,
      firstLine: 1
    }), [id, attributes, parentId, systemId]);

    const methods = useForm({
      resolver: getResolver(),
      mode: 'onSubmit',
      shouldUnregister: false,
      defaultValues: { ...fieldsDefaultValues }
    });

    const {
      control,
      handleSubmit,
      trigger,
      getValues,
      reset
    } = methods;

    // The method will be called from the parent component
    useImperativeHandle(ref, () => ({
      requestNextStep: () => {
        trigger().then((valid) => {
          if (valid) {
            if (stepIndex === steps.length - 1) {
              // The last step is to submit the form
              handleSubmit((data) => onSubmit(getValues(), reset), onInvalid)();
            } else {
              // The remaining steps
              goToNextStep();
            }
          }
        });
      }
    }));

    return (
      <FormProvider {...methods}>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className='flex flex-col gap-4'>
            {/* Step indicator */}
            <ProgressStepIndicator steps={steps} currentStepIndex={stepIndex} />

            <Controller
              name="id"
              control={control}
              render={({ field }) => (<input {...field} type="hidden" />)}
            />
            <Controller
              name="parent_id"
              control={control}
              render={({ field }) => (<input {...field} type="hidden" />)}
            />
            <Controller
              name="system_id"
              control={control}
              render={({ field }) => (<input {...field} type="hidden" ref={ field.ref } />)}
            />

            <DynamicStepsFieldsWrapper
              stepIndex={stepIndex}
              isEdit={isEdit}
              isIncludeNewImport={isIncludeNewImport}
            />
          </div>
        </form>
      </FormProvider>
    );
  }
);

export default ImportForm;

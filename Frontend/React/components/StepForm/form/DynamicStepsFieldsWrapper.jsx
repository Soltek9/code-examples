import { useMemo } from 'react';
import {
  ImportStepUploadFile,
  ImportStepMapper,
  ImportStepAccessSettings,
  ImportStepRun
} from './steps';

const DynamicStepsFieldsWrapper = ({ stepIndex, isEdit, isIncludeNewImport }) => {
  const stepsAddNewImport = [
    // First step: upload file
    ImportStepUploadFile,
    // Second step: display map for import (if adding new import)
    ImportStepMapper,
    // Third step: access settings for import (if adding new import)
    ImportStepAccessSettings,
    // Fourth step: import data (if adding new import)
    ImportStepRun
  ];

  const stepsEditImport = [
    // First step: upload file (if editing existing import, only import name)
    ImportStepUploadFile,
    // Second step: access settings for import (if editing existing import)
    ImportStepAccessSettings
  ];

  const stepsNewImportByParent = [
    // First step: upload file
    ImportStepUploadFile,
    // Second step: display map for import (if adding new import by parent)
    ImportStepMapper,
    // Third step: import data (if adding new import by parent)
    ImportStepRun
  ];

  const steps = useMemo(() => {
    if (isIncludeNewImport) {
      return stepsNewImportByParent;
    }
    if (isEdit) {
      return stepsEditImport;
    }
    return stepsAddNewImport;
  }, [isEdit, isIncludeNewImport]);

  const StepComponent = useMemo(() => steps[stepIndex], [steps, stepIndex]);

  return (
    <div>
      <StepComponent />
    </div>
  );
};

export default DynamicStepsFieldsWrapper;

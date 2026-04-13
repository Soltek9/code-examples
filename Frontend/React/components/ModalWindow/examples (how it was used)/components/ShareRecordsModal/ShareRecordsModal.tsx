import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Button, Checkbox } from 'antd';
import type { CheckboxProps } from 'antd';
import Modal, { TModalListItem, IModalButtonComponentProps, TOnChange } from 'components/common/Modal';
import CommonButton from 'components/common/Buttons/Button';
import { useFetchLanguages } from 'hooks';
import { default as useShareRecordsModal } from './useShareRecordsModal';
import ShareRecordsItem from './ShareRecordsItem';
import styles from './ShareRecordsModal.module.scss';
import './shareSwitch.css';
import './shareCheckbox.css';

export { useShareRecordsModal };

export interface IShareRecordsModalProps {
  open: boolean;
  value?: any;
  onOk: (values?: TModalListItem[]) => void;
  onCancel: () => void;
}

const ShareButton: React.FC<IModalButtonComponentProps> = ({ loading, disabled, onClick }) => {
  const { t } = useTranslation();
  return (
    <CommonButton variant="Brown" loading={loading} disabled={disabled} onClick={onClick}>
      {t('Share')}
    </CommonButton>
  );
};

const CheckboxGroup = Checkbox.Group;

const ShareRecordsModal: React.FC<IShareRecordsModalProps> = ({
  open = false,
  value,
  onOk,
  onCancel,
}) => {
  const { t } = useTranslation();

  const { callLanguages, isLoading: isLanguagesLoading } = useFetchLanguages();

  const [shareLoading, setShareLoading] = useState<boolean>(false);
  const [shareResources, setShareResources] = useState<TModalListItem[] | null>([]);
  const [showLanguages, setShowLanguages] = useState<boolean>(false);
  const [languagesList, setLanguagesList] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  const checkAll = languagesList.length === selectedLanguages.length;
  const indeterminate = selectedLanguages.length > 0 && selectedLanguages.length < languagesList.length;

  const toggleLanguages = (event: any) => {
    event?.preventDefaul?.();
    setShowLanguages(!showLanguages);
  }

  const handleChangeLanguages = (languages: string[]) => {
    setSelectedLanguages(languages);
  };

  const handleChangeAllLanguages: CheckboxProps['onChange'] = (e) => {
    setSelectedLanguages(e.target.checked ? languagesList : []);
  };

  const handleOk = () => {
    if (shareResources?.length) {
      //setShareLoading(true);
      // await dispatch(shareRequest(shareResources, value));
    }
  };

  const handleChange: TOnChange = (resources) => {
    setShareResources(resources as TModalListItem[]);
  };

  useEffect(() => {
    if (callLanguages?.length > 0 && !languagesList.length) {
      const callLangList: string[] = callLanguages.map(({ name }) => (name));
      setLanguagesList(callLangList);
    }
  }, [callLanguages]);

  return (
    <Modal
      title={<div className="custom-modal-title">{t('Share Records')}</div>}
      open={open}
      multiSelect
      isLoading={isLanguagesLoading}
      isSaving={false}
      items={[
        { id: 1, name: 'iTunes' },
        { id: 2, name: 'Google Podcast' },
        { id: 3, name: 'Soundcloud' }
      ]}
      buttonComponent={
        <ShareButton
          loading={shareLoading}
          disabled={!shareResources?.length}
          onClick={handleOk}
        />
      }
      listItemComponent={ShareRecordsItem}
      onCancel={onCancel}
      onChange={handleChange}
    >
      <div className={styles.inputWrapperLang}>
        <div className={styles.languageSelectWrapper} onClick={toggleLanguages}>
          <span>{(selectedLanguages.length) ? selectedLanguages.join(', ') : t('Select languages')}</span>
        </div>
        <label className={styles.inputLabel}>{t('Languages')}</label>
        <div
          className="share-records-languages"
          style={{
            display: (showLanguages) ? 'block' : 'none',
            height: '342px',
            overflowY: 'auto'
          }}
        >
          <div className="ant-checkbox-group">
          <Checkbox
            indeterminate={indeterminate}
            onChange={handleChangeAllLanguages}
            checked={checkAll}
          >
            {t('All')}
          </Checkbox>
          </div>
          <CheckboxGroup
            options={languagesList}
            value={selectedLanguages}
            onChange={handleChangeLanguages}
          />
        </div>
      </div>

      <Alert
        className={styles.alert}
        message={t('RSS Link')}
        description={'http://help.soundcloud.com/hc/en-us/articles/11500/long-link'}
        type="info"
        closable={false}
        action={
          <Button>{t('Copy')}</Button>
        }
        style={{ marginBottom: '20px' }}
      />
      {/*!!(shareResources?.length) && (
        shareResources.map((
          resource: TModalListItem, index: number
        ) => (
          <Alert
            key={`${index}-${resource.id}`}
            className={styles.alert}
            message={`${t('RSS Link')} ${resource.name}`}
            description={'http://help.soundcloud.com/hc/en-us/articles/11500/long-link'}
            type="info"
            closable={false}
            action={
              <Button>Copy</Button>
            }
          />
        )
      ))*/}
    </Modal>
  );
};

export default ShareRecordsModal;

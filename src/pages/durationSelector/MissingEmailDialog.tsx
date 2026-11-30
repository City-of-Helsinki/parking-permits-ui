import { Button, ButtonPresetTheme, Dialog } from 'hds-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { getEnvValue } from '../../utils';

const T_PATH = 'pages.durationSelector.DurationSelector.missingEmail';

interface MissingEmailDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const MissingEmailDialog = ({
  isOpen,
  onClose,
}: MissingEmailDialogProps): React.ReactElement => {
  const { t } = useTranslation('translation', { keyPrefix: T_PATH });

  return (
    <Dialog
      id="missing-email-dialog"
      aria-labelledby="missing-email-dialog-title"
      isOpen={isOpen}>
      <Dialog.Header id="missing-email-dialog-title" title={t('title')} />
      <Dialog.Content>
        <p>{t('message')}</p>
        <a
          href={getEnvValue('REACT_APP_PROFILE_UI_URL')}
          target="_blank"
          rel="noreferrer">
          {t('profileLink')}
        </a>
      </Dialog.Content>
      <Dialog.ActionButtons>
        <Button theme={ButtonPresetTheme.Black} onClick={onClose}>
          {t('close')}
        </Button>
      </Dialog.ActionButtons>
    </Dialog>
  );
};

export default MissingEmailDialog;

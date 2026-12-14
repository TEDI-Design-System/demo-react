import { Button, ButtonGroup } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

export const ApplicationSwitch = () => {
  const { t } = useTranslation();

  return (
    <ButtonGroup type="secondary" size="small" ariaLabel={t('applications.label')}>
      <Button id="toetused" isActive>
        {t('applications.toetused')}
      </Button>
    </ButtonGroup>
  );
};

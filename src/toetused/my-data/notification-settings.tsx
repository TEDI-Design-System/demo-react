import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Radio, sendNotification, Separator, Toggle } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { isLanguage, LANGUAGES } from '../../i18n/i18n';
import { useUserId } from '../session/use-user-id';
import { TitledCard } from '../titled-card/titled-card';
import { type NotificationSettings, updateNotifications } from './my-data-api';
import { myDataQueries } from './my-data-queries';
import styles from './notification-settings.module.scss';

const TOGGLES = ['statusEmail', 'infoRequestSms', 'deadlineReminder'] as const;

interface NotificationSettingsProps {
  notifications: NotificationSettings;
}

export const NotificationSettingsCard = ({ notifications }: Readonly<NotificationSettingsProps>) => {
  const { t } = useTranslation();

  return (
    <TitledCard
      title={t('toetused.myDataPage.notifications.title')}
      subtitle={t('toetused.myDataPage.notifications.subtitle')}
    >
      <div className={styles['notification-settings']}>
        {TOGGLES.map((name) => (
          <SettingToggle key={name} name={name} notifications={notifications} />
        ))}
        <Separator className={styles['notification-settings__separator']} />
        <LanguageSetting notifications={notifications} />
        <Button visualType="link" underline>
          {t('toetused.myDataPage.notifications.allSettings')}
        </Button>
      </div>
    </TitledCard>
  );
};

interface SettingToggleProps extends NotificationSettingsProps {
  name: (typeof TOGGLES)[number];
}

const SettingToggle = ({ name, notifications }: Readonly<SettingToggleProps>) => {
  const { t } = useTranslation();
  const { settings, save } = useSaveNotifications(notifications);

  return (
    <Toggle
      id={`notifications-${name}`}
      label={t(`toetused.myDataPage.notifications.${name}`)}
      checked={settings[name]}
      onChange={(checked) => save({ [name]: checked })}
    />
  );
};

const LanguageSetting = ({ notifications }: Readonly<NotificationSettingsProps>) => {
  const { t } = useTranslation();
  const { settings, save } = useSaveNotifications(notifications);

  return (
    <Radio.Group
      label={t('toetused.myDataPage.notifications.language')}
      value={settings.language}
      onChange={(language) => {
        if (isLanguage(language)) save({ language });
      }}
    >
      {LANGUAGES.map((language) => (
        <Radio key={language} value={language} label={t(`toetused.myDataPage.notifications.languages.${language}`)} />
      ))}
    </Radio.Group>
  );
};

// Called once per control, so each one has its own pending value and goes back on its own if saving fails
const useSaveNotifications = (notifications: NotificationSettings) => {
  const { t } = useTranslation();
  const userId = useUserId();
  const queryClient = useQueryClient();
  const { mutate, isPending, variables } = useMutation({
    mutationFn: (changes: Partial<NotificationSettings>) => updateNotifications(userId, changes),
    onSuccess: (myData) => queryClient.setQueryData(myDataQueries.detail(userId).queryKey, myData),
    onError: () => sendNotification({ type: 'danger', children: t('toetused.myDataPage.notifications.saveError') }),
  });
  const settings: NotificationSettings = { ...notifications, ...(isPending && variables) };

  return { settings, save: mutate };
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Alert,
  Button,
  Checkbox,
  Field,
  type FieldElement,
  InputGroup,
  sendNotification,
  TextField,
  type TextFieldForwardRef,
} from '@tedi-design-system/react/tedi';
import { type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { USERS } from '../session/users';
import styles from './contact-form.module.scss';
import { type Contact, type Profile, updateContact } from './profile-api';
import { profileQueries } from './profile-queries';

const COUNTRY_CODE = '+372';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d{7,8}$/;

interface ContactErrors {
  email?: 'emailEmpty' | 'emailInvalid';
  phone?: 'phoneEmpty' | 'phoneInvalid';
  address?: 'addressEmpty';
}

const validate = ({ email, phone, address }: Contact): ContactErrors => {
  const errors: ContactErrors = {};

  if (!email.trim()) errors.email = 'emailEmpty';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'emailInvalid';

  if (!phone.trim()) errors.phone = 'phoneEmpty';
  else if (!PHONE_PATTERN.test(phone.replace(/\s/g, ''))) errors.phone = 'phoneInvalid';

  if (!address.trim()) errors.address = 'addressEmpty';

  return errors;
};

interface ContactFormProps {
  profile: Profile;
  onClose: () => void;
}

export const ContactForm = ({ profile, onClose }: Readonly<ContactFormProps>) => {
  const { t } = useTranslation();
  const { userId, contact, registerAddress } = profile;
  const queryClient = useQueryClient();
  const emailRef = useRef<TextFieldForwardRef>(null);
  const phoneRef = useRef<FieldElement>(null);
  const addressRef = useRef<TextFieldForwardRef>(null);
  const [values, setValues] = useState<Contact>({
    ...contact,
    phone: contact.phone.replace(`${COUNTRY_CODE} `, ''),
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { mutate, isPending, isError } = useMutation({
    mutationFn: (next: Contact) => updateContact(userId, next),
    onSuccess: (updated) => {
      queryClient.setQueryData(profileQueries.detail(userId).queryKey, updated);
      sendNotification({
        type: 'success',
        role: 'status',
        icon: 'check_circle',
        title: t('toetused.profilePage.contact.saved'),
        children: USERS[userId].roleId === 'applicant' && t('toetused.profilePage.contact.savedText'),
      });
    },
  });

  useEffect(() => {
    emailRef.current?.input?.focus();
  }, []);

  const change = (changes: Partial<Contact>) => setValues((previous) => ({ ...previous, ...changes }));

  const errors = isSubmitted ? validate(values) : {};
  const toHelper = (error?: ContactErrors[keyof ContactErrors]) =>
    error && { type: 'error' as const, text: t(`toetused.profilePage.contact.errors.${error}`) };

  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    // A loading Button is only aria-disabled, so it and Enter still submit the form
    if (isPending) return;

    setIsSubmitted(true);

    const { email, phone, address } = validate(values);
    if (email) emailRef.current?.input?.focus();
    else if (phone) phoneRef.current?.focus();
    else if (address) addressRef.current?.input?.focus();
    else {
      mutate(
        {
          ...values,
          email: values.email.trim(),
          phone: `${COUNTRY_CODE} ${values.phone.trim()}`,
          address: values.address.trim(),
        },
        { onSuccess: onClose },
      );
    }
  };

  return (
    <form className={styles['contact-form']} noValidate onSubmit={submit}>
      {isError && <Alert type="danger">{t('toetused.profilePage.contact.saveError')}</Alert>}
      <div className={styles['contact-form__row']}>
        <TextField
          ref={emailRef}
          id="contact-email"
          label={t('toetused.profilePage.contact.email')}
          input={{ type: 'email', autoComplete: 'email' }}
          required
          isClearable={false}
          value={values.email}
          onChange={(email) => change({ email })}
          helper={toHelper(errors.email)}
        />
        <InputGroup
          id="contact-phone"
          label={t('toetused.profilePage.contact.phone')}
          required
          invalid={!!errors.phone}
          helper={toHelper(errors.phone)}
        >
          <InputGroup.Prefix>{COUNTRY_CODE}</InputGroup.Prefix>
          <InputGroup.Input>
            <Field
              ref={phoneRef}
              type="tel"
              inputProps={{ autoComplete: 'tel-national' }}
              required
              value={values.phone}
              onChange={(phone) => change({ phone })}
              // InputGroup gives its helper this fixed id, but doesn't link it to the input
              aria-describedby={errors.phone && 'group-helper'}
            />
          </InputGroup.Input>
        </InputGroup>
      </div>
      <TextField
        ref={addressRef}
        id="contact-address"
        label={t('toetused.profilePage.contact.address')}
        required
        isClearable={false}
        readOnly={values.isRegisterAddress}
        value={values.address}
        onChange={(address) => change({ address })}
        helper={toHelper(errors.address)}
      />
      <Checkbox
        id="contact-register-address"
        value="register-address"
        label={t('toetused.profilePage.contact.useRegisterAddress')}
        checked={values.isRegisterAddress}
        onChange={(_, isRegisterAddress) =>
          change(isRegisterAddress ? { isRegisterAddress, address: registerAddress } : { isRegisterAddress })
        }
      />
      <div className={styles['contact-form__actions']}>
        <Button type="submit" isLoading={isPending}>
          {t('toetused.profilePage.contact.save')}
        </Button>
        <Button visualType="secondary" disabled={isPending} onClick={onClose}>
          {t('toetused.profilePage.contact.cancel')}
        </Button>
      </div>
    </form>
  );
};

import { TextGroup } from '@tedi-design-system/react/tedi';

import styles from './field-list.module.scss';

interface FieldListProps {
  fields: { label: string; value: string }[];
}

export const FieldList = ({ fields }: Readonly<FieldListProps>) => (
  <TextGroup.List
    className={styles['field-list']}
    type="vertical"
    sm={{ type: 'horizontal', labelWidth: '12.25rem' }}
    rowGap="var(--field-list-row-gap)"
    items={fields}
  />
);

import {
  Button,
  Heading,
  Table,
  TableCard,
  type TableProps,
  Text,
  useBreakpoint,
} from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../app-shell/use-is-mobile';
import { TitledCard } from '../titled-card/titled-card';
import type { Representative } from './organisation-api';
import styles from './representatives.module.scss';

const COLUMN_CLASSES: Record<string, string> = {
  role: styles['representatives__nowrap'],
  action: styles['representatives__action'],
};

const columnProps = (columnId: string) => ({ className: COLUMN_CLASSES[columnId] });

const getRowId = ({ id }: Representative) => id;

interface RepresentativesProps {
  representatives: Representative[];
}

export const Representatives = ({ representatives }: Readonly<RepresentativesProps>) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const title = t('toetused.organisationPage.representatives.title');
  const addButton = (
    <div>
      <Button visualType="secondary" iconLeft="add">
        {t('toetused.organisationPage.representatives.add')}
      </Button>
    </div>
  );

  if (isMobile) {
    return (
      <section className={styles['representatives']}>
        <Heading element="h2" modifiers="h3">
          {title}
        </Heading>
        <RepresentativeCards representatives={representatives} />
        {addButton}
      </section>
    );
  }

  return (
    <TitledCard title={title}>
      <div className={styles['representatives']}>
        <RepresentativeTable representatives={representatives} />
        {addButton}
      </div>
    </TitledCard>
  );
};

const RepresentativeTable = ({ representatives }: Readonly<RepresentativesProps>) => {
  const { t } = useTranslation();
  const breakpoint = useBreakpoint();

  const columns: TableProps<Representative>['columns'] = [
    {
      id: 'name',
      size: 518,
      header: t('toetused.organisationPage.representatives.fields.name'),
      meta: { rowHeader: true },
      cell: ({ row: { original } }) => (
        <>
          <Text>{original.name}</Text>
          <Text modifiers="small" color="secondary">
            {original.personalCode}
          </Text>
        </>
      ),
    },
    {
      id: 'role',
      size: 200,
      header: t('toetused.organisationPage.representatives.fields.role'),
      cell: ({ row: { original } }) => t(`toetused.organisationPage.representatives.role.${original.role}`),
    },
    {
      id: 'rights',
      size: 220,
      header: t('toetused.organisationPage.representatives.fields.rights'),
      cell: ({ row: { original } }) => t(`toetused.organisationPage.representatives.rights.${original.role}`),
    },
    {
      id: 'action',
      size: 110,
      header: () => (
        <span className="visually-hidden">{t('toetused.organisationPage.representatives.fields.action')}</span>
      ),
      cell: () => <OpenButton />,
    },
  ];

  return (
    <Table
      data={representatives}
      columns={columns}
      getRowId={getRowId}
      columnProps={columnProps}
      size={breakpoint === 'lg' ? 'small' : undefined}
      borderless
    />
  );
};

const RepresentativeCards = ({ representatives }: Readonly<RepresentativesProps>) => {
  const { t } = useTranslation();

  return (
    <ul className={styles['representatives__list']}>
      {representatives.map(({ id, name, personalCode, role }) => (
        <li key={id}>
          <TableCard
            title={name}
            subtitle={personalCode}
            layout="vertical"
            rowGap="var(--layout-grid-gutters-08)"
            rows={[
              {
                label: t('toetused.organisationPage.representatives.fields.role'),
                value: t(`toetused.organisationPage.representatives.role.${role}`),
              },
              {
                label: t('toetused.organisationPage.representatives.fields.rights'),
                value: t(`toetused.organisationPage.representatives.rights.${role}`),
              },
            ]}
            actions={<OpenButton />}
          />
        </li>
      ))}
    </ul>
  );
};

const OpenButton = () => {
  const { t } = useTranslation();

  return (
    <Button size="small" visualType="secondary">
      {t('toetused.organisationPage.representatives.open')}
    </Button>
  );
};

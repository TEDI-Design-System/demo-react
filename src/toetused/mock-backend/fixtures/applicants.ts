import type { RepresentedApplicant } from '../../dashboard/applicant-type';
import { USERS } from '../../session/users';

export const APPLICANTS = {
  kalamaja: {
    name: 'MTÜ Kalamaja Kogukonnaselts',
    registryCode: '80123456',
    representative: { name: USERS.mari.name, phone: '+372 5123 4567' },
  },
  merimetsa: {
    name: 'MTÜ Merimetsa Kepikõnd',
    registryCode: '80234567',
    representative: { name: 'Tiina Mets', phone: '+372 5234 5678' },
  },
  kopli: {
    name: 'MTÜ Kopli Rattaklubi',
    registryCode: '80345678',
    representative: { name: 'Rain Saar', phone: '+372 5345 6789' },
  },
  nomme: {
    name: 'MTÜ Nõmme Noortekoda',
    registryCode: '80456789',
    representative: { name: 'Helen Mänd', phone: '+372 5456 7890' },
  },
  lasnamae: {
    name: 'MTÜ Lasnamäe Lauluring',
    registryCode: '80567890',
    representative: { name: 'Olga Ivanova', phone: '+372 5567 8901' },
  },
  pirita: {
    name: 'MTÜ Pirita Purjelaager',
    registryCode: '80678901',
    representative: { name: 'Andres Rand', phone: '+372 5678 9012' },
  },
  kadriorg: {
    name: 'SA Kadrioru Kultuuriaed',
    registryCode: '90123456',
    representative: { name: 'Piret Lill', phone: '+372 5789 0123' },
  },
  pelgulinna: {
    name: 'MTÜ Pelgulinna Seltsimaja',
    registryCode: '80789012',
    representative: { name: 'Kristjan Kuusk', phone: '+372 5890 1234' },
  },
  kopliNoored: {
    name: 'SA Kopli Noored',
    registryCode: '90234567',
    representative: { name: 'Laura Pärn', phone: '+372 5901 2345' },
  },
  sitsi: {
    name: 'MTÜ Sitsi Seltsing',
    registryCode: '80890123',
    representative: { name: 'Margus Oja', phone: '+372 5012 3456' },
  },
  telliskivi: {
    name: 'MTÜ Telliskivi Naabrid',
    registryCode: '80901234',
    representative: { name: 'Eva Kivi', phone: '+372 5135 7924' },
  },
  vanalinna: {
    name: 'MTÜ Vanalinna Selts',
    registryCode: '80012345',
    representative: { name: 'Toivo Müür', phone: '+372 5246 8013' },
  },
} satisfies Record<string, RepresentedApplicant>;

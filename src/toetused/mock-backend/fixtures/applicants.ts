import type { Applicant } from '../../dashboard/signer/signer-api';

export const APPLICANTS = {
  kalamaja: { name: 'MTÜ Kalamaja Kogukonnaselts', registryCode: '80123456' },
  merimetsa: { name: 'MTÜ Merimetsa Kepikõnd', registryCode: '80234567' },
  kopli: { name: 'MTÜ Kopli Rattaklubi', registryCode: '80345678' },
  nomme: { name: 'MTÜ Nõmme Noortekoda', registryCode: '80456789' },
  lasnamae: { name: 'MTÜ Lasnamäe Lauluring', registryCode: '80567890' },
  pirita: { name: 'MTÜ Pirita Purjelaager', registryCode: '80678901' },
  kadriorg: { name: 'SA Kadrioru Kultuuriaed', registryCode: '90123456' },
} satisfies Record<string, Applicant>;

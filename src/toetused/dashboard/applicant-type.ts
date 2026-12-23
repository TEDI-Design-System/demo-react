export interface Applicant {
  name: string;
  registryCode: string;
}

export interface RepresentedApplicant extends Applicant {
  representative: { name: string; phone: string };
}

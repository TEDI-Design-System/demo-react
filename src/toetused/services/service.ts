export interface Service {
  id: 'communityProject' | 'hobbyEducation' | 'culturalEvent' | 'sportEvent' | 'publicEventPermit' | 'excavationPermit';
  icon: string;
  availability: 'open' | 'opens' | 'continuous';
  opensAt?: string;
  deadline?: string;
}

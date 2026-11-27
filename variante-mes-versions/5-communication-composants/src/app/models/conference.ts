export interface Conference {
  id: number;
  title: string;
  description: string;
  date: string; // format ISO : 2027-11-30
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

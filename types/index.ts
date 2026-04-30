export type Species = 'dog' | 'cat' | 'bird' | 'rabbit' | 'reptile' | 'fish' | 'other';

export type Pet = {
  id: string;
  ownerId: string;
  name: string;
  species: Species;
  breed?: string;
  birthDate?: string;
  photoUrl?: string;
  createdAt: string;
};

export type HealthRecordType =
  | 'vaccination'
  | 'medication'
  | 'weight'
  | 'note'
  | 'illness'
  | 'allergy';

export type HealthRecord = {
  id: string;
  petId: string;
  type: HealthRecordType;
  title: string;
  details?: string;
  occurredAt: string;
  createdAt: string;
};

export type AppointmentKind = 'vet' | 'grooming' | 'training' | 'boarding' | 'other';

export type Appointment = {
  id: string;
  petId: string;
  kind: AppointmentKind;
  title: string;
  location?: string;
  notes?: string;
  scheduledAt: string;
  reminderAt?: string;
  createdAt: string;
};

export type SupplyKind = 'food' | 'treat' | 'medication' | 'toy' | 'litter' | 'grooming' | 'other';

export type Supply = {
  id: string;
  petId: string;
  kind: SupplyKind;
  name: string;
  brand?: string;
  quantity?: number;
  unit?: string;
  reorderAt?: number;
  notes?: string;
  createdAt: string;
};

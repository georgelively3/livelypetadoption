export interface Pet {
  id: number;
  name: string;
  type: 'dog' | 'cat';
  breed: string;
  age: number;
  gender: 'male' | 'female';
  size: 'small' | 'medium' | 'large';
  color: string;
  description: string;
  shortBio: string;
  photos: string[];
  thumbnailPhoto: string;
  vaccinated: boolean;
  spayedNeutered: boolean;
  goodWithKids: boolean;
  goodWithPets: boolean;
  energyLevel: 'low' | 'medium' | 'high';
  adoptionFee: number;
  dateAdded: Date;
  isAvailable: boolean;
  location: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  housingType: 'apartment' | 'house' | 'condo' | 'other';
  hasYard: boolean;
  hasPets: boolean;
  existingPets: string[];
  experience: string;
  createdAt: Date;
  favoriteIds: number[];
}

export interface AdoptionApplication {
  id: number;
  petId: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  housingType: 'apartment' | 'house' | 'condo' | 'other';
  hasYard: boolean;
  landlordPermission: boolean;
  householdMembers: number;
  allergies: boolean;
  allergyDetails?: string;
  hasPets: boolean;
  existingPets: string[];
  petExperience: string;
  workSchedule: string;
  reasonForAdoption: string;
  references: {
    name: string;
    relationship: string;
    phone: string;
  }[];
  veterinarianInfo?: {
    name: string;
    phone: string;
    clinicName: string;
  };
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  submittedAt: Date;
  notes?: string;
}

export interface PetFilter {
  type?: 'dog' | 'cat' | 'all';
  breed?: string;
  ageMin?: number;
  ageMax?: number;
  size?: 'small' | 'medium' | 'large' | 'all';
  gender?: 'male' | 'female' | 'all';
  goodWithKids?: boolean;
  goodWithPets?: boolean;
  energyLevel?: 'low' | 'medium' | 'high' | 'all';
}
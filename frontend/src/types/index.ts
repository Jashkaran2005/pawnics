export interface User {
  id: number;
  email: string;
  displayName: string;
  shelter: string;
  location: string;
  phone?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
}

export interface Pet {
  id: number;
  owner: number;
  name: string;
  age: string;
  gender: string;
  animal: string;
  breed: string;
  entry_date: string;
  description: string;
  filename?: string;
}

export interface Photo {
  id: number;
  pet_id: number;
  filename: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  unreadMessages: number;
}

export interface PetFormData {
  name: string;
  age: string;
  gender: string;
  animal: string;
  breed: string;
  description: string;
}

export interface RegisterFormData {
  shelter: string;
  firstname?: string;
  lastname?: string;
  sheltername?: string;
  email: string;
  location: string;
  password: string;
  password_confirm: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PetsResponse {
  pets: Pet[];
  filters: {
    breeds: string[];
    ages: string[];
    genders: string[];
  };
}

export interface CatApiResponse {
  id: string;
  url: string;
  breeds?: Array<{
    id: string;
    name: string;
    description: string;
    temperament: string;
    origin: string;
  }>;
}

export interface DogApiResponse {
  id: string;
  url: string;
  breeds?: Array<{
    id: string;
    name: string;
    description: string;
    temperament: string;
    breed_group: string;
  }>;
}
import axios from 'axios';
import {
  User,
  Pet,
  AuthResponse,
  PetFormData,
  RegisterFormData,
  LoginFormData,
  PetsResponse,
  CatApiResponse,
  DogApiResponse
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data: RegisterFormData): Promise<{ message: string; userId: number }> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginFormData): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  logout: async (): Promise<{ message: string }> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  me: async (): Promise<{ user: User; unreadMessages: number }> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Pets API
export const petsAPI = {
  getPets: async (filters?: Record<string, any>): Promise<PetsResponse> => {
    const response = await api.get('/pets', { params: filters });
    return response.data;
  },

  getPetById: async (id: string): Promise<{ pet: Pet; owner: User; photos: any[] }> => {
    const response = await api.get(`/pets/${id}`);
    return response.data;
  },

  createPet: async (data: PetFormData): Promise<{ message: string; petId: number }> => {
    const response = await api.post('/pets', data);
    return response.data;
  },

  updatePet: async (id: string, data: PetFormData): Promise<{ message: string }> => {
    const response = await api.put(`/pets/${id}`, data);
    return response.data;
  },

  deletePet: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/pets/${id}`);
    return response.data;
  },

  getUserPets: async (): Promise<{ pets: Pet[] }> => {
    const response = await api.get('/pets/my-pets');
    return response.data;
  },

  getLatestPets: async (): Promise<{ pets: Pet[] }> => {
    const response = await api.get('/pets/latest');
    return response.data;
  },
};

// Animal API
export const animalAPI = {
  getRandomCat: async (): Promise<CatApiResponse> => {
    const response = await api.get('/cats/random');
    return response.data;
  },

  getRandomDog: async (): Promise<DogApiResponse> => {
    const response = await api.get('/dogs/random');
    return response.data;
  },

  getCatBreeds: async (): Promise<{ breeds: string[] }> => {
    const response = await api.get('/cats/breeds');
    return response.data;
  },

  getDogBreeds: async (): Promise<{ breeds: string[] }> => {
    const response = await api.get('/dogs/breeds');
    return response.data;
  },

  getCatDetails: async (breed: string): Promise<CatApiResponse> => {
    const response = await api.get(`/cats/details/${breed}`);
    return response.data;
  },

  getDogDetails: async (breed: string): Promise<DogApiResponse> => {
    const response = await api.get(`/dogs/details/${breed}`);
    return response.data;
  },
};

export default api;
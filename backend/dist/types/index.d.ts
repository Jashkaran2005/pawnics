export interface User {
    id: number;
    shelter: string;
    firstname?: string;
    lastname?: string;
    sheltername?: string;
    email: string;
    location: string;
    hash: string;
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
export interface Thread {
    id: number;
    user1: number;
    user2: number;
    latest: string;
    subject: string;
    counterpart_name?: string;
}
export interface Message {
    id: number;
    sender: number;
    thread_id: number;
    message: string;
    timestamp: string;
    read?: number;
    shelter?: string;
    firstname?: string;
    lastname?: string;
    sheltername?: string;
    user1?: number;
    user2?: number;
    subject?: string;
}
export interface AuthRequest extends Request {
    user?: User;
}
export interface RegisterData {
    shelter: string;
    firstname?: string;
    lastname?: string;
    sheltername?: string;
    email: string;
    location: string;
    password: string;
    password_confirm: string;
}
export interface LoginData {
    email: string;
    password: string;
}
export interface PetFormData {
    owner: number;
    name: string;
    age: string;
    gender: string;
    animal: string;
    breed: string;
    description: string;
}
//# sourceMappingURL=index.d.ts.map
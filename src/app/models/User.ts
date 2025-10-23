import { Rental } from "./Rental";

export interface User {
    id?: number;
    login: string;
    password: string;
    phone: string;
    current_rental?: Rental[];
    rental_history?: Rental[];
}

export interface AuthUserRequest {
    login: string;
    password: string;
}
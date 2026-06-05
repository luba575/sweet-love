import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

const API_BASE_URL = environment.apiUrl;

export interface AuthResponse {
  message: string;
  user: {
    id: number;
    nombre: string;
    usuario: string;
    rol: string;
    createdAt: string;
  };
}

export interface RegisterPayload {
  nombre: string;
  usuario: string;
  contrasena: string;
  rol: string;
  telefono: string | null;
}

export interface LoginPayload {
  usuario: string;
  contrasena: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  register(payload: RegisterPayload) {
    return this.http.post<AuthResponse>(`${API_BASE_URL}/api/auth/register`, payload);
  }

  login(payload: LoginPayload) {
    return this.http.post<AuthResponse>(`${API_BASE_URL}/api/auth/login`, payload);
  }
}

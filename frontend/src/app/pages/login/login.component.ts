import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface StatusState {
  state: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  status: StatusState = { state: 'idle', message: '' };

  form = this.fb.nonNullable.group({
    usuario:   ['', [Validators.required, Validators.minLength(3)]],
    contrasena:['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(private fb: FormBuilder, private api: ApiService) {}

  submit() {
    if (this.form.invalid) {
      this.status = { state: 'error', message: 'Completa los campos requeridos.' };
      return;
    }

    this.status = { state: 'loading', message: '' };
    const { usuario, contrasena } = this.form.getRawValue();

    this.api.login({ usuario, contrasena }).subscribe({
      next: (res) => {
        this.status = { state: 'success', message: res.message || 'Acceso correcto.' };
      },
      error: (err) => {
        this.status = {
          state: 'error',
          message: err?.error?.message || 'Usuario o contraseña incorrectos.'
        };
      }
    });
  }
}

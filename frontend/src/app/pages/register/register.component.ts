import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface StatusState {
  state: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  status: StatusState = { state: 'idle', message: '' };

  form = this.fb.nonNullable.group({
    nombre:    ['', [Validators.required, Validators.minLength(2)]],
    usuario:   ['', [Validators.required, Validators.minLength(3)]],
    contrasena:['', [Validators.required, Validators.minLength(6)]],
    rol:       ['', [Validators.required]],
    telefono:  ['']
  });

  constructor(private fb: FormBuilder, private api: ApiService) {}

  submit() {
    if (this.form.invalid) {
      this.status = { state: 'error', message: 'Revisa los campos antes de continuar.' };
      return;
    }

    this.status = { state: 'loading', message: '' };
    const { nombre, usuario, contrasena, rol, telefono } = this.form.getRawValue();

    this.api.register({ nombre, usuario, contrasena, rol, telefono: telefono || null }).subscribe({
      next: (res) => {
        this.status = { state: 'success', message: res.message || 'Cuenta creada correctamente.' };
        this.form.reset({ nombre: '', usuario: '', contrasena: '', rol: '', telefono: '' });
      },
      error: (err) => {
        this.status = {
          state: 'error',
          message: err?.error?.message || 'No se pudo crear la cuenta.'
        };
      }
    });
  }
}

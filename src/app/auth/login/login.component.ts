import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { appRoutes } from '../../application/routing/app-routes';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  isSubmitting = false;
  errorMessage = '';
  showPassword = false;


  readonly loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  private authService = inject(AuthService);
  private router = inject(Router);

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  get password() {
    return this.loginForm.controls.password;
  }
  onSubmit() {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    this.authService.login(this.loginForm.value.username!, this.loginForm.value.password!).subscribe({
      next: (res) => {
        // Connexion réussie, le service a stocké le token, on redirige
        this.router.navigate(['/' + appRoutes.dashboard.path]);
        this.isSubmitting = false;
      },
      error: (err) => {
        this.errorMessage = "Identifiants invalides ou problème serveur.";
        console.error(err);
        this.isSubmitting = false;
      }
    });
  }
}

import { Component, inject, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../services/auth-service';
import { ToastersService } from '../../../core/services/toast-service/toast.service';
import { Loader } from '../../../shared/components/loader/loader';
import { SpinnerService } from '../../../core/services/spinner/spinner.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private toasters = inject(ToastersService);
  private spinner = inject(SpinnerService);


  org = '';
  username = '';
  password = '';
  submitted = false;

  submit() {
    this.submitted = true;
    if (!this.username || !this.password) return;
    this.spinner.show();
    this.auth.login({ username: this.username, password: this.password })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.spinner.hide();
          if (res.success) {
            this.toasters.typeSuccess('Login successful.', 'Login Success');
            this.router.navigate(['/products']);
          } else {
            this.toasters.typeError('Invalid username or password.', 'Login Error');
          }
        },
        error: () => {
          this.spinner.hide();
          this.toasters.typeError('Login failed. Please try again.', 'Login Error');
        }
      });
    this.spinner.hide();
  }
}

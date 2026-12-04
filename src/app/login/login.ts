import {Component, inject, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthService} from '../auth';
import {MatCard} from '@angular/material/card';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatCard, MatLabel, MatError, MatFormField, MatButton, MatInput, MatFormFieldModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  errorMessage = signal('');


  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });


  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login({
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!
    }).subscribe({
      next: () => {
        this.router.navigate(['/citizens']);
      },
      error: (err) => {
        if (err.status === 0){
          this.errorMessage.set('Brak polaczenia');
        } else if (err.status === 400){
          this.errorMessage.set('Nieprawidlowy login lub haslo');
        } else {
          this.errorMessage.set('Coś poszlo nie tak. Sprobuj ponownie pozniej');
        }
      }
    });
  }
}

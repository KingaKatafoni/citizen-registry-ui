import {Component, inject, signal} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {CitizenService} from '../citizen';
import {Router, RouterLink} from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCard} from '@angular/material/card';
import {MatInput} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';

function pastDateValidator(control: AbstractControl): ValidationErrors | null {
  const dateNow = new Date().toISOString().slice(0,10);

  if(control.value >= dateNow){
    return { 'notPast': true} ;
  }
  return null;
}

@Component({
  selector: 'app-citizen-form',
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatCard, MatInput, MatSelect, MatOption, MatButton],
  templateUrl: './citizen-form.html',
  styleUrl: './citizen-form.css',
})
export class CitizenForm {
  private citizenService = inject(CitizenService);
  private router = inject(Router);
  errorMessage = signal('');

  citizenForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]),
    pesel: new FormControl('', [Validators.required, Validators.minLength(11), Validators.maxLength(11), Validators.pattern("\\d+")]),
    dateOfBirth: new FormControl('', [Validators.required, pastDateValidator]),
    gender: new FormControl('', Validators.required),
    email: new FormControl('', Validators.email),
    street: new FormControl('', Validators.required),
    buildingNumber: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    zipCode: new FormControl('', Validators.required),
    voivodeship: new FormControl('', Validators.required)
  });

  onSubmit(): void {
    if (this.citizenForm.invalid) {
      return;
    }

    const form = this.citizenForm.value;
    const citizen = {
      firstName: form.firstName!,
      lastName: form.lastName!,
      pesel: form.pesel!,
      dateOfBirth: form.dateOfBirth!,
      gender: form.gender!,
      email: form.email || undefined,
      address: {
        street: form.street!,
        buildingNumber: form.buildingNumber!,
        city: form.city!,
        zipCode: form.zipCode!,
        voivodeship: form.voivodeship!
      }
    };

    this.errorMessage.set('')
    this.citizenService.addCitizen(citizen).subscribe({
      next: () => {
        this.router.navigate(['/citizens']);
      },
      error: (err) => {
        if(err.status === 0) {
          this.errorMessage.set('Brak połączenia')
        } else if (err.status === 409){
          this.errorMessage.set('PESEL już istnieje w bazie')
        }else if (err.status === 400){
          this.errorMessage.set('Niepoprawne dane')
        } else if (err.status === 401 || err.status=== 403){
          this.errorMessage.set('Brak dostępu. Zaloguj się ponownie')
        } else {
          this.errorMessage.set('Coś poszło nie tak. Spróbuj później')
        }
      }
    })

  }
}


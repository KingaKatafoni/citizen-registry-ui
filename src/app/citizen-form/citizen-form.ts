import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CitizenService} from '../citizen';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-citizen-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './citizen-form.html',
  styleUrl: './citizen-form.css',
})
export class CitizenForm {
  private citizenService = inject(CitizenService);
  private router = inject(Router);

  citizenForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    pesel: new FormControl('', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]),
    dateOfBirth: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
    email: new FormControl(''),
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

    this.citizenService.addCitizen(citizen).subscribe(() => {
      this.router.navigate(['/citizens']);
    })
  }
}


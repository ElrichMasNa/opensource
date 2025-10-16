import { Component } from '@angular/core';
import {inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StarperuStore} from '../../../application/starperu-store';
import {Passenger} from '../../../domain/model/passengers.entity';
import {Flight} from '../../../domain/model/flights.entity';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
@Component({
  selector: 'app-passenger-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatInput],
  templateUrl: './passenger-form.html',
  styleUrl: './passenger-form.css'
})
export class PassengerForm {
private fb = inject(FormBuilder);
private route = inject(ActivatedRoute);
private router = inject(Router);
private store = inject(StarperuStore);

form = this.fb.group({
  firstName: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  lastName: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  email: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  phone: new FormControl<number | null>(null),
  flightId: new FormControl<number | null>(null),
  bookingId: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  status: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })

});
passengers = this.store.passengers;
flights = this.store.flights;
isEdit = false;
passengerId: number | null = null;

constructor() {
  this.route.params.subscribe(params => {
    this.passengerId = params['id'] ? +params['id'] : null;
    this.isEdit = !!this.passengerId;
    if (this.isEdit) {
      const passenger = this.store.passengers().find(p => p.id === this.passengerId);
      if (passenger) {
        this.form.patchValue({
          firstName: passenger.firstName,
          lastName: passenger.lastName,
          email: passenger.email,
          phone: passenger.phone,
          flightId: passenger.flightId,
          bookingId: passenger.bookingId,
          status: passenger.status,

        });
      }
    }
  });
}

submit() {
  if (this.form.invalid) return;
  const flight: Flight | null = this.store.getFlightById(this.form.value.flightId)() ?? null;
  const passenger: Passenger = new Passenger({
    id: this.passengerId ?? 0,
    firstName: this.form.value.firstName!,
    lastName: this.form.value.lastName!,
    email: this.form.value.email!,
    phone: this.form.value.phone ?? 0,
    flightId: this.form.value.flightId ?? 0,
    bookingId: this.form.value.bookingId!,
    status: this.form.value.status!,
    flights: flight ?? null
    });

  if (this.isEdit) {
    this.store.updatedPassenger(passenger);
  } else {
    this.store.addPassenger(passenger);
  }

  this.router.navigate(['learning/passengers']).then();
}
}

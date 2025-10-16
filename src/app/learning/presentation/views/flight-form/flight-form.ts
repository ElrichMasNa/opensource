import { Component } from '@angular/core';
import {inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StarperuStore} from '../../../application/starperu-store';
import {Flight} from '../../../domain/model/flights.entity';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
@Component({
  selector: 'app-flight-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './flight-form.html',
  styleUrl: './flight-form.css'
})
export class FlightForm {
private fb = inject(FormBuilder);
private route = inject(ActivatedRoute);
private router = inject(Router);
private store = inject(StarperuStore);

form = this.fb.group({
  flightNumber: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  origin: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  destination: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  departureTime: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  arrivalTime: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
});
isEdit = false;
flightId: number | null = null;

constructor() {
  this.route.params.subscribe(params => {
    this.flightId = params['id'] ? +params['id'] : null;
    this.isEdit = !!this.flightId;
    if (this.isEdit) {
      const flight = this.store.getFlightById(this.flightId)();
      if (flight) {
        this.form.patchValue({ flightNumber: flight.flightNumber });
      }
    }
  });
}

submit() {
  if (this.form.invalid) return;

  const flight: Flight = new Flight({
    id: this.flightId ?? 0,
    flightNumber: this.form.value.flightNumber!,
    origin: this.form.value.origin!,
    destination: this.form.value.destination!,
    departureTime: this.form.value.departureTime!,
    arrivalTime: this.form.value.arrivalTime!
  });

  if (this.isEdit) {
    this.store.updatedFlight(flight);
  } else {
    this.store.addFlights(flight);
  }

  this.router.navigate(['learning/flights']).then();
}
}

import { Component } from '@angular/core';
import {inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {StarperuStore} from '../../../application/starperu-store';
import {Passenger} from '../../../domain/model/passengers.entity';
import {Flight} from '../../../domain/model/flights.entity';
import {Checkin} from '../../../domain/model/checkins.entity';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatInput} from '@angular/material/input';

@Component({
  selector: 'app-checkin-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatInput],
  templateUrl: './checkin-form.html',
  styleUrl: './checkin-form.css'
})
export class CheckinForm {
private fb = inject(FormBuilder);
private route = inject(ActivatedRoute);
private router = inject(Router);
private store = inject(StarperuStore);

form = this.fb.group({
  seatNumber: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  checkinTime: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  passengerId: new FormControl<number | null>(null),
  flightId: new FormControl<number | null>(null),
});
checkins = this.store.checkins;
passengers = this.store.passengers;
flights = this.store.flights;
isEdit = false;
checkinId: number | null = null;

constructor() {
  this.route.params.subscribe(params => {
    this.checkinId = params['id'] ? +params['id'] : null;
    this.isEdit = !!this.checkinId;
    if (this.isEdit) {
      const checkin = this.store.checkins().find(p => p.id === this.checkinId);
      if (checkin) {
        this.form.patchValue({
          flightId: checkin.flightId,
          passengerId: checkin.passengerId,
          checkinTime: checkin.checkinTime,
          seatNumber: checkin.seatNumber,
        });
      }
    }
  });
}

submit() {
  if (this.form.invalid) return;
  const flight: Flight | null = this.store.getFlightById(this.form.value.flightId)() ?? null;
  const passenger: Passenger | null = this.store.getPassengerById(this.form.value.passengerId)() ?? null;
  const checkins: Checkin = new Checkin({
    id: this.checkinId ?? 0,
    flightId: this.form.value.flightId ?? 0,
    passengerId: this.form.value.passengerId ?? 0,
    checkinTime: this.form.value.checkinTime!,
    seatNumber: this.form.value.seatNumber!,
    flight: flight ?? null,
    passenger: passenger ?? null
    });

  if (this.isEdit) {
    this.store.updatedCheckin(checkins);
  } else {
    this.store.addCheckin(checkins);
  }

  this.router.navigate(['learning/checkins']).then();
}
}

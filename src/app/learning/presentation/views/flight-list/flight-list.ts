import { Component } from '@angular/core';
import {inject} from '@angular/core';
import {Router} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatTableModule} from '@angular/material/table';
import {StarperuStore} from '../../../application/starperu-store';
import {MatError} from '@angular/material/form-field';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-flight-list',
  imports: [MatTableModule, MatButtonModule, MatError, MatProgressSpinner],
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.css'
})
export class FlightList {
readonly store = inject(StarperuStore);
protected router = inject(Router);

displayedColumns: string[] = ['id', 'name', 'actions'];

editFlight(id: number) {
  this.router.navigate(['learning/flight/edit', id]).then();
}

deleteFlight(id: number) {
  this.store.deleteFlight(id);
}
}

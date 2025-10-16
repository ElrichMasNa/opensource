import { Component } from '@angular/core';
import {inject} from '@angular/core';
import {StarperuStore} from '../../../application/starperu-store';
import {Router} from '@angular/router';
import {MatError} from '@angular/material/form-field';
import {MatCell, MatCellDef, MatColumnDef, MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable} from '@angular/material/table';
import {MatButton} from '@angular/material/button';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-passenger-list',
  imports: [MatError, MatTable, MatHeaderCellDef, MatCellDef, MatColumnDef, MatHeaderCell,
                MatCell, MatHeaderRowDef, MatRowDef, MatButton, MatHeaderRow, MatRow, MatProgressSpinner],
  templateUrl: './passenger-list.html',
  styleUrl: './passenger-list.css'
})
export class PassengerList {
readonly store = inject(StarperuStore);
protected router = inject(Router);

displayedColumns: string[] = ['id', 'title', 'description', 'category', 'actions'];

editPassenger(id: number) {
  this.router.navigate(['learning/passengers/edit', id]).then();
}

deletePassenger(id: number) {
  this.store.deletePassenger(id);
}
}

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
  selector: 'app-checkin-list',
  imports: [MatError, MatTable, MatHeaderCellDef, MatCellDef, MatColumnDef, MatHeaderCell,
              MatCell, MatHeaderRowDef, MatRowDef, MatButton, MatHeaderRow, MatRow, MatProgressSpinner],
  templateUrl: './checkin-list.html',
  styleUrl: './checkin-list.css'
})
export class CheckinList {
readonly store = inject(StarperuStore);
protected router = inject(Router);

displayedColumns: string[] = ['id', 'title', 'description', 'category', 'actions'];

editCheckin(id: number) {
  this.router.navigate(['learning/checkins/edit', id]).then();
}

deleteCheckin(id: number) {
  this.store.deleteCheckin(id);
}
}

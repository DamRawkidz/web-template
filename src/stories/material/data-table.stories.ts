import { AfterViewInit, Component, Input, OnChanges, ViewChild } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

interface Element {
  position: number;
  name: string;
  weight: number;
  symbol: string;
}

const ELEMENTS: Element[] = [
  'Hydrogen H 1.0079', 'Helium He 4.0026', 'Lithium Li 6.941', 'Beryllium Be 9.0122', 'Boron B 10.811',
  'Carbon C 12.0107', 'Nitrogen N 14.0067', 'Oxygen O 15.9994', 'Fluorine F 18.9984', 'Neon Ne 20.1797',
  'Sodium Na 22.9897', 'Magnesium Mg 24.305',
].map((row, i) => {
  const [name, symbol, weight] = row.split(' ');
  return { position: i + 1, name, symbol, weight: +weight };
});

@Component({
  selector: 'story-data-table',
  imports: [MatTableModule, MatSortModule, MatPaginatorModule, MatFormFieldModule, MatInputModule],
  template: `
    @if (filterable) {
      <mat-form-field>
        <mat-label>Filter</mat-label>
        <input matInput (keyup)="applyFilter($any($event.target).value)" />
      </mat-form-field>
    }
    <table mat-table [dataSource]="dataSource" matSort class="mat-elevation-z1" style="width: 100%">
      <ng-container matColumnDef="position">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>No.</th>
        <td mat-cell *matCellDef="let e">{{ e.position }}</td>
      </ng-container>
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
        <td mat-cell *matCellDef="let e">{{ e.name }}</td>
      </ng-container>
      <ng-container matColumnDef="weight">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Weight</th>
        <td mat-cell *matCellDef="let e">{{ e.weight }}</td>
      </ng-container>
      <ng-container matColumnDef="symbol">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Symbol</th>
        <td mat-cell *matCellDef="let e">{{ e.symbol }}</td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="columns"></tr>
      <tr mat-row *matRowDef="let row; columns: columns"></tr>
      <tr class="mat-row" *matNoDataRow><td class="mat-cell" [attr.colspan]="columns.length">No data</td></tr>
    </table>
    <mat-paginator [pageSize]="pageSize" [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons />`,
})
class DataTableComponent implements AfterViewInit, OnChanges {
  @Input() pageSize = 5;
  @Input() filterable = true;
  @Input() data: Element[] = ELEMENTS;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  columns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource<Element>(ELEMENTS);

  ngOnChanges() {
    this.dataSource.data = this.data;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
  }
}

const meta: Meta<DataTableComponent> = {
  title: 'Material/Data Table',
  component: DataTableComponent,
  args: { pageSize: 5, filterable: true, data: ELEMENTS },
};
export default meta;

export const TableWithSortAndPaginator: StoryObj<DataTableComponent> = {};

export const Empty: StoryObj<DataTableComponent> = {
  args: { data: [] },
};

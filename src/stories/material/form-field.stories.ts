import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';

type FieldArgs = { label: string; placeholder: string; hint: string; appearance: 'fill' | 'outline'; disabled: boolean };

const meta: Meta<FieldArgs> = {
  title: 'Material/Form Field',
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatAutocompleteModule,
        MatDatepickerModule,
        MatIconModule,
      ],
    }),
  ],
  args: { label: 'Label', placeholder: 'Placeholder', hint: 'Hint text', appearance: 'fill', disabled: false },
  argTypes: { appearance: { control: 'inline-radio', options: ['fill', 'outline'] } },
};
export default meta;
type Story = StoryObj<FieldArgs>;

export const Input: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <mat-icon matPrefix>search</mat-icon>
        <input matInput [placeholder]="placeholder" [disabled]="disabled" />
        <mat-hint>{{ hint }}</mat-hint>
      </mat-form-field>`,
  }),
};

export const Textarea: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-form-field [appearance]="appearance" style="width: 320px">
        <mat-label>{{ label }}</mat-label>
        <textarea matInput rows="4" [placeholder]="placeholder" [disabled]="disabled"></textarea>
        <mat-hint>{{ hint }}</mat-hint>
      </mat-form-field>`,
  }),
};

export const WithError: Story = {
  args: { label: 'Email', placeholder: 'name@example.com' },
  render: (args) => ({
    props: args,
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <input matInput type="email" [placeholder]="placeholder" ngModel email required #email="ngModel" />
        @if (email.hasError('required')) { <mat-error>Email is required</mat-error> }
        @if (email.hasError('email')) { <mat-error>Invalid email</mat-error> }
      </mat-form-field>`,
  }),
};

export const Select: Story = {
  args: { label: 'Fruit' },
  render: (args) => ({
    props: { ...args, fruits: ['Apple', 'Banana', 'Mango', 'Orange'] },
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <mat-select [disabled]="disabled">
          @for (f of fruits; track f) { <mat-option [value]="f">{{ f }}</mat-option> }
        </mat-select>
        <mat-hint>{{ hint }}</mat-hint>
      </mat-form-field>`,
  }),
};

export const MultiSelect: Story = {
  args: { label: 'Toppings' },
  render: (args) => ({
    props: { ...args, toppings: ['Cheese', 'Mushroom', 'Onion', 'Pepperoni'] },
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <mat-select multiple [disabled]="disabled">
          @for (t of toppings; track t) { <mat-option [value]="t">{{ t }}</mat-option> }
        </mat-select>
      </mat-form-field>`,
  }),
};

export const Autocomplete: Story = {
  args: { label: 'Province' },
  render: (args) => ({
    props: { ...args, options: ['Bangkok', 'Chiang Mai', 'Chon Buri', 'Khon Kaen', 'Phuket'] },
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <input matInput [matAutocomplete]="auto" [disabled]="disabled" #q (input)="0" />
        <mat-autocomplete #auto="matAutocomplete">
          @for (o of options; track o) {
            @if (o.toLowerCase().includes(q.value.toLowerCase())) { <mat-option [value]="o">{{ o }}</mat-option> }
          }
        </mat-autocomplete>
      </mat-form-field>`,
  }),
};

export const Datepicker: Story = {
  args: { label: 'Choose a date' },
  render: (args) => ({
    props: args,
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <input matInput [matDatepicker]="picker" [disabled]="disabled" />
        <mat-datepicker-toggle matIconSuffix [for]="picker" />
        <mat-datepicker #picker />
      </mat-form-field>`,
  }),
};

export const DateRange: Story = {
  args: { label: 'Date range' },
  render: (args) => ({
    props: args,
    template: `
      <mat-form-field [appearance]="appearance">
        <mat-label>{{ label }}</mat-label>
        <mat-date-range-input [rangePicker]="picker" [disabled]="disabled">
          <input matStartDate placeholder="Start" />
          <input matEndDate placeholder="End" />
        </mat-date-range-input>
        <mat-datepicker-toggle matIconSuffix [for]="picker" />
        <mat-date-range-picker #picker />
      </mat-form-field>`,
  }),
};

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

const meta: Meta = {
  title: 'Material/Indicators',
  decorators: [
    moduleMetadata({
      imports: [
        MatBadgeModule,
        MatButtonModule,
        MatChipsModule,
        MatIconModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj;

export const Icon: Story = {
  args: { icon: 'home', color: 'primary' },
  argTypes: { color: { control: 'select', options: ['primary', 'accent', 'warn', undefined] } },
  render: (args) => ({ props: args, template: `<mat-icon [color]="color">{{ icon }}</mat-icon>` }),
};

export const Badge: Story = {
  args: { content: '4', color: 'warn', position: 'above after', hidden: false },
  argTypes: {
    color: { control: 'select', options: ['primary', 'accent', 'warn'] },
    position: { control: 'select', options: ['above after', 'above before', 'below after', 'below before'] },
  },
  render: (args) => ({
    props: args,
    template: `
      <mat-icon [matBadge]="content" [matBadgeColor]="color" [matBadgePosition]="position" [matBadgeHidden]="hidden" aria-hidden="false">notifications</mat-icon>
      <button mat-stroked-button [matBadge]="content" [matBadgeColor]="color" [matBadgePosition]="position" [matBadgeHidden]="hidden" style="margin-left: 32px">Inbox</button>`,
  }),
};

export const Chips: Story = {
  render: () => ({
    props: { items: ['Angular', 'Material', 'Storybook'] },
    template: `
      <mat-chip-set aria-label="Chips">
        @for (i of items; track i) { <mat-chip>{{ i }}</mat-chip> }
        <mat-chip disabled>Disabled</mat-chip>
      </mat-chip-set>
      <br />
      <mat-chip-listbox aria-label="Selectable chips" multiple>
        @for (i of items; track i) { <mat-chip-option [selected]="$first">{{ i }}</mat-chip-option> }
      </mat-chip-listbox>`,
  }),
};

export const ProgressBar: Story = {
  args: { mode: 'determinate', value: 40, bufferValue: 70 },
  argTypes: {
    mode: { control: 'select', options: ['determinate', 'indeterminate', 'buffer', 'query'] },
    value: { control: { type: 'range', min: 0, max: 100 } },
    bufferValue: { control: { type: 'range', min: 0, max: 100 } },
  },
  render: (args) => ({
    props: args,
    template: `<mat-progress-bar [mode]="mode" [value]="value" [bufferValue]="bufferValue" />`,
  }),
};

export const ProgressSpinner: Story = {
  args: { mode: 'indeterminate', value: 60, diameter: 48 },
  argTypes: {
    mode: { control: 'inline-radio', options: ['determinate', 'indeterminate'] },
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
  render: (args) => ({
    props: args,
    template: `<mat-progress-spinner [mode]="mode" [value]="value" [diameter]="diameter" />`,
  }),
};

export const Tooltip: Story = {
  args: { message: 'Tooltip text', position: 'below' },
  argTypes: { position: { control: 'select', options: ['above', 'below', 'left', 'right', 'before', 'after'] } },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 48px">
        <button mat-stroked-button [matTooltip]="message" [matTooltipPosition]="position">Hover me</button>
      </div>`,
  }),
};

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';

type ButtonArgs = { label: string; color: 'primary' | 'accent' | 'warn' | undefined; disabled: boolean };

const meta: Meta<ButtonArgs> = {
  title: 'Material/Button',
  decorators: [moduleMetadata({ imports: [MatButtonModule, MatButtonToggleModule, MatIconModule] })],
  args: { label: 'Button', color: 'primary', disabled: false },
  argTypes: {
    color: { control: 'select', options: ['primary', 'accent', 'warn', undefined] },
  },
};
export default meta;
type Story = StoryObj<ButtonArgs>;

export const Text: Story = {
  render: (args) => ({ props: args, template: `<button mat-button [color]="color" [disabled]="disabled">{{ label }}</button>` }),
};

export const Filled: Story = {
  render: (args) => ({ props: args, template: `<button mat-flat-button [color]="color" [disabled]="disabled">{{ label }}</button>` }),
};

export const Outlined: Story = {
  render: (args) => ({ props: args, template: `<button mat-stroked-button [color]="color" [disabled]="disabled">{{ label }}</button>` }),
};

export const Raised: Story = {
  render: (args) => ({ props: args, template: `<button mat-raised-button [color]="color" [disabled]="disabled">{{ label }}</button>` }),
};

export const Icon: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-icon-button [color]="color" [disabled]="disabled" aria-label="Favorite"><mat-icon>favorite</mat-icon></button>
      <button mat-fab [color]="color" [disabled]="disabled" aria-label="Add"><mat-icon>add</mat-icon></button>
      <button mat-mini-fab [color]="color" [disabled]="disabled" aria-label="Edit"><mat-icon>edit</mat-icon></button>
      <button mat-fab extended [color]="color" [disabled]="disabled"><mat-icon>add</mat-icon>{{ label }}</button>`,
  }),
};

export const Toggle: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-button-toggle-group [disabled]="disabled" value="center" aria-label="Alignment">
        <mat-button-toggle value="left"><mat-icon>format_align_left</mat-icon></mat-button-toggle>
        <mat-button-toggle value="center"><mat-icon>format_align_center</mat-icon></mat-button-toggle>
        <mat-button-toggle value="right"><mat-icon>format_align_right</mat-icon></mat-button-toggle>
      </mat-button-toggle-group>`,
  }),
};

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';

type ControlArgs = { label: string; checked: boolean; disabled: boolean; color: 'primary' | 'accent' | 'warn' };

const meta: Meta<ControlArgs> = {
  title: 'Material/Selection Controls',
  decorators: [moduleMetadata({ imports: [MatCheckboxModule, MatRadioModule, MatSlideToggleModule, MatSliderModule] })],
  args: { label: 'Label', checked: true, disabled: false, color: 'primary' },
  argTypes: { color: { control: 'select', options: ['primary', 'accent', 'warn'] } },
};
export default meta;
type Story = StoryObj<ControlArgs>;

export const Checkbox: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-checkbox [checked]="checked" [disabled]="disabled" [color]="color">{{ label }}</mat-checkbox>
      <mat-checkbox [indeterminate]="true" [disabled]="disabled" [color]="color">Indeterminate</mat-checkbox>`,
  }),
};

export const Radio: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-radio-group [disabled]="disabled" [color]="color" value="1" aria-label="Options">
        <mat-radio-button value="1">Option 1</mat-radio-button>
        <mat-radio-button value="2">Option 2</mat-radio-button>
        <mat-radio-button value="3">Option 3</mat-radio-button>
      </mat-radio-group>`,
  }),
};

export const SlideToggle: Story = {
  render: (args) => ({
    props: args,
    template: `<mat-slide-toggle [checked]="checked" [disabled]="disabled" [color]="color">{{ label }}</mat-slide-toggle>`,
  }),
};

export const Slider: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mat-slider [disabled]="disabled" [color]="color" min="0" max="100" step="5" discrete showTickMarks style="width: 300px">
        <input matSliderThumb value="40" />
      </mat-slider>
      <br />
      <mat-slider [disabled]="disabled" [color]="color" min="0" max="100" style="width: 300px">
        <input matSliderStartThumb value="20" />
        <input matSliderEndThumb value="70" />
      </mat-slider>`,
  }),
};

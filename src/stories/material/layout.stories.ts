import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatGridListModule } from '@angular/material/grid-list';

const meta: Meta = {
  title: 'Material/Layout',
  decorators: [
    moduleMetadata({
      imports: [
        MatButtonModule,
        MatCardModule,
        MatDividerModule,
        MatExpansionModule,
        MatIconModule,
        MatListModule,
        MatSidenavModule,
        MatStepperModule,
        MatTabsModule,
        MatToolbarModule,
        MatGridListModule,
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj;

export const Card: Story = {
  args: { title: 'Card title', subtitle: 'Subtitle', content: 'Cards contain content and actions about a single subject.' },
  render: (args) => ({
    props: args,
    template: `
      <mat-card appearance="outlined" style="max-width: 360px">
        <mat-card-header>
          <mat-card-title>{{ title }}</mat-card-title>
          <mat-card-subtitle>{{ subtitle }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content><p>{{ content }}</p></mat-card-content>
        <mat-card-actions align="end">
          <button mat-button>Cancel</button>
          <button mat-flat-button color="primary">OK</button>
        </mat-card-actions>
      </mat-card>`,
  }),
};

export const Toolbar: Story = {
  args: { title: 'My App' },
  render: (args) => ({
    props: args,
    template: `
      <mat-toolbar color="primary">
        <button mat-icon-button aria-label="Menu"><mat-icon>menu</mat-icon></button>
        <span>{{ title }}</span>
        <span style="flex: 1 1 auto"></span>
        <button mat-icon-button aria-label="Account"><mat-icon>account_circle</mat-icon></button>
      </mat-toolbar>`,
  }),
};

export const Sidenav: Story = {
  args: { opened: true, mode: 'side' },
  argTypes: { mode: { control: 'inline-radio', options: ['side', 'over', 'push'] } },
  render: (args) => ({
    props: args,
    template: `
      <mat-sidenav-container style="height: 320px; border: 1px solid #ddd">
        <mat-sidenav [opened]="opened" [mode]="mode">
          <mat-nav-list>
            <a mat-list-item href="#"><mat-icon matListItemIcon>home</mat-icon><span matListItemTitle>Home</span></a>
            <a mat-list-item href="#"><mat-icon matListItemIcon>settings</mat-icon><span matListItemTitle>Settings</span></a>
          </mat-nav-list>
        </mat-sidenav>
        <mat-sidenav-content style="padding: 16px">Main content</mat-sidenav-content>
      </mat-sidenav-container>`,
  }),
};

export const List: Story = {
  render: () => ({
    props: { items: [
      { icon: 'folder', title: 'Photos', line: 'Jan 1, 2026' },
      { icon: 'folder', title: 'Recipes', line: 'Jan 17, 2026' },
      { icon: 'description', title: 'Notes', line: 'Feb 28, 2026' },
    ] },
    template: `
      <mat-list style="max-width: 360px">
        @for (i of items; track i.title) {
          <mat-list-item>
            <mat-icon matListItemIcon>{{ i.icon }}</mat-icon>
            <div matListItemTitle>{{ i.title }}</div>
            <div matListItemLine>{{ i.line }}</div>
          </mat-list-item>
          <mat-divider />
        }
      </mat-list>`,
  }),
};

export const Tabs: Story = {
  render: () => ({
    template: `
      <mat-tab-group>
        <mat-tab label="First"><p style="padding: 16px">Content 1</p></mat-tab>
        <mat-tab label="Second"><p style="padding: 16px">Content 2</p></mat-tab>
        <mat-tab label="Disabled" disabled></mat-tab>
      </mat-tab-group>`,
  }),
};

export const Expansion: Story = {
  args: { multi: false },
  render: (args) => ({
    props: args,
    template: `
      <mat-accordion [multi]="multi" style="display: block; max-width: 480px">
        <mat-expansion-panel expanded>
          <mat-expansion-panel-header>
            <mat-panel-title>Personal data</mat-panel-title>
            <mat-panel-description>Name and age</mat-panel-description>
          </mat-expansion-panel-header>
          <p>Panel content</p>
        </mat-expansion-panel>
        <mat-expansion-panel>
          <mat-expansion-panel-header><mat-panel-title>Address</mat-panel-title></mat-expansion-panel-header>
          <p>Panel content</p>
        </mat-expansion-panel>
      </mat-accordion>`,
  }),
};

export const Stepper: Story = {
  args: { orientation: 'horizontal', linear: false },
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
  render: (args) => ({
    props: args,
    template: `
      <mat-stepper [orientation]="orientation" [linear]="linear">
        <mat-step label="Fill out your name">
          <p>Step 1</p>
          <button mat-button matStepperNext>Next</button>
        </mat-step>
        <mat-step label="Fill out your address">
          <p>Step 2</p>
          <button mat-button matStepperPrevious>Back</button>
          <button mat-button matStepperNext>Next</button>
        </mat-step>
        <mat-step label="Done">
          <p>You are now done.</p>
          <button mat-button matStepperPrevious>Back</button>
        </mat-step>
      </mat-stepper>`,
  }),
};

export const GridList: Story = {
  render: () => ({
    props: { tiles: [
      { text: 'One', cols: 3, rows: 1, color: 'lightblue' },
      { text: 'Two', cols: 1, rows: 2, color: 'lightgreen' },
      { text: 'Three', cols: 1, rows: 1, color: 'lightpink' },
      { text: 'Four', cols: 2, rows: 1, color: '#DDBDF1' },
    ] },
    template: `
      <mat-grid-list cols="4" rowHeight="100px">
        @for (t of tiles; track t.text) {
          <mat-grid-tile [colspan]="t.cols" [rowspan]="t.rows" [style.background]="t.color">{{ t.text }}</mat-grid-tile>
        }
      </mat-grid-list>`,
  }),
};

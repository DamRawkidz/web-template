import { Component, Input, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'story-dialog-content',
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>{{ data.message }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" [mat-dialog-close]="true">Confirm</button>
    </mat-dialog-actions>`,
})
class DialogContentComponent {
  data = inject<{ title: string; message: string }>(MAT_DIALOG_DATA);
}

@Component({
  selector: 'story-dialog-launcher',
  imports: [MatButtonModule],
  template: `<button mat-flat-button color="primary" (click)="open()">Open dialog</button>`,
})
class DialogLauncherComponent {
  private dialog = inject(MatDialog);
  @Input() title = 'Delete item?';
  @Input() message = 'This action cannot be undone.';

  open() {
    this.dialog.open(DialogContentComponent, { data: { title: this.title, message: this.message } });
  }
}

@Component({
  selector: 'story-snackbar-launcher',
  imports: [MatButtonModule],
  template: `<button mat-flat-button color="primary" (click)="open()">Show snackbar</button>`,
})
class SnackbarLauncherComponent {
  private snackBar = inject(MatSnackBar);
  @Input() message = 'Saved successfully';
  @Input() action = 'Undo';
  @Input() duration = 3000;

  open() {
    this.snackBar.open(this.message, this.action, { duration: this.duration });
  }
}

@Component({
  selector: 'story-bottom-sheet-content',
  imports: [MatListModule],
  template: `
    <mat-nav-list>
      <a mat-list-item href="#"><span matListItemTitle>Google Docs</span><span matListItemLine>Embed a document</span></a>
      <a mat-list-item href="#"><span matListItemTitle>Google Sheets</span><span matListItemLine>Embed a spreadsheet</span></a>
    </mat-nav-list>`,
})
class BottomSheetContentComponent {}

@Component({
  selector: 'story-bottom-sheet-launcher',
  imports: [MatButtonModule],
  template: `<button mat-flat-button color="primary" (click)="open()">Open bottom sheet</button>`,
})
class BottomSheetLauncherComponent {
  private bottomSheet = inject(MatBottomSheet);

  open() {
    this.bottomSheet.open(BottomSheetContentComponent);
  }
}

// Overlays render into the CDK overlay container on <body>, outside the story root
const openAndExpect = (trigger: string | RegExp, overlay: string | RegExp) =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: trigger }));
    const el = await within(document.body).findByText(overlay);
    await waitFor(() => expect(el).toBeVisible());
  };

const meta: Meta = {
  title: 'Material/Overlays',
  decorators: [
    moduleMetadata({
      imports: [
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatDialogModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        DialogLauncherComponent,
        SnackbarLauncherComponent,
        BottomSheetLauncherComponent,
      ],
    }),
  ],
};
export default meta;

export const Menu: StoryObj = {
  render: () => ({
    template: `
      <button mat-icon-button [matMenuTriggerFor]="menu" aria-label="More"><mat-icon>more_vert</mat-icon></button>
      <mat-menu #menu="matMenu">
        <button mat-menu-item><mat-icon>edit</mat-icon><span>Edit</span></button>
        <button mat-menu-item [matMenuTriggerFor]="share"><mat-icon>share</mat-icon><span>Share</span></button>
        <button mat-menu-item disabled><mat-icon>delete</mat-icon><span>Delete</span></button>
      </mat-menu>
      <mat-menu #share="matMenu">
        <button mat-menu-item>Email</button>
        <button mat-menu-item>Copy link</button>
      </mat-menu>`,
  }),
  play: openAndExpect('More', 'Edit'),
};

export const Dialog: StoryObj<DialogLauncherComponent> = {
  render: (args) => ({
    props: args,
    template: `<story-dialog-launcher [title]="title" [message]="message" />`,
  }),
  args: { title: 'Delete item?', message: 'This action cannot be undone.' },
  play: openAndExpect('Open dialog', 'This action cannot be undone.'),
};

export const Snackbar: StoryObj<SnackbarLauncherComponent> = {
  render: (args) => ({
    props: args,
    template: `<story-snackbar-launcher [message]="message" [action]="action" [duration]="duration" />`,
  }),
  args: { message: 'Saved successfully', action: 'Undo', duration: 3000 },
  play: openAndExpect('Show snackbar', 'Saved successfully'),
};

export const BottomSheet: StoryObj = {
  render: () => ({ template: `<story-bottom-sheet-launcher />` }),
  play: openAndExpect('Open bottom sheet', 'Google Docs'),
};

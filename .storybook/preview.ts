import { LOCALE_ID } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { applicationConfig, type Preview } from '@storybook/angular-vite';
import { AppDateAdapter, PICK_FORMATS } from '../src/app/shared/shared';

const preview: Preview = {
  // Same Material providers as src/main.ts so components look and behave like in the app
  decorators: [
    applicationConfig({
      providers: [
        provideAnimations(),
        { provide: LOCALE_ID, useValue: 'th-TH' },
        { provide: MAT_DATE_FORMATS, useValue: PICK_FORMATS },
        { provide: DateAdapter, useClass: AppDateAdapter },
        { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'fill' } },
      ],
    }),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;

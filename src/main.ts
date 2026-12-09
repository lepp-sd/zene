/*
 * File: main.ts
 * Author: Lengyel Péter
 * Group: IIE
 * Date: 2026-12-09
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

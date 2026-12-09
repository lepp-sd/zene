/*
 * File: app.routes.ts
 * Author: Lengyel Péter
 * Group: IIE
 * Date: 2026-12-09
 */

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Lista } from './lista/lista';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'lista', component: Lista },
  { path: 'about', component: About }
];
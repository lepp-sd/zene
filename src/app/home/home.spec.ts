/*
* File: lista.component.ts
* Author: Lengyel Péter
* Copyright: 2026, Lengyel Péter
* Group: Szoft II/E 
* Date: 2026-12-08
* Github: https://github.com/lepp-sd/
* Licenc: MIT
*/

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

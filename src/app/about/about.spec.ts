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
import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

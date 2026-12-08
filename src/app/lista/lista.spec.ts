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
import { Lista } from './lista';

describe('Lista', () => {
  let component: Lista;
  let fixture: ComponentFixture<Lista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lista],
    }).compileComponents();

    fixture = TestBed.createComponent(Lista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

/*
 * File: lista.spec.ts
 * Author: Lengyel Péter
 * Group: IIE
 * Date: 2026-12-09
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

  it('should render the albums, mark albums over 50 minutes, and show the total', () => {
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('tbody tr').length).toBe(8);
    expect(element.querySelectorAll('.double-album').length).toBe(1);
    expect(element.querySelector('.double-album')?.textContent).toContain('Dupla album');
    expect(element.querySelector('.total')?.textContent).toContain('389 perc');
  });
});

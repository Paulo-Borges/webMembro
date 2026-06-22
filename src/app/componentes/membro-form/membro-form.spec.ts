import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembroForm } from './membro-form';

describe('MembroForm', () => {
  let component: MembroForm;
  let fixture: ComponentFixture<MembroForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembroForm],
    }).compileComponents();

    fixture = TestBed.createComponent(MembroForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

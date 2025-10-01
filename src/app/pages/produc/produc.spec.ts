import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Produc } from './produc';

describe('Produc', () => {
  let component: Produc;
  let fixture: ComponentFixture<Produc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Produc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Produc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

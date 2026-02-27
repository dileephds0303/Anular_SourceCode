import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BvmarkCustomerPortal } from './bvmark-customer-portal';

describe('BvmarkCustomerPortal', () => {
  let component: BvmarkCustomerPortal;
  let fixture: ComponentFixture<BvmarkCustomerPortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BvmarkCustomerPortal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BvmarkCustomerPortal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

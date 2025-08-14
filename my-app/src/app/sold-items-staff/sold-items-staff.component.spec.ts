import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoldItemsStaffComponent } from './sold-items-staff.component';

describe('SoldItemsStaffComponent', () => {
  let component: SoldItemsStaffComponent;
  let fixture: ComponentFixture<SoldItemsStaffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoldItemsStaffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoldItemsStaffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResgisterStaffComponent } from './resgister-staff.component';

describe('ResgisterStaffComponent', () => {
  let component: ResgisterStaffComponent;
  let fixture: ComponentFixture<ResgisterStaffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResgisterStaffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResgisterStaffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

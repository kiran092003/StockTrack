import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopUpstaffComponent } from './pop-upstaff.component';

describe('PopUpstaffComponent', () => {
  let component: PopUpstaffComponent;
  let fixture: ComponentFixture<PopUpstaffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopUpstaffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopUpstaffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoldItemsAdminComponent } from './sold-items-admin.component';

describe('SoldItemsAdminComponent', () => {
  let component: SoldItemsAdminComponent;
  let fixture: ComponentFixture<SoldItemsAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoldItemsAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoldItemsAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

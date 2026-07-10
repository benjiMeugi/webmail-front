import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpinnerLoaderOverlayComponent } from './spinner-loader-overlay.component';

describe('SpinnerLoaderOverlayComponent', () => {
  let component: SpinnerLoaderOverlayComponent;
  let fixture: ComponentFixture<SpinnerLoaderOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpinnerLoaderOverlayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpinnerLoaderOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

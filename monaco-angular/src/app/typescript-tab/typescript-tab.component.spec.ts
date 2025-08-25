import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypescriptTabComponent } from './typescript-tab.component';

describe('TypescriptTabComponent', () => {
  let component: TypescriptTabComponent;
  let fixture: ComponentFixture<TypescriptTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypescriptTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypescriptTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

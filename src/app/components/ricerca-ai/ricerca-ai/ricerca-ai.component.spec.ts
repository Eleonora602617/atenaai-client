import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaAiComponent } from './ricerca-ai.component';

describe('RicercaAiComponent', () => {
  let component: RicercaAiComponent;
  let fixture: ComponentFixture<RicercaAiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RicercaAiComponent]
    });
    fixture = TestBed.createComponent(RicercaAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

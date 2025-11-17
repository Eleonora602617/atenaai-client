import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaAvanzataComponent } from './ricerca-avanzata.component';

describe('RicercaAvanzataComponent', () => {
  let component: RicercaAvanzataComponent;
  let fixture: ComponentFixture<RicercaAvanzataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RicercaAvanzataComponent]
    });
    fixture = TestBed.createComponent(RicercaAvanzataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

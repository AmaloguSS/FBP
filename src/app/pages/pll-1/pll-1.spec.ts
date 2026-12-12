import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pll1 } from './pll-1';

describe('Pll1', () => {
  let component: Pll1;
  let fixture: ComponentFixture<Pll1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pll1],
    }).compileComponents();

    fixture = TestBed.createComponent(Pll1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

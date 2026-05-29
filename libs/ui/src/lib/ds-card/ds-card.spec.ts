import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DsCard } from './ds-card';

describe('DsCard', () => {
  let component: DsCard;
  let fixture: ComponentFixture<DsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(DsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

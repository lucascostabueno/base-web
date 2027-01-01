import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableActiveFiltersComponent } from './table-active-filters.component';

describe('TableActiveFiltersComponent', () => {
  let component: TableActiveFiltersComponent;
  let fixture: ComponentFixture<TableActiveFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableActiveFiltersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableActiveFiltersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

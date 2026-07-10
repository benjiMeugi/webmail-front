import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface SearchScope {
  subject: boolean;
  body: boolean;
  from: boolean;
  to: boolean;
}

export interface SearchFilters {
  query: string;
  scope: SearchScope;
  dateFrom: string | null;
  dateTo: string | null;
}

@Component({
  selector: 'app-search-filter',
  imports: [FormsModule],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.scss'
})
export class SearchFilterComponent {
  @Output() search = new EventEmitter<SearchFilters>();
  @Output() closed = new EventEmitter<void>();

  query = '';
  scopeSubject = true;
  scopeBody = true;
  scopeFrom = false;
  scopeTo = false;
  dateFrom = '';
  dateTo = '';

  onSubmit(): void {
    this.search.emit({
      query: this.query.trim(),
      scope: {
        subject: this.scopeSubject,
        body: this.scopeBody,
        from: this.scopeFrom,
        to: this.scopeTo,
      },
      dateFrom: this.dateFrom || null,
      dateTo: this.dateTo || null,
    });
    this.closed.emit();
  }

  onReset(): void {
    this.query = '';
    this.scopeSubject = true;
    this.scopeBody = true;
    this.scopeFrom = false;
    this.scopeTo = false;
    this.dateFrom = '';
    this.dateTo = '';
  }
}

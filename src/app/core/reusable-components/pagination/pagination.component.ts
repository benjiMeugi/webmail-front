import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent {
  @Input({ required: true }) currentPage = 1;
  @Input({ required: true }) lastPage = 1;
  @Input({ required: true }) perPage = 10;
  @Input({ required: true }) total = 0;
  @Input() perPageOptions: number[] = [10, 20, 50, 100];

  @Output() pageChange = new EventEmitter<number>();
  @Output() perPageChange = new EventEmitter<number>();

  get isFirstPage(): boolean {
    return this.currentPage <= 1;
  }

  get isLastPage(): boolean {
    return this.currentPage >= this.lastPage;
  }

  /** Index du premier élément affiché sur la page actuelle, pour le texte "X–Y sur Z" */
  get rangeStart(): number {
    if (this.total === 0) return 0;
    return (this.currentPage - 1) * this.perPage + 1;
  }

  get rangeEnd(): number {
    return Math.min(this.currentPage * this.perPage, this.total);
  }

  onPerPageChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.perPageChange.emit(Number(value));
  }
}

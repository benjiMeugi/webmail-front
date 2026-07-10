import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-spinner-loader-overlay',
  imports: [],
  templateUrl: './spinner-loader-overlay.component.html',
  styleUrl: './spinner-loader-overlay.component.scss'
})
export class SpinnerLoaderOverlayComponent {
  @Input() isLoading = false;

}

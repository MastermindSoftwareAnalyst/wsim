import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html'
})
export class EmptyStateComponent {
  @Input() icon = 'fa-inbox';
  @Input() title = 'No data found';
  @Input() message = '';
  @Input() actionText = '';
  @Input() actionRoute = '';
}

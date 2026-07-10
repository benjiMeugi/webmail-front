import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Message } from '../../application/models/message';
import { RelativeDatePipe } from '../../core/pipe/relative-date.pipe';

@Component({
  selector: 'app-message-list-item',
  imports: [RelativeDatePipe],
  templateUrl: './message-list-item.component.html',
  styleUrl: './message-list-item.component.scss'
})
export class MessageListItemComponent {
  @Input({ required: true }) data!: Message;
  @Input() isActive = false;
  @Output() select = new EventEmitter<number>();

}

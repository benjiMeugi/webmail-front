import { Component, effect, inject, ViewChild } from '@angular/core';
import { MailService } from '../../application/services/mail.service';
import { Message } from '../../application/models/message';
import { RelativeDatePipe } from '../../core/pipe/relative-date.pipe';
import { FileViewerComponent } from '../../core/reusable-components/file-viewer/file-viewer.component';
import { Attachment } from '../../application/models/attachement';
import { apiRoutes } from '../../application/routing/api-routes';

@Component({
  selector: 'app-message-detail',
  imports: [RelativeDatePipe, FileViewerComponent],
  templateUrl: './message-detail.component.html',
  styleUrl: './message-detail.component.scss',
  host: {
    class: 'flex flex-col min-h-0 h-full flex-1',
  },
})
export class MessageDetailComponent {
  private mailService = inject(MailService);

  data: Message | null = null;
  @ViewChild(FileViewerComponent) fileViewer!: FileViewerComponent;

  // (click)="toggleStar()"

  constructor() {
    effect(() => {
      this.data = this.mailService.currentMessage();
    });
  }


  openFile(file: Attachment): void {
    this.fileViewer.open({
      filename: file.filename,
      mimeType: file.mime_type,
      endpoint: `${apiRoutes.attachement}/${file.id}?download`,
    });
  }

}

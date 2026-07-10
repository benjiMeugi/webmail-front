import { Injectable, signal } from '@angular/core';
import { Folder } from '../models/folder';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class MailService {

  currentFolder = signal<Folder | null>(null);
  currentMessage = signal<Message | null>(null);

  constructor() { }

  changeCurrentFolder(folder: Folder|null): void {
    this.currentFolder.set(folder);
  }

  changeCurrentMessage(message: Message | null): void {
    this.currentMessage.set(message);
  }

}

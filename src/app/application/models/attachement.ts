import { Message } from "./message";

export interface Attachment {
  id: number;
  message_id: number;
  filename: string;
  filepath: string;
  mime_type: string;
  size: number;
  created_at: string;
  updated_at: string;

  message?: Message;
}
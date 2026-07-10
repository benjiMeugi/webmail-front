import { MailAccount } from "./mailAccount";
import { Message } from "./message";

export interface Folder {
    id: number;
    name: string;
    full_name: string;
    type: 'INBOX' | 'SENT' | 'DRAFTS' | 'TRASH' | 'SPAM' | 'ARCHIVE' | 'CUSTOM';
    created_at: string;
    updated_at: string;
    unread_count: number;

    messages?: Message[];
    mailAccount?: MailAccount;
}
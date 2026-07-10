import { Attachment } from "./attachement";
import { Folder } from "./folder";
import { Recipient } from "./recipient";

export interface Message {
    id?: number;
    created_at?: string;
    updated_at?: string;
    folder_id: number;
    uid?: string;
    subject: string;
    from: string;
    body_text: string;
    body_html?: string;
    is_read: boolean;
    is_flagged: boolean;
    received_at?: string;
    status: 'sending' | 'sent' | 'failed';
    type: 'direct' | 'reply' | 'forward';

    is_answered: boolean;
    is_forwarded: boolean;
    parent_id?: number;

    folder?: Folder;
    attachements?: Attachment[];
    parent?: Message;
    children?: Message[];
    recipients?: Recipient[];

}
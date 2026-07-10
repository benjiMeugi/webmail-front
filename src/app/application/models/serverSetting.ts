import { MailAccount } from "./mailAccount";

export interface ServerSetting {
    id: number;
    is_default: boolean;
    imap_host: string;
    imap_port: number;
    imap_encryption: string;
    smtp_host: string;
    smtp_port: number;
    smtp_encryption: string;
    domain: string;
    mailAccounts?: MailAccount[];
}
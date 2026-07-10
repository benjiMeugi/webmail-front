export interface Recipient {
    id?: number;
    type: "to" | "cc" | "bcc";
    message_id?: number;
    email: string;
    name: string;
    contact_id: number | null;
    created_at?: string;
    updated_at?: string;
}
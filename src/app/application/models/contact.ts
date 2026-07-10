export interface Contact {
    id: number;
    name: string;
    email: string;
    initials: string;
    is_trusted: boolean;
    is_collected: boolean;
    is_global: boolean;
    user_id: string | null;
    created_at: string;
    updated_at: string;
}
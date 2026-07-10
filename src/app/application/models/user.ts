export interface User {
  id: number;
  email: string;
  username: string;
  password: string;
  created_at: string;
  updated_at: string;
  firstname?: string
  lastname?: string
}
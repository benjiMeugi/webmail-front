import { Folder } from "./folder";
import { ServerSetting } from "./serverSetting";
import { User } from "./user";

export interface MailAccount {
  id: number;
  user_id: number;
  email: string;
  mail_password: string;
  suspended: boolean;
  last_unseen_count: number;
  principal: boolean;
  created_at: string;
  updated_at: string;

  folders?: Folder[];
  user?: User;
  server_setting?: ServerSetting;
}
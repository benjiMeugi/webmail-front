import { User } from "../models/user";

export class PaginateResponse {
    data: any[] = [];
    total: number = 0;
    from!: number;
    to!: number;
    per_page!: number;
    current_page!: number;
    last_page!: number;
}

export interface ILoginData {
    authenticated: boolean;
    double_auth_enabled: boolean;
    token: string;
    expire_at: string;
}

export interface ILoginResponse {
    user: User;
    login_response: ILoginData;
}

export interface IDefaultResponse {
    success: boolean;
    code: number;
    body: IDefaultResponseBody
}

interface IDefaultResponseBody {
    error_message: string;
    errors: string[];
    response_data: any | PaginateResponse | ILoginResponse;
}



export const _response = {
    getResponseData: (param: IDefaultResponse) => {
        return param.body.response_data;
    },
    getResponseState: (param: IDefaultResponse): boolean => {
        return param.success;
    },
    getResponseCode: (param: IDefaultResponse): number => {
        return param.code;
    },
    getResponseAuthState: (param: IDefaultResponse): boolean => {
        return (param.body.response_data as ILoginResponse).login_response != undefined ?
        (param.body.response_data as ILoginResponse).login_response.authenticated :
        false;
    },
    getToken: (param: IDefaultResponse): string => {
        return (param.body.response_data as ILoginResponse).login_response.token;
    },
    getTokenExpireAt: (param: IDefaultResponse): string => {
        return (param.body.response_data as ILoginResponse).login_response.expire_at;
    }
};

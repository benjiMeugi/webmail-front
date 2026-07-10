const env = {
    AUTH_SERVER_HOST: 'http://localhost:8000/',
    APP_SERVER_HOST: 'http://localhost:8000/',
    URLPART1: 'api/',
};

export const apiRoutes = {
    baseUrl: env.APP_SERVER_HOST + 'api',

    login: env.AUTH_SERVER_HOST + env.URLPART1 + 'login',
    auth_user: env.AUTH_SERVER_HOST + env.URLPART1 + 'user',
    auth_permission: env.AUTH_SERVER_HOST + env.URLPART1 + 'permission',
    auth_role: env.AUTH_SERVER_HOST + env.URLPART1 + 'role',

    message: 'message',
    folder: 'folder',
    attachement: 'attachement',
    mail_account: 'mail_account',
    contact: 'contact',
    server_setting: 'server_setting',
    user_settings: 'user_settings',
};
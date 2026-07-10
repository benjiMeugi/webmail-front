export const appRoutes = {
  dashboard: { path: 'dashboard', label: '' },
  home: { path: 'home', label: 'Accueil' },
  
  auth_administration: {
    user: { path: 'user', label: 'Utilisateur' },
    permission: { path: 'permission', label: 'Permission' },
    role: { path: 'role', label: 'Role' },
  },

  login: { path: 'login', label: '' },
  profil: { path: 'profil', label: 'Profil utilisateur' },
  user_password: { path: 'user_password', label: 'Mot de passe utilisateur' },
  users: { path: 'users', label: 'Utilisateurs' },
  roles: { path: 'roles', label: 'Rôles' },
  permissions: { path: 'permissions', label: 'Permissions' },
  permissions_role: { path: 'permission-role', label: 'Rôles & Permissions' },
  permissions_user: { path: 'permission-user', label: 'Utilisateurs & Permissions' },
  roles_user: { path: 'role-user', label: 'Utilisateurs & Rôles' },

  categories: { path: 'categories', label: 'Catégories des articles' },

};
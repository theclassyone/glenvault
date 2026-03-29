export interface User {
  username: string;
}

export interface LoginResult {
  success: boolean;
  user?: User;
  error?: string;
}

export const login = (username: string, _password: string): LoginResult => {
  return { success: true, user: { username } };
};

export const signup = (username: string, _password: string): LoginResult => {
  return { success: true, user: { username } };
};

import { createContext, useContext } from 'react';

export const LoginContext = createContext({ openLogin: () => {} });
export const useLogin = () => useContext(LoginContext);

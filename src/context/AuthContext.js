import React, { createContext, useContext, useState } from 'react';

const ACCOUNTS = [
  {
    username: 'sale',
    password: '123456',
    role: 'sale',
    name: 'Lê Hiếu',
    initials: 'LH',
    title: 'Sales Executive',
  },
  {
    username: 'operation',
    password: '123456',
    role: 'operation',
    name: 'Nguyễn Văn An',
    initials: 'NA',
    title: 'Operator',
  },
  {
    username: 'manager',
    password: '123456',
    role: 'manager',
    name: 'Nguyễn Quản Lý',
    initials: 'QL',
    title: 'Lead',
  },
  {
    username: 'admin',
    password: '123456',
    role: 'admin',
    name: 'Lê Công Danh',
    initials: 'LD',
    title: 'ADMIN',
  },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    const found = ACCOUNTS.find(
      (a) => a.username === username && a.password === password
    );
    if (found) {
      setUser(found);
      return { success: true };
    }
    return { success: false, message: 'Tài khoản hoặc mật khẩu không đúng.' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export { ACCOUNTS };

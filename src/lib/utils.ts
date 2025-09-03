import { jwtDecode } from 'jwt-decode';
import { User } from '../app/types';

// Fungsi decode token
export const decodeToken = (token: string): User => {
  const decoded = jwtDecode<User>(token);
  return decoded;
};

// Fungsi cn untuk merge class Tailwind
export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}

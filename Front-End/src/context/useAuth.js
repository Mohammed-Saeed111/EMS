import { useContext } from 'react';
import UserContext from './UserContext.js';

const useAuth = () => useContext(UserContext);

export default useAuth;

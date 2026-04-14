import React from 'react';
import { useAuth } from '../../features/auth/context/auth.context';
import Dashboard from '../../Appnode';
import AccessDenied from './AccessDenied';

const PrivateRoute = () => {
  const { isAuth } = useAuth();

  return isAuth ? <Dashboard /> : <AccessDenied />;
};

export default PrivateRoute;
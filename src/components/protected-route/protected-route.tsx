import { selectisAuthChecked, selectUser } from '@/services/slices/userSlice';
import { useSelector } from '@/services/store';
import { Navigate, useLocation, type Location } from 'react-router-dom';

import { Preloader } from '../ui/preloader';

import type { ReactElement } from 'react';

type ProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: ReactElement;
};

type AuthLocationState = {
  from?: Location;
};

export const ProtectedRoute = ({
  onlyUnAuth = false,
  children,
}: ProtectedRouteProps): React.JSX.Element => {
  const isAuthChecked = useSelector(selectisAuthChecked);
  const user = useSelector(selectUser);
  const location = useLocation();
  if (!isAuthChecked) {
    return <Preloader />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate replace to="/login" state={{ from: location }} />;
  }
  if (onlyUnAuth && user) {
    const locationState = location.state as AuthLocationState | null;
    const from = locationState?.from ?? { pathname: '/' };

    return <Navigate replace to={from} />;
  }
  return children;
};

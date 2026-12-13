import { Navigate, useLocation } from 'react-router';

import { useAuth } from '@/features/auth/hooks/useAuth';
import LoadingSpinner from '@/shared/components/ui/LoadingSpinner';

type ProtectedRouteProps = {
  children: React.ReactNode;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isReady } = useAuth();
  const location = useLocation();

  if (!isReady) {
    return <LoadingSpinner label='Checking your sign-in' />;
  }

  if (!user) {
    return <Navigate to='/login' replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;

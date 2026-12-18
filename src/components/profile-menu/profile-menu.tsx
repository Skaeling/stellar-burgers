import {
  logoutUser,
  selectUserError,
  selectUserLoading,
} from '@/services/slices/userSlice';
import { useDispatch, useSelector } from '@/services/store';
import { ProfileMenuUI } from '@ui';
import { useLocation } from 'react-router-dom';

export const ProfileMenu = (): React.JSX.Element => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const isLoading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  const handleLogout = (): void => {
    // TODO: Разлогинить пользователя
    if (isLoading) {
      return;
    }
    void dispatch(logoutUser());
  };

  return (
    <>
      <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
      {error && (
        <p className="text text_type_main-default mt-4">
          {error?.message ?? 'Не удалось выаолнить запрос'}
        </p>
      )}
    </>
  );
};

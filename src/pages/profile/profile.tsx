import { Preloader } from '@/components/ui/preloader';
import {
  clearUpdateUserError,
  selectUpdateUserError,
  selectUser,
  selectUserUpdating,
  updateUser,
} from '@/services/slices/userSlice';
import { useDispatch, useSelector } from '@/services/store';
import { ProfileUI } from '@ui-pages';
import { type SyntheticEvent, useEffect, useState } from 'react';

import type { TRegisterData } from '@/utils/burger-api';

export const Profile = (): React.JSX.Element => {
  /** TODO: Взять переменную из стора */
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const isUpdating = useSelector(selectUserUpdating);
  const updateError = useSelector(selectUpdateUserError);

  const [formValue, setFormValue] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    password: '',
  });

  useEffect(() => {
    setFormValue((prevState) => ({
      ...prevState,
      name: user?.name ?? '',
      email: user?.email ?? '',
    }));
  }, [user]);

  useEffect(() => {
    dispatch(clearUpdateUserError());
  }, [dispatch]);

  const isFormChanged =
    !!user &&
    (formValue.name !== user?.name ||
      formValue.email !== user?.email ||
      !!formValue.password);

  const errorText = updateError
    ? (updateError.message ?? 'Данные не были сохранены')
    : '';

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    if (!user || isUpdating || !isFormChanged) {
      return;
    }
    const data: Partial<TRegisterData> = {};

    if (formValue.name != user.name) {
      data.name = formValue.name;
    }

    if (formValue.email != user.email) {
      data.email = formValue.email;
    }

    if (formValue.password != '') {
      data.password = formValue.password;
    }

    void dispatch(updateUser(data));
  };

  const handleCancel = (e: SyntheticEvent): void => {
    e.preventDefault();
    setFormValue({
      name: user?.name ?? '',
      email: user?.email ?? '',
      password: '',
    });

    dispatch(clearUpdateUserError());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormValue((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  if (isUpdating) {
    return <Preloader />;
  }

  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
      updateUserError={errorText}
    />
  );
};

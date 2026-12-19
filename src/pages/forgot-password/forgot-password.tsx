import { forgotPassword } from '@/services/slices/userSlice';
import { useDispatch } from '@/services/store';
import { ForgotPasswordUI } from '@ui-pages';
import { useState, type SyntheticEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import type { SerializedError } from '@reduxjs/toolkit';

export const ForgotPassword = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<SerializedError | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();

    setError(null);
    void dispatch(forgotPassword({ email }))
      .unwrap()
      .then(() => {
        void navigate('/reset-password', { replace: true });
      })
      .catch((err: SerializedError) => {
        setError(err);
      });
  };

  return (
    <ForgotPasswordUI
      errorText={error?.message}
      email={email}
      setEmail={setEmail}
      handleSubmit={handleSubmit}
    />
  );
};

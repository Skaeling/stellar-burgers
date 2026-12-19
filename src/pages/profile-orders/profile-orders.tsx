import { Preloader } from '@/components/ui';
import {
  fetchUserOrders,
  selectUserOrders,
  selectUserOrdersError,
  selectUserOrdersStatus,
} from '@/services/slices/userOrdersSlice';
import { useDispatch, useSelector } from '@/services/store';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import type { TOrder } from '@utils-types';

export const ProfileOrders = (): React.JSX.Element => {
  /** TODO: взять переменную из стора */
  const orders: TOrder[] = useSelector(selectUserOrders);
  const dispatch = useDispatch();
  const status = useSelector(selectUserOrdersStatus);
  const error = useSelector(selectUserOrdersError);

  const isLoading = status === 'idle' || status === 'loading';

  const errorText = error ? (error.message ?? 'Ошибка загрузки истории заказов') : '';

  useEffect(() => {
    void dispatch(fetchUserOrders());
  }, [dispatch]);

  if (isLoading) {
    return <Preloader />;
  }

  if (errorText) {
    return <p className="text text_type_main-default mt-6">{errorText}</p>;
  }

  return <ProfileOrdersUI orders={orders} />;
};

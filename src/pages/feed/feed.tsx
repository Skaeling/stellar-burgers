import {
  fetchFeed,
  selectFeedError,
  selectFeedLoading,
  selectFeedOrders,
} from '@/services/slices/feedSlice';
import { useDispatch, useSelector } from '@/services/store';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import type { TOrder } from '@utils-types';

export const Feed = (): React.JSX.Element => {
  // TODO: Взять переменную из стора
  const dispatch = useDispatch();
  const orders: TOrder[] = useSelector(selectFeedOrders);
  const isLoading = useSelector(selectFeedLoading);
  const error = useSelector(selectFeedError);

  useEffect(() => void dispatch(fetchFeed()), [dispatch]);

  const handleGetFeeds = (): void => {
    // TODO: Запросить ленту заказов
    void dispatch(fetchFeed());
  };

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  if (error && !orders.length) {
    return <p>Не удалось загрузить ленту: {error}</p>;
  }

  return (
    <>
      {isLoading && <p>Обновляем ленту…</p>}
      {error && <p>Не удалось обновить ленту: {error}</p>}

      <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />
    </>
  );
};

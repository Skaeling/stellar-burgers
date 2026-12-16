import { selectIngredients } from '@/services/slices/ingredientsSlice';
import {
  fetchOrderDetails,
  selectOrderDetails,
  selectOrderDetailsError,
  selectOrderDetailsIsLoading,
} from '@/services/slices/orderDetailsSlice';
import { useDispatch, useSelector } from '@/services/store';
import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import type { TIngredient } from '@utils-types';

export const OrderInfo = (): React.JSX.Element => {
  /** TODO: взять переменные orderData и ingredients из стора */
  const dispatch = useDispatch();
  const { number } = useParams<{ number: string }>();

  const orderNumber = Number(number);

  const isValidOrderNumber = Number.isSafeInteger(orderNumber) && orderNumber > 0;

  const orderData = useSelector(selectOrderDetails);
  const ingredients: TIngredient[] = useSelector(selectIngredients);
  const isLoading = useSelector(selectOrderDetailsIsLoading);
  const error = useSelector(selectOrderDetailsError);

  useEffect(() => {
    if (isValidOrderNumber) {
      void dispatch(fetchOrderDetails(orderNumber));
    }
  }, [dispatch, orderNumber, isValidOrderNumber]);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || orderData.number !== orderNumber || !ingredients.length)
      return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients, orderNumber]);

  if (!isValidOrderNumber) {
    return <p>Некорректный номер заказа</p>;
  }

  if (error) {
    return <p>{error.message ?? 'Не удалось загрузить заказ'}</p>;
  }

  if (isLoading || !orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};

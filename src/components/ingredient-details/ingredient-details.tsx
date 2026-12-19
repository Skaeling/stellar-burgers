import { selectIngredients } from '@/services/slices/ingredientsSlice';
import { useSelector } from '@/services/store';
import { IngredientDetailsUI } from '@ui';
import { useParams } from 'react-router-dom';

export const IngredientDetails = (): React.JSX.Element => {
  // TODO: Взять переменную из стора
  const ingredients = useSelector(selectIngredients);
  const { id } = useParams<{ id: string }>();

  const ingredientData = ingredients.find((ingredient) => ingredient._id === id);

  if (!ingredientData) {
    return <p className="text text_type_main-default">Ингредиент не найден</p>;
  }

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};

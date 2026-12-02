import { useReducer } from "react";
import { cartReducer, type Product } from "../reducers/shopping-cart-reducer";
import type { CartItem } from "../services/shopping-cart";

export type ShoppingCartResult = Readonly<{
  items: CartItem[];
  totalItems: number;
  uniqueItems: number;
  totalPrice: number;
  isEmpty: boolean;

  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  clearCart: () => void;
}>;

export function useShoppingCart(products: Product[]): ShoppingCartResult {
  const [state, dispatch] = useReducer(cartReducer, { items: [], products });

  const uniqueItems = state.items.length;
  const totalItems = state.items.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = state.items.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0,
  );
  const isEmpty = state.items.length < 1;

  function addItem(productId: string) {
    dispatch({ type: "ADD_ITEM", payload: productId });
  }
  function removeItem(productId: string) {
    dispatch({ type: "REMOVE_ITEM", payload: productId });
  }
  function incrementQuantity(productId: string) {
    dispatch({ type: "INCREMENT", payload: productId });
  }
  function decrementQuantity(productId: string) {
    dispatch({ type: "DECREMENT", payload: productId });
  }
  function clearCart() {
    dispatch({ type: "CLEAR", payload: undefined });
  }

  return {
    items: state.items.map((item) => ({ ...item })),
    uniqueItems,
    totalItems,
    totalPrice,
    isEmpty,

    addItem,
    removeItem,
    incrementQuantity,
    decrementQuantity,
    clearCart,
  };
}

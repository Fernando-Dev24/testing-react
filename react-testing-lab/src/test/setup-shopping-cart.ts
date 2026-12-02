import { act, renderHook } from "@testing-library/react";
import { useShoppingCart } from "../hooks/use-shopping-cart";
import type { Product } from "../reducers/shopping-cart-reducer";

export const products: Product[] = [
  {
    id: "p1",
    name: "Keyboard",
    price: 45.99,
    stock: 3,
  },
  {
    id: "p2",
    name: "Mouse",
    price: 19.99,
    stock: 5,
  },
  {
    id: "p3",
    name: "Headphones",
    price: 59.99,
    stock: 0,
  },
  {
    id: "p4",
    name: "USB Cable",
    price: 0.1,
    stock: 1,
  },
];

export function setupShoppingCart() {
  const { result, rerender } = renderHook(() => useShoppingCart(products));

  async function addProductToCart(productId: string = "p1") {
    await act(async () => {
      result.current.addItem(productId);
    });
  }

  async function removeProductFromCart(productId: string = "p1") {
    await act(async () => {
      result.current.removeItem(productId);
    });
  }

  async function incrementProductQuantity(productId: string = "p1") {
    await act(async () => {
      result.current.incrementQuantity(productId);
    });
  }

  async function decrementProductQuantity(productId: string = "p1") {
    await act(async () => {
      result.current.decrementQuantity(productId);
    });
  }

  async function clearCart() {
    await act(async () => {
      result.current.clearCart();
    });
  }

  async function addTwoUnitsAndRemoveOne(productId: string = "p1") {
    await act(async () => {
      result.current.addItem(productId);
      result.current.addItem(productId);
      result.current.decrementQuantity(productId);
    });
  }

  return {
    products: products.map((prod) => ({ ...prod })),
    result,
    rerender,
    addProductToCart,
    removeProductFromCart,
    incrementProductQuantity,
    decrementProductQuantity,
    clearCart,
    addTwoUnitsAndRemoveOne,
  };
}

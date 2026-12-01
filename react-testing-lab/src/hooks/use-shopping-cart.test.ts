import { describe, expect, it } from "vitest";
import { setupShoppingCart } from "../test/setup-shopping-cart";

describe("use shopping cart custom hook", () => {
  it("should initialize the shopping cart with empty state", () => {
    const { result } = setupShoppingCart();

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items).toEqual([]);
    expect(result.current.items.length).toBe(0);
  });

  it("should add a item to the cart correctly", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart();

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
  });

  it("should add a non existing item to the cart", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    // Try to add an ID that does not exist
    await addProductToCart("non-existing-id");

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items.length).toBe(0);
  });

  it("should increase the quantity of the same product, provided that it does not exceed stock", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart(); // 1
    await addProductToCart(); // 2
    await addProductToCart(); // 3

    // Try to add more than the stock limit
    await addProductToCart();

    expect(result.current.items.length).toBe(1);
    expect(result.current.totalItems).toBe(3);
    expect(result.current.items[0].quantity).toBe(3);
  });
});

describe("use shopping cart custom hook - add different products", () => {
  it("should add different products to the cart correctly", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p2");
    await addProductToCart("p3"); // This product has 0 stock, so it should not be added

    expect(result.current.items.length).toBe(2);
  });

  it("should delete a single item with multiple items in the cart", async () => {
    const { result, addProductToCart, removeProductFromCart } =
      setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p2");

    expect(result.current.items.length).toBe(2);

    await removeProductFromCart("p2");

    expect(result.current.items.length).toBe(1);
  });
});

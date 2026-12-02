import { describe, expect, it } from "vitest";
import { products, setupShoppingCart } from "../test/setup-shopping-cart";

describe("useShoppingCart: initialize, adding product implementation", () => {
  const addedProduct = { ...products[0], quantity: 1 };

  it("should initialize the shopping cart with empty state", () => {
    const { result } = setupShoppingCart();

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items).toEqual([]);
    expect(result.current.items.length).toBe(0);
  });

  it("should add a product to the shopping cart", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p1");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).toContainEqual(addedProduct);
  });

  it("should add the same product to the shopping cart and increment its quantity", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p1");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).toContainEqual({
      ...addedProduct,
      quantity: 2,
    });
  });

  it("should add multiple products to the shopping cart", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p2");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(2);
    expect(result.current.items).toContainEqual(addedProduct);
    expect(result.current.items).toContainEqual({
      ...products[1],
      quantity: 1,
    });
  });

  it("should not add a product with non existing id or stock 0 to the shopping cart", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p3"); // stock 0
    await addProductToCart("p5"); // non existing id

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items.length).toBe(0);
  });

  it("should not add more quantity than the stock available for a product", async () => {
    const { result, addProductToCart } = setupShoppingCart();

    await addProductToCart("p4"); // stock 1
    await addProductToCart("p4");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).toContainEqual({
      ...products[3],
      quantity: 1,
    });
  });
});

describe("useShoppingCart: removing, incrementation, decrementation products implementation", () => {
  it("should increment the quantity of a product in the shopping cart", async () => {
    const { result, addProductToCart, incrementProductQuantity } =
      setupShoppingCart();

    await addProductToCart("p1");
    await incrementProductQuantity("p1");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).toContainEqual({
      ...products[0],
      quantity: 2,
    });
  });

  it("should decrement the quantity greater than one of a product in the shopping cart", async () => {
    const {
      result,
      addProductToCart,
      incrementProductQuantity,
      decrementProductQuantity,
    } = setupShoppingCart();

    await addProductToCart("p1");
    await incrementProductQuantity("p1");
    await decrementProductQuantity("p1");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).toContainEqual({
      ...products[0],
      quantity: 1,
    });
  });

  it("should decrement the quantity equal to one of a product in the shopping cart and remove it", async () => {
    const { result, addProductToCart, decrementProductQuantity } =
      setupShoppingCart();

    await addProductToCart("p1");
    await decrementProductQuantity("p1");

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items.length).toBe(0);
  });

  it("should remove a product from the shopping cart", async () => {
    const { result, addProductToCart, removeProductFromCart } =
      setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p2");
    await removeProductFromCart("p1");

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
  });

  it("should not operate on non existing product in the shopping cart", async () => {
    const { result, addProductToCart, incrementProductQuantity } =
      setupShoppingCart();

    await addProductToCart("p1");
    await incrementProductQuantity("p2"); // p2 is not in the cart

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items).not.toContainEqual({
      ...products[1],
      quantity: 1,
    });
  });

  it("should clear the shopping cart with multiple items", async () => {
    const { result, addProductToCart, clearCart } = setupShoppingCart();

    await addProductToCart("p1");
    await addProductToCart("p2");
    await addProductToCart("p4");
    await clearCart();

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items.length).toBe(0);
  });
});

describe("useShoppingCart: totalItems, totalPrice, uniqueItems and isEmpty transition implementation", () => {
  const tests = [
    {
      prods: ["p1", "p2", "p1", "p2"],
      expected: {
        totalItems: 4,
        totalPrice: 131.96,
        uniqueItems: 2,
        isEmpty: false,
      },
    },
  ];

  it.each(tests)(
    "should calculate totalItems, totalPrice, uniqueItems and isEmpty correctly based on the provided products IDs",
    async ({ prods, expected }) => {
      const { result, addProductToCart } = setupShoppingCart();

      for (const productId of prods) {
        await addProductToCart(productId);
      }

      expect(result.current.isEmpty).toBe(expected.isEmpty);
      expect(result.current.totalItems).toBe(expected.totalItems);
      expect(result.current.totalPrice).toBeCloseTo(expected.totalPrice);
      expect(result.current.uniqueItems).toBe(expected.uniqueItems);
    },
  );

  it("should isEmpty value be transionated correctly based on items mutations", async () => {
    const { result, addProductToCart, clearCart } = setupShoppingCart();

    expect(result.current.isEmpty).toBe(true);

    await addProductToCart("p1");
    expect(result.current.isEmpty).toBe(false);

    await clearCart();
    expect(result.current.isEmpty).toBe(true);
  });
});

describe("useShoppingCart: mutations and external state management", () => {
  it("should products state not change", async () => {
    const { result, products, removeProductFromCart } = setupShoppingCart();

    await removeProductFromCart("p1");

    expect(result.current.isEmpty).toBe(true);
    expect(products.length).toBe(4);
    expect(products).toContainEqual(products[0]);
  });

  it("should not modify internal states when changing manually", async () => {
    const { result, rerender, addProductToCart } = setupShoppingCart();

    await addProductToCart();

    const currItems = result.current.items; // referencias de memoria de la primera renderizacion del hook
    currItems[0].quantity = 0;

    rerender(); // volvemos a renderizar para que al hacer result.current.items me devuelva los mismos valores pero con diferente referencia en memoria (practicamente, el comportamiento normal de react, ver cambios en tiempo real gracias a que el DOM virtual permite renderizar nuevamente solo donde hubo cambios)

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.items).toContainEqual({
      ...products[0],
      quantity: 1,
    });
  });

  it("should act more actions inside one act function execution", async () => {
    const { result, addTwoUnitsAndRemoveOne } = setupShoppingCart();

    await addTwoUnitsAndRemoveOne();

    expect(result.current.isEmpty).toBe(false);
    expect(result.current.totalItems).toBe(1);
    expect(result.current.items).toContainEqual({
      ...products[0],
      quantity: 1,
    });
  });

  it("should create two shopping carts and not mutate each other", async () => {
    const cart1 = setupShoppingCart();
    const cart2 = setupShoppingCart();

    await cart1.addProductToCart();
    await cart1.addProductToCart("p2");

    expect(cart1.result.current.isEmpty).toBe(false);
    expect(cart1.result.current.totalItems).toBe(2);
    expect(cart2.result.current.isEmpty).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { setupShoppingCart } from "../test/setup-shopping-cart";

describe("use shopping cart custom hook", () => {
  it("should initialize the shopping cart with empty state", () => {
    const { result } = setupShoppingCart();

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.items).toEqual([]);
    expect(result.current.items.length).toBe(0);
  });
});

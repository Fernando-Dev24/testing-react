export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type CartState = Readonly<{
  readonly items: CartItem[];
  readonly products: Product[];
}>;

type CartAction =
  | { type: "ADD_ITEM"; payload: string }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "INCREMENT"; payload: string }
  | { type: "DECREMENT"; payload: string }
  | { type: "CLEAR"; payload: undefined };

export function cartReducer(state: CartState, action: CartAction): CartState {
  if (action.type === "CLEAR") {
    return {
      ...state,
      items: [],
    };
  }

  const existingProd = state.products.find(
    (prod) => prod.id === action.payload,
  );

  if (!existingProd) return state;

  const existingItemInCart = state.items.find(
    (item) => item.id === action.payload,
  );

  switch (action.type) {
    case "ADD_ITEM": {
      // Si el producto tiene stock 0, no se puede agregar al carrito
      if (existingProd.stock < 1) return state;

      // Incrementar si esta en el carrito
      if (existingItemInCart) {
        return {
          ...state,
          items: state.items.map((item) => {
            return item.id === existingItemInCart.id
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + 1, existingProd.stock),
                }
              : item;
          }),
        };
      }

      // Agregar al carrito con cantidad 1
      return {
        ...state,
        items: [...state.items, { ...existingProd, quantity: 1 }],
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case "INCREMENT": {
      if (existingItemInCart) {
        return {
          ...state,
          items: state.items.map((item) => {
            return item.id === existingItemInCart.id
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + 1, existingProd.stock),
                }
              : item;
          }),
        };
      }

      return state;
    }

    case "DECREMENT": {
      if (existingItemInCart) {
        // Si se disminuye un item del carrito con cantidad 1, se debe eliminar del carrito
        if (existingItemInCart.quantity <= 1) {
          return {
            ...state,
            items: state.items.filter((item) => item.id !== action.payload),
          };
        }

        return {
          ...state,
          items: state.items.map((item) => {
            return item.id === existingItemInCart.id
              ? { ...item, quantity: item.quantity - 1 }
              : item;
          }),
        };
      }

      return state;
    }

    default:
      return state;
  }
}

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type CartState = {
  items: CartItem[];
  products: Product[];
};

type CartAction =
  | { type: "ADD_ITEM"; payload: string }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "INCREMENT"; payload: string }
  | { type: "DECREMENT"; payload: string }
  | { type: "CLEAR"; payload: undefined };

export function cartReducer(state: CartState, action: CartAction) {
  const existingProd = state.products.find(
    (prod) => prod.id === action.payload,
  );
  const existingItemInCart = state.items.find(
    (item) => item.id === existingProd?.id,
  );

  if (!existingProd) return state;

  switch (action.type) {
    case "ADD_ITEM": {
      // Incrementar si esta en el carrito
      if (existingItemInCart) {
        return {
          ...state,
          items: state.items.map((item) => ({
            ...item,
            quantity: Math.min(item.quantity + 1, existingProd.stock),
          })),
        };
      }

      // Si el producto tiene stock 0, no se puede agregar al carrito
      if (existingProd.stock < 1) return state;

      // Agregar al carrito con cantidad 1
      return {
        ...state,
        items: [...state.items, { ...existingProd, quantity: 1 }],
      };
    }

    case "REMOVE_ITEM": {
      if (existingItemInCart) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== action.payload),
        };
      }

      return state;
    }

    case "INCREMENT": {
      if (existingItemInCart) {
        return {
          ...state,
          items: state.items.map((item) => {
            return {
              ...item,
              quantity: Math.min(item.quantity + 1, existingProd.stock),
            };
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
          items: state.items.map((item) => ({
            ...item,
            quantity: Math.max(item.quantity - 1, 1),
          })),
        };
      }

      return state;
    }

    case "CLEAR": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}

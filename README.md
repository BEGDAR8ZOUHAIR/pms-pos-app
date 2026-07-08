# PMS / POS – Restaurant Ordering App

React Native (Expo) app for hotel restaurant staff to build orders from a tablet.
Built against `https://dummyjson.com/products`.

## Stack

- **Expo** (managed workflow) + **TypeScript**
- **React Navigation** (native-stack) for ProductList ↔ Cart
- **Zustand** for cart state, persisted with `@react-native-async-storage/async-storage`
- **Axios** for networking

## Getting started

```bash
npm install
npx expo start
```

Then press `i` (iOS simulator), `a` (Android emulator), or scan the QR code
with Expo Go on a tablet/phone.

## Project structure

```
src/
  api/          # network layer (fetchProducts + error normalization)
  components/   # presentational, memoized components
  navigation/    # React Navigation stack
  screens/      # ProductListScreen, CartScreen
  store/        # Zustand cart store + derived selectors
  theme/        # Dark mode / light mode context
  types/        # Shared TS types + API DTOs
```

## Features

| Requirement | Where |
|---|---|
| Product list (image, name, price, category) + loader | `ProductListScreen`, `ProductCard`, `Loader` |
| Real-time search | `SearchBar` filters client-side on title/category |
| Add to cart / increment existing quantity | `cartStore.addItem` |
| Cart screen (items × qty, subtotal, TVA 10%, total) | `CartScreen`, `selectSubtotal/selectTax/selectTotal` |
| API error handling | `api/products.ts` throws friendly messages, shown via `ErrorView` with retry |
| Delete item (bonus) | `CartItemRow` ✕ button → `removeItem` |
| Edit quantity (bonus) | `CartItemRow` +/− steppers → `incrementQuantity` / `decrementQuantity` |
| Local cart persistence (bonus) | Zustand `persist` middleware + AsyncStorage |
| Dark mode (bonus) | `ThemeContext`, toggle button in header (🌙/☀️), follows system by default |

## Performance notes

- `FlatList` with `initialNumToRender`/`windowSize` tuning + `removeClippedSubviews`
  for the ~100-item catalog.
- `ProductCard` and `CartItemRow` are `React.memo`-wrapped; callbacks passed down
  are stable (`useCallback`) so memoization actually holds.
- Cart totals are derived via Zustand selectors (`selectSubtotal`, `selectTax`,
  `selectTotal`) so each screen/row only re-renders on the slice it reads.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchProducts } from '@/api/products';
import { Product, RootStackParamList } from '@/types';
import { useCartStore, selectItemCount } from '@/store/cartStore';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { Loader } from '@/components/Loader';
import { ErrorView } from '@/components/ErrorView';
import { useTheme } from '@/theme/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductList'>;

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; products: Product[] };

export function ProductListScreen({ navigation }: Props) {
  const { colors, toggleTheme, isDark } = useTheme();
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [query, setQuery] = useState('');

  const addItem = useCartStore((s) => s.addItem);
  const itemCount = useCartStore(selectItemCount);

  const load = useCallback(() => {
    setState({ status: 'loading' });
    fetchProducts()
      .then((products) => setState({ status: 'ready', products }))
      .catch((error: Error) => setState({ status: 'error', message: error.message }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filteredProducts = useMemo(() => {
    if (state.status !== 'ready') return [];
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return state.products;
    return state.products.filter(
      (product) =>
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery)
    );
  }, [state, query]);

  const handleAdd = useCallback(
    (product: Product) => {
      addItem(product);
    },
    [addItem]
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} onAdd={handleAdd} />,
    [handleAdd]
  );

  const keyExtractor = useCallback((item: Product) => String(item.id), []);

  if (state.status === 'loading') {
    return <Loader />;
  }

  if (state.status === 'error') {
    return <ErrorView message={state.message} onRetry={load} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <SearchBar value={query} onChangeText={setQuery} />
        <Pressable
          onPress={toggleTheme}
          style={styles.themeToggle}
          accessibilityLabel="Changer le thème"
          hitSlop={8}
        >
          <Text style={styles.themeToggleText}>{isDark ? '☀️' : '🌙'}</Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        removeClippedSubviews
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: colors.subtext }]}>
            Aucun produit ne correspond à votre recherche.
          </Text>
        }
      />

      <Pressable
        style={[styles.cartButton, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('Cart')}
        accessibilityRole="button"
        accessibilityLabel="Voir le panier"
      >
        <Text style={styles.cartButtonText}>Voir le panier</Text>
        {itemCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{itemCount}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeToggle: {
    paddingHorizontal: 12,
  },
  themeToggleText: {
    fontSize: 20,
  },
  listContent: {
    paddingBottom: 90,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
  cartButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

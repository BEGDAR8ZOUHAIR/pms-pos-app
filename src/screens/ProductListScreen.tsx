import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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

export function ProductListScreen({ navigation }: Props) {
  const { colors, toggleTheme, isDark } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  const addItem = useCartStore((s) => s.addItem);
  const itemCount = useCartStore(selectItemCount);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('Cart')} style={styles.headerCart} hitSlop={8}>
          <Ionicons name="cart-outline" size={24} color={colors.text} />
          {itemCount > 0 && (
            <View style={[styles.headerBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.headerBadgeText}>{itemCount}</Text>
            </View>
          )}
        </Pressable>
      ),
    });
  }, [navigation, itemCount, colors.text, colors.primary]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setProducts(await fetchProducts());
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  if (loading) return <Loader />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <SearchBar value={query} onChangeText={setQuery} />
        <Pressable onPress={toggleTheme} style={styles.themeBtn} hitSlop={8}>
          <Ionicons name={isDark ? 'sunny' : 'moon'} size={24} color={colors.text} />
        </Pressable>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard product={item} onAdd={addItem} />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            Aucun résultat.
          </Text>
        }
      />

      <Pressable
        style={[styles.cartBtn, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('Cart')}
      >
        <Ionicons name="cart" size={20} color="#fff" />
        <Text style={styles.cartBtnText}>Voir le panier</Text>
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
  container: { flex: 1 },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  themeBtn: { paddingHorizontal: 16, paddingTop: 4 },
  list: { paddingBottom: 100, paddingTop: 4 },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 14 },
  headerCart: { position: 'relative', paddingHorizontal: 8 },
  headerBadge: {
    position: 'absolute',
    top: -4,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  cartBtn: {
    position: 'absolute',
    bottom: 24,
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
  cartBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});

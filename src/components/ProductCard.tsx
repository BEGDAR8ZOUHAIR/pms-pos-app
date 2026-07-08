import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Product } from '@/types';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  product: Product;
  onAdd: (product: Product) => void;
}

function ProductCardBase({ product, onAdd }: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={[styles.category, { color: colors.subtext }]}>{product.category}</Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          {product.price.toFixed(2)} €
        </Text>
      </View>
      <Pressable
        onPress={() => onAdd(product)}
        style={({ pressed }) => [
          styles.addButton,
          { backgroundColor: colors.primary, opacity: pressed ? 0.7 : 1 },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Ajouter ${product.title} au panier`}
        hitSlop={8}
      >
        <Text style={styles.addButtonText}>Ajouter</Text>
      </Pressable>
    </View>
  );
}

// Memoized: the product list can contain 100+ rows, so we avoid
// re-rendering every card when unrelated state (e.g. search text) changes
// something that doesn't affect this specific product.
export const ProductCard = React.memo(ProductCardBase, (prev, next) => {
  return prev.product.id === next.product.id && prev.onAdd === next.onAdd;
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 10,
    gap: 12,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  category: {
    fontSize: 12,
    textTransform: 'capitalize',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
});

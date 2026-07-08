import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, CartItem } from '@/types';
import {
  useCartStore,
  selectSubtotal,
  selectTax,
  selectTotal,
  TAX_RATE,
} from '@/store/cartStore';
import { CartItemRow } from '@/components/CartItemRow';
import { useTheme } from '@/theme/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export function CartScreen(_props: Props) {
  const { colors } = useTheme();
  const items = useCartStore((s) => s.items);
  const incrementQuantity = useCartStore((s) => s.incrementQuantity);
  const decrementQuantity = useCartStore((s) => s.decrementQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore(selectSubtotal);
  const tax = useCartStore(selectTax);
  const total = useCartStore(selectTotal);

  const renderItem = useCallback(
    ({ item }: { item: CartItem }) => (
      <CartItemRow
        item={item}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        onRemove={removeItem}
      />
    ),
    [incrementQuantity, decrementQuantity, removeItem]
  );

  if (items.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>Panier vide</Text>
        <Text style={[styles.emptySubtitle, { color: colors.subtext }]}>
          Ajoutez des produits depuis la liste.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <View style={[styles.summary, { backgroundColor: colors.surface, borderColor: colors.border , borderTopLeftRadius: 16, borderTopRightRadius: 16  }]}>
        <SummaryRow label="Sous-total" value={subtotal} color={colors.text} subColor={colors.subtext} />
        <SummaryRow
          label={`TVA (${(TAX_RATE * 100).toFixed(0)} %)`}
          value={tax}
          color={colors.text}
          subColor={colors.subtext}
        />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <SummaryRow label="Total" value={total} bold color={colors.text} subColor={colors.subtext} />
      </View>
    </View>
  );
}

function SummaryRow({
  label,
  value,
  bold,
  color,
  subColor,
}: {
  label: string;
  value: number;
  bold?: boolean;
  color: string;
  subColor: string;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, { color: bold ? color : subColor, fontWeight: bold ? '700' : '400' }]}>
        {label}
      </Text>
      <Text
        style={[
          styles.summaryValue,
          { color, fontWeight: bold ? '700' : '600', fontSize: bold ? 18 : 15 },
        ]}
      >
        {value.toFixed(2)} €
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 6 },
  list: { paddingVertical: 8 },
  summary: {
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 15 },
  divider: { height: 1, marginVertical: 8 },
  emptyIcon: { fontSize: 48, marginBottom: 8 },
  emptyTitle: { fontSize: 20, fontWeight: '700' },
  emptySubtitle: { fontSize: 14, textAlign: 'center' },
});

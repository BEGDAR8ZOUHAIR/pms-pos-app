import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, CartItem as CartItemType } from '@/types';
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

  const keyExtractor = useCallback((item: CartItemType) => String(item.product.id), []);

  const renderItem = useCallback(
    ({ item }: { item: CartItemType }) => (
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
      <View style={[styles.emptyContainer, { backgroundColor: colors.background }]}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>Panier vide</Text>
        <Text style={[styles.emptySubtitle, { color: colors.subtext }]}>
          Ajoutez des produits depuis la liste pour les voir apparaître ici.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />

      <View style={[styles.summary, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <SummaryRow label="Sous-total" value={subtotal} colorText={colors.text} colorSub={colors.subtext} />
        <SummaryRow
          label={`TVA ${(TAX_RATE * 100).toFixed(0)} %`}
          value={tax}
          colorText={colors.text}
          colorSub={colors.subtext}
        />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <SummaryRow label="Total" value={total} bold colorText={colors.text} colorSub={colors.subtext} />
      </View>
    </View>
  );
}

interface SummaryRowProps {
  label: string;
  value: number;
  bold?: boolean;
  colorText: string;
  colorSub: string;
}

function SummaryRow({ label, value, bold, colorText, colorSub }: SummaryRowProps) {
  return (
    <View style={styles.summaryRow}>
      <Text
        style={[
          styles.summaryLabel,
          { color: bold ? colorText : colorSub, fontWeight: bold ? '700' : '400' },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.summaryValue,
          { color: colorText, fontWeight: bold ? '700' : '600', fontSize: bold ? 18 : 15 },
        ]}
      >
        {value.toFixed(2)} €
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  summary: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 15,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 6,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 6,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 6,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
});

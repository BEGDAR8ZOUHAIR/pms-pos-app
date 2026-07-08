import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem } from '@/types';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  item: CartItem;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
}

function CartItemRowBase({ item, onIncrement, onDecrement, onRemove }: Props) {
  const { colors } = useTheme();
  const total = item.product.price * item.quantity;

  return (
    <View style={[styles.row, { borderColor: colors.border }]}>
      <View style={styles.left}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {item.product.title}
        </Text>
        <Text style={[styles.unitPrice, { color: colors.subtext }]}>
          {item.product.price.toFixed(2)} €
        </Text>
      </View>

      <View style={styles.controls}>
        <Pressable
          onPress={() => onDecrement(item.product.id)}
          style={[styles.stepButton, { borderColor: colors.border }]}
          hitSlop={6}
        >
          <Text style={[styles.stepText, { color: colors.text }]}>−</Text>
        </Pressable>
        <Text style={[styles.quantity, { color: colors.text }]}>
          {item.quantity}
        </Text>
        <Pressable
          onPress={() => onIncrement(item.product.id)}
          style={[styles.stepButton, { borderColor: colors.border }]}
          hitSlop={6}
        >
          <Text style={[styles.stepText, { color: colors.text }]}>+</Text>
        </Pressable>
      </View>

      <Text style={[styles.total, { color: colors.text }]}>
        {total.toFixed(2)} €
      </Text>

      <Pressable
        onPress={() => onRemove(item.product.id)}
        style={styles.deleteButton}
        hitSlop={8}
      >
        <Text style={[styles.deleteText, { color: colors.danger }]}>✕</Text>
      </Pressable>
    </View>
  );
}

export const CartItemRow = React.memo(CartItemRowBase);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  left: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600' },
  unitPrice: { fontSize: 12, marginTop: 2 },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 16, lineHeight: 18 },
  quantity: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  total: { width: 64, textAlign: 'right', fontSize: 14, fontWeight: '700' },
  deleteButton: { paddingHorizontal: 4 },
  deleteText: { fontSize: 14, fontWeight: '600' },
});

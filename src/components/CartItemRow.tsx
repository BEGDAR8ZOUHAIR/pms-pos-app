import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem } from '@/types';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  item: CartItem;
  onIncrement: (productId: number) => void;
  onDecrement: (productId: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemRowBase({ item, onIncrement, onDecrement, onRemove }: Props) {
  const { colors } = useTheme();
  const lineTotal = item.product.price * item.quantity;

  return (
    <View style={[styles.row, { borderColor: colors.border }]}>
      <View style={styles.left}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {item.product.title}
        </Text>
        <Text style={[styles.unitPrice, { color: colors.subtext }]}>
          {item.product.price.toFixed(2)} € / unité
        </Text>
      </View>

      <View style={styles.quantityControls}>
        <Pressable
          onPress={() => onDecrement(item.product.id)}
          style={[styles.stepButton, { borderColor: colors.border }]}
          accessibilityLabel={`Diminuer la quantité de ${item.product.title}`}
          hitSlop={8}
        >
          <Text style={[styles.stepText, { color: colors.text }]}>−</Text>
        </Pressable>
        <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
        <Pressable
          onPress={() => onIncrement(item.product.id)}
          style={[styles.stepButton, { borderColor: colors.border }]}
          accessibilityLabel={`Augmenter la quantité de ${item.product.title}`}
          hitSlop={8}
        >
          <Text style={[styles.stepText, { color: colors.text }]}>+</Text>
        </Pressable>
      </View>

      <Text style={[styles.lineTotal, { color: colors.text }]}>{lineTotal.toFixed(2)} €</Text>

      <Pressable
        onPress={() => onRemove(item.product.id)}
        style={styles.deleteButton}
        accessibilityLabel={`Supprimer ${item.product.title} du panier`}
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
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  left: {
    flex: 1.4,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  unitPrice: {
    fontSize: 11,
    marginTop: 2,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepButton: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 16,
    lineHeight: 18,
  },
  quantity: {
    minWidth: 18,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  lineTotal: {
    width: 64,
    textAlign: 'right',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    paddingHorizontal: 4,
  },
  deleteText: {
    fontSize: 16,
  },
});

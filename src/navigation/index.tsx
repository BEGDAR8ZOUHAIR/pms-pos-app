import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/types';
import { ProductListScreen } from '@/screens/ProductListScreen';
import { CartScreen } from '@/screens/CartScreen';
import { useTheme } from '@/theme/ThemeContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isDark, colors } = useTheme();

  const theme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          headerTintColor: colors.text,
          headerStyle: { backgroundColor: colors.surface },
        }}
      >
        <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Produits' }} />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{ title: 'Panier' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

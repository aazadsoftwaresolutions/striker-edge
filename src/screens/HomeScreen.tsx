import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, useTheme, Card } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { useAuth } from '../hooks/useAuth';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themeColors } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: 'SignIn' }],
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.onBackground }]}>
            Welcome to Striker Edge
          </Text>
          <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
            Where Every Stat Tells a Story
          </Text>
        </View>

        {user && (
          <Card style={[styles.userCard, { backgroundColor: theme.colors.surface }]}>
            <Card.Content>
              <View style={styles.userInfo}>
                <View style={[styles.iconContainer, { backgroundColor: themeColors.royalBlueDark }]}>
                  <MaterialCommunityIcons
                    name="account"
                    size={24}
                    color={themeColors.royalBlueLight}
                  />
                </View>
                <View style={styles.userDetails}>
                  <Text variant="titleMedium" style={[styles.userName, { color: theme.colors.onSurface }]}>
                    {user.name}
                  </Text>
                  <Text variant="bodySmall" style={[styles.userEmail, { color: theme.colors.onSurfaceVariant }]}>
                    {user.email}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}

        <View style={styles.actions}>
          <Button
            mode="outlined"
            onPress={handleLogout}
            style={[styles.button, { borderColor: themeColors.accentGold }]}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            icon={() => (
              <MaterialCommunityIcons
                name="logout"
                size={20}
                color={themeColors.accentGold}
              />
            )}
            textColor={themeColors.accentGold}
          >
            Logout
          </Button>
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.backgroundDark,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  userCard: {
    marginBottom: 24,
    borderRadius: 20,
    shadowColor: themeColors.royalBlue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    opacity: 0.8,
  },
  actions: {
    marginTop: 'auto',
  },
  button: {
    borderRadius: 16,
    borderWidth: 2,
  },
  buttonContent: {
    paddingVertical: 10,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});



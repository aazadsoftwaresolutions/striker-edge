import React from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { RootStackParamList } from '../navigation/RootNavigator';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themeColors } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

const signInSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type SignInFormValues = z.infer<typeof signInSchema>;

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { signIn } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: SignInFormValues) => {
    try {
      const user = await authService.login(values);
      signIn(user);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      // For now just log; later show a Snackbar or error message
      // eslint-disable-next-line no-console
      console.warn('Login failed', error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.onBackground }]}>
              Welcome back
            </Text>
            <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
              Sign in to manage your carrom tournaments, matches, and series.
            </Text>
          </View>

          <View style={[styles.formCard, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  mode="outlined"
                  label="Email"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  left={
                    <TextInput.Icon
                      icon={() => (
                        <MaterialCommunityIcons
                          name="email-outline"
                          size={22}
                          color={themeColors.royalBlueLight}
                        />
                      )}
                    />
                  }
                  theme={{
                    colors: {
                      primary: themeColors.royalBlueLight,
                      outline: themeColors.royalBlueDark,
                      onSurface: theme.colors.onSurface,
                      onSurfaceVariant: theme.colors.onSurfaceVariant,
                    },
                  }}
                  error={!!errors.email}
                  style={styles.input}
                />
                {errors.email && (
                  <Text variant="labelSmall" style={styles.errorText}>
                    {errors.email.message}
                  </Text>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  mode="outlined"
                  label="Password"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  secureTextEntry
                  left={
                    <TextInput.Icon
                      icon={() => (
                        <MaterialCommunityIcons
                          name="lock-outline"
                          size={22}
                          color={themeColors.royalBlueLight}
                        />
                      )}
                    />
                  }
                  theme={{
                    colors: {
                      primary: themeColors.royalBlueLight,
                      outline: themeColors.royalBlueDark,
                      onSurface: theme.colors.onSurface,
                      onSurfaceVariant: theme.colors.onSurfaceVariant,
                    },
                  }}
                  error={!!errors.password}
                  style={styles.input}
                />
                {errors.password && (
                  <Text variant="labelSmall" style={styles.errorText}>
                    {errors.password.message}
                  </Text>
                )}
              </>
            )}
          />

              <Button
                mode="contained"
                onPress={handleSubmit(onSubmit)}
                loading={isSubmitting}
                disabled={isSubmitting}
                style={styles.button}
                contentStyle={styles.buttonContent}
                buttonColor={themeColors.royalBlueMatte}
                textColor={theme.colors.onPrimary}
                labelStyle={styles.buttonLabel}
              >
                Sign In
              </Button>
            </View>
          </View>

          <View style={styles.footer}>
          <Text variant="bodySmall" style={styles.footerText}>
            Don&apos;t have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text variant="bodySmall" style={[styles.footerText, styles.footerLink]}>
              Sign up
            </Text>
          </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.backgroundDark,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 40,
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
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  formCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: themeColors.royalBlue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  form: {
    gap: 20,
  },
  input: {
    marginBottom: 4,
    backgroundColor: themeColors.surfaceElevated,
  },
  errorText: {
    color: themeColors.accentGold,
    marginBottom: 8,
    marginTop: -4,
    fontSize: 12,
  },
  button: {
    marginTop: 8,
    borderRadius: 16,
    shadowColor: themeColors.royalBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    flexWrap: 'wrap',
  },
  footerText: {
    color: themeColors.accentTeal,
    opacity: 0.8,
  },
  footerLink: {
    color: themeColors.accentGold,
    fontWeight: '600',
    marginLeft: 4,
  },
});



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

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

const signUpSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { signIn } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: SignUpFormValues) => {
    try {
      const { name, email, password } = values;
      const user = await authService.register({ name, email, password });
      // Auto sign-in after registration
      signIn(user);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Register failed', error);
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
              Create account
            </Text>
            <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
              Join Striker Edge and track every carrom story.
            </Text>
          </View>

          <View style={[styles.formCard, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.form}>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <TextInput
                      mode="outlined"
                      label="Name"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      left={
                        <TextInput.Icon
                          icon={() => (
                            <MaterialCommunityIcons
                              name="account-outline"
                              size={22}
                              color={themeColors.royalBlueLight}
                            />
                          )}
                        />
                      }
                      error={!!errors.name}
                      style={styles.input}
                      theme={{
                        colors: {
                          primary: themeColors.royalBlueLight,
                          outline: themeColors.royalBlueDark,
                          onSurface: theme.colors.onSurface,
                          onSurfaceVariant: theme.colors.onSurfaceVariant,
                        },
                      }}
                    />
                    {errors.name && (
                      <Text variant="labelSmall" style={styles.errorText}>
                        {errors.name.message}
                      </Text>
                    )}
                  </>
                )}
              />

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
                      error={!!errors.email}
                      style={styles.input}
                      theme={{
                        colors: {
                          primary: themeColors.royalBlueLight,
                          outline: themeColors.royalBlueDark,
                          onSurface: theme.colors.onSurface,
                          onSurfaceVariant: theme.colors.onSurfaceVariant,
                        },
                      }}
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
                      error={!!errors.password}
                      style={styles.input}
                      theme={{
                        colors: {
                          primary: themeColors.royalBlueLight,
                          outline: themeColors.royalBlueDark,
                          onSurface: theme.colors.onSurface,
                          onSurfaceVariant: theme.colors.onSurfaceVariant,
                        },
                      }}
                    />
                    {errors.password && (
                      <Text variant="labelSmall" style={styles.errorText}>
                        {errors.password.message}
                      </Text>
                    )}
                  </>
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <TextInput
                      mode="outlined"
                      label="Confirm password"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      secureTextEntry
                      left={
                        <TextInput.Icon
                          icon={() => (
                            <MaterialCommunityIcons
                              name="lock-check-outline"
                              size={22}
                              color={themeColors.royalBlueLight}
                            />
                          )}
                        />
                      }
                      error={!!errors.confirmPassword}
                      style={styles.input}
                      theme={{
                        colors: {
                          primary: themeColors.royalBlueLight,
                          outline: themeColors.royalBlueDark,
                          onSurface: theme.colors.onSurface,
                          onSurfaceVariant: theme.colors.onSurfaceVariant,
                        },
                      }}
                    />
                    {errors.confirmPassword && (
                      <Text variant="labelSmall" style={styles.errorText}>
                        {errors.confirmPassword.message}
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
                Create Account
              </Button>
            </View>
          </View>

          <View style={styles.footer}>
            <Text variant="bodySmall" style={styles.footerText}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text variant="bodySmall" style={[styles.footerText, styles.footerLink]}>
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;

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

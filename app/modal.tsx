import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type NativeSyntheticEvent,
  type TextInputSubmitEditingEventData,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  HelperText,
  SegmentedButtons,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';

type AuthMode = 'login' | 'register';

export default function ModalScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const theme = useTheme();

  const onSubmit = (e?: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => {
    e?.preventDefault();
    // TODO: wire up to backend/auth logic
    console.log({ mode, name, email, password, confirmPassword });
  };

  const isRegister = mode === 'register';

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-slate-950">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          bounces={false}>
          <View className="flex-1 px-6 pb-10 pt-14">
            <View className="mb-6">
              <Text variant="headlineMedium" style={{ fontWeight: '600', color: theme.colors.onBackground }}>
                Library System
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                {isRegister
                  ? 'Create an account to start managing your collection.'
                  : 'Welcome back! Log in to continue tracking your library.'}
              </Text>
            </View>

            <SegmentedButtons
              value={mode}
              onValueChange={(value) => setMode(value as AuthMode)}
              buttons={[
                { value: 'login', label: 'Login', icon: 'login', checkedColor: theme.colors.primary },
                { value: 'register', label: 'Register', icon: 'account-plus', checkedColor: theme.colors.primary },
              ]}
              style={{ marginBottom: 16 }}
            />

            <Card mode="elevated" style={{ borderRadius: 20 }}>
              <Card.Content>
                <View className="gap-4">
                  {isRegister && (
                    <TextInput
                      label="Full Name"
                      mode="outlined"
                      value={name}
                      onChangeText={setName}
                      returnKeyType="next"
                      left={<TextInput.Icon icon="account" />}
                    />
                  )}
                  <TextInput
                    label="Email"
                    mode="outlined"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    returnKeyType="next"
                    left={<TextInput.Icon icon="email-outline" />}
                  />
                  <TextInput
                    label="Password"
                    mode="outlined"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    returnKeyType={isRegister ? 'next' : 'done'}
                    left={<TextInput.Icon icon="lock-outline" />}
                    onSubmitEditing={!isRegister ? onSubmit : undefined}
                  />
                  {isRegister && (
                    <TextInput
                      label="Confirm Password"
                      mode="outlined"
                      secureTextEntry
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      returnKeyType="done"
                      left={<TextInput.Icon icon="lock-check-outline" />}
                      onSubmitEditing={onSubmit}
                    />
                  )}
                  <Button mode="contained" onPress={() => onSubmit()} icon={isRegister ? 'account-plus' : 'login'}>
                    {isRegister ? 'Create account' : 'Login'}
                  </Button>
                  <HelperText type="info" visible style={{ textAlign: 'center' }}>
                    {isRegister
                      ? 'Use a strong password and an email you can verify.'
                      : 'Forgot your password? Tap reset from the next screen.'}
                  </HelperText>
                </View>
              </Card.Content>
            </Card>

            <View className="mt-8 items-center">
              <Text style={{ textAlign: 'center', color: theme.colors.onSurfaceVariant }}>
                By continuing you agree to our Terms and Privacy Policy.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

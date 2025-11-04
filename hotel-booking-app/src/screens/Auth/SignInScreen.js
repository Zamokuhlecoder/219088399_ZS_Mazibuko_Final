import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import theme from '../../theme';
import { validateEmail } from '../../utils/validators';

export default function SignInScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  const showSuccess = () => {
    setSuccessVisible(true);
    anim.setValue(0);
    Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 6 }).start(() => {
      // hide after a short delay
      setTimeout(() => setSuccessVisible(false), 700);
    });
  };

  const handle = async () => {
    if (!validateEmail(email)) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      Alert.alert('Invalid password', 'Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await signIn(email.trim(), password);
      showSuccess();
      // onAuthStateChanged in AuthContext will navigate to the app stack
    } catch (e) {
      Alert.alert('Sign in error', e.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.topAccent} />

      <View style={styles.card}>
        <Image source={require('../../../assets/icon.png')} style={styles.logo} />
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to continue booking your next stay</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor={theme.colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor={theme.colors.muted}
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity onPress={() => navigation.navigate('Forgot')}>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, loading ? styles.buttonDisabled : null]}
          onPress={handle}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        <View style={styles.row}>
          <Text style={styles.small}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={[styles.small, styles.link]}> Create one</Text>
          </TouchableOpacity>
        </View>
      </View>

      {successVisible && (
        <Animated.View style={[styles.successOverlay, { transform: [{ scale }] }]}> 
          <View style={styles.checkCircle}>
            <Text style={styles.check}>✓</Text>
          </View>
        </Animated.View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  topAccent: { height: 140, backgroundColor: theme.colors.primary, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  card: {
    marginHorizontal: 20,
    marginTop: -60,
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  logo: { width: 72, height: 72, alignSelf: 'center', marginBottom: 8, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: '700', color: theme.colors.text, textAlign: 'center' },
  subtitle: { fontSize: 13, color: theme.colors.muted, textAlign: 'center', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12, color: theme.colors.text },
  forgot: { color: theme.colors.primary, textAlign: 'right', marginBottom: 12, fontWeight: '600' },
  button: { backgroundColor: theme.colors.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 4 },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  small: { color: theme.colors.muted },
  link: { color: theme.colors.primary, fontWeight: '700' },
  successOverlay: {
    position: 'absolute',
    alignSelf: 'center',
    top: '45%',
    zIndex: 30,
  },
  checkCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, elevation: 8 },
  check: { fontSize: 48, color: '#fff', lineHeight: 48 },
});
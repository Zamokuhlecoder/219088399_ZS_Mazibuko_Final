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
import { validateEmail, validatePassword } from '../../utils/validators';

export default function SignUpScreen({ navigation }) {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  const showSuccess = () => {
    setSuccessVisible(true);
    anim.setValue(0);
    Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 6 }).start(() => {
      setTimeout(() => setSuccessVisible(false), 800);
      // proceed to onboarding after short delay so user sees success
      navigation.navigate('Onboarding1');
    });
  };

  const handle = async () => {
    if (!name || name.trim().length === 0) { Alert.alert('Name required'); return; }
    if (!validateEmail(email)) { Alert.alert('Invalid email'); return; }
    if (!validatePassword(password)) { Alert.alert('Password must be >= 6 chars'); return; }
    setLoading(true);
    try {
      await signUp(email.trim(), password, name.trim());
      showSuccess();
    } catch (e) {
      Alert.alert('Sign up error', e.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.topAccent} />
      <View style={styles.card}>
        <Image source={require('../../../assets/icon.png')} style={styles.logo} />
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Start booking amazing stays</Text>

        <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={theme.colors.muted} style={styles.input} />
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={theme.colors.muted} keyboardType="email-address" autoCapitalize="none" style={styles.input} />
        <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={theme.colors.muted} secureTextEntry style={styles.input} />

        <TouchableOpacity style={[styles.button, loading ? styles.buttonDisabled : null]} onPress={handle} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
        </TouchableOpacity>

        <View style={styles.row}>
          <Text style={styles.small}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={[styles.small, styles.link]}> Sign In</Text>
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
  card: { marginHorizontal: 20, marginTop: -60, backgroundColor: theme.colors.card, borderRadius: 12, padding: 20, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, elevation: 5 },
  logo: { width: 72, height: 72, alignSelf: 'center', marginBottom: 8, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: '700', color: theme.colors.text, textAlign: 'center' },
  subtitle: { fontSize: 13, color: theme.colors.muted, textAlign: 'center', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12, color: theme.colors.text },
  button: { backgroundColor: theme.colors.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 4 },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  small: { color: theme.colors.muted },
  link: { color: theme.colors.primary, fontWeight: '700' },
  successOverlay: { position: 'absolute', alignSelf: 'center', top: '45%', zIndex: 30 },
  checkCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, elevation: 8 },
  check: { fontSize: 48, color: '#fff', lineHeight: 48 },
});
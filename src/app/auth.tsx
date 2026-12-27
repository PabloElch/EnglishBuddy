import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useRef, useState, type ElementRef } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { fontFamily, fontWeight } from "@/theme";

export default function AuthScreen() {
  const [verificationVisible, setVerificationVisible] = useState(false);
  const [code, setCode] = useState("");
  const codeInputRef = useRef<ElementRef<typeof TextInput>>(null);

  useEffect(() => {
    if (!verificationVisible) return;
    const timer = setTimeout(() => codeInputRef.current?.focus(), 250);
    return () => clearTimeout(timer);
  }, [verificationVisible]);

  const openVerification = () => {
    setCode("");
    setVerificationVisible(true);
  };

  const updateCode = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 6);
    setCode(digits);
    if (digits.length === 6) {
      Keyboard.dismiss();
      setVerificationVisible(false);
      router.replace("/");
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
      <ScrollView bounces={false} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.title} numberOfLines={1}>Create your account</Text>
        <Text style={styles.subtitle} numberOfLines={1}>Start your English journey today ✨</Text>

        <View style={styles.mascotFieldWrap}>
          <View style={styles.mascotArea}>
            <Text style={[styles.star, styles.starLeft]}>✦</Text>
            <Text style={[styles.star, styles.starRight]}>✦</Text>
            <Text style={[styles.star, styles.starTop]}>✦</Text>
            <Image source={images.mascotAuth} style={styles.mascot} contentFit="contain" />
          </View>

          <View style={styles.field}>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="alex@gmail.com"
            placeholderTextColor="#20242D"
            style={styles.input}
          />
          </View>
        </View>

        <Pressable accessibilityRole="button" onPress={openVerification} style={styles.primaryButton}>
          <Text style={styles.primaryText}>Sign Up</Text>
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.socialList}>
          <Pressable accessibilityRole="button" style={styles.socialButton}>
            <Image source={images.googleLogo} style={styles.socialIcon} contentFit="contain" />
            <Text style={styles.socialText}>Continue with Google</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.socialButton}>
            <Image source={images.facebookLogo} style={styles.socialIcon} contentFit="contain" />
            <Text style={styles.socialText}>Continue with Facebook</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.socialButton}>
            <Image source={images.appleLogo} style={styles.socialIcon} contentFit="contain" />
            <Text style={styles.socialText}>Continue with Apple</Text>
          </Pressable>
        </View>

        <Pressable accessibilityRole="link" onPress={() => router.replace("/sign-in")} style={styles.accountPrompt}>
          <Text style={styles.accountPromptText}>Already have an account? <Text style={styles.loginText}>Log in</Text></Text>
        </Pressable>
      </ScrollView>

      <Modal
        animationType="fade"
        onRequestClose={() => setVerificationVisible(false)}
        transparent
        visible={verificationVisible}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setVerificationVisible(false)} />
          <View style={styles.verificationCard}>
            <Text style={styles.verificationTitle}>Check your email</Text>
            <Text style={styles.verificationText}>
              We sent you an email. Enter the 6-digit verification code.
            </Text>
            <Pressable onPress={() => codeInputRef.current?.focus()} style={styles.codeRow}>
              {Array.from({ length: 6 }).map((_, index) => (
                <View key={index} style={[styles.codeBox, code[index] ? styles.codeBoxFilled : null]}>
                  <Text style={styles.codeDigit}>{code[index] ?? ""}</Text>
                </View>
              ))}
            </Pressable>
            <TextInput
              ref={codeInputRef}
              accessibilityLabel="6-digit verification code"
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={updateCode}
              style={styles.hiddenCodeInput}
              value={code}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingBottom: 28 },
  backButton: { alignSelf: "flex-start", height: 48, justifyContent: "center", width: 48, marginLeft: -18 },
  backArrow: { color: "#111827", fontFamily: fontFamily.regular, fontSize: 44, lineHeight: 48, marginTop: -6 },
  title: { alignSelf: "flex-start", color: "#20242D", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 29, lineHeight: 36 },
  subtitle: { alignSelf: "stretch", color: "#6B7280", fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 24, marginTop: 8 },
  mascotFieldWrap: { alignSelf: "stretch", marginTop: 8 },
  mascotArea: { height: 185, width: 280, alignSelf: "center", marginBottom: -28, zIndex: 2 },
  mascot: { height: 185, width: 210, alignSelf: "center" },
  star: { position: "absolute", zIndex: 2, color: "#F5B840", fontSize: 20 },
  starLeft: { left: 48, top: 72 },
  starRight: { right: 50, top: 62, color: "#64B5F6" },
  starTop: { right: 32, top: 118, color: "#F5C84C" },
  field: { alignSelf: "stretch", height: 68, borderRadius: 18, borderWidth: 1, borderColor: "#E3E5E8", backgroundColor: "#FAFAFA", paddingHorizontal: 24, justifyContent: "center", marginTop: 0 },
  fieldLabel: { color: "#7E8792", fontFamily: fontFamily.regular, fontSize: 14, marginBottom: 8 },
  input: { color: "#171717", fontFamily: fontFamily.regular, fontSize: 17, height: 26, padding: 0 },
  passwordRow: { flexDirection: "row", alignItems: "center" },
  passwordInput: { flex: 1, color: "#171717", fontFamily: fontFamily.regular, fontSize: 17, height: 26, padding: 0 },
  eye: { color: "#64748B", fontSize: 24 },
  primaryButton: { alignSelf: "stretch", height: 58, borderRadius: 16, backgroundColor: "#6C63E8", alignItems: "center", justifyContent: "center", marginTop: 18 },
  primaryText: { color: "#FFFFFF", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 20 },
  dividerRow: { alignSelf: "stretch", flexDirection: "row", alignItems: "center", marginTop: 30 },
  divider: { flex: 1, height: 1, backgroundColor: "#E4E6EA" },
  dividerText: { color: "#7E8792", fontFamily: fontFamily.regular, fontSize: 14, marginHorizontal: 18 },
  socialList: { alignSelf: "stretch", gap: 16, marginTop: 24 },
  socialButton: { height: 64, borderRadius: 14, backgroundColor: "#F8F8F8", flexDirection: "row", alignItems: "center", justifyContent: "center" },
  socialIcon: { width: 30, height: 30, marginRight: 34 },
  socialText: { color: "#20242D", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 17 },
  accountPrompt: { color: "#7E8792", fontFamily: fontFamily.regular, fontSize: 15, marginTop: 46 },
  accountPromptText: { color: "#7E8792", fontFamily: fontFamily.regular, fontSize: 15 },
  loginText: { color: "#6C63E8", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold },
  modalOverlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(17,24,39,0.28)" },
  verificationCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: 34,
    paddingHorizontal: 24,
    paddingTop: 26,
  },
  verificationTitle: { color: "#20242D", fontFamily: fontFamily.bold, fontSize: 24, textAlign: "center" },
  verificationText: { color: "#6B7280", fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 22, marginTop: 8, textAlign: "center" },
  codeRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 22 },
  codeBox: { alignItems: "center", borderColor: "#D1D5DB", borderRadius: 12, borderWidth: 1, height: 52, justifyContent: "center", width: 48 },
  codeBoxFilled: { borderColor: "#6C63E8" },
  codeDigit: { color: "#20242D", fontFamily: fontFamily.semibold, fontSize: 22 },
  hiddenCodeInput: { height: 1, opacity: 0.01, position: "absolute", width: 1 },
});

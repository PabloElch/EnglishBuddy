import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { fontFamily, fontWeight } from "@/theme";

const levels = [
  { code: "1.", title: "Beginner", description: "Starting from scratch" },
  { code: "2.", title: "Intermediate", description: "Expressing thoughts on familiar topics" },
  { code: "3.", title: "Advanced", description: "Fluent in complex situations" },
  { code: "4.", title: "Proficient", description: "Near-native fluency" },
];

const goals = [
  { icon: "🗣️", title: "Speaking Confidence", description: "Speak naturally without hesitation" },
  { icon: "💼", title: "Career & Interviews", description: "Advance your profession & ace job interviews" },
  { icon: "✈️", title: "Travel & Daily Life", description: "Navigate new cities & chat with locals" },
  { icon: "📚", title: "Exam Prep (IELTS/TOEFL)", description: "Score high on international exams" },
  { icon: "🎧", title: "Listening Fluency", description: "Understand movies, podcasts & native speakers" },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState("1.");
  const [selectedGoal, setSelectedGoal] = useState("Speaking Confidence");
  const [planProgress, setPlanProgress] = useState(12);
  const [planReady, setPlanReady] = useState(false);
  const { width } = useWindowDimensions();
  const compact = width < 370;

  useEffect(() => {
    if (step !== 3) return;

    const timers = [
      setTimeout(() => setPlanProgress(42), 500),
      setTimeout(() => setPlanProgress(78), 1100),
      setTimeout(() => {
        setPlanProgress(100);
        setPlanReady(true);
      }, 1800),
    ];

    return () => timers.forEach(clearTimeout);
  }, [step]);

  const continueOnboarding = () => {
    if (step < 2) setStep(step + 1);
    else if (step === 2) {
      setPlanProgress(12);
      setPlanReady(false);
      setStep(3);
    }
    else router.replace("/");
  };

  const goBack = () => {
    if (step === 0) router.back();
    else setStep(step - 1);
  };

  if (step === 0) {
    return (
      <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
        <View style={styles.welcomeLogo}>
          <Image source={images.mascotLogo} style={styles.logoMascot} contentFit="contain" />
          <Text style={styles.wordmark}>EnglishBuddy</Text>
        </View>

        <View style={styles.welcomeCopy}>
          <Text style={styles.welcomeTitle}>Your AI English{"\n"}<Text style={styles.accent}>teacher.</Text></Text>
          <Text style={styles.welcomeSubtitle}>Real conversations, personalized{"\n"}lessons, anytime, anywhere.</Text>
        </View>

        <View style={styles.welcomeIllustration}>
          <Text style={[styles.speechBubble, styles.helloBubble]}>Hello!</Text>
          <Text style={[styles.speechBubble, styles.holaBubble]}>¡Hola!</Text>
          <Text style={[styles.speechBubble, styles.chineseBubble]}>你好!</Text>
          <Image source={images.mascotWelcome} style={styles.welcomeMascot} contentFit="contain" />
        </View>

        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <Pressable accessibilityRole="button" onPress={continueOnboarding} style={styles.getStartedButton}>
          <Text style={styles.getStartedText}>Get Started</Text>
          <Text style={styles.getStartedChevron}>›</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (step === 3) {
    const goal = goals.find((item) => item.title === selectedGoal) ?? goals[0];
    const cefrByLevel: Record<string, string> = {
      "1.": "A1-A2 Beginner",
      "2.": "B1-B2 Intermediate",
      "3.": "C1 Advanced",
      "4.": "C2 Proficient",
    };
    const dailyMinutes: Record<string, number> = {
      "Speaking Confidence": 20,
      "Career & Interviews": 25,
      "Travel & Daily Life": 15,
      "Exam Prep (IELTS/TOEFL)": 30,
      "Listening Fluency": 20,
    };
    const minutes = dailyMinutes[goal.title] ?? 20;

    return (
      <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => setStep(2)} style={styles.backButton}>
            <View style={styles.backChevron} />
          </Pressable>
          <Text style={styles.stepText}>Creating Plan</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: "100%" }]} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.planScrollContent}
          bounces={false}
        >
          <Image source={images.planFox} style={styles.planMascot} contentFit="contain" />
          <Text style={styles.planTitle}>
            {planReady ? "Your plan is ready." : "Building your plan..."}
          </Text>
          <Text style={styles.planSubtitle}>
            Personalizing lessons for {cefrByLevel[selectedLevel]}{"\n"}
            & {goal.title}.
          </Text>

          <View style={[styles.planTask, styles.planTaskDone]}>
            <View style={styles.doneCircle}><Text style={styles.doneMark}>✓</Text></View>
            <View style={styles.planTaskCopy}>
              <Text style={styles.planTaskTitle}>Analyzing your level</Text>
              <Text style={styles.planTaskDescription}>{cefrByLevel[selectedLevel]} verified</Text>
            </View>
          </View>

          <View style={[styles.planTask, planProgress >= 42 ? styles.planTaskDone : undefined]}>
            <View style={planProgress >= 42 ? styles.doneCircle : styles.pendingCircle} />
            <View style={styles.planTaskCopy}>
              <Text style={styles.planTaskTitle}>Matching conversation topics</Text>
              <Text style={styles.planTaskDescription}>Selected topics for {goal.title}</Text>
            </View>
          </View>

          <View style={[styles.planTask, planProgress >= 78 ? styles.planTaskDone : styles.planTaskActive]}>
            <View style={planProgress >= 78 ? styles.doneCircle : styles.spinnerCircle} />
            <View style={styles.planTaskCopy}>
              <Text style={styles.planTaskTitle}>Calibrating daily speaking goal</Text>
              <Text style={styles.planTaskDescription}>Setting target: {minutes} minutes a day</Text>
            </View>
          </View>

          <View style={[styles.planTask, planReady ? styles.planTaskDone : undefined]}>
            <View style={planReady ? styles.doneCircle : styles.pendingCircle} />
            <View style={styles.planTaskCopy}>
              <Text style={styles.planTaskTitle}>Preparing your roadmap</Text>
              <Text style={styles.planTaskDescription}>Generating personalized learning journey</Text>
            </View>
          </View>

          <View style={styles.planProgressRow}>
            <View style={styles.planProgressTrack}>
              <View style={[styles.planProgressFill, { width: `${planProgress}%` }]} />
            </View>
            <View style={styles.planProgressMeta}>
              <Text style={styles.planProgressText}>
                {planReady ? "Your plan is ready." : "Optimizing your experience..."}
              </Text>
              <Text style={styles.planProgressPercent}>{planProgress}%</Text>
            </View>
          </View>

          <View style={styles.readyNotice}>
            <Text style={styles.readyStar}>✦</Text>
            <Text style={styles.readyText}>
              {planReady
                ? "Your custom roadmap is ready."
                : "Your custom roadmap will be ready in seconds"}
            </Text>
          </View>

          {planReady && (
            <Pressable accessibilityRole="button" onPress={() => router.replace("/")} style={styles.continueButton}>
              <Text style={styles.continueText}>Get Started</Text>
            </Pressable>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  const isLevel = step === 1;
  const options = isLevel ? levels : goals;

  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={goBack} style={styles.backButton}>
          <View style={styles.backChevron} />
        </Pressable>
        <Text style={styles.stepText}>Step {step} of 2</Text>
        <View style={styles.headerSpacer} />
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: isLevel ? "50%" : "100%" }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} bounces={false}>
        <Image
          source={images.onboardingFox}
          style={[
            styles.mascot,
            { width: compact ? 230 : 260, height: compact ? 155 : 178 },
          ]}
          contentFit="cover"
        />

        {isLevel ? (
          <>
            <Text style={styles.title}>What is your English level?</Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>What is your biggest goal?</Text>
          </>
        )}

        <View style={styles.options}>
          {options.map((option) => {
            const value = isLevel ? (option as (typeof levels)[number]).code : (option as (typeof goals)[number]).title;
            const selected = isLevel ? selectedLevel === value : selectedGoal === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => (isLevel ? setSelectedLevel(value) : setSelectedGoal(value))}
                style={[styles.option, compact && styles.optionCompact, selected && styles.optionSelected]}
              >
                {isLevel ? (
                  <>
                    <Text style={[styles.levelCode, selected && styles.levelCodeSelected]}>{(option as (typeof levels)[number]).code}</Text>
                    <View style={styles.optionCopy}>
                      <Text style={styles.optionTitle}>{option.title}</Text>
                      <Text style={styles.optionDescription} numberOfLines={1}>
                        {(option as (typeof levels)[number]).description}
                      </Text>
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={styles.goalIcon}>{(option as (typeof goals)[number]).icon}</Text>
                    <View style={styles.optionCopy}>
                      <Text style={styles.optionTitle}>{option.title}</Text>
                      <Text style={styles.optionDescription} numberOfLines={1}>
                        {(option as (typeof goals)[number]).description}
                      </Text>
                    </View>
                  </>
                )}
                {selected && <View style={styles.check}><Text style={styles.checkMark}>✓</Text></View>}
              </Pressable>
            );
          })}
        </View>

        <Pressable accessibilityRole="button" onPress={continueOnboarding} style={styles.continueButton}>
          <Text style={styles.continueText}>Continue</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  welcomeLogo: { height: 82, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  logoMascot: { width: 62, height: 62 },
  wordmark: { color: "#172033", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 32, marginLeft: 4 },
  welcomeCopy: { paddingHorizontal: 28, marginTop: 16 },
  welcomeTitle: { color: "#172033", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 38, lineHeight: 46 },
  accent: { color: "#6257F5" },
  welcomeSubtitle: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 19, lineHeight: 29, marginTop: 12 },
  welcomeIllustration: { flex: 1, minHeight: 310, alignItems: "center", justifyContent: "center" },
  welcomeMascot: { width: 330, height: 330, zIndex: 1 },
  speechBubble: { position: "absolute", zIndex: 2, backgroundColor: "#F2F0FF", color: "#6257F5", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 20, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 18 },
  helloBubble: { left: 12, top: 55, backgroundColor: "#EBF4FF", color: "#172033", transform: [{ rotate: "-6deg" }] },
  holaBubble: { right: 18, top: 72, transform: [{ rotate: "6deg" }] },
  chineseBubble: { right: 10, top: 152, backgroundColor: "#FFF0EE", color: "#FF4D4F", transform: [{ rotate: "8deg" }] },
  dots: { height: 32, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#E5E7EB" },
  dotActive: { backgroundColor: "#6257F5" },
  getStartedButton: { height: 68, marginHorizontal: 28, marginBottom: 18, borderRadius: 18, backgroundColor: "#6257F5", alignItems: "center", justifyContent: "center" },
  getStartedText: { color: "#FFFFFF", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 20 },
  getStartedChevron: { position: "absolute", right: 24, color: "#FFFFFF", fontSize: 38, lineHeight: 38 },
  header: { height: 54, paddingHorizontal: 18, flexDirection: "row", alignItems: "center" },
  backButton: { width: 44, height: 44, justifyContent: "center" },
  backChevron: { width: 16, height: 16, borderLeftWidth: 2.5, borderBottomWidth: 2.5, borderColor: "#111827", transform: [{ rotate: "45deg" }] },
  stepText: { flex: 1, textAlign: "center", color: "#64748B", fontFamily: fontFamily.regular, fontSize: 16 },
  headerSpacer: { width: 44 },
  progressTrack: { height: 12, marginHorizontal: 20, backgroundColor: "#E5E7EB", borderRadius: 6, overflow: "hidden" },
  progressFill: { height: 12, backgroundColor: "#5B49F5", borderRadius: 6 },
  scrollContent: { alignItems: "stretch", paddingHorizontal: 20, paddingBottom: 18 },
  mascot: { alignSelf: "center", marginTop: 8 },
  title: { color: "#172033", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 29, lineHeight: 36, marginTop: 2 },
  subtitle: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 21, lineHeight: 29, marginTop: 8 },
  options: { gap: 10, marginTop: 18 },
  option: { height: 82, borderRadius: 16, borderWidth: 2, borderColor: "#E3E5E8", backgroundColor: "#FFFFFF", paddingHorizontal: 18, flexDirection: "row", alignItems: "center" },
  optionCompact: { height: 76 },
  optionSelected: { borderColor: "#6257F5" },
  levelCode: { width: 52, color: "#172033", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 25 },
  levelCodeSelected: { color: "#6257F5" },
  goalIcon: { width: 52, fontSize: 29 },
  optionCopy: { flex: 1 },
  optionTitle: { color: "#172033", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 20 },
  optionDescription: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 15, marginTop: 2 },
  check: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#6257F5", alignItems: "center", justifyContent: "center", marginLeft: 8 },
  checkMark: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  continueButton: { height: 64, borderRadius: 16, backgroundColor: "#6257F5", alignItems: "center", justifyContent: "center", marginTop: 24 },
  continueText: { color: "#FFFFFF", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 20 },
  planScrollContent: { alignItems: "stretch", paddingHorizontal: 20, paddingBottom: 24 },
  planMascot: { width: 210, height: 210, alignSelf: "center" },
  planTitle: { color: "#172033", fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 31, lineHeight: 38, marginTop: 4 },
  planSubtitle: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 20, lineHeight: 28, marginTop: 8, marginBottom: 16 },
  planTask: { minHeight: 82, borderRadius: 16, borderWidth: 2, borderColor: "#E3E5E8", backgroundColor: "#FFFFFF", paddingHorizontal: 18, paddingVertical: 14, flexDirection: "row", alignItems: "center", marginTop: 10 },
  planTaskDone: { borderColor: "#E5E7EB" },
  planTaskActive: { borderColor: "#6257F5" },
  doneCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#2EB67D", alignItems: "center", justifyContent: "center" },
  doneMark: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  pendingCircle: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: "#D1D5DB" },
  spinnerCircle: { width: 34, height: 34, borderRadius: 17, borderWidth: 3, borderColor: "#6257F5", borderRightColor: "#E5E7EB" },
  planTaskCopy: { flex: 1, marginLeft: 14 },
  planTaskTitle: { color: "#172033", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 18 },
  planTaskDescription: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 14, marginTop: 3 },
  planProgressRow: { marginTop: 18 },
  planProgressTrack: { height: 10, borderRadius: 5, backgroundColor: "#E5E7EB", overflow: "hidden" },
  planProgressFill: { height: 10, borderRadius: 5, backgroundColor: "#6257F5" },
  planProgressMeta: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  planProgressText: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 15 },
  planProgressPercent: { color: "#64748B", fontFamily: fontFamily.regular, fontSize: 15 },
  readyNotice: { minHeight: 50, borderRadius: 12, backgroundColor: "#EEF2FF", flexDirection: "row", alignItems: "center", paddingHorizontal: 16, marginTop: 18 },
  readyStar: { color: "#6257F5", fontSize: 19, marginRight: 10 },
  readyText: { flex: 1, color: "#172033", fontFamily: fontFamily.semibold, fontWeight: fontWeight.semibold, fontSize: 15 },
});

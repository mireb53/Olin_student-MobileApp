import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, Image, StyleSheet, View } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Animation phases
type AnimationPhase = 'spinning-logo' | 'transition' | 'splash-screen';

export default function CustomSplashScreen() {
  const [phase, setPhase] = useState<AnimationPhase>('spinning-logo');
  
  // Animations for the spinning logo (log.png)
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  
  // Animations for the splash screen image
  const splashOpacity = useRef(new Animated.Value(0)).current;
  const splashScale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    // Phase 1: Show and spin the logo
    startSpinningLogoAnimation();
  }, []);

  const startSpinningLogoAnimation = () => {
    // Fade in and scale up the logo
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();

    // Start spinning animation (3 full rotations over 1.5 seconds)
    Animated.timing(logoRotate, {
      toValue: 3, // 3 full rotations
      duration: 1500,
      easing: Easing.bezier(0.4, 0, 0.2, 1), // smooth ease-in-out
      useNativeDriver: true,
    }).start(() => {
      // After spinning, transition to splash screen
      transitionToSplashScreen();
    });
  };

  const transitionToSplashScreen = () => {
    setPhase('transition');
    
    // Fade out spinning logo and fade in splash screen simultaneously
    Animated.parallel([
      // Fade out logo
      Animated.timing(logoOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      // Scale down logo slightly as it fades
      Animated.timing(logoScale, {
        toValue: 0.8,
        duration: 400,
        useNativeDriver: true,
      }),
      // Fade in splash screen
      Animated.timing(splashOpacity, {
        toValue: 1,
        duration: 600,
        delay: 200,
        useNativeDriver: true,
      }),
      // Scale up splash screen
      Animated.spring(splashScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setPhase('splash-screen');
    });
  };

  // Interpolate rotation value to degrees
  const spinInterpolation = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* Spinning Logo (log.png) */}
      {(phase === 'spinning-logo' || phase === 'transition') && (
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [
                { scale: logoScale },
                { rotate: spinInterpolation },
              ],
            },
          ]}
        >
          <Image
            source={require('../assets/images/log.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      )}

      {/* Splash Screen Image */}
      {(phase === 'transition' || phase === 'splash-screen') && (
        <Animated.View
          style={[
            styles.splashContainer,
            {
              opacity: splashOpacity,
              transform: [{ scale: splashScale }],
            },
          ]}
        >
          <Image
            source={require('../assets/images/Splash Screen.png')}
            style={styles.splashImage}
            resizeMode="cover"
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1967d2', // OLIN primary blue color
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    width: 150,
    height: 150,
  },
  splashContainer: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
});
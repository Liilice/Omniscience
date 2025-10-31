import React, {useEffect, useRef, useMemo} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {Colors} from '../../constants/constant';

const evaluationMessages = {
  excellent: {
    title: 'Excellent work!',
    message:
      'Amazing job! You really nailed this test — your effort and focus clearly paid off!',
  },
  good: {
    title: 'Good job!',
    message:
      'Nice effort! You’re almost there — just polish a few details and you’ll be at the top!',
  },
  average: {
    title: 'Keep going!',
    message:
      'Not bad! You understand the basics, but a little more review will make a big difference next time.',
  },
  low: {
    title: 'Don’t give up!',
    message:
      'Everyone starts somewhere! Review the content and give it another shot — you’ll improve quickly with practice.',
  },
};

function getCategory(score: number) {
  if (score >= 90) return 'excellent' as const;
  if (score >= 70) return 'good' as const;
  if (score >= 50) return 'average' as const;
  return 'low' as const;
}

type ScoreModalProps = {
  scorePercent: number;
  onClose: () => void;
};

const ScoreModal = ({scorePercent, onClose}: ScoreModalProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const category = useMemo(
    () => getCategory(scorePercent ?? 0),
    [scorePercent],
  );
  const {title, message} = evaluationMessages[category];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => onClose());
    }, 4000);

    return () => clearTimeout(timer);
  }, [fadeAnim, onClose]);

  return (
    <Modal
      transparent
      animationType="fade"
      visible={true}
      onRequestClose={onClose} 
    >
      <View style={styles.overlay}>
        <Animated.View style={[styles.modal, {opacity: fadeAnim}]}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.score}>
            Score:
            <Text style={styles.highlight}>{Math.round(scorePercent)}%</Text>
          </Text>

          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={onClose}
            activeOpacity={0.9}>
            <Text style={styles.buttonText}>Fermer</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
    elevation: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  score: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  highlight: {
    fontWeight: '700',
    color: Colors.Secondary_dark_brand,
  },
  button: {
    backgroundColor: Colors.Secondary_dark_brand,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 30,
    ...Platform.select({
      ios: {
        shadowColor: Colors.Secondary_dark_brand,
        shadowOpacity: 0.25,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 2},
    }),
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default ScoreModal;

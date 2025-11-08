import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {ScrollView, View, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../constants/constant';
import styles from './styles/evaluation.styles';
import ScoreModal from './ScoreModal';
import {MCQOption, MCQ, Content} from '../../interface/topic.interface';

type EvaluationProps = {
  data: Content;
  topicId: string;
  showScoreModal?: boolean;
  onCloseScoreModal?: () => void;
};

export type EvaluationResult = {
  scorePercent: number;
  rawCorrectCount: number;
  total: number;
  state: 'COMPLETED' | 'IN_PROGRESS' | 'TO_DO';
  scoreToSend: number;
  historyPayload: {
    topicId: string;
    topicTitle: string;
    scoreObtained: number;
    totalScore: number;
  };
};

export type EvaluationHandle = {
  evaluate: () => EvaluationResult | null;
  openScoreModal: () => void;
  closeScoreModal: () => void;
};

const STATE_LABELS = {
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  TO_DO: 'TO_DO',
} as const;

const Evaluation = forwardRef<EvaluationHandle, EvaluationProps>(
  ({data, topicId, showScoreModal, onCloseScoreModal}, ref) => {
    const [score, setScore] = useState(0);
    const [allAnwser, setAllAnwser] = useState<Record<string, string>>({});
    const [selectAnswer, setSelectAnswer] = useState<Record<string, string>>(
      {},
    );
    const [internalShowScoreModal, setInternalShowScoreModal] = useState(false);
    const [complexity, setComplexity] = useState<number>(0);
    const [mcqLength, setMcqLength] = useState<number>(0);

    const isControlledModal = typeof showScoreModal === 'boolean';
    const modalVisible = isControlledModal
      ? !!showScoreModal
      : internalShowScoreModal;

    useEffect(() => {
      if (!data?.mcq) return;
      const answers: Record<string, string> = {};
      for (const item of data.mcq) {
        const trueAnswer = item.options.find(
          (opt: MCQOption) => opt.is_correct,
        );
        if (trueAnswer) answers[item.question] = trueAnswer.option;
      }
      setAllAnwser(answers);
      setComplexity(data.complexity);
      setMcqLength(data.mcq.length);
    }, [data]);

    const handleSelect = (question: string, option: string) => {
      setSelectAnswer(prev => ({...prev, [question]: option}));
    };

    const computeResult = (): EvaluationResult | null => {
      if (!mcqLength) return null;

      let count = 0;
      for (const q in selectAnswer) {
        if (selectAnswer[q] === allAnwser[q]) count++;
      }

      const scorePercent = Math.round((count / mcqLength) * 100);
      setScore(scorePercent);
      const scoreToSend = scorePercent * complexity ** 2;

      const state =
        scorePercent === 100
          ? STATE_LABELS.COMPLETED
          : STATE_LABELS.IN_PROGRESS;

      const historyPayload = {
        topicId,
        topicTitle: data.title,
        scoreObtained: count,
        totalScore: mcqLength,
      };

      return {
        scorePercent,
        rawCorrectCount: count,
        total: mcqLength,
        state,
        scoreToSend,
        historyPayload,
      };
    };

    useImperativeHandle(ref, () => ({
      evaluate: () => {
        const res = computeResult();
        if (!isControlledModal && res) setInternalShowScoreModal(true);
        return res;
      },
      openScoreModal: () => {
        if (!isControlledModal) setInternalShowScoreModal(true);
      },
      closeScoreModal: () => {
        if (isControlledModal) onCloseScoreModal?.();
        else setInternalShowScoreModal(false);
      },
    }));

    return (
      <ScrollView>
        <View style={styles.container}>
          {data?.mcq?.map((item: MCQ, index: number) => (
            <View key={`${index}_mcq`} style={{marginBottom: 15}}>
              <Text style={[styles.text, styles.sizeM, {marginBottom: 12}]}>
                {item.question}
              </Text>

              {item.options.map((answer: any, idx: number) => {
                const selected = selectAnswer[item.question] === answer.option;
                return (
                  <TouchableOpacity
                    key={`${idx}_option`}
                    onPress={() => handleSelect(item.question, answer.option)}
                    style={{
                      paddingVertical: 15,
                      borderWidth: 1,
                      borderColor: Colors.Primary_dark_brand,
                      borderStyle: 'solid',
                      marginVertical: 5,
                      backgroundColor: selected
                        ? Colors.Primary_dark_brand
                        : 'transparent',
                    }}>
                    <Text
                      style={[
                        styles.text,
                        styles.sizeS,
                        {
                          marginLeft: 10,
                          color: selected ? 'white' : Colors.Neutral_black,
                        },
                      ]}>
                      {answer.option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}

          {modalVisible && (
            <ScoreModal
              scorePercent={score}
              onClose={() => {
                if (isControlledModal) onCloseScoreModal?.();
                else setInternalShowScoreModal(false);
              }}
            />
          )}
        </View>
      </ScrollView>
    );
  },
);

export default Evaluation;

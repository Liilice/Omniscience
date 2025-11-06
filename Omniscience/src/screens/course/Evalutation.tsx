import {useContext, useEffect, useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../constants/constant';
import styles from './styles/evaluation.styles';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import ScoreModal from './ScoreModal';
import {getApiPath} from '../../constants/apiConstant';
import {MCQOption, MCQ, Content} from '../../interface/topic.interface';

type EvaluationProps = {
  data: Content;
  topicId: string;
};

const STATE_LABELS = {
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  TO_DO: 'TO_DO',
};

const Evaluation = ({data, topicId}: EvaluationProps) => {
  const [score, setScore] = useState(0);
  const [allAnwser, setAllAnwser] = useState<Record<string, string>>({});
  const [selectAnswer, setSelectAnswer] = useState<Record<string, string>>({});
  const {userToken} = useContext(AuthContext);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [complexity, setComplexity] = useState<number>(0);
  const [mcqLength, setMcqLength] = useState<number>(0);

  useEffect(() => {
    if (!data?.mcq) return;
    const answers: Record<string, string> = {};
    for (const item of data.mcq) {
      const trueAnswer = item.options.find((opt: MCQOption) => opt.is_correct);
      if (trueAnswer) answers[item.question] = trueAnswer.option;
    }
    setAllAnwser(answers);
    setComplexity(data.complexity);
    setMcqLength(data.mcq.length);
  }, [data]);

  const handleSelect = (question: string, option: string) => {
    setSelectAnswer(prev => ({...prev, [question]: option}));
  };

  const getScore = async () => {
    let count = 0;

    for (const question in selectAnswer) {
      if (selectAnswer[question] === allAnwser[question]) {
        count++;
      }
    }

    const scorePercent = Math.round((count / mcqLength) * 100);
    setScore(scorePercent);
    const scoreToSend = scorePercent * complexity ** 2;

    const upsertCourse = {
      courseId: topicId,
      state:
        scorePercent === 100
          ? STATE_LABELS.COMPLETED
          : STATE_LABELS.IN_PROGRESS,
      percent: scorePercent,
      scoreObtained: scoreToSend.toFixed(2),
      saved: true,
    };

    await FetchUtils({
      url: `${getApiPath().urlNest}/roadmaps/users`,
      method: `Patch`,
      bearer: userToken,
      dataObject: upsertCourse,
    });

    const historyPayload = {
      topicId: topicId,
      topicTitle: data.title,
      scoreObtained: scoreToSend.toFixed(2),
      totalScore: 100 * complexity ** 2
    };

    await FetchUtils({
      url: `${getApiPath().urlNest}/history`,
      method: `POST`,
      bearer: userToken,
      dataObject: historyPayload,
    });

    setShowScoreModal(true);
  };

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
                      ? Colors.Neutral_white
                      : 'transparent',
                  }}>
                  <Text style={[styles.text, styles.sizeS, {marginLeft: 10}]}>
                    {answer.option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        <TouchableOpacity style={styles.submitBtn} onPress={getScore}>
          <Text style={styles.submitText}>Reveal my score</Text>
        </TouchableOpacity>

        {showScoreModal && (
          <ScoreModal
            scorePercent={score}
            onClose={() => setShowScoreModal(false)}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default Evaluation;

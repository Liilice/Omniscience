import {
  TouchableOpacity,
  View,
  Text,
  ActivityIndicator,
  Platform,
  Dimensions,
  ScrollView,
} from 'react-native';
import AppBackground from '../../components/AppBackground';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './styles/History.style';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../type/AppScreen';
import {useContext, useEffect, useState} from 'react';
import {AuthContext} from '../../../App';
import {FetchUtils} from '../../constants/fetchUtils';
import {getApiPath} from '../../constants/apiConstant';
import {RadarChart} from 'react-native-gifted-charts';
import React from 'react';
import {Colors, Typo, TypoSize} from '../../constants/constant';
const height = Dimensions.get('window').height;

type UserPerf = {
  createdAt: string;
  domainId: string;
  domainName: string;
  id: string;
  scoreObtained: number;
  updatedAt: string;
};

type DomainPerf = {
  id: string;
  score: number;
  title: string;
};

type ChartData = {
  id: string;
  score: number;
  title: string;
  userScore: number;
  userScorePercent: number;
};

const MyPerformance = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const {userToken} = useContext(AuthContext);

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(false);

  const normalizeData = (data: UserPerf[], dataDomain: DomainPerf[]) => {
    return dataDomain.map((d: DomainPerf) => {
      const userPerf = data.find((u: UserPerf) => u.domainId === d.id);
      const percent =
        d.score > 0 && userPerf ? (userPerf.scoreObtained / d.score) * 100 : 0;

      return {
        score: d.score,
        id: d.id,
        title: d.title,
        userScore: userPerf ? userPerf.scoreObtained : 0,
        userScorePercent: Math.max(
          0,
          Math.min(100, Number(percent.toFixed(2))),
        ),
      };
    });
  };

  useEffect(() => {
    if (!userToken) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data: UserPerf[] = await FetchUtils({
          url: `${getApiPath().urlNest}/performance/userPerfomances`,
          method: 'GET',
          bearer: userToken,
        });

        const dataDomainResp = await FetchUtils({
          url: `${getApiPath().urlNeo}/performances`,
          method: 'GET',
        });

        if (
          Array.isArray(data) &&
          dataDomainResp?.status === 'ok' &&
          Array.isArray(dataDomainResp.results)
        ) {
          const chart = normalizeData(
            data,
            dataDomainResp.results as DomainPerf[],
          );
          setChartData(chart);
        } else {
          setChartData([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userToken]);

  const radarValues = chartData.map(c => Math.round(c.userScorePercent));
  const radarLabels = chartData.map(c => c.title);
  const dataLabels = chartData.map(c => c.userScore.toString());

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.screenTitle}>Performance</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 28, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>

        {/* Contenu */}
        <ScrollView
          style={{
            paddingHorizontal: 10,
            paddingBottom: 24,
            maxHeight: Platform.OS === 'android' ? height - 150 : height - 200,
          }}>
          {loading ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{color: 'white'}}>Loading…</Text>
              <ActivityIndicator />
            </View>
          ) : radarValues.length === 0 ? (
            <Text style={{color: 'white'}}>No data found</Text>
          ) : (
            <>
              <View
                style={{
                  alignItems: 'center',
                  marginTop: 8,
                  backgroundColor: Colors.Neutral_white,
                  borderRadius: 15,
                }}>
                <RadarChart
                  data={radarValues}
                  labels={radarLabels}
                  labelConfig={{
                    stroke: 'black',
                    fontWeight: 'bold',
                    fontSize: 12,
                  }}
                  dataLabels={dataLabels}
                  dataLabelsConfig={{stroke: 'brown'}}
                  dataLabelsPositionOffset={0}
                  maxValue={100}
                  noOfSections={5}
                />
              </View>

              <View style={{marginTop: 16, gap: 8}}>
                {chartData.map(c => (
                  <View
                    key={c.id}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <Text
                      style={{
                        color: 'white',
                        flex: 1,
                        paddingRight: 8,
                        fontFamily: Typo.IBMPlexMono_Regular,
                        fontSize: TypoSize.Paragraphe_m,
                      }}>
                      {c.title}
                    </Text>
                    <Text
                      style={{
                        color: 'white',
                        fontFamily: Typo.IBMPlexMono_Regular,
                        fontSize: TypoSize.Paragraphe_m,
                      }}>
                      {`${c.userScore} / ${c.score}  (${Math.round(
                        c.userScorePercent,
                      )}%)`}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default MyPerformance;

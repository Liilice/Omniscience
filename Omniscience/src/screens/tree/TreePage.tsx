import React, {useEffect, useRef, useState} from 'react';
import {
  Text,
  View,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Typo, Colors, TypoSize} from '../../constants/constant';
import {useApi} from '../../hooks/isConnect';
import {Topic} from '../../interface/topic.interface';
import {FetchUtils} from '../../constants/fetchUtils';
import {getApiPath} from '../../constants/apiConstant';
import AppBackground from '../../components/AppBackground';
import CourseIntroCard from '../../components/cards/home/CourseIntroCard';
import NetworkDown from '../../components/networkDown';

type Label = 'Domain' | 'SubDomain' | 'Topic';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SLIDE_H_PADDING = 0;
const SLIDE_WIDTH = SCREEN_WIDTH - SLIDE_H_PADDING * 2;

function CarouselSection({title, data}: {title: string; data: Topic[]}) {
  if (!data || data.length === 0) return null;

  if (data.length === 1) {
    return (
      <View style={{marginBottom: 15}}>
        <Text
          style={{
            fontFamily: Typo.Michroma_Regular,
            fontSize: TypoSize.Header_m,
            color: 'white',
            textAlign: 'center',
          }}>
          {title}
        </Text>
        <CourseIntroCard topic={data[0]} />
      </View>
    );
  }

  return <ArrowCarousel title={title} data={data} />;
}

function ArrowCarousel({title, data}: {title: string; data: Topic[]}) {
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);

  const canPrev = index > 0;
  const canNext = index < data.length - 1;

  const goTo = (i: number) => {
    const clamped = Math.max(0, Math.min(i, data.length - 1));
    scrollRef.current?.scrollTo({
      x: clamped * SLIDE_WIDTH,
      y: 0,
      animated: true,
    });
    setIndex(clamped);
  };

  const onPrev = () => canPrev && goTo(index - 1);
  const onNext = () => canNext && goTo(index + 1);

  const onMomentumScrollEnd = (e: any) => {
    const x = e.nativeEvent.contentOffset.x || 0;
    const i = Math.round(x / SLIDE_WIDTH);
    setIndex(i);
  };

  return (
    <View style={{marginBottom: 24}}>
      <Text
        style={{
          fontFamily: Typo.Michroma_Regular,
          color: 'white',
          textAlign: 'center',
          fontSize: TypoSize.Header_m,
        }}>
        {title}
      </Text>

      <TouchableOpacity
        onPress={onPrev}
        disabled={!canPrev}
        style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          transform: [{translateY: -24}],
          paddingVertical: 12,
          paddingHorizontal: 4,
          zIndex: 2,
          opacity: canPrev ? 1 : 0.3,
        }}>
        <Text style={{fontSize: 28, color: Colors.Neutral_white}}>{'‹'}</Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={SLIDE_WIDTH}
        snapToAlignment="start"
        onMomentumScrollEnd={onMomentumScrollEnd}
        contentContainerStyle={{paddingHorizontal: SLIDE_H_PADDING}}>
        {data.map(item => (
          <View key={String(item.id)} style={{width: SLIDE_WIDTH}}>
            <CourseIntroCard topic={item} />
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity
        onPress={onNext}
        disabled={!canNext}
        style={{
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: [{translateY: -24}],
          paddingVertical: 12,
          paddingHorizontal: 4,
          zIndex: 2,
          opacity: canNext ? 1 : 0.3,
        }}>
        <Text style={{fontSize: 28, color: Colors.Neutral_white}}>{'›'}</Text>
      </TouchableOpacity>

      <View
        style={{flexDirection: 'row', justifyContent: 'center', marginTop: 8}}>
        {data.map((_, i) => (
          <View
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              marginHorizontal: 4,
              backgroundColor: i === index ? '#bbb' : '#aaa',
            }}
          />
        ))}
      </View>
    </View>
  );
}

const Tree = () => {
  const {isConnectNeoApi, isConnectNestApi} = useApi();
  const navigation = useNavigation();
  const route = useRoute();
  const {topicId} = route.params as {topicId: string};
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>(
    'loading',
  );
  const [domain, setDomain] = useState<Topic[]>([]);
  const [subDomain, setSubDomain] = useState<Topic[]>([]);
  const [topic, setTopic] = useState<Topic[]>([]);

  useEffect(() => {
    (async () => {
      const [pingNest, pingNeo] = await Promise.all([
        isConnectNestApi(),
        isConnectNeoApi(),
      ]);
      if (!pingNest.ok || !pingNeo.ok) return setStatus('error');

      const response = await FetchUtils({
        url: `${getApiPath().urlNeo}/breadcrumbs?id=${topicId}`,
      });
      if (response.status !== 'ok') return setStatus('error');

      const LABELS: readonly Label[] = ['Domain', 'SubDomain', 'Topic'];

      const seen: Record<Label, Set<string | number>> = {
        Domain: new Set(),
        SubDomain: new Set(),
        Topic: new Set(),
      };

      const out: Record<Label, Topic[]> = {
        Domain: [],
        SubDomain: [],
        Topic: [],
      };

      const KEYS = [
        'n',
        'parent',
        'child',
        'parent2',
        'children2',
        'children',
      ] as const;

      function pushIfMatch(node: any) {
        if (!node) return;

        const label = (node.labels || []).find((l: string) =>
          LABELS.includes(l as Label),
        ) as Label | undefined;
        if (!label) return;

        const p = node.properties as Topic;
        if (!p?.id) return;

        if (!seen[label].has(p.id)) {
          seen[label].add(p.id);
          out[label].push(p);
        }
      }

      for (const row of response.results) {
        for (const key of KEYS) {
          const value = (row as any)?.[key];
          if (!value) continue;

          const nodes = Array.isArray(value) ? value : [value];
          for (const node of nodes) pushIfMatch(node);
        }
      }

      setDomain(out.Domain);
      setSubDomain(out.SubDomain);
      setTopic(out.Topic);
      setStatus('success');
    })();
  }, [topicId]);

  if (status === 'loading') {
    return (
      <SafeAreaView
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (status === 'error') {
    return <NetworkDown />;
  }

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <ScrollView>
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: -5,
              left: 15,
              zIndex: 10,
              elevation: 10,
            }}
            onPress={() => {
              navigation.goBack();
            }}>
            <Text style={{fontSize: 35, color: Colors.Neutral_white}}>
              {'‹'}
            </Text>
          </TouchableOpacity>
          <CarouselSection title="Domain" data={domain} />
          <CarouselSection title="SubDomain" data={subDomain} />
          <CarouselSection title="Topic" data={topic} />
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default Tree;

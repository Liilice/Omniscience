import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import ArrowSvg from '../assets/images/profil/arrow.svg';
import styles from './styles/goBack.style';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../type/AppScreen';

type GoBackProps = {
  screen: 'profil' | 'home' | 'course' | 'tree' | 'roadmap';
  id?: string | number;
};

const GoBack = ({screen, id}: GoBackProps) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const routes = {
    profil: {
      name: 'ProfilPage',
      requiresId: false,
    },
    home: {
      name: 'Tabs' as const,
      requiresId: false,
      getParams: () => ({screen: 'Home'}),
    },
    roadmap: {
      name: 'Tabs' as const,
      requiresId: false,
      getParams: () => ({screen: 'Roadmap'}),
    },
    course: {
      name: 'Course' as const,
      requiresId: true,
      getParams: (val: string | number) => ({courseId: Number(val)}),
    },
    tree: {
      name: 'Tree' as const,
      requiresId: true,
      getParams: (val: string | number) => ({topicId: Number(val)}),
    },
  };

  const handlePress = () => {
    const cfg = routes[screen] as
      | { name: keyof RootStackParamList; requiresId: boolean; getParams?: any }
      | undefined;

    if (!cfg) return;

    if (cfg.getParams) {
      if (cfg.requiresId) {
        if (id == null) {
          return;
        }
        navigation.navigate(cfg.name as any, cfg.getParams(id));
        return;
      }
      navigation.navigate(cfg.name as any, cfg.getParams());
      return;
    }

    navigation.navigate(cfg.name as any);
  };

  return (
    <View>
      <TouchableOpacity style={styles.rotateArrow} onPress={handlePress}>
        <ArrowSvg />
      </TouchableOpacity>
    </View>
  );
};

export default GoBack;

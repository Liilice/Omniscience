import React, {useCallback, useState} from 'react';
import {View, FlatList, TouchableOpacity, Alert} from 'react-native';
import {Text} from '@react-navigation/elements';
import {useFocusEffect} from '@react-navigation/native';
import {
  listCachedCourses,
  removeCourse,
  CourseIndexEntry,
} from './offline/storage';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../components/goBack';
import {useNavigation} from '@react-navigation/native';
import type {RootStackParamList} from '../../type/AppScreen';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import AppBackground from '../../components/AppBackground';
import styles from './styles/History.style';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {Typo} from '../../constants/constant';
import XREDSVG from '../../assets/images/share/xred.svg';

const Download = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [items, setItems] = useState<CourseIndexEntry[]>([]);

  const loadList = useCallback(async () => {
    const list = await listCachedCourses();
    setItems(list);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadList();
    }, [loadList]),
  );

  const deleteCourse = (id: string) => {
    const title = items.find(i => i.id === id)?.title ?? 'Ce cours';
    Alert.alert('Supprimer', `Supprimer « ${title} » ?`, [
      {text: 'Annuler', style: 'cancel'},
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await removeCourse(id);
          await loadList();
        },
      },
    ]);
  };

  const renderItem = (item: any) => {
    return (
      <View style={styles.renderItemContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Course', {courseId: item.id})}
          style={{flex: 1, paddingRight: 12}}>
          <Text numberOfLines={1} style={styles.fontIBMPlexMono_Regular}>
            {item.title}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => deleteCourse(item.id)}>
          <XREDSVG />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.screenTitle}>Download</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 28, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>
        {items && items.length > 0 && (
          <FlatList
            data={items}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={() => <View style={{height: 8}} />}
            renderItem={({item}) => renderItem(item)}
            ListEmptyComponent={
              <Text style={{opacity: 0.6, color: 'white'}}>
                No courses downloaded at the moment.
              </Text>
            }
            style={styles.flatlistContainer}
          />
        )}
      </SafeAreaView>
    </AppBackground>
  );
};

export default Download;

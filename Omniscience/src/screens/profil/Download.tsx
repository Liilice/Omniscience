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

  return (
    <AppBackground>
      <SafeAreaView edges={['top']} style={{marginHorizontal: 20}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
            justifyContent: 'space-between',
          }}>
          <GoBack screen="profil" />
          <Text style={{fontSize: 20, fontWeight: '600', color: "white"}}>
            Downloaded courses
          </Text>

          {items.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                Alert.alert('Delete all', 'Remove all downloaded courses ?', [
                  {text: 'Cancel', style: 'cancel'},
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                      for (const it of items) await removeCourse(it.id);
                      await loadList();
                    },
                  },
                ]);
              }}>
              <Text style={{color: 'red'}}>Delete All</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={items}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => <View style={{height: 8}} />}
          renderItem={({item}) => (
            <View
              style={{
                padding: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#ddd',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Course', {courseId: item.id})
                }
                style={{flex: 1, paddingRight: 12}}>
                <Text numberOfLines={1} style={{ color: "white"}}>{item.title}</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteCourse(item.id)}>
                <Text style={{color: 'red'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={{opacity: 0.6, color: "white"}}>
              No courses downloaded at the moment.
            </Text>
          }
        />
      </SafeAreaView>
    </AppBackground>
  );
};

export default Download;

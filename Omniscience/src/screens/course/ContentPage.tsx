import {View, Text, ScrollView, Pressable} from 'react-native';
import X from '../../assets/images/share/x.svg';
import styles from './styles/contentPage.styles';
import {useEffect} from 'react';

const ContentPage = ({
  tableOfContent,
  isVisible,
  setIsVisible,
  currentOffset,
}: any) => {
  if (!isVisible) return null;

  useEffect(() => {
    console.log('currentOffset', currentOffset);
  }, [currentOffset]);

  return (
    <View style={[styles.container, {top: currentOffset}]}>
      <ScrollView style={styles.tableContainer}>
        <Text style={[styles.summary, styles.fontMichroma]}>
          Table of content
        </Text>
        {Object.entries(tableOfContent || {}).map(([key, value]) => (
          <View key={key} style={styles.mb15}>
            <Text style={[styles.fontMichroma]}>{key}</Text>
            {(value as any[]).map((part, i) => (
              <Text key={i} style={styles.fontIBMPlexMono}>
                {part}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>

      <Pressable
        onPress={() => setIsVisible(false)}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          padding: 8,
          zIndex: 10,
          elevation: 10,
        }}
        hitSlop={12}>
        <X width={20} height={20} />
      </Pressable>
    </View>
  );
};

export default ContentPage;

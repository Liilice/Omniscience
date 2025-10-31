import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import X from '../../assets/images/share/x.svg';
import styles from './styles/contentPage.styles';

type TOC = Record<
  string,
  {id: string; sections: {id: string; title: string}[]}
>;

const ContentPage = ({
  tableOfContent,
  isVisible,
  setIsVisible,
  currentOffset,
  onNavigate,
}: {
  tableOfContent?: TOC;
  isVisible: boolean;
  setIsVisible: (v: boolean) => void;
  currentOffset: number;
  onNavigate: (id: string) => void;
}) => {
  if (!isVisible) return null;

  return (
    <View style={[styles.container, {top: currentOffset}]}>
      <ScrollView
        style={{flex: 1}} 
        contentContainerStyle={styles.tableContainer} 
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled>
        <Text style={[styles.summary, styles.fontMichroma]}>
          Table of content
        </Text>

        {Object.entries(tableOfContent || {}).map(([chapterTitle, meta]) => (
          <View key={meta.id} style={styles.mb15}>
            <TouchableOpacity onPress={() => onNavigate(meta.id)}>
              <Text style={[styles.fontMichroma]}>{chapterTitle}</Text>
            </TouchableOpacity>

            {meta.sections.map(s => (
              <TouchableOpacity key={s.id} onPress={() => onNavigate(s.id)}>
                <Text style={styles.fontIBMPlexMono}>{s.title}</Text>
              </TouchableOpacity>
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

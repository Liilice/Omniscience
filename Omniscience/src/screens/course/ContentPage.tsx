import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import X from '../../assets/images/share/x.svg';
import styles from './styles/contentPage.styles';

type TocItem = {
  title: string;
  id: string;
  sections: { id: string; title: string }[];
};

const ContentPage = ({
  tableOfContent,
  isVisible,
  setIsVisible,
  currentOffset,
  onNavigate,
}: {
  tableOfContent?: TocItem[];
  isVisible: boolean;
  setIsVisible: (v: boolean) => void;
  currentOffset: number;
  onNavigate: (id: string) => void;
}) => {
  if (!isVisible || !tableOfContent) return null;

  return (
    <View style={[styles.container, { top: currentOffset }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.tableContainer}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <Text style={[styles.summary, styles.fontMichroma]}>
          Table of Content
        </Text>

        {tableOfContent.map((chapter) => (
          <View key={chapter.id} style={styles.mb15}>
            <TouchableOpacity onPress={() => onNavigate(chapter.id)}>
              <Text style={[styles.fontMichroma]}>{chapter.title}</Text>
            </TouchableOpacity>

            {chapter.sections.map((s) => (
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
        hitSlop={12}
      >
        <X width={20} height={20} />
      </Pressable>
    </View>
  );
};

export default ContentPage;

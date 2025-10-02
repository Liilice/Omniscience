import {useEffect, useMemo, useRef, useState, useCallback} from 'react';
import {
  Text,
  View,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import styles from './styles/data.styles';
import ContentPage from './ContentPage';

const SUMMARY_ID = 'summary';

const DataBlock = ({data, isVisible, setIsVisible}: any) => {
  const [tableOfContent, setTableOfContent] =
    useState<
      Record<string, {id: string; sections: {id: string; title: string}[]}>
    >();
  const [currentOffset, setCurrentOffset] = useState(0);

  const [chapterY, setChapterY] = useState<Record<string, number>>({});
  const [sectionRelY, setSectionRelY] = useState<
    Record<string, {parentId: string; yRel: number}>
  >({});
  const [positions, setPositions] = useState<Record<string, number>>({});

  const scrollRef = useRef<ScrollView>(null);

  const course = useMemo(() => {
    if (!data) return undefined;
    return {
      ...data,
      chapters:
        data.chapters?.map((ch: any) => {
          const chId = ch.chapter_title;
          return {
            ...ch,
            id: chId,
            sections:
              ch.sections?.map((sec: any) => ({
                ...sec,
                id: sec.section_title,
              })) ?? [],
          };
        }) ?? [],
    };
  }, [data]);

  useEffect(() => {
    if (!course) return;
    const toc: Record<
      string,
      {id: string; sections: {id: string; title: string}[]}
    > = {};
    course.chapters.forEach((ch: any) => {
      toc[ch.chapter_title] = {
        id: ch.id,
        sections: (ch.sections ?? []).map((s: any) => ({
          id: s.id,
          title: s.section_title,
        })),
      };
    });
    toc['Summary'] = {id: SUMMARY_ID, sections: []};
    setTableOfContent(toc);
  }, [course]);

  useEffect(() => {
    const next: Record<string, number> = {...chapterY};
    Object.entries(sectionRelY).forEach(([secId, {parentId, yRel}]) => {
      const yParent = chapterY[parentId];
      if (yParent != null) next[secId] = yParent + yRel;
    });
    setPositions(next);
  }, [chapterY, sectionRelY]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
    setCurrentOffset(e.nativeEvent.contentOffset.y);

  const rememberChapterY = useCallback((id: string, y: number) => {
    setChapterY(prev => (prev[id] === y ? prev : {...prev, [id]: y}));
  }, []);

  const rememberSectionRelY = useCallback(
    (id: string, parentId: string, yRel: number) => {
      setSectionRelY(prev => {
        const same = prev[id]?.parentId === parentId && prev[id]?.yRel === yRel;
        return same ? prev : {...prev, [id]: {parentId, yRel}};
      });
    },
    [],
  );

  const scrollToId = useCallback(
    (id: string) => {
      const y = positions[id];
      if (y == null) return;
      scrollRef.current?.scrollTo({y, animated: true});
      setIsVisible(false);
    },
    [positions, setIsVisible],
  );

  return (
    <ScrollView
      ref={scrollRef}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      scrollEnabled={!isVisible}>
      <ContentPage
        tableOfContent={tableOfContent}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        currentOffset={currentOffset}
        onNavigate={scrollToId}
      />

      {course && (
        <View style={styles.container}>
          <Text style={styles.title}>{course.title}</Text>

          {course.chapters.map((chapter: any) => (
            <View
              key={chapter.id}
              onLayout={e =>
                rememberChapterY(chapter.id, e.nativeEvent.layout.y)
              }>
              <Text style={styles.chaptersTitle}>{chapter.chapter_title}</Text>

              {(chapter.sections ?? []).map((section: any) => (
                <View
                  key={section.id}
                  onLayout={e =>
                    rememberSectionRelY(
                      section.id,
                      chapter.id,
                      e.nativeEvent.layout.y,
                    )
                  }>
                  <Text style={styles.sectionTitle}>
                    {section.section_title}
                  </Text>
                  <Text style={styles.content}>{section.content}</Text>
                </View>
              ))}
            </View>
          ))}

          {/* --- Summary mesuré et scrollable --- */}
          <View
            key={SUMMARY_ID}
            onLayout={e =>
              rememberChapterY(SUMMARY_ID, e.nativeEvent.layout.y)
            }>
            <Text style={styles.chaptersTitle}>Summary</Text>
            <Text style={styles.content}>{course.summary}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default DataBlock;

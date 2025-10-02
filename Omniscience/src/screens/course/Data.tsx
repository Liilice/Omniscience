import {useEffect, useState, useRef} from 'react';
import {Text, View, TouchableOpacity, ScrollView} from 'react-native';
import styles from './styles/data.styles';
import ContentPage from './ContentPage';

type courseData = {};

const DataBlock = ({data, isVisible, setIsVisible}: any) => {
  const [tableOfContent, setTableOfContent] =
    useState<Record<string, string[]>>();

  const scrollYRef = useRef(0);

  useEffect(() => {
    if (!data) {
      return;
    }
    const getContentTable = (course: any) => {
      const tmp: Record<string, string[]> = {};

      course.chapters.forEach((item: any) => {
        const subPart: string[] = [];
        item.sections.forEach((section: any) => {
          subPart.push(section.section_title);
        });
        tmp[item.chapter_title] = subPart;
      });
      setTableOfContent(tmp);
    };

    getContentTable(data);
  }, [data, scrollYRef]);

  const handleScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    scrollYRef.current = y;
  };

  return (
    <ScrollView
      onScroll={handleScroll}
      scrollEventThrottle={16}
      scrollEnabled={isVisible ? false : true}
      // style={{backgroundColor: "#4B3E4D"}}
      >

      <ContentPage
        tableOfContent={tableOfContent}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        currentOffset={scrollYRef.current}
      />
      {data && (
        <View style={styles.container}>
          <Text style={styles.title}>{data.title}</Text>
          {data.chapters.map((chapter: any) => {
            const sections = (sectionBlocks: any) => {
              return sectionBlocks.map((section: any) => (
                <View>
                  <Text style={styles.sectionTitle}>
                    {section.section_title}
                  </Text>
                  <Text style={styles.content}>{section.content}</Text>
                </View>
              ));
            };

            return (
              <View>
                <Text style={styles.chaptersTitle}>
                  {chapter.chapter_title}
                </Text>
                {sections(chapter.sections)}
              </View>
            );
          })}
          <Text style={styles.chaptersTitle}>Summary</Text>
          <Text style={styles.content}>{data.summary}</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default DataBlock;

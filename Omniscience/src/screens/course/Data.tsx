import {useEffect, useState} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import styles from './styles/data.styles';
import ContentPage from './ContentPage';

type courseData = {};

const DataBlock = ({data, isVisible, setIsVisible}: any) => {
  const [tableOfContent, setTableOfContent] =
    useState<Record<string, string[]>>();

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
  }, [data]);

  return (
    <View>
      <ContentPage
        tableOfContent={tableOfContent}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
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
    </View>
  );
};

export default DataBlock;

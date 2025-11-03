import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';

const INDEX_KEY = 'offline.coursesIndex';

export type CourseIndexEntry = {
  id: string;
  title: string;
  path: string;
  updatedAt: number;
  size?: number;
};

type CourseIndex = Record<string, CourseIndexEntry>;

export async function getIndex(): Promise<CourseIndex> {
  const raw = await AsyncStorage.getItem(INDEX_KEY);
  return raw ? JSON.parse(raw) : {};
}

async function setIndex(idx: CourseIndex) {
  await AsyncStorage.setItem(INDEX_KEY, JSON.stringify(idx));
}

export function courseFilePath(courseId: number | string) {
  return `${RNFS.DocumentDirectoryPath}/course_${courseId}.json`;
}

export async function saveCourseJson(
  courseId: number | string,
  data: unknown,
  explicitTitle: string,
) {
  const path = courseFilePath(courseId);
  const json = JSON.stringify(data);
  await RNFS.writeFile(path, json, 'utf8');

  const stats = await RNFS.stat(path).catch(() => null);
  const size = stats ? Number(stats.size) : undefined;
  const idx = await getIndex();

  const title = explicitTitle;
  idx[String(courseId)] = {
    id: String(courseId),
    title,
    path,
    updatedAt: Date.now(),
    size,
  };
  await setIndex(idx);
  return idx[String(courseId)];
}

export async function listCachedCourses(): Promise<CourseIndexEntry[]> {
  const idx = await getIndex();
  return Object.values(idx).sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function readCourseJson(courseId: number | string) {
  const idx = await getIndex();
  const entry = idx[String(courseId)];
  if (!entry) throw new Error('course not found');
  try {
    const content = await RNFS.readFile(entry.path, 'utf8');
    return JSON.parse(content);
  } catch (e) {
    throw e;
  } 
}

export async function removeCourse(courseId: number | string) {
  const idx = await getIndex();
  const entry = idx[String(courseId)];
  if (entry?.path) {
    await RNFS.unlink(entry.path).catch(() => {});
  }
  delete idx[String(courseId)];
  await setIndex(idx);
}

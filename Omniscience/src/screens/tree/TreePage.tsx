import {
  Text,
  View,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  ListRenderItem,
  ViewToken,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../assets/images/share/goBack.svg';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useEffect, createRef, useState, useRef, useCallback} from 'react';
import StepBackSVG from '../../assets/images/share/step-back.svg';
import StepForwardSVG from '../../assets/images/share/step-forward.svg';
import styles from '../home/styles/index.style';

const SimilarTopics = [
  {
    id: 1,
    title: 'Understanding the Pythagorean Theorem',
    chapters: [
      {
        chapter_title: 'Chapter 1: Introduction to Geometry and Triangles',
        sections: [
          {
            section_title: '1.1 Basic Geometric Concepts',
            content:
              'Geometry studies shapes, sizes, and spatial properties. Key elements include points, lines, planes, and angles, which lay the foundation for geometric reasoning.',
          },
          {
            section_title: '1.2 Types of Triangles',
            content:
              'Triangles are classified both by side lengths (equilateral, isosceles, scalene) and by angles (acute, right, obtuse). Each type has distinctive properties vital to geometric studies.',
          },
          {
            section_title: '1.3 Right Triangles and Their Properties',
            content:
              'A right triangle contains a 90° angle. Its sides—the hypotenuse and two legs—possess unique relationships, most notably defined by the Pythagorean Theorem and trigonometric ratios.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 2: The Pythagorean Theorem',
        sections: [
          {
            section_title: '2.1 History and Origins',
            content:
              'Although named after Pythagoras, the theorem’s roots reach back to ancient Babylonian, Indian, and Chinese mathematics. Its proof and use have played a central role in mathematical development.',
          },
          {
            section_title: '2.2 Statement of the Theorem',
            content:
              'The theorem states: In a right triangle, the sum of the squares of the two legs equals the square of the hypotenuse (a² + b² = c²). This relationship is foundational across science and engineering.',
          },
          {
            section_title: '2.3 Notation and Terminology',
            content:
              "Sides are labeled as 'a' and 'b' (legs), and 'c' (hypotenuse). Familiarity with these terms and the concept of squaring numbers is essential for solving problems involving the theorem.",
          },
        ],
      },
      {
        chapter_title: 'Chapter 3: Proofs of the Pythagorean Theorem',
        sections: [
          {
            section_title: '3.1 Geometric Proofs',
            content:
              'Geometric proofs use diagrams and area rearrangements to visually demonstrate a² + b² = c², making the theorem tangible and intuitive.',
          },
          {
            section_title: '3.2 Algebraic Proofs',
            content:
              'Algebraic proofs employ coordinates and the distance formula to deduce the theorem analytically, allowing for greater generalization.',
          },
          {
            section_title: '3.3 Proof by Rearrangement',
            content:
              'By cutting and reassembling geometric figures, this proof method shows that the total area remains constant, reinforcing the theorem’s validity.',
          },
          {
            section_title: '3.4 Other Notable Proofs',
            content:
              'The theorem’s versatility is evident in hundreds of unique proofs—from similar triangles and algebra to historical and even presidential contributions.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 4: Applications of the Pythagorean Theorem',
        sections: [
          {
            section_title: '4.1 Finding the Length of a Side',
            content:
              'The theorem is routinely used in geometry and real life to calculate unknown triangle sides from two known sides, vital in construction and design.',
          },
          {
            section_title: '4.2 Distance in the Coordinate Plane',
            content:
              'The distance formula, derived from the theorem, calculates straight-line distances between points, underpinning coordinate geometry and navigation.',
          },
          {
            section_title: '4.3 Practical Real-World Uses',
            content:
              'From architecture and engineering to sports and computer graphics, the theorem is a practical tool for solving everyday measurement problems.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 5: Extensions and Related Concepts',
        sections: [
          {
            section_title: '5.1 Converse of the Pythagorean Theorem',
            content:
              'The converse allows us to determine if a triangle is right-angled by checking its sides, crucial for classification and proof.',
          },
          {
            section_title: '5.2 Pythagorean Triples',
            content:
              "These are integer solutions (like 3-4-5) to the theorem's equation, useful for generating exact right triangles in theory and practice.",
          },
          {
            section_title: '5.3 Generalizations to Higher Dimensions',
            content:
              'The theorem extends into three or more dimensions, forming the backbone of the distance formula in higher mathematics and supporting advanced topics like vectors.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 6: Problem Solving and Practice',
        sections: [
          {
            section_title: '6.1 Basic Problems',
            content:
              'Introductory exercises focus on finding unknown sides of right triangles, reinforcing understanding of the theorem.',
          },
          {
            section_title: '6.2 Intermediate Problems',
            content:
              'These involve applications with coordinates, perimeter, area, or embedded real-world scenarios, requiring a deeper grasp.',
          },
          {
            section_title: '6.3 Challenging Problems',
            content:
              'Advanced problems may involve algebraic manipulation, proofs, and multi-step reasoning, promoting mastery of all aspects.',
          },
        ],
      },
    ],
    summary:
      "This course provides a comprehensive, engaging journey into the Pythagorean Theorem. Beginning with the foundational geometry needed to understand triangles, it delves into the theorem's historical origins, formal statements, and multifaceted proofs. Through varied real-world applications, learners see the theorem's enduring relevance, while extensions and problem-solving chapters deepen mathematical reasoning. By the end, students are equipped not only to use the Pythagorean Theorem fluently,  ",
  },
  {
    id: 2,
    title: 'Introduction to China: History, Culture, and Modern Society',
    chapters: [
      {
        chapter_title: 'Chapter 1: Geography and Environment of China',
        sections: [
          {
            section_title: '1.1 Location and Borders',
            content:
              "China is situated in East Asia and is the world's third-largest country by area. It shares land borders with 14 countries, including Russia, Mongolia, India, Pakistan, Nepal, Bhutan, Afghanistan, Vietnam, Laos, Myanmar, North Korea, Kazakhstan, Kyrgyzstan, and Tajikistan. To the east, China is bordered by the Yellow Sea, East China Sea, and South China Sea. Its strategic location has made it a gateway between East and Central Asia, as well as a major player in regional and global affairs. The 9,",
          },
          {
            section_title: '1.2 Major Rivers and Mountains',
            content:
              "China's geography is dominated by several significant rivers and mountain ranges. The two most important rivers are the Yellow River (Huang He), known as the cradle of Chinese civilization, and the Yangtze River (Chang Jiang), the longest river in Asia. Throughout history, these rivers have supported agriculture, transportation, and economic development. Major mountain ranges include the Himalayas, which form the southwestern border with Nepal and India, the Qinling Mountains dividing northern &",
          },
          {
            section_title: '1.3 Climate Zones and Environmental Challenges',
            content:
              'China encompasses a vast range of climate zones, from subarctic in the north to tropical in the south. The eastern coastal region has a humid subtropical climate, whereas the northwest is arid and desert-like. The Tibetan Plateau has an alpine climate. These diverse climates have shaped agricultural practices and population settlement patterns. Presently, China faces numerous environmental challenges, such as air and water pollution, desertification in the north, frequent flooding, and water',
          },
        ],
      },
      {
        chapter_title: 'Chapter 2: Ancient Chinese Civilization',
        sections: [
          {
            section_title: '2.1 Origins and Early Societies',
            content:
              'The origins of Chinese civilization trace back to the Neolithic era, with early societies like the Yangshao and Longshan cultures around the Yellow River valley. These early communities practiced agriculture, domesticated animals, and developed pottery. Over time, complex societies emerged with advancements in tools, weaving, and social organization, laying the foundation for the first Chinese dynasties. Archaeological discoveries such as Jiahu and Banpo sites provide clues about early social s',
          },
          {
            section_title: '2.2 Dynastic Periods: Xia, Shang, and Zhou',
            content:
              'China’s first three dynasties set many foundations for its civilization. The Xia dynasty (c. 2100–1600 BCE), considered legendary by some historians, is believed to have initiated dynastic rule. The Shang dynasty (c. 1600–1046 BCE) established the earliest confirmed Chinese state, characterized by advanced bronze working, oracle bone script (earliest Chinese writing), and elaborate tombs. The Zhou dynasty (c. 1046–256 BCE) introduced major socio-political innovations, including the ‘Mandate of',
          },
          {
            section_title:
              '2.3 Philosophical Foundations: Confucianism, Daoism, and Legalism',
            content:
              'The Eastern Zhou period saw the rise of foundational Chinese philosophies. Confucianism, founded by Confucius (Kong Fuzi), emphasized proper conduct, filial piety, and social harmony. Daoism (Taoism), attributed to Laozi, promoted living in harmony with the Dao—the fundamental principle underlying the universe—and encouraged simplicity and noninterference. Legalism, advocated by thinkers like Han Feizi, stressed strict laws and harsh punishment as the main tools for maintaining order. These phi',
          },
        ],
      },
      {
        chapter_title: 'Chapter 3: The Imperial Era',
        sections: [
          {
            section_title: '3.1 The Qin and Han Dynasties',
            content:
              'The Qin dynasty (221–206 BCE) unified China under Emperor Qin Shi Huang, establishing centralized rule, standardizing currency, weights, measures, and script, and constructing the first segments of the Great Wall. Despite its short duration, the Qin’s administrative framework influenced later dynasties. The Han dynasty (206 BCE–220 CE) expanded China’s territory, developed the Silk Road, institutionalized Confucianism as state ideology, and saw achievements in sciences, arts, and literature. Han',
          },
          {
            section_title: '3.2 The Tang and Song Dynasties',
            content:
              'The Tang dynasty (618–907 CE) is regarded as a golden age for Chinese civilization, with vibrant cosmopolitan cities like Chang’an, major advancements in poetry and painting, and expanded trade with Central Asia. The Song dynasty (960–1279 CE) saw further economic prosperity, technological innovation such as gunpowder and printing, and a flourishing of the arts. Both dynasties greatly influenced East Asian culture and left enduring legacies in governance and scholarship.',
          },
          {
            section_title: '3.3 The Yuan, Ming, and Qing Dynasties',
            content:
              'The Yuan dynasty (1271–1368 CE), founded by Kublai Khan, marked the first non-Han Chinese rule over the entire country. The Ming dynasty (1368–1644 CE) restored Han rule, rebuilt the Great Wall, and sponsored maritime expeditions led by Zheng He. The Qing dynasty (1644–1912 CE), established by the Manchu people, expanded China’s borders to their greatest historic extent. These dynasties witnessed both cultural growth and social struggles, including foreign invasions and the changing role of the',
          },
        ],
      },
      {
        chapter_title: 'Chapter 4: Society, Economy, and Culture',
        sections: [
          {
            section_title: '4.1 Family and Social Structures',
            content:
              'Traditional Chinese society was organized around the family unit, which played a central role in education, care for the elderly, and the continuation of ancestral worship. Social structure was hierarchical, based on Confucian ideals, with clear distinctions between emperors, bureaucrats (scholar-officials), peasants, artisans, and merchants. The extended family system fostered communal living and collective responsibility, which influenced community dynamics and social behavior for centuries.',
          },
          {
            section_title: '4.2 Classical Literature and Arts',
            content:
              'Chinese literary heritage is vast, from ancient classics like the "Book of Songs" and historical works like Sima Qian\'s "Records of the Grand Historian" to famous novels such as "Journey to the West" and "Dream of the Red Chamber." The arts flourished alongside literature: painting, calligraphy, and music were considered noble pursuits. Opera, porcelain, landscape painting, and garden design became cultural hallmarks, deeply influencing East Asian aesthetics.',
          },
          {
            section_title: '4.3 Science, Technology, and Inventions',
            content:
              'Chinese civilization contributed significantly to global scientific and technological advancement. Four major inventions—paper, printing, gunpowder, and the compass—transformed both Chinese and world history. Advances in medicine (herbal remedies, acupuncture), mathematics, astronomy (calendar-making, star charts), and engineering (canals, the Great Wall) were achieved through systematic study and innovation, laying early foundations for modern science.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 5: Modernization and Revolution',
        sections: [
          {
            section_title: '5.1 The Opium Wars and Foreign Influence',
            content:
              'In the 19th century, China faced significant challenges from foreign powers, especially during the Opium Wars (1839–1842, 1856–1860) with Britain. These conflicts stemmed from disputes over trade, particularly opium, and resulted in humiliating defeats for China. Major cities like Hong Kong were ceded, and spheres of influence were established by Western powers and Japan, eroding China’s sovereignty. These encounters led to social unrest and demands for modernization and reform.',
          },
          {
            section_title: '5.2 The Republican Era (1912-1949)',
            content:
              'After the 1911 Revolution overthrew the last Qing emperor, the Republic of China was founded in 1912 under Sun Yat-sen. However, China was soon fragmented by warlordism and external aggression, especially from Japan. The era was marked by attempts at modernization, the rise of new political ideologies, and cultural movements such as the May Fourth Movement. The period ended with the victory of the Communist Party in the civil war and the establishment of the People’s Republic in 1949.',
          },
          {
            section_title: '5.3 The Communist Revolution and Mao Era',
            content:
              'The Communist Party, led by Mao Zedong, established the People’s Republic of China in 1949 after a protracted struggle. The Mao era was characterized by radical social and economic upheaval: the Great Leap Forward aimed to rapidly industrialize the country but resulted in widespread famine, while the Cultural Revolution sought to root out "bourgeois" elements in society, leading to massive social and cultural disruption. Mao’s policies fundamentally altered China’s political and social landscape',
          },
        ],
      },
      {
        chapter_title: 'Chapter 6: Contemporary China',
        sections: [
          {
            section_title: '6.1 Economic Reforms and Opening Up',
            content:
              'Following Mao’s death, Deng Xiaoping launched a series of economic reforms in 1978, transitioning China from a planned to a market-oriented economy. These reforms included the decollectivization of agriculture, the creation of Special Economic Zones, and the encouragement of foreign investment. China’s rapid economic growth lifted hundreds of millions out of poverty and turned it into the world’s second-largest economy, though challenges such as regional disparity and corruption remain.',
          },
          {
            section_title: '6.2 Urbanization and Population Trends',
            content:
              'Over the past four decades, China has seen massive urbanization, with more than 60% of its population now living in cities. This has stimulated economic development and improved living standards but also led to issues like rural-urban inequality, housing shortages, and environmental stress. China’s one-child policy (1979–2015) profoundly affected population structure, contributing to an aging population and gender imbalance, challenges now being addressed with new policies.',
          },
          {
            section_title: '6.3 International Relations and Global Role',
            content:
              'Modern China is a major player on the world stage. It is a permanent member of the UN Security Council, engages in extensive international trade, and has initiated global projects like the Belt and Road Initiative. China’s growing economic and military power has led to new diplomatic relationships and occasional tensions, especially in the Asia-Pacific region. China’s international policy focuses on peaceful development, while seeking to assert its interests worldwide.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 7: Regional Diversity and Minorities',
        sections: [
          {
            section_title: '7.1 Major Regions and Cities',
            content:
              'China is divided into numerous regions with distinctive identities. Major cities include Beijing (the capital), Shanghai (the largest financial center), Guangzhou and Shenzhen (leading cities in the Pearl River Delta), and Chengdu and Chongqing in the interior. Each region, such as the North China Plain, Yangtze River Delta, and Sichuan Basin, has unique economic, linguistic, and cultural characteristics, shaping local identities and lifestyles.',
          },
          {
            section_title: '7.2 Ethnic Groups and Autonomy',
            content:
              'China officially recognizes 56 ethnic groups, with the Han comprising over 90% of the population. Other major groups include the Zhuang, Hui, Manchu, Uyghur, Miao, and Tibetan peoples. Several regions, like Xinjiang, Tibet, and Inner Mongolia, are designated as autonomous areas, where minority groups have certain rights and local governance. These arrangements aim to balance national unity with minority rights, though tensions persist in some regions.',
          },
          {
            section_title: '7.3 Language Diversity in China',
            content:
              "The official language is Standard Mandarin (Putonghua), but China is home to hundreds of local languages and dialects. Major language groups include Cantonese (Yue), Shanghainese (Wu), Hokkien (Min), and others, reflecting the country's regional diversity. Minority languages such as Tibetan, Uighur, and Kazakh are spoken in autonomous regions. Efforts are made to promote Mandarin as a lingua franca, while also preserving linguistic diversity.",
          },
        ],
      },
      {
        chapter_title: 'Chapter 8: Current Challenges and Future Prospects',
        sections: [
          {
            section_title: '8.1 Environmental Issues',
            content:
              'China faces significant environmental challenges as a result of rapid industrialization and urbanization. Air pollution, water scarcity, soil degradation, and loss of biodiversity are major concerns. The government has implemented policies to improve air and water quality, expand renewable energy, and reforest degraded areas. Nonetheless, balancing economic growth with environmental sustainability remains a complex task for China’s future.',
          },
          {
            section_title: '8.2 Political and Social Dynamics',
            content:
              'China is governed by the Chinese Communist Party (CCP), which maintains strict control over politics and media. Rapid economic change has led to rising expectations among citizens and new social dynamics, including increased migration, a growing middle class, and occasional dissent. The government emphasizes stability and development while facing challenges such as inequality, corruption, and demands for greater political participation.',
          },
          {
            section_title: '8.3 Technological Innovation and the Future',
            content:
              'China is emerging as a global leader in technology, investing heavily in artificial intelligence, 5G networks, green energy, and space exploration. Companies like Huawei, Alibaba, and Tencent have become international giants. The government’s "Made in China 2025" plan aims to accelerate innovation and reduce reliance on foreign technology. Future prospects are promising, but China must navigate complex issues around intellectual property, global competition, and societal adaptation to tech chang',
          },
        ],
      },
    ],
    summary:
      'This course offers a sweeping introduction to China, exploring its rich geographical diversity, ancient origins, and evolution through millennia of dynasties to its position as a modern global powerhouse. Students will gain deep insights into the forces that shaped Chinese civilization—such as family structure, philosophy, technological contributions, and influential literature and arts—while understanding the dramatic events of the 19th and 20th centuries that spurred revolution, reform, and a ',
  },
  {
    id: 3,
    title: 'Understanding the Pythagorean Theorem',
    chapters: [
      {
        chapter_title: 'Chapter 1: Introduction to Geometry and Triangles',
        sections: [
          {
            section_title: '1.1 Basic Geometric Concepts',
            content:
              'Geometry studies shapes, sizes, and spatial properties. Key elements include points, lines, planes, and angles, which lay the foundation for geometric reasoning.',
          },
          {
            section_title: '1.2 Types of Triangles',
            content:
              'Triangles are classified both by side lengths (equilateral, isosceles, scalene) and by angles (acute, right, obtuse). Each type has distinctive properties vital to geometric studies.',
          },
          {
            section_title: '1.3 Right Triangles and Their Properties',
            content:
              'A right triangle contains a 90° angle. Its sides—the hypotenuse and two legs—possess unique relationships, most notably defined by the Pythagorean Theorem and trigonometric ratios.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 2: The Pythagorean Theorem',
        sections: [
          {
            section_title: '2.1 History and Origins',
            content:
              'Although named after Pythagoras, the theorem’s roots reach back to ancient Babylonian, Indian, and Chinese mathematics. Its proof and use have played a central role in mathematical development.',
          },
          {
            section_title: '2.2 Statement of the Theorem',
            content:
              'The theorem states: In a right triangle, the sum of the squares of the two legs equals the square of the hypotenuse (a² + b² = c²). This relationship is foundational across science and engineering.',
          },
          {
            section_title: '2.3 Notation and Terminology',
            content:
              "Sides are labeled as 'a' and 'b' (legs), and 'c' (hypotenuse). Familiarity with these terms and the concept of squaring numbers is essential for solving problems involving the theorem.",
          },
        ],
      },
      {
        chapter_title: 'Chapter 3: Proofs of the Pythagorean Theorem',
        sections: [
          {
            section_title: '3.1 Geometric Proofs',
            content:
              'Geometric proofs use diagrams and area rearrangements to visually demonstrate a² + b² = c², making the theorem tangible and intuitive.',
          },
          {
            section_title: '3.2 Algebraic Proofs',
            content:
              'Algebraic proofs employ coordinates and the distance formula to deduce the theorem analytically, allowing for greater generalization.',
          },
          {
            section_title: '3.3 Proof by Rearrangement',
            content:
              'By cutting and reassembling geometric figures, this proof method shows that the total area remains constant, reinforcing the theorem’s validity.',
          },
          {
            section_title: '3.4 Other Notable Proofs',
            content:
              'The theorem’s versatility is evident in hundreds of unique proofs—from similar triangles and algebra to historical and even presidential contributions.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 4: Applications of the Pythagorean Theorem',
        sections: [
          {
            section_title: '4.1 Finding the Length of a Side',
            content:
              'The theorem is routinely used in geometry and real life to calculate unknown triangle sides from two known sides, vital in construction and design.',
          },
          {
            section_title: '4.2 Distance in the Coordinate Plane',
            content:
              'The distance formula, derived from the theorem, calculates straight-line distances between points, underpinning coordinate geometry and navigation.',
          },
          {
            section_title: '4.3 Practical Real-World Uses',
            content:
              'From architecture and engineering to sports and computer graphics, the theorem is a practical tool for solving everyday measurement problems.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 5: Extensions and Related Concepts',
        sections: [
          {
            section_title: '5.1 Converse of the Pythagorean Theorem',
            content:
              'The converse allows us to determine if a triangle is right-angled by checking its sides, crucial for classification and proof.',
          },
          {
            section_title: '5.2 Pythagorean Triples',
            content:
              "These are integer solutions (like 3-4-5) to the theorem's equation, useful for generating exact right triangles in theory and practice.",
          },
          {
            section_title: '5.3 Generalizations to Higher Dimensions',
            content:
              'The theorem extends into three or more dimensions, forming the backbone of the distance formula in higher mathematics and supporting advanced topics like vectors.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 6: Problem Solving and Practice',
        sections: [
          {
            section_title: '6.1 Basic Problems',
            content:
              'Introductory exercises focus on finding unknown sides of right triangles, reinforcing understanding of the theorem.',
          },
          {
            section_title: '6.2 Intermediate Problems',
            content:
              'These involve applications with coordinates, perimeter, area, or embedded real-world scenarios, requiring a deeper grasp.',
          },
          {
            section_title: '6.3 Challenging Problems',
            content:
              'Advanced problems may involve algebraic manipulation, proofs, and multi-step reasoning, promoting mastery of all aspects.',
          },
        ],
      },
    ],
    summary:
      "This course provides a comprehensive, engaging journey into the Pythagorean Theorem. Beginning with the foundational geometry needed to understand triangles, it delves into the theorem's historical origins, formal statements, and multifaceted proofs. Through varied real-world applications, learners see the theorem's enduring relevance, while extensions and problem-solving chapters deepen mathematical reasoning. By the end, students are equipped not only to use the Pythagorean Theorem fluently,  ",
  },
  {
    id: 4,
    title: 'Introduction to China: History, Culture, and Modern Society',
    chapters: [
      {
        chapter_title: 'Chapter 1: Geography and Environment of China',
        sections: [
          {
            section_title: '1.1 Location and Borders',
            content:
              "China is situated in East Asia and is the world's third-largest country by area. It shares land borders with 14 countries, including Russia, Mongolia, India, Pakistan, Nepal, Bhutan, Afghanistan, Vietnam, Laos, Myanmar, North Korea, Kazakhstan, Kyrgyzstan, and Tajikistan. To the east, China is bordered by the Yellow Sea, East China Sea, and South China Sea. Its strategic location has made it a gateway between East and Central Asia, as well as a major player in regional and global affairs. The 9,",
          },
          {
            section_title: '1.2 Major Rivers and Mountains',
            content:
              "China's geography is dominated by several significant rivers and mountain ranges. The two most important rivers are the Yellow River (Huang He), known as the cradle of Chinese civilization, and the Yangtze River (Chang Jiang), the longest river in Asia. Throughout history, these rivers have supported agriculture, transportation, and economic development. Major mountain ranges include the Himalayas, which form the southwestern border with Nepal and India, the Qinling Mountains dividing northern &",
          },
          {
            section_title: '1.3 Climate Zones and Environmental Challenges',
            content:
              'China encompasses a vast range of climate zones, from subarctic in the north to tropical in the south. The eastern coastal region has a humid subtropical climate, whereas the northwest is arid and desert-like. The Tibetan Plateau has an alpine climate. These diverse climates have shaped agricultural practices and population settlement patterns. Presently, China faces numerous environmental challenges, such as air and water pollution, desertification in the north, frequent flooding, and water',
          },
        ],
      },
      {
        chapter_title: 'Chapter 2: Ancient Chinese Civilization',
        sections: [
          {
            section_title: '2.1 Origins and Early Societies',
            content:
              'The origins of Chinese civilization trace back to the Neolithic era, with early societies like the Yangshao and Longshan cultures around the Yellow River valley. These early communities practiced agriculture, domesticated animals, and developed pottery. Over time, complex societies emerged with advancements in tools, weaving, and social organization, laying the foundation for the first Chinese dynasties. Archaeological discoveries such as Jiahu and Banpo sites provide clues about early social s',
          },
          {
            section_title: '2.2 Dynastic Periods: Xia, Shang, and Zhou',
            content:
              'China’s first three dynasties set many foundations for its civilization. The Xia dynasty (c. 2100–1600 BCE), considered legendary by some historians, is believed to have initiated dynastic rule. The Shang dynasty (c. 1600–1046 BCE) established the earliest confirmed Chinese state, characterized by advanced bronze working, oracle bone script (earliest Chinese writing), and elaborate tombs. The Zhou dynasty (c. 1046–256 BCE) introduced major socio-political innovations, including the ‘Mandate of',
          },
          {
            section_title:
              '2.3 Philosophical Foundations: Confucianism, Daoism, and Legalism',
            content:
              'The Eastern Zhou period saw the rise of foundational Chinese philosophies. Confucianism, founded by Confucius (Kong Fuzi), emphasized proper conduct, filial piety, and social harmony. Daoism (Taoism), attributed to Laozi, promoted living in harmony with the Dao—the fundamental principle underlying the universe—and encouraged simplicity and noninterference. Legalism, advocated by thinkers like Han Feizi, stressed strict laws and harsh punishment as the main tools for maintaining order. These phi',
          },
        ],
      },
      {
        chapter_title: 'Chapter 3: The Imperial Era',
        sections: [
          {
            section_title: '3.1 The Qin and Han Dynasties',
            content:
              'The Qin dynasty (221–206 BCE) unified China under Emperor Qin Shi Huang, establishing centralized rule, standardizing currency, weights, measures, and script, and constructing the first segments of the Great Wall. Despite its short duration, the Qin’s administrative framework influenced later dynasties. The Han dynasty (206 BCE–220 CE) expanded China’s territory, developed the Silk Road, institutionalized Confucianism as state ideology, and saw achievements in sciences, arts, and literature. Han',
          },
          {
            section_title: '3.2 The Tang and Song Dynasties',
            content:
              'The Tang dynasty (618–907 CE) is regarded as a golden age for Chinese civilization, with vibrant cosmopolitan cities like Chang’an, major advancements in poetry and painting, and expanded trade with Central Asia. The Song dynasty (960–1279 CE) saw further economic prosperity, technological innovation such as gunpowder and printing, and a flourishing of the arts. Both dynasties greatly influenced East Asian culture and left enduring legacies in governance and scholarship.',
          },
          {
            section_title: '3.3 The Yuan, Ming, and Qing Dynasties',
            content:
              'The Yuan dynasty (1271–1368 CE), founded by Kublai Khan, marked the first non-Han Chinese rule over the entire country. The Ming dynasty (1368–1644 CE) restored Han rule, rebuilt the Great Wall, and sponsored maritime expeditions led by Zheng He. The Qing dynasty (1644–1912 CE), established by the Manchu people, expanded China’s borders to their greatest historic extent. These dynasties witnessed both cultural growth and social struggles, including foreign invasions and the changing role of the',
          },
        ],
      },
      {
        chapter_title: 'Chapter 4: Society, Economy, and Culture',
        sections: [
          {
            section_title: '4.1 Family and Social Structures',
            content:
              'Traditional Chinese society was organized around the family unit, which played a central role in education, care for the elderly, and the continuation of ancestral worship. Social structure was hierarchical, based on Confucian ideals, with clear distinctions between emperors, bureaucrats (scholar-officials), peasants, artisans, and merchants. The extended family system fostered communal living and collective responsibility, which influenced community dynamics and social behavior for centuries.',
          },
          {
            section_title: '4.2 Classical Literature and Arts',
            content:
              'Chinese literary heritage is vast, from ancient classics like the "Book of Songs" and historical works like Sima Qian\'s "Records of the Grand Historian" to famous novels such as "Journey to the West" and "Dream of the Red Chamber." The arts flourished alongside literature: painting, calligraphy, and music were considered noble pursuits. Opera, porcelain, landscape painting, and garden design became cultural hallmarks, deeply influencing East Asian aesthetics.',
          },
          {
            section_title: '4.3 Science, Technology, and Inventions',
            content:
              'Chinese civilization contributed significantly to global scientific and technological advancement. Four major inventions—paper, printing, gunpowder, and the compass—transformed both Chinese and world history. Advances in medicine (herbal remedies, acupuncture), mathematics, astronomy (calendar-making, star charts), and engineering (canals, the Great Wall) were achieved through systematic study and innovation, laying early foundations for modern science.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 5: Modernization and Revolution',
        sections: [
          {
            section_title: '5.1 The Opium Wars and Foreign Influence',
            content:
              'In the 19th century, China faced significant challenges from foreign powers, especially during the Opium Wars (1839–1842, 1856–1860) with Britain. These conflicts stemmed from disputes over trade, particularly opium, and resulted in humiliating defeats for China. Major cities like Hong Kong were ceded, and spheres of influence were established by Western powers and Japan, eroding China’s sovereignty. These encounters led to social unrest and demands for modernization and reform.',
          },
          {
            section_title: '5.2 The Republican Era (1912-1949)',
            content:
              'After the 1911 Revolution overthrew the last Qing emperor, the Republic of China was founded in 1912 under Sun Yat-sen. However, China was soon fragmented by warlordism and external aggression, especially from Japan. The era was marked by attempts at modernization, the rise of new political ideologies, and cultural movements such as the May Fourth Movement. The period ended with the victory of the Communist Party in the civil war and the establishment of the People’s Republic in 1949.',
          },
          {
            section_title: '5.3 The Communist Revolution and Mao Era',
            content:
              'The Communist Party, led by Mao Zedong, established the People’s Republic of China in 1949 after a protracted struggle. The Mao era was characterized by radical social and economic upheaval: the Great Leap Forward aimed to rapidly industrialize the country but resulted in widespread famine, while the Cultural Revolution sought to root out "bourgeois" elements in society, leading to massive social and cultural disruption. Mao’s policies fundamentally altered China’s political and social landscape',
          },
        ],
      },
      {
        chapter_title: 'Chapter 6: Contemporary China',
        sections: [
          {
            section_title: '6.1 Economic Reforms and Opening Up',
            content:
              'Following Mao’s death, Deng Xiaoping launched a series of economic reforms in 1978, transitioning China from a planned to a market-oriented economy. These reforms included the decollectivization of agriculture, the creation of Special Economic Zones, and the encouragement of foreign investment. China’s rapid economic growth lifted hundreds of millions out of poverty and turned it into the world’s second-largest economy, though challenges such as regional disparity and corruption remain.',
          },
          {
            section_title: '6.2 Urbanization and Population Trends',
            content:
              'Over the past four decades, China has seen massive urbanization, with more than 60% of its population now living in cities. This has stimulated economic development and improved living standards but also led to issues like rural-urban inequality, housing shortages, and environmental stress. China’s one-child policy (1979–2015) profoundly affected population structure, contributing to an aging population and gender imbalance, challenges now being addressed with new policies.',
          },
          {
            section_title: '6.3 International Relations and Global Role',
            content:
              'Modern China is a major player on the world stage. It is a permanent member of the UN Security Council, engages in extensive international trade, and has initiated global projects like the Belt and Road Initiative. China’s growing economic and military power has led to new diplomatic relationships and occasional tensions, especially in the Asia-Pacific region. China’s international policy focuses on peaceful development, while seeking to assert its interests worldwide.',
          },
        ],
      },
      {
        chapter_title: 'Chapter 7: Regional Diversity and Minorities',
        sections: [
          {
            section_title: '7.1 Major Regions and Cities',
            content:
              'China is divided into numerous regions with distinctive identities. Major cities include Beijing (the capital), Shanghai (the largest financial center), Guangzhou and Shenzhen (leading cities in the Pearl River Delta), and Chengdu and Chongqing in the interior. Each region, such as the North China Plain, Yangtze River Delta, and Sichuan Basin, has unique economic, linguistic, and cultural characteristics, shaping local identities and lifestyles.',
          },
          {
            section_title: '7.2 Ethnic Groups and Autonomy',
            content:
              'China officially recognizes 56 ethnic groups, with the Han comprising over 90% of the population. Other major groups include the Zhuang, Hui, Manchu, Uyghur, Miao, and Tibetan peoples. Several regions, like Xinjiang, Tibet, and Inner Mongolia, are designated as autonomous areas, where minority groups have certain rights and local governance. These arrangements aim to balance national unity with minority rights, though tensions persist in some regions.',
          },
          {
            section_title: '7.3 Language Diversity in China',
            content:
              "The official language is Standard Mandarin (Putonghua), but China is home to hundreds of local languages and dialects. Major language groups include Cantonese (Yue), Shanghainese (Wu), Hokkien (Min), and others, reflecting the country's regional diversity. Minority languages such as Tibetan, Uighur, and Kazakh are spoken in autonomous regions. Efforts are made to promote Mandarin as a lingua franca, while also preserving linguistic diversity.",
          },
        ],
      },
      {
        chapter_title: 'Chapter 8: Current Challenges and Future Prospects',
        sections: [
          {
            section_title: '8.1 Environmental Issues',
            content:
              'China faces significant environmental challenges as a result of rapid industrialization and urbanization. Air pollution, water scarcity, soil degradation, and loss of biodiversity are major concerns. The government has implemented policies to improve air and water quality, expand renewable energy, and reforest degraded areas. Nonetheless, balancing economic growth with environmental sustainability remains a complex task for China’s future.',
          },
          {
            section_title: '8.2 Political and Social Dynamics',
            content:
              'China is governed by the Chinese Communist Party (CCP), which maintains strict control over politics and media. Rapid economic change has led to rising expectations among citizens and new social dynamics, including increased migration, a growing middle class, and occasional dissent. The government emphasizes stability and development while facing challenges such as inequality, corruption, and demands for greater political participation.',
          },
          {
            section_title: '8.3 Technological Innovation and the Future',
            content:
              'China is emerging as a global leader in technology, investing heavily in artificial intelligence, 5G networks, green energy, and space exploration. Companies like Huawei, Alibaba, and Tencent have become international giants. The government’s "Made in China 2025" plan aims to accelerate innovation and reduce reliance on foreign technology. Future prospects are promising, but China must navigate complex issues around intellectual property, global competition, and societal adaptation to tech chang',
          },
        ],
      },
    ],
    summary:
      'This course offers a sweeping introduction to China, exploring its rich geographical diversity, ancient origins, and evolution through millennia of dynasties to its position as a modern global powerhouse. Students will gain deep insights into the forces that shaped Chinese civilization—such as family structure, philosophy, technological contributions, and influential literature and arts—while understanding the dramatic events of the 19th and 20th centuries that spurred revolution, reform, and a ',
  },
];
type Sections = {
  section_title: string;
  content: string;
};
type Chapters = {
  chapter_title: string;
  sections: Sections[];
};
type similarTopicType = {
  id: number;
  title: string;
  chapters: Chapters[];
  summary: string;
};

const Tree = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {topicId} = route.params as {topicId: number};
  const SCREEN_WIDTH = Dimensions.get('window').width;

  const totalLength = SimilarTopics.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<FlatList<similarTopicType>>(null);

  useEffect(() => {
    console.log('topicId', topicId);
  }, []);

  const renderItem: ListRenderItem<similarTopicType> = ({item, index}) => (
    <View style={[styles.slideItem]}>
      <Text>{item.title}</Text>
      <Text>{item.summary}</Text>
    </View>
  );

  const onViewableItemsChanged = useRef(
    ({viewableItems}: {viewableItems: Array<ViewToken>}) => {
      const first = viewableItems[0];
      if (first?.index != null) setCurrentIndex(first.index);
    },
  ).current;

  const goTo = (i: number) => {
    const idx = Math.max(0, Math.min(i, totalLength - 1));
    console.log('goTo idx', idx);
    listRef.current?.scrollToIndex({index: idx, animated: true});
    setCurrentIndex(idx);
  };

  const goPrev = () => goTo(currentIndex - 1);
  const goNext = () => goTo(currentIndex + 1);

  return (
    <SafeAreaView>
      <GoBack
        onPress={() => {
          navigation.goBack();
        }}
      />

      <View
        style={{
          position: 'relative',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <TouchableOpacity
          style={{
            position: 'absolute',
            left: 0,
            zIndex: 1000,
            opacity: currentIndex === 0 ? 0.4 : 1,
          }}
          onPress={goPrev}
          disabled={currentIndex === 0}>
          <StepBackSVG />
        </TouchableOpacity>

        <FlatList
          ref={listRef}
          data={SimilarTopics}
          keyExtractor={it => String(it.id)}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          getItemLayout={(data, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
          onViewableItemsChanged={onViewableItemsChanged}
          initialScrollIndex={0}
        />

        <TouchableOpacity
          style={{
            position: 'absolute',
            right: 0,
            zIndex: 1000,
            opacity: currentIndex === totalLength - 1 ? 0.4 : 1,
          }}
          onPress={goNext}
          disabled={currentIndex === totalLength - 1}>
          <StepForwardSVG />
        </TouchableOpacity>
      </View>

      {/* Petits bullets d'état (optionnel) */}
      <View
        style={{flexDirection: 'row', justifyContent: 'center', marginTop: 8}}>
        {SimilarTopics.map((_, i) => (
          <View
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              marginHorizontal: 4,
              backgroundColor: i === currentIndex ? '#000' : '#bbb',
            }}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

export default Tree;

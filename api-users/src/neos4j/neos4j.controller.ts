import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { Neos4jService } from './neos4j.service';

@Controller('neos4j')
export class Neos4jController {
  private readonly neo4jDomaine = [
    'Natural Sciences',
    'Social Sciences',
    'Humanities',
    'Formal Sciences',
    'Engineering and Technology',
    'Medicine and Health Sciences',
    'History',
    'Culture and Arts',
    'Politics and Law',
    'Philosophy and Religion',
    'Business and Economics',
    'Information and Communication',
    'Agriculture and Environmental Sciences',
    'Military and Security Studies',
    'Interdisciplinary Studies',
  ];

  private readonly neo4jSubDomaine = [
    'Natural Sciences',
    'Social Sciences',
    'Humanities',
    'Formal Sciences',
    'Engineering and Technology',
    'Medicine and Health Sciences',
    'History',
    'Culture and Arts',
    'Politics and Law',
    'Philosophy and Religion',
    'Business and Economics',
    'Information and Communication',
    'Agriculture and Environmental Sciences',
    'Military and Security Studies',
  ];

  private readonly neo4jTopics = [
    {
      id: 1,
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
      mcq: [
        {
          question:
            'Which river is known as the cradle of Chinese civilization?',
          options: [
            {
              option: 'Yellow River (Huang He)',
              is_correct: true,
            },
            {
              option: 'Yangtze River (Chang Jiang)',
              is_correct: false,
            },
            {
              option: 'Pearl River',
              is_correct: false,
            },
            {
              option: 'Mekong River',
              is_correct: false,
            },
          ],
        },
        {
          question:
            'Which philosophy, founded by Confucius, centers on proper conduct, filial piety, and social harmony?',
          options: [
            {
              option: 'Confucianism',
              is_correct: true,
            },
            {
              option: 'Daoism',
              is_correct: false,
            },
            {
              option: 'Legalism',
              is_correct: false,
            },
            {
              option: 'Buddhism',
              is_correct: false,
            },
          ],
        },
        {
          question: 'What major reform did Deng Xiaoping introduce after 1978?',
          options: [
            {
              option: 'Transition to a market-oriented economy',
              is_correct: true,
            },
            {
              option: 'Introduction of the Cultural Revolution',
              is_correct: false,
            },
            {
              option: 'Establishment of imperial rule',
              is_correct: false,
            },
            {
              option: 'Banning foreign trade',
              is_correct: false,
            },
          ],
        },
        {
          question:
            'Which dynasty constructed the first segments of the Great Wall and standardized currency, weights, and script?',
          options: [
            {
              option: 'Qin Dynasty',
              is_correct: true,
            },
            {
              option: 'Han Dynasty',
              is_correct: false,
            },
            {
              option: 'Tang Dynasty',
              is_correct: false,
            },
            {
              option: 'Yuan Dynasty',
              is_correct: false,
            },
          ],
        },
        {
          question:
            "Which city is China's capital and one of its major urban centers?",
          options: [
            {
              option: 'Beijing',
              is_correct: true,
            },
            {
              option: 'Shanghai',
              is_correct: false,
            },
            {
              option: 'Chengdu',
              is_correct: false,
            },
            {
              option: 'Guangzhou',
              is_correct: false,
            },
          ],
        },
        {
          question:
            "The 'Mandate of Heaven' was first introduced by which Chinese dynasty?",
          options: [
            {
              option: 'Zhou Dynasty',
              is_correct: true,
            },
            {
              option: 'Shang Dynasty',
              is_correct: false,
            },
            {
              option: 'Qin Dynasty',
              is_correct: false,
            },
            {
              option: 'Han Dynasty',
              is_correct: false,
            },
          ],
        },
        {
          question:
            "What is the main goal of China's 'Made in China 2025' plan?",
          options: [
            {
              option:
                'Accelerate innovation and reduce reliance on foreign technology',
              is_correct: true,
            },
            {
              option: 'Expand agricultural production',
              is_correct: false,
            },
            {
              option: 'Increase population growth',
              is_correct: false,
            },
            {
              option: 'Reinstate imperial titles',
              is_correct: false,
            },
          ],
        },
        {
          question:
            "Which four inventions are often called 'China’s Four Great Inventions'?",
          options: [
            {
              option: 'Paper, printing, gunpowder, and compass',
              is_correct: true,
            },
            {
              option: 'Silk, porcelain, tea, and bronze',
              is_correct: false,
            },
            {
              option: 'Wheelbarrow, abacus, chopsticks, and saddle',
              is_correct: false,
            },
            {
              option: 'Paper, silk, poetry, and jade',
              is_correct: false,
            },
          ],
        },
        {
          question:
            'What significant policy affected China’s population structure between 1979 and 2015?',
          options: [
            {
              option: 'The one-child policy',
              is_correct: true,
            },
            {
              option: 'The Open Door policy',
              is_correct: false,
            },
            {
              option: 'The Cultural Revolution',
              is_correct: false,
            },
            {
              option: 'The Hundred Flowers Campaign',
              is_correct: false,
            },
          ],
        },
        {
          question:
            'What is the official language of China, also known as Putonghua?',
          options: [
            {
              option: 'Standard Mandarin',
              is_correct: true,
            },
            {
              option: 'Cantonese',
              is_correct: false,
            },
            {
              option: 'Tibetan',
              is_correct: false,
            },
            {
              option: 'Shanghainese',
              is_correct: false,
            },
          ],
        },
      ],
      complexity: 0,
    },
  ];

  constructor(private readonly neos4jService: Neos4jService) {}

  @Get('domaine')
  findAllDomaine() {
    return this.neo4jDomaine;
  }

  @Get('subDomaine')
  findAllSubDomaine() {
    return this.neo4jSubDomaine;
  }

  @Get('topics')
  findAllTopics() {
    return this.neo4jTopics;
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.neo4jTopics.find((item) => item.id === +id);
  }

  @Post('topics/')
  findTopicById(@Body() body: { ids: (string | number)[] }) {
    const ids = body.ids.map((id) => id.toString());
    const topics = this.neo4jTopics.filter((topic) =>
      ids.includes(topic.id.toString()),
    );
    return topics;
  }
}

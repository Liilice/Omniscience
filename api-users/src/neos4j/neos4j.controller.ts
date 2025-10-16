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

  @Post('topics/')
  findTopicById(@Body() body: { ids: (string | number)[] }) {
    console.log('body.ids', body.ids);
    const ids = body.ids.map((id) => id.toString());
    const topics = this.neo4jTopics.filter((topic) =>
      ids.includes(topic.id.toString()),
    );
    return topics;
  }
}

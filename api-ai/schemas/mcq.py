from pydantic import BaseModel, Field
from typing import List

class SectionMCQ(BaseModel):
    section_title: str = Field(..., description="Title of the section", pattern=r"^\d+\.\d+")
    # FOR PRODUCTION
    # content: str = Field(..., description="Instructional content of the section", min_length=2000)
    
    # FOR DEV PURPOSES ONLY (max length 50)
    content: str = Field(..., description="Instructional content of the section", max_length=50)

class ChapterMCQ(BaseModel):
    chapter_title: str = Field(..., description="Title of the chapter", pattern=r"^Chapter \d+:")
    sections: List[SectionMCQ] = Field(..., description="List of sections within the chapter", min_items=3)
    
class MCQOption(BaseModel):
    option: str = Field(..., description="Text of the MCQ option", min_length=1)
    is_correct: bool = Field(..., description="Indicates if this option is the correct answer")
    
class MCQ(BaseModel):
    question: str = Field(..., description="The MCQ question text", min_length=1)
    options: List[MCQOption] = Field(..., description="List of MCQ options", min_items=4, max_items=4)

class CourseMCQSchema(BaseModel):
    title: str = Field(..., description="Course title")
    chapters: List[ChapterMCQ] = Field(..., description="List of chapters", min_items=5)
    
    # FOR PRODUCTION
    #summary: str = Field(..., description="Overall summary of the course", min_length=2000)
    
    # FOR DEV PURPOSES ONLY (max length 50)
    summary: str = Field(..., description="Overall summary of the course", max_length=50)
    mcq: List[MCQ] = Field(..., description="A multiple choice question related to the course content", min_items=10, max_items=10)

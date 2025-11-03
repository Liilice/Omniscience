from pydantic import BaseModel, Field
from typing import List

class SectionContent(BaseModel):
    section_title: str = Field(..., description="Title of the section", pattern=r"^\d+\.\d+")
    # FOR PRODUCTION
    # content: str = Field(..., description="Instructional content of the section", min_length=2000)
    
    # FOR DEV PURPOSES ONLY (max length 50)
    content: str = Field(..., description="Instructional content of the section", max_length=50)

class ChapterContent(BaseModel):
    chapter_title: str = Field(..., description="Title of the chapter", pattern=r"^Chapter \d+:")
    sections: List[SectionContent] = Field(..., description="List of sections within the chapter", min_items=3)

class CourseContentSchema(BaseModel):
    title: str = Field(..., description="Course title")
    chapters: List[ChapterContent] = Field(..., description="List of chapters", min_items=5)

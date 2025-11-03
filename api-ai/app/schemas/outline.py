from pydantic import BaseModel, Field
from typing import List

class SectionOutline(BaseModel):
    section_title: str = Field(..., description="Title of the section", pattern=r"^\d+\.\d+")

class ChapterOutline(BaseModel):
    chapter_title: str = Field(..., description="Title of the chapter", pattern=r"^Chapter \d+:")
    sections: List[SectionOutline] = Field(..., description="List of sections within the chapter", min_items=3)

class CourseOutlineSchema(BaseModel):
    title: str = Field(..., description="Course title")
    chapters: List[ChapterOutline] = Field(..., description="List of chapters", min_items=5)

from pydantic import BaseModel, Field
from typing import List

class SectionSummary(BaseModel):
    section_title: str = Field(..., description="Title of the section", pattern=r"^\d+\.\d+")
    # FOR PRODUCTION
    # content: str = Field(..., description="Instructional content of the section", min_length=2000)
    
    # FOR DEV PURPOSES ONLY (max length 50)
    content: str = Field(..., description="Instructional content of the section", max_length=50)

class ChapterSummary(BaseModel):
    chapter_title: str = Field(..., description="Title of the chapter", pattern=r"^Chapter \d+:")
    sections: List[SectionSummary] = Field(..., description="List of sections within the chapter", min_items=3)

class CourseSummarySchema(BaseModel):
    title: str = Field(..., description="Course title")
    chapters: List[ChapterSummary] = Field(..., description="List of chapters", min_items=5)
    
    # FOR PRODUCTION
    #summary: str = Field(..., description="Overall summary of the course", min_length=2000)
    
    # FOR DEV PURPOSES ONLY (max length 50)
    summary: str = Field(..., description="Overall summary of the course", max_length=50)

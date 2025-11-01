from typing import Dict, Any
import json
from schemas.outline import CourseOutlineSchema
from schemas.content import CourseContentSchema
from schemas.summary import CourseSummarySchema
from schemas.mcq import CourseMCQSchema

def outline_to_core_input(outline: CourseOutlineSchema) -> Dict[str, Any]:
    """
    Convert the outline (validated pydantic model) to the core agent input skeleton.
    The skeleton mirrors CourseContentSchema but leaves 'content' empty strings.
    Returns a plain dict so we avoid validation issues (e.g., min_length) at this step.
    """
    
    core_input = {
        "title": outline.title,
        "chapters": [
            {
                "chapter_title": chapter.chapter_title,
                "sections": [
                    {
                        "section_title": section.section_title,
                        "content": ""  # core agent must fill this
                    }
                    for section in chapter.sections
                ],
            }
            for chapter in outline.chapters
        ],
    }
    
    return json.dumps(core_input, ensure_ascii=False, separators=(",", ":")) # Compact JSON for prompt injection

def core_to_summary_input(core: CourseContentSchema) -> str:
    """
    Convert a validated CourseContentSchema (with detailed section content)
    into the JSON skeleton for CourseSummarySchema, preserving each section's content
    and adding an empty overall 'summary' field for a summarization agent to fill.

    Returns a compact JSON string suitable for passing as a single user message.
    """
    payload: Dict[str, Any] = {
        "title": core.title,
        "chapters": [
            {
                "chapter_title": chapter.chapter_title,
                "sections": [
                    {
                        "section_title": section.section_title,
                        "content": section.content,
                    }
                    for section in chapter.sections
                ],
            }
            for chapter in core.chapters
        ],
        "summary": "" # summarize agent must fill this
    }

    return json.dumps(payload, ensure_ascii=False, separators=(",", ":")) # Compact JSON for prompt injection

def summary_to_mcq_input(summary: CourseSummarySchema) -> str:
    """
    Convert a validated CourseSummarySchema (with overall summary)
    into the JSON skeleton for CourseMCQSchema, preserving each section's content
    and adding an empty 'mcq' field for an MCQ generation agent to fill.

    Returns a compact JSON string suitable for passing as a single user message.
    """
    payload: Dict[str, Any] = {
        "title": summary.title,
        "chapters": [
            {
                "chapter_title": chapter.chapter_title,
                "sections": [
                    {
                        "section_title": section.section_title,
                        "content": section.content,
                    }
                    for section in chapter.sections
                ],
            }
            for chapter in summary.chapters
        ],
        "summary": summary.summary,
        "mcq": {  # mcq agent must fill this
            "question": "",
            "options": [
                {"option": "", "is_correct": False},
                {"option": "", "is_correct": False},
                {"option": "", "is_correct": False},
                {"option": "", "is_correct": False},
            ]
        }
    }

    return json.dumps(payload, ensure_ascii=False, separators=(",", ":")) # Compact JSON for prompt injection

def mcq_to_course_input(mcq: CourseMCQSchema) -> str:
    """
    Convert a validated CourseMCQSchema (with MCQs)
    into the JSON skeleton for the final CourseSchema, preserving each section's content
    and adding an empty 'complexity' field for a complexity scoring agent to fill.

    Returns a compact JSON string suitable for passing as a single user message.
    """
    payload: Dict[str, Any] = {
        "title": mcq.title,
        "chapters": [
            {
                "chapter_title": chapter.chapter_title,
                "sections": [
                    {
                        "section_title": section.section_title,
                        "content": section.content,
                    }
                    for section in chapter.sections
                ],
            }
            for chapter in mcq.chapters
        ],
        "summary": mcq.summary,
        "mcq": [item.dict() for item in mcq.mcq],
        "complexity": 0.0  # complexity agent must fill this
    }

    return json.dumps(payload, ensure_ascii=False, separators=(",", ":")) # Compact JSON for prompt injection
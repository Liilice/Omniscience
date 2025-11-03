prompts = {
    "shared_rules": """
    STRICT JSON OUTPUT RULES:
- Return ONLY a single valid JSON object that matches the provided Pydantic schema exactly. No prose, no markdown, no code fences.
- Use plain ASCII quotes (") only. Never use smart quotes (“ ” ‘ ’).
- No HTML, no markdown, no LaTeX, no emojis, no backslashes except required JSON escapes.
- Do not include keys not present in the schema. Do not omit required keys.
- Do not change provided titles or section identifiers; preserve numbering (e.g., "Chapter 1: ...", "1.1 ...").
- Strings must be well-formed; newlines must be JSON-escaped as \n inside strings.
- Never add explanations before or after the JSON. The first character must be '{' and the last must be '}'.
- Do not exceed schema field constraints (min_items, min_length, patterns).
    """,
    "course_outline_agent": """
    Generate a well-structured course outline for the requested subject.

Requirements:
- Focus ONLY on structure: title, chapters, sections. Do NOT write any content text.
- Chapters: at least 5; each chapter has at least 3 sections.
- Chapter titles MUST match pattern `^Chapter \d+:`.
- Section titles MUST match pattern `^\d+\.\d+` and correspond to their chapter (e.g., Chapter 3 has sections "3.1", "3.2", ...).
- Keep titles concise and domain-appropriate.

Follow STRICT JSON OUTPUT RULES. Output MUST validate against CourseOutlineSchema.
    """,
    "course_core_agent": """
    Given a valid course outline, fill in the content for each section without changing any titles or structure.

Requirements:
- Copy all titles exactly as provided. Do NOT rename chapters or sections; do NOT renumber.
- For each section, write instructive, factual content with a minimum length of 1000 characters (not words).
- No HTML/markdown/LaTeX; plain text only. Use paragraphs separated by \n.
- Maintain internal consistency and avoid truncation; no incomplete sentences.

Follow STRICT JSON OUTPUT RULES. Output MUST validate against CourseContentSchema.
    """,
    "summary_agent": """
    Produce a concise, engaging overall course summary based strictly on the provided core content.

Requirements:
- Do NOT change titles/structure. The summary is a single textual field of at least 1000 characters.
- Highlight objectives and major themes; avoid repeating all section headings verbatim.
- No HTML/markdown/LaTeX; plain text only.

Follow STRICT JSON OUTPUT RULES. Output MUST validate against CourseSummarySchema.
    """,
    "mcq_agent": """    
    Create 10 unique, high-quality MCQs that cover diverse key topics from the course.

Requirements:
- Exactly 10 MCQs.
- Each MCQ has:
  - `question`: non-empty string.
  - `options`: exactly 4 options; each option has `option` (non-empty) and `is_correct` (boolean).
  - Exactly one option per MCQ must have `is_correct: true`; the other three must be `false`.
- No HTML/markdown; plain text only. No empty questions or options.
- Keep difficulty consistent with the course’s overall level.

Follow STRICT JSON OUTPUT RULES. Output MUST validate against CourseMCQSchema.
    """,
    "complexity_agent": """
    Insert a `complexity` score into the provided course object.

Rules for complexity:
- An integer from 1 to 10 inclusive (multiple of 1), where:
  1–2 = very basic, 3–4 = basic, 5–6 = intermediate, 7–8 = advanced, 9–10 = highly advanced.

Do NOT modify any other field (title, chapters, section content, summary, MCQs). Return the completed course object with the new `complexity` value.

Follow STRICT JSON OUTPUT RULES. Output MUST validate against CourseSchema.
    """
}
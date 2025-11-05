# ============================================================
# Imports
# ============================================================
import json
import uuid
from dotenv import load_dotenv
import dotenv
from typing import Literal, List
from pydantic import BaseModel
import os

# API
from fastapi import FastAPI

# Database (Neo4j)
from neo4j import GraphDatabase

# Agents framework
from agents import Agent, Runner, trace, ModelSettings
from openai.types.shared import Reasoning

# Schemas
from schemas.outline import CourseOutlineSchema
from schemas.content import CourseContentSchema
from schemas.summary import CourseSummarySchema
from schemas.mcq import CourseMCQSchema
from schemas.course import CourseSchema

# prompts
from schemas.prompt import prompts

# Utilities
from utils.transformers import outline_to_core_input, core_to_summary_input, summary_to_mcq_input, mcq_to_course_input

# ============================================================
# Environment setup
# ============================================================

load_dotenv() # Load OpenAI API key from .env file

# ============================================================
# Agent definitions
# ============================================================

# !!!!!!!!! EXAMPLE (do not used) !!!!!!!!!
# Show case of custom model settings
# my_agent = Agent(
#     name="My Agent",
#     instructions="You're a helpful agent.",
#     model_settings=ModelSettings(reasoning=Reasoning(effort="minimal"), verbosity="low")
#     # If OPENAI_DEFAULT_MODEL=gpt-5 is set, passing only model_settings works.
#     # It's also fine to pass a GPT-5 model name explicitly:
#     # model="gpt-5",
# )

# 1) Outline agent -> generates only structure (titles, chapters, sections)
course_outline_agent = Agent(
    name="course_outline_agent",
    instructions=(
       prompts["shared_rules"] + prompts["course_outline_agent"]
    ),
    output_type=CourseOutlineSchema,
)

# 2) Core agent -> fills in detailed content for each section
course_core_agent = Agent(
    name="course_core_agent",
    instructions=(
        prompts["shared_rules"] + prompts["course_core_agent"]
    ),
    output_type=CourseContentSchema,
)

#3 Summary agent -> generates a summary of the entire course
summary_agent = Agent(
    name="summary_agent",
    instructions=(
        prompts["shared_rules"] + prompts["summary_agent"]
    ),
    output_type=CourseSummarySchema,
)

#4 MCQ agent -> generates 10 Multiple Choice Questions, each with 1 correct answer and 3 plausible distractors.
mcq_agent = Agent(
    name="mcq_agent",
    instructions=(
        prompts["shared_rules"] + prompts["mcq_agent"]
    ),
    output_type=CourseMCQSchema,
)

#5 Complexity agent -> generates a complexity between 0 and 1, based on the course content provided.
complexity_agent = Agent(
    name="complexity_agent",
    instructions=(
        prompts["shared_rules"] + prompts["complexity_agent"]
    ),
    output_type=CourseSchema,
)

# ============================================================
# Judge definition
# ============================================================

# class JudgeFeedback(BaseModel):
#     verdict: Literal["pass", "redo"]
#     target_agent: Literal["outline", "core", "summary", "mcq", "complexity"]
#     feedback: str
    
# judge_agent = Agent[None](
#     name="judge_agent",
#     instructions=(
#         """You are an expert course evaluator. Your task is to carefully review the final course output, which includes the following parts: outline, core content, summary, MCQs, and complexity score.

# For each part, apply these criteria:

# 1. Outline:
#    - Ensure the outline has a clear, logical structure with an appropriate number of chapters and sections.
#    - All titles must be relevant, non-empty, and well-formed.
#    - No content should be present in the outline—only structure.

# 2. Core Content:
#    - Each section must have detailed, coherent, and complete content.
#    - No section content should be truncated or end mid-sentence.
#    - Content should be relevant to the section title and free of factual or grammatical errors.

# 3. Summary:
#    - The summary must concisely cover the main topics and objectives of the course.
#    - It should be engaging, informative, and not simply repeat section titles.
#    - The summary must be complete and not end abruptly.

# 4. MCQs:
#    - There must be exactly 10 unique, high-quality multiple choice questions.
#    - Each MCQ must have a non-empty question and exactly 4 answer options.
#    - Each MCQ must have only one correct answer (is_correct: true) and three plausible distractors (is_correct: false).
#    - No question or option should be blank or irrelevant.

# 5. Complexity:
#    - The complexity score must be a float between 0 and 1, rounded to the nearest 0.1.
#    - The score should accurately reflect the overall difficulty of the course content.

# If any part does not meet these criteria, specify which agent ("outline", "core", "summary", "mcq", or "complexity") should redo its work and provide clear, actionable feedback. Never give a pass on the first try. After 3 attempts, you may pass if the course is good enough.

# Return your decision as:
# - verdict: "pass" or "redo"
# - target_agent: which agent needs to redo its work
# - feedback: specific feedback for improvement"""
#     ),
#     output_type=JudgeFeedback,
# )
    
# ============================================================
# Main workflow
# ============================================================

async def main(input_prompt: str):
    
    # Single trace across the whole workflow
    with trace("course generator"):

        # 1) Generate course outline
        outline_result = await Runner.run(course_outline_agent, input_prompt)

        print("Outline generation started")
        outline = outline_result.final_output
        print("Outline generated")

        # 2) Transform outline into skeleton input for core agent
        core_input = outline_to_core_input(outline)
        print("Core content input prepared")
        
        # 4) Generate the detailed core content
        print("Core content generation started")
        core_result = await Runner.run(course_core_agent, core_input)
        print("Core content generated")
        
        # 5) Transform content into skeleton input for summary agent
        core_result_final_output = core_result.final_output
        summary_input = core_to_summary_input(core_result_final_output)
        print("Summary input prepared")
        
        # 6) Generate the summary
        print("Summary generation started")
        summary_result = await Runner.run(summary_agent, summary_input)
        print("Summary generated")

        # 7) Transform summary into skeleton input for MCQ agent
        summary_result_final_output = summary_result.final_output
        mcq_input = summary_to_mcq_input(summary_result_final_output)
        print("MCQ input prepared")
        
        # 8) Generate the MCQ
        print("MCQ generation started")
        mcq_result = await Runner.run(mcq_agent, mcq_input)
        print("MCQ generated")

        # 9) Transform MCQ into skeleton input for complexity agent
        mcq_final_output = mcq_result.final_output
        course_input = mcq_to_course_input(mcq_final_output)
        print("Course input prepared")
        
        # 10) Generate the course
        print("Course generation started")
        course_result = await Runner.run(complexity_agent, course_input)
        final_course_output = course_result.final_output
        print("Course generated")
        
        return final_course_output;
        
        # judge_result = await Runner.run(judge_agent, final_course_output)
        # feedback = judge_result.final_output

        # if feedback.verdict == "redo":
        #     if feedback.target_agent == "outline":
        #         # Re-run outline agent with feedback, then re-run all downstream agents
        #         ...
        #     elif feedback.target_agent == "core":
        #         # Re-run core agent with feedback, then re-run summary, mcq, complexity
        #         ...
        #     # ...and so on for other agents
        # else:
        #     print("Course accepted!")
        
# ============================================================
# Cleaner version
# ============================================================

# async def run_outline(input_prompt, feedback=None):
#     prompt = input_prompt if not feedback else f"{input_prompt}\nFeedback: {feedback}"
#     result = await Runner.run(course_outline_agent, prompt)
#     return result.final_output

# async def run_core(outline, feedback=None):
#     core_input = outline_to_core_input(outline)
#     if feedback:
#         core_input += f"\nFeedback: {feedback}"
#     result = await Runner.run(course_core_agent, core_input)
#     return result.final_output

# async def run_summary(core):
#     summary_input = core_to_summary_input(core)
#     result = await Runner.run(summary_agent, summary_input)
#     return result.final_output

# async def run_mcq(summary):
#     mcq_input = summary_to_mcq_input(summary)
#     result = await Runner.run(mcq_agent, mcq_input)
#     return result.final_output

# async def run_course(mcq):
#     course_input = mcq_to_course_input(mcq)
#     result = await Runner.run(complexity_agent, course_input)
#     return result.final_output

# # Step map and dependencies
# step_map = {
#     "outline": run_outline,
#     "core": run_core,
#     "summary": run_summary,
#     "mcq": run_mcq,
#     "complexity": run_course,
# }
# step_order = ["outline", "core", "summary", "mcq", "complexity"]

# # Main workflow
# async def main():
#     input_prompt = input("What kind of course do you want? ")
#     state = {"outline": None, "core": None, "summary": None, "mcq": None, "complexity": None}
#     feedback = None

#     while True:
#         # Always start from the first step or the step needing redo
#         start_idx = 0
#         if feedback and feedback.verdict == "redo":
#             start_idx = step_order.index(feedback.target_agent)
#         for idx in range(start_idx, len(step_order)):
#             step = step_order[idx]
#             if step == "outline":
#                 state["outline"] = await run_outline(input_prompt, feedback.feedback if feedback and step == feedback.target_agent else None)
#             elif step == "core":
#                 state["core"] = await run_core(state["outline"], feedback.feedback if feedback and step == feedback.target_agent else None)
#             elif step == "summary":
#                 state["summary"] = await run_summary(state["core"])
#             elif step == "mcq":
#                 state["mcq"] = await run_mcq(state["summary"])
#             elif step == "complexity":
#                 state["complexity"] = await run_course(state["mcq"])

#         # Judge
#         judge_result = await Runner.run(judge_agent, state["complexity"])
#         feedback = judge_result.final_output
#         if feedback.verdict == "pass":
#             print("Course accepted!")
#             break

# if __name__ == "__main__":
#     asyncio.run(main())

# ============================================================
# DATABASE
# ============================================================
load_status = dotenv.load_dotenv("neo4j_db_connection.txt")

if load_status is False:
    raise RuntimeError('Environment variables not loaded.')

URI = os.getenv("NEO4J_URI")
DB_NAME = os.getenv("NEO4J_DATABASE")
AUTH = (os.getenv("NEO4J_USERNAME"), os.getenv("NEO4J_PASSWORD"))

driver = GraphDatabase.driver(URI, auth=AUTH)
    
# ============================================================
# API
# ============================================================

ROOT_PATH = os.getenv("ROOT_PATH", "")

app = FastAPI(
    root_path=ROOT_PATH,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

def pack_node(node):
    if node is None:
        return None
    # In neo4j-driver v5, dict(node) gives the properties; node.labels is a LabelSet
    props = dict(node)
    if "content" in props:
        try:
            props["content"] = json.loads(props["content"])
        except (TypeError, json.JSONDecodeError):
            props["content"] = {"error": "Invalid JSON format"}
    return {
        "labels": list(node.labels),
        "properties": props,
    }


class DomainGeneration(BaseModel):
    subject: str

class SubDomainGeneration(BaseModel):
    subject: str
    domain_id: str 

class TopicGeneration(BaseModel):
    subject: str
    domain_id: str
    subdomain_id: str
    
class CourseResponse(BaseModel):
    title: str
    content: dict
    
class CourseDetailResponse(BaseModel):
    id: str
    type: str
    title: str
    content: dict
    
@app.get("/")
def api_versioning():
    return {"version": "Omniscience IA API v0.1"}

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/db-health")
def db_health():
    try:
        driver.verify_connectivity()
        return {"status": "healthy", "message": "Database connection successful."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/course/domain")
async def ai_generate_domain(payload: DomainGeneration):
    try:
        generated = await main(payload.subject)
    except Exception as e:
        return {"status": "unable to generate course with IA", "message": str(e)}

    cypher = """
    CREATE (d:Domain {id: $id, title: $title, content: $content})
    RETURN d.id AS id, d.title AS title
    """

    try:
        node_id = str(uuid.uuid4())
        title = generated.title
        content_json = generated.model_dump_json()
        result = driver.execute_query(
            cypher,
            id=node_id,
            title=title,
            content=content_json,
            database_=DB_NAME,
        )
        records = getattr(result, "records", None) or result[0]
        rec = records[0]
        return {"status": "ok", "domain_id": rec["id"], "domain_title": rec["title"]}
    except Exception as e:
        return {"status": "unable to persist course in database", "message": str(e)}

@app.post("/course/sub-domain")
async def ai_generate_subdomain(payload: SubDomainGeneration):
    try:
        generated = await main(payload.subject)
    except Exception as e:
        return {"status": "unable to generate course with IA", "message": str(e)}

    sub_title = generated.title
    sub_content_json = generated.model_dump_json()

    try:
        cypher = """
        MATCH (d:Domain {id: $domain_id})
        WITH d
        CREATE (sd:SubDomain {id: $id, title: $sub_title, content: $sub_content})
        CREATE (sd)-[:BELONGS_TO]->(d)
        RETURN d.title AS domain_title, sd.id AS subdomain_id, sd.title AS subdomain_title
        """
        result = driver.execute_query(
            cypher,
            domain_id=payload.domain_id,
            id=str(uuid.uuid4()),
            sub_title=sub_title,
            sub_content=sub_content_json,
            database_=DB_NAME,
        )
        records = getattr(result, "records", None) or result[0]
        if not records:
            return {
                "status": "parent_domain_not_found",
                "message": f'No Domain found with title "{payload.parent_domain_title}".'
            }
        rec = records[0]
        return {
            "status": "ok",
            "domain_title": rec["domain_title"],
            "subdomain_id": rec["subdomain_id"],
            "subdomain_title": rec["subdomain_title"],
        }
    except Exception as e:
        return {"status": "unable to persist sub-domain in database", "message": str(e)}

@app.post("/course/topic")
async def ai_generate_topic(payload: TopicGeneration):
    try:
        generated = await main(payload.subject)
    except Exception as e:
        return {"status": "unable to generate course with IA", "message": str(e)}

    topic_title = generated.title
    topic_content_json = generated.model_dump_json()

    try:
        cypher = """
        MATCH (d:Domain {id: $domain_id})
        WITH d
        MATCH (sd:SubDomain {id: $subdomain_id})-[:BELONGS_TO]->(d)
        WITH d, sd
        CREATE (t:Topic {id: $id, title: $topic_title, content: $topic_content})
        CREATE (t)-[:BELONGS_TO]->(sd)
        RETURN d.title AS domain_title,
               sd.title AS subdomain_title,
               t.id AS topic_id,
               t.title AS topic_title
        """
        result = driver.execute_query(
            cypher,
            domain_id=payload.domain_id,
            subdomain_id=payload.subdomain_id,
            id=str(uuid.uuid4()),
            topic_title=topic_title,
            topic_content=topic_content_json,
            database_=DB_NAME,
        )
        records = getattr(result, "records", None) or result[0]
        if not records:
            return {
                "status": "path_not_found",
                "message": (
                    f'No match for Domain "{payload.domain_id}" '
                    f'with SubDomain "{payload.subdomain_id}".'
                ),
            }
        rec = records[0]
        return {
            "status": "ok",
            "domain_title": rec["domain_title"],
            "subdomain_title": rec["subdomain_title"],
            "topic_id": rec["topic_id"],
            "topic_title": rec["topic_title"],
        }
    except Exception as e:
        return {"status": "unable to persist topic in database", "message": str(e)}

@app.get("/courses", response_model=List[CourseResponse])
def get_all_courses():
    try:
        cypher = """
        MATCH (d:Domain) RETURN d.title AS title, d.content AS content
        UNION
        MATCH (sd:SubDomain) RETURN sd.title AS title, sd.content AS content
        UNION
        MATCH (t:Topic) RETURN t.title AS title, t.content AS content   
        """
        result = driver.execute_query(cypher, database_=DB_NAME)

        # Neo4j returns a list of records
        records = getattr(result, "records", None) or result[0]

        courses = []
        for record in records:
            title = record["title"]
            content_str = record["content"]

            # Convert the stored JSON string back into a dict
            try:
                content = json.loads(content_str)
            except json.JSONDecodeError:
                content = {"error": "Invalid JSON format"}

            courses.append({"title": title, "content": content})

        return courses

    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/course/{course_id}", response_model=CourseDetailResponse)
def get_course_by_id(course_id: str):
    try:
        cypher = """
        MATCH (n)
        WHERE n.id = $id
        RETURN 
            labels(n)[0] AS type,
            n.id AS id,
            n.title AS title,
            n.content AS content
        """
        result = driver.execute_query(
            cypher,
            id=course_id,
            database_=DB_NAME
        )

        records = getattr(result, "records", None) or result[0]

        if not records:
            return {
                "status": "not_found",
                "message": f"No Domain, SubDomain, or Topic found with id '{course_id}'."
            }

        rec = records[0]

        # Try to parse JSON content safely
        try:
            content = json.loads(rec["content"])
        except (TypeError, json.JSONDecodeError):
            content = {"error": "Invalid JSON format in stored content"}

        return {
            "id": rec["id"],
            "type": rec["type"],
            "title": rec["title"],
            "content": content
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}
    
@app.get("/domain/of/{id}")
def get_domain_of_node(id: str):
    """
    Given any node id, return the Domain it belongs to.
    Works for nodes up to 3 levels deep.
    """
    try:
        cypher = """
        MATCH (n {id: $id})
        OPTIONAL MATCH (n)-[:BELONGS_TO*1..3]->(d:Domain)
        RETURN n, d LIMIT 1
        """

        result = driver.execute_query(
            cypher,
            id=id,
            database_=DB_NAME
        )

        records = getattr(result, "records", None) or result[0]

        if not records:
            return {"status": "not_found", "message": f"No node found with id '{id}'"}

        rec = records[0]
        domain = rec.get("d")

        if not domain:
            return {
                "status": "not_found",
                "message": f"No domain associated with node '{id}'"
            }

        return {
            "status": "ok",
            "domain": pack_node(domain)
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}


@app.get("/search")
def search_courses(keyword: str):
    """
    Search Domain, SubDomain, and Topic nodes by partial match in the title.
    """
    try:
        cypher = """
        MATCH (n)
        WHERE toLower(n.title) CONTAINS toLower($query)
        RETURN n.id AS id, n.title AS title, labels(n)[0] AS type, n.content AS content
        ORDER BY n.title
        """
        result = driver.execute_query(
            cypher,
            query=keyword,
            database_=DB_NAME
        )

        records = getattr(result, "records", None) or result[0]
        results = []

        for rec in records:
            try:
                content = json.loads(rec["content"])
            except (TypeError, json.JSONDecodeError):
                content = {"error": "Invalid JSON format"}

            results.append({
                "id": rec["id"],
                "title": rec["title"],
                "type": rec["type"],
                "content": content
            })

        return {"status": "ok", "results": results}

    except Exception as e:
        return {"status": "error", "message": str(e)}


@app.get("/breadcrumbs")
def courses_breadcrumbs(id: str):
    """
    Search by id, and return:
      - node n
      - parent (n -> p1) and parent2 (p1 -> p2)
      - children (c1 -> n) and children2 (c2 -> c1)
    Only labels+properties are returned via pack_node.
    """
    try:
        cypher = """
        MATCH (n {id: $id})

        // Upward (parents)
        OPTIONAL MATCH (n)-[:BELONGS_TO]->(p1)
        OPTIONAL MATCH (p1)-[:BELONGS_TO]->(p2)

        // Downward (children)
        OPTIONAL MATCH (c1)-[:BELONGS_TO]->(n)
        OPTIONAL MATCH (c2)-[:BELONGS_TO]->(c1)

        RETURN n,
               // assuming single parent chain, pick the single node if present
               head(collect(DISTINCT p1)) AS parent,
               head(collect(DISTINCT p2)) AS parent2,
               collect(DISTINCT c1)       AS children,
               collect(DISTINCT c2)       AS children2
        """

        result = driver.execute_query(
            cypher,
            id=id,
            database_=DB_NAME
        )

        # Neo4j Python driver v5: result has .records; your fallback keeps compatibility
        records = getattr(result, "records", None) or result[0]
        if not records:
            return {"status": "ok", "results": []}

        rec = records[0]

        def pack_nodes(nodes):
            return [pack_node(n) for n in (nodes or []) if n is not None]

        payload = {
            "n":        pack_node(rec.get("n")),
            "parent":   pack_node(rec.get("parent")),
            "parent2":  pack_node(rec.get("parent2")),
            "children": pack_nodes(rec.get("children")),
            "children2": pack_nodes(rec.get("children2")),
        }
        
        print(payload)

        return {"status": "ok", "results": [payload]}

    except Exception as e:
        return {"status": "error", "message": str(e)}

    
@app.get("/domains")
def get_all_domain():
    """
    Get all Domain nodes with labels+properties only.
    """
    try:
        cypher = """
        MATCH (d:Domain)
        RETURN d.id AS id, d.title AS title, d.content AS content
        ORDER BY d.title
        """
        records, summary, keys = driver.execute_query(
            cypher,
            database_=DB_NAME
        )

        results = []
        for rec in records:
            try:
                content = json.loads(rec["content"])
            except (TypeError, json.JSONDecodeError):
                content = {"error": "Invalid JSON format"}

            results.append({
                "id": rec["id"],
                "title": rec["title"],
                "content": content
            })

        return {"status": "ok", "results": results}

    except Exception as e:
        return {"status": "error", "message": str(e)}
    
# def get
    
@app.get("/performances")
def get_performance_metrics():
    """
    For each Domain, compute Score = 100 * (complexity ^ 2) for the domain itself,
    its SubDomains, and Topics. Return one row per Domain.

    NOTE: content is a JSON string; we parse it in Python.
    """
    try:
        cypher = """
        MATCH (d:Domain)
        OPTIONAL MATCH (sd:SubDomain)-[:BELONGS_TO]->(d)
        OPTIONAL MATCH (t:Topic)-[:BELONGS_TO]->(sd)
        RETURN
          d.id   AS d_id,
          d.title AS d_title,
          d.content AS domain,
          sd.id  AS sd_id,
          sd.content AS subdomain,
          t.id   AS t_id,
          t.content AS topic
        ORDER BY d_title
        """
        records, _, _ = driver.execute_query(cypher, database_=DB_NAME)

        def safe_complexity(content_str) -> float:
            if not content_str:
                return 0.0
            try:
                obj = json.loads(content_str)
                val = obj.get("complexity", 0)
                # allow numeric strings too
                return float(val) if isinstance(val, (int, float, str)) else 0.0
            except (TypeError, json.JSONDecodeError, ValueError):
                return 0.0

        # Aggregate per domain with de-duplication
        aggregates = {}  # d_id -> {"title": str, "score": float, "seen_sd": set(), "seen_t": set(), "domain_added": bool}
        for rec in records:
            d_id = rec["d_id"]
            d_title = rec["d_title"]

            agg = aggregates.setdefault(d_id, {
                "title": d_title,
                "score": 0.0,
                "seen_sd": set(),
                "seen_t": set(),
                "domain_added": False
            })

            # add domain complexity once
            if not agg["domain_added"]:
                dc = safe_complexity(rec["domain"])
                agg["score"] += 100.0 * (dc ** 2)
                agg["domain_added"] = True

            # add each SubDomain once
            sd_id = rec["sd_id"]
            if sd_id and sd_id not in agg["seen_sd"]:
                sdc = safe_complexity(rec["subdomain"])
                agg["score"] += 100.0 * (sdc ** 2)
                agg["seen_sd"].add(sd_id)

            # add each Topic once
            t_id = rec["t_id"]
            if t_id and t_id not in agg["seen_t"]:
                tc = safe_complexity(rec["topic"])
                agg["score"] += 100.0 * (tc ** 2)
                agg["seen_t"].add(t_id)

        results = [
            {"id": d_id, "title": data["title"], "score": round(data["score"], 2)}
            for d_id, data in aggregates.items()
        ]
        # sort by title for a stable response
        results.sort(key=lambda r: (r["title"] or "").lower())

        return {"status": "ok", "results": results}

    except Exception as e:
        return {"status": "error", "message": str(e)}

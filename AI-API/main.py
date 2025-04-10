from fastapi import FastAPI, UploadFile, File, Form # type: ignore
from fastapi.responses import FileResponse # type: ignore
import pandas as pd # type: ignore
import io
import json
import re
import os
import subprocess

app = FastAPI()
url = "http://localhost:11434/api/chat"

@app.get("/")
def read_root():
    return {"message": "Course Generator API v1.0"}

@app.post("/generate-inputs-csv")
def generate_inputs_csv(topics):
    topic_list = []
    buffer = []

    for line in topics.split(" "):
        if re.match(r"^\s*$", line):  # empty or whitespace-only line
            if buffer:
                topic_list.append(" ".join(buffer).strip())
                buffer = []
            continue

        cleaned = re.sub(r"[:,]", "", line).strip()
        if cleaned:
            buffer.append(cleaned)

    if buffer:
        topic_list.append(" ".join(buffer).strip())
            
    rows = []
    for topic in topic_list:
      re.sub(r",", "", line)
      rows.append({
        "Input_Course_Title": topic,
        "Input_Description": f"A course introducing the fundamental principles of {topic}.",
        "Input_Objectives": f"Understand core concepts, theories, and real-world applications of {topic}.",
        "Input_Modules": "Overview, Introduction, Core Concepts, Applications, Review, Assessment"
      })

    df = pd.DataFrame(rows)
    output_path = "inputs_generated.csv"
    df.to_csv(output_path, index=False)
    return FileResponse(output_path, media_type="text/csv", filename=output_path) 

# Helper to call the local LLAMA model
def llama(prompt: str) -> str:
    model_path = "./llama.cpp/models/llama-2-7b-chat.Q8_0.gguf"
    grammar_path = "./json.gbnf"

    # Updated prompt to discourage echoing
    clean_prompt = (
        "[SYSTEM] You are an API that only responds with JSON. Do not include any text, explanation, or formatting.\n\n"
        "[USER] " + prompt
    )

    try:
        result = subprocess.run(
            [
                "./llama.cpp/build/bin/llama-cli",
                "-m", model_path,
                "--grammar-file", grammar_path,
                "-p", clean_prompt
            ],
            capture_output=True,
            text=True,
            check=True
        )
        output = result.stdout.strip()

        # Extract first JSON block
        json_part = re.search(r"\{.*\}", output, re.DOTALL)
        if json_part:
            return json.loads(json_part.group())
        else:
            raise ValueError("No JSON found in model output.")

    except subprocess.CalledProcessError as e:
        print("LLaMA failed:", e.stderr)
        return {}

    except json.JSONDecodeError as e:
        print("Failed to parse JSON:", e)
        return {}

@app.post("/generate-courses")
async def generate_courses(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(io.StringIO(contents.decode("utf-8")))

    output_dir = "poc"
    os.makedirs(output_dir, exist_ok=True)

    all_courses = []

    countTotalFileGenerated = 0
    countFileGenerated = 0
    countFileBug = 0
    
    for _, row in df.iterrows():
      countTotalFileGenerated = countTotalFileGenerated + 1

    for _, row in df.iterrows():
        prompt = f"""
[SYSTEM] You are an API that returns only valid JSON. No explanation, no formatting, no intro.

[USER]
Title: {row['Input_Course_Title']}
Description: {row['Input_Description']}
Objectives: {row['Input_Objectives']}
Modules: {row['Input_Modules']}

[OUTPUT]
Only return the JSON object with the following keys:
- Overview_Title
- Overview_Description
- Overview_Learning_Objectives
- Overview_Prerequisites
- Overview_Format
- Introduction_Definition_and_Scope
- Theoretical_Concepts_and_Explanations
- Practical_Common_Mistakes
- Review_Summary_of_Key_Points
- Review_Conceptual_Map
- Review_Self_Reflection_Questions
- Assessment_Multiple_Choice_Questions
- Assessment_Exercises_and_Answers
- Assessment_Final_Project_or_Exam
- Additional_Recommended_Readings
- Additional_Related_Courses
- Additional_External_Links
"""
        response = llama(prompt)
        
        if(not response) : countFileBug = countFileBug +1
        else : countFileGenerated = countFileGenerated + 1
        
        all_courses.append(response)
        
        print(f'File generated {countFileGenerated} / {countTotalFileGenerated}')
        print(f'File CORRUPTED {countFileBug} / {countTotalFileGenerated}')
        

        filename = f"{row['Input_Course_Title'].strip().replace(' ', '_')}.json"
        filepath = os.path.join(output_dir, filename)
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(response, f, indent=2, ensure_ascii=False)

    return {"message": f"{len(all_courses)} course(s) generated", "folder": output_dir}
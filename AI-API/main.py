from fastapi import FastAPI, UploadFile, File, Form # type: ignore
from fastapi.responses import FileResponse # type: ignore
import pandas as pd # type: ignore
import io
import json
import re
import os
import subprocess
import time
import threading
import sys

app = FastAPI()
url = "http://localhost:11434/api/chat"
csv_output_dir = "inputs"
courses_output_dir = "poc"
csv_filename = "inputs_generated.csv"
filepath = os.path.join(csv_output_dir, csv_filename)

@app.get("/")
def read_root():
    return {"message": "Course Generator API v1.0"}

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
    try:
        df.to_csv(filepath, index=False, encoding="utf-8")
        return True
    except Exception as e :
        return {"error : ": e}

def countdown_timer(duration, stop_event):
    for remaining in range(duration, 0, -1):
        if stop_event.is_set():
            break
        sys.stdout.write(f"\r[DEBUG] Time remaining: {remaining:02d}s ")
        sys.stdout.flush()
        time.sleep(1)
    sys.stdout.write("\n")

# Helper to call the local LLAMA model
def llama(prompt: str) -> str:
    timeout_seconds = 60 #30 secs
    print("[DEBUG] Preparing to run llama-cli subprocess...")
    print("[DEBUG] Loading llama-2-7b-chat.Q8_0.gguf...")
    model_path = "./llama.cpp/models/llama-2-7b-chat.Q8_0.gguf"
    print("[DEBUG] Loading grammar rules...")
    grammar_path = "./json.gbnf"

    command = [
        "./llama.cpp/build/bin/llama-cli",
        "-m", model_path,
        "--grammar-file", grammar_path,
        "--in-prefix", "\n\n",
        "-p", prompt
    ]

    # print(f"[DEBUG] Command: {' '.join(command)}")
    stop_event = threading.Event()

    # Start countdown in separate thread
    print("[DEBUG] Launching subprocess ...")
    timer_thread = threading.Thread(target=countdown_timer, args=(timeout_seconds, stop_event))
    timer_thread.start()

    try:
        start_time = time.time()
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=timeout_seconds,
            check=True,
        )
        duration = time.time() - start_time
        stop_event.set()
        timer_thread.join()

        print(f"\n[DEBUG] Subprocess finished in {duration:.2f} seconds.")
        output = result.stdout.strip()

        print("[DEBUG] Attempting to extract JSON block...")
        json_part = re.search(r"\{.*\}", output, re.DOTALL)

        if json_part:
            print("[DEBUG] JSON block found, parsing...")
            return json.loads(json_part.group())
        else:
            return ValueError("No JSON found in model output.")

    except subprocess.TimeoutExpired:
        print("\n[ERROR] Subprocess timed out after", timeout_seconds, "seconds.")
        return False

    except subprocess.CalledProcessError as e:
        print("\n[ERROR] Subprocess failed with return code:", e.returncode)
        print(f"[ERROR] STDERR:\n{e.stderr}")
        return False

    except json.JSONDecodeError as e:
        print("\n[ERROR] JSON parsing failed:", e)
        return False

    except Exception as e:
        print("\n[ERROR] Unexpected error:", e)
        return False

# Helper to call the local LLAMA model for testing prompt
def llama_test_prompting(prompt: str) -> str:
    timeout_seconds = 60 #30 secs
    print("[DEBUG] Preparing to run llama-cli subprocess...")
    print("[DEBUG] Loading llama-2-7b-chat.Q8_0.gguf...")
    model_path = "./llama.cpp/models/llama-2-7b-chat.Q8_0.gguf"
    print("[DEBUG] Loading grammar rules...")
    grammar_path = "./json.gbnf"

    print(f"[DEBUG] Generating prompt...")

    command = [
        "./llama.cpp/build/bin/llama-cli",
        "-m", model_path,
        "--grammar-file", grammar_path,
        "--in-prefix", "\n\n",
        "-p", prompt
    ]

    # print(f"[DEBUG] Command: {' '.join(command)}")
    stop_event = threading.Event()

    # Start countdown in separate thread
    print("[DEBUG] Launching subprocess with timeout...")
    timer_thread = threading.Thread(target=countdown_timer, args=(timeout_seconds, stop_event))
    timer_thread.start()

    try:
        start_time = time.time()
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=timeout_seconds,
            check=True,
        )
        duration = time.time() - start_time
        stop_event.set()
        timer_thread.join()

        print(f"\n[DEBUG] Subprocess finished in {duration:.2f} seconds.")
        output = result.stdout.strip()

        print("[DEBUG] Attempting to extract JSON block...")
        json_part = re.search(r"\{.*\}", output, re.DOTALL)

        if json_part:
            print("[DEBUG] JSON block found, parsing...")
            return json.loads(json_part.group())
        else:
            return ValueError("No JSON found in model output.")

    except subprocess.TimeoutExpired:
        print("\n[ERROR] Subprocess timed out after", timeout_seconds, "seconds.")
        return False

    except subprocess.CalledProcessError as e:
        print("\n[ERROR] Subprocess failed with return code:", e.returncode)
        print(f"[ERROR] STDERR:\n{e.stderr}")
        return False

    except json.JSONDecodeError as e:
        print("\n[ERROR] JSON parsing failed:", e)
        return False

    except Exception as e:
        print("\n[ERROR] Unexpected error:", e)
        return False

@app.post("/generate-courses")
async def generate_courses(topics: str):
    if(generate_inputs_csv(topics)):
        csv_output_dir = "inputs"
        csv_filename = "inputs_generated.csv"
        filepath = os.path.join(csv_output_dir, csv_filename)

        df = pd.read_csv(filepath)

        output_dir = "poc"
        os.makedirs(courses_output_dir, exist_ok=True)

        all_courses = []

        countTotalFileGenerated = 0
        countFileGenerated = 0
        countFileBug = 0
        
        for _, row in df.iterrows():
            countTotalFileGenerated = countTotalFileGenerated + 1

        for _, row in df.iterrows():
            prompt = f"""
    [SYSTEM] You are an API that returns only valid JSON. Generate a course about the user inputs.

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
            print("starting generate files")
            response = llama(prompt)
            
            if(not response) : 
                countFileBug = countFileBug +1
                print(f'File generated {countFileGenerated} / {countTotalFileGenerated}')
                print(f'File CORRUPTED {countFileBug} / {countTotalFileGenerated}')
                continue
            else : 
                countFileGenerated = countFileGenerated + 1
                print(f'File generated {countFileGenerated} / {countTotalFileGenerated}')
                print(f'File CORRUPTED {countFileBug} / {countTotalFileGenerated}')
            
            all_courses.append(response)
            
            

            filename = f"{row['Input_Course_Title'].strip().replace(' ', '_')}.json"
            filepath = os.path.join(courses_output_dir, filename)
            with open(filepath, "w", encoding="utf-8") as f:
                json.dump(response, f, indent=2, ensure_ascii=False)

        return {"message": f"{len(all_courses)} course(s) generated", "folder": output_dir}

@app.post("/test-prompt")
async def generate_result(prompt: str):
    clean_prompt = f"""
    [SYSTEM]
    Return your response in an object like response : your_response

    [USER]
    {prompt}

    [OUTPUT]
    Only return the JSON object:
    """
    response = llama_test_prompting(clean_prompt)
    print(response)
    return {"response from LLaMA": response}
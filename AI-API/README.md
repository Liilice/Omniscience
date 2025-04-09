# AI - API
Follow the processus step by step to install and use locally the AI - API courses generator.

## AI

### Requirements:
 - macOS/Linux/WSL

 - cmake, make, git

 - Python ≥ 3.8 (for Python usage)

 ### Clone and Build
 ```bash
git clone https://github.com/ggerganov/llama.cpp.git
cd llama.cpp
 ```

 ```bash
mkdir build
cd build
 ```

 ```bash
cmake ..
cd build
cmake --build . --config Release
 ```
 
### LLaMA CLI 
```bash
./bin/llama-cli
```

### Install Model for API
https://huggingface.co/TheBloke/Llama-2-7B-Chat-GGUF/blob/main/llama-2-7b-chat.Q8_0.gguf

Move it into llama.cpp/models
```bash
mv ~/Downloads/llama-2-7b-chat.Q8_0.gguf ../models
```

## API
### Environnement:
Create a virtual environment
```bash
python3 -m venv venv
source venv/bin/activate
```
### Install 

```bash
pip install -r requirements.txt
```

### Start local server
```bash
uvicorn main:app --reload 
```

### Use routes

http://127.0.0.1:8000/docs
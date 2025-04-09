# AI - model LLaMA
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

# Python
### Install 

```bash
pip install fastapi uvicorn
pip install python-multipart
```

### Start local server
```bash
uvicorn main:app --reload 
```

### Use routes

http://127.0.0.1:8000/docs
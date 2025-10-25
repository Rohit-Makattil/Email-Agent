# main.py
import os
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .model_runner import generate_code_from_prompt, parse_files_from_model_text
from .utils import make_zip_from_files

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://localhost:3000","*"],
    allow_methods=["*"], allow_headers=["*"],
)

class PromptIn(BaseModel):
    prompt: str

@app.post("/generate")
async def generate(payload: PromptIn):
    prompt = payload.prompt
    model_text = generate_code_from_prompt(prompt)
    files = parse_files_from_model_text(model_text)
    # If any file empty, try to salvage simple wrapper
    if not files.get("index.html"):
        # create very simple HTML if nothing returned
        files["index.html"] = "<!doctype html><html><head><meta charset='utf-8'><title>Generated</title></head><body><h1>No HTML returned</h1></body></html>"
    return {"files": files, "raw": model_text}

@app.post("/download-zip")
async def download_zip(payload: PromptIn):
    prompt = payload.prompt
    model_text = generate_code_from_prompt(prompt)
    files = parse_files_from_model_text(model_text)
    zip_buf = make_zip_from_files(files)
    return Response(content=zip_buf.getvalue(), media_type="application/zip", headers={
        "Content-Disposition":"attachment; filename=generated_site.zip"
    })

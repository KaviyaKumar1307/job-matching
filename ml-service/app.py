from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from resume_parser import extract_text_from_pdf
from skill_extractor import extract_skills
from job_matcher import match_jobs


app = FastAPI(
    title="AI Job Matching & Resume Intelligence API",
    version="1.0.0"
)


# ------------------------------------------------
# CORS
# ------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------------------------------
# Home
# ------------------------------------------------

@app.get("/")
def home():

    return {
        "message": "AI Job Matching ML Service is running"
    }


# ------------------------------------------------
# Resume Analysis
# ------------------------------------------------

@app.post("/analyze-resume")
async def analyze_resume(
    file: UploadFile = File(...)
):

    if not file.filename.lower().endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported"
        )

    try:

        file_bytes = await file.read()

        resume_text = extract_text_from_pdf(
            file_bytes
        )

        if not resume_text:

            raise HTTPException(
                status_code=400,
                detail="Could not extract text from resume"
            )

        skills = extract_skills(
            resume_text
        )

        jobs = match_jobs(
            resume_text,
            skills
        )

        return {

            "success": True,

            "resume": {
                "filename": file.filename,
                "text_length": len(resume_text),
                "skills": skills,
                "skill_count": len(skills)
            },

            "top_jobs": jobs[:5],

            "all_jobs": jobs

        }

    except HTTPException:
        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
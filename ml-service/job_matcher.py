import pandas as pd
from pathlib import Path

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


BASE_DIR = Path(__file__).resolve().parent
JOBS_FILE = BASE_DIR / "data" / "jobs.csv"


def load_jobs():

    return pd.read_csv(JOBS_FILE)


def calculate_similarity(resume_text, job_description):

    documents = [
        resume_text,
        job_description
    ]

    vectorizer = TfidfVectorizer(
        stop_words="english"
    )

    vectors = vectorizer.fit_transform(documents)

    similarity = cosine_similarity(
        vectors[0:1],
        vectors[1:2]
    )[0][0]

    return round(float(similarity) * 100, 2)


def match_jobs(resume_text, resume_skills):

    jobs = load_jobs()

    results = []

    for _, job in jobs.iterrows():

        score = calculate_similarity(
            resume_text,
            job["description"]
        )

        required_skills = [
            skill.strip()
            for skill in str(job["skills"]).split("|")
        ]

        matched_skills = [
            skill
            for skill in required_skills
            if skill.lower() in [
                s.lower()
                for s in resume_skills
            ]
        ]

        missing_skills = [
            skill
            for skill in required_skills
            if skill.lower() not in [
                s.lower()
                for s in resume_skills
            ]
        ]

        results.append({
            "title": job["title"],
            "company": job["company"],
            "location": job["location"],
            "match_score": score,
            "matched_skills": matched_skills,
            "missing_skills": missing_skills
        })

    results.sort(
        key=lambda x: x["match_score"],
        reverse=True
    )

    return results
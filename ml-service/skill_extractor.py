import json
import re
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
SKILLS_FILE = BASE_DIR / "data" / "skills.json"


def load_skills():
    with open(SKILLS_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    skills = []

    for category_skills in data.values():
        skills.extend(category_skills)

    return skills


def normalize_text(text):
    text = text.lower()
    text = re.sub(r"\s+", " ", text)

    return text


def extract_skills(text):
    """
    Find known technical skills inside resume text.
    """

    normalized_text = normalize_text(text)

    all_skills = load_skills()

    found_skills = []

    for skill in all_skills:

        skill_lower = skill.lower()

        pattern = r"(?<!\w)" + re.escape(skill_lower) + r"(?!\w)"

        if re.search(pattern, normalized_text):
            found_skills.append(skill)

    return sorted(set(found_skills))

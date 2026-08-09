def calculate_skill_gap(resume_skills, required_skills):

    resume_skills_lower = {
        skill.lower()
        for skill in resume_skills
    }

    required_skills_lower = {
        skill.lower()
        for skill in required_skills
    }

    matched = [
        skill
        for skill in required_skills
        if skill.lower() in resume_skills_lower
    ]

    missing = [
        skill
        for skill in required_skills
        if skill.lower() not in resume_skills_lower
    ]

    if required_skills:

        match_percentage = round(
            len(matched) / len(required_skills) * 100,
            2
        )

    else:

        match_percentage = 0

    return {
        "matched_skills": matched,
        "missing_skills": missing,
        "match_percentage": match_percentage
    }
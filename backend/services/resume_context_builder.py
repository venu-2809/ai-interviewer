import re

class ResumeContextBuilder:
    SECTION_MAP = {
        "skills": ["technical skills","skills","key skills","core competencies"],
        "projects": ["projects","academic projects","personal projects"],
        "experience": ["experience","work experience","professional experience","internship","internships"],
        "education": ["education","qualification","academic qualification"],
        "certifications": ["certifications","certificates"]
    }
    @staticmethod
    def build_context(text: str):
        if not text:
            return ""
        lines = [line.strip() for line in text.splitlines()]
        sections = {"skills": [],"projects": [],"experience": [],"education": [],"certifications": []}
        current_section = None
        for line in lines:
            if not line:
                continue
            lower = line.lower()

            if "@" in lower:
                continue

            if "linkedin" in lower:
                continue

            if "github" in lower:
                continue

            if re.search(r"\+?\d[\d\s\-]{8,}", line):
                continue

            found = False

            for section, aliases in ResumeContextBuilder.SECTION_MAP.items():

                if any(alias == lower for alias in aliases):
                    current_section = section
                    found = True
                    break
            if found:
                continue
            if lower in ["summary","objective","career objective","profile","hobbies","interests","declaration","references","achievements","personal details"]:
                current_section = None
                continue
            if current_section == "skills":
                if lower in ["languages","database","databases","tools","concepts","frameworks","technologies","web development"]:
                    continue
                for skill in line.split(","):
                    skill = skill.strip("• ").strip()
                    if skill:
                        sections["skills"].append(skill)
            elif current_section == "projects":
                sections["projects"].append(line.strip("• "))
            elif current_section == "experience":
                sections["experience"].append(line.strip("• "))
            elif current_section == "certifications":
                sections["certifications"].append(line.strip("• "))
            elif current_section == "education":
                if ("b.tech" in lower or "b.e" in lower or "computer science" in lower or "information technology" in lower or "m.tech" in lower or "mca" in lower):
                    sections["education"].append(line)
        for key in sections:
            sections[key] = list(dict.fromkeys(sections[key]))
        context = []
        if sections["skills"]:
            context.append("SKILLS")
            context.extend(f"- {skill}" for skill in sections["skills"])
            context.append("")
        if sections["projects"]:
            context.append("PROJECTS")
            context.extend(f"- {item}" for item in sections["projects"])
            context.append("")
        if sections["experience"]:
            context.append("EXPERIENCE")
            context.extend(f"- {item}" for item in sections["experience"])
            context.append("")
        if sections["education"]:
            context.append("EDUCATION")
            context.append(f"- {sections['education'][0]}")
            context.append("")
        if sections["certifications"]:
            context.append("CERTIFICATIONS")
            context.extend(f"- {item}" for item in sections["certifications"])
        return "\n".join(context).strip()
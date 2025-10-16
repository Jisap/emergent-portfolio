from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from models.portfolio import (
    Portfolio, PersonalInfo, Experience, Skills, Achievement,
    CaseStudy, Testimonial, Education
)
from datetime import datetime
from typing import List
import os
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]
portfolio_collection = db.portfolio


@router.get("/portfolio")
async def get_portfolio():
    """Get complete portfolio data"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    # Remove MongoDB _id for cleaner response
    portfolio.pop('_id', None)
    return portfolio


@router.get("/profile")
async def get_profile():
    """Get personal information"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('personalInfo', {})


@router.put("/profile")
async def update_profile(personal_info: PersonalInfo):
    """Update personal information"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$set": {
                "personalInfo": personal_info.dict(),
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found or no changes made")
    
    return personal_info


@router.get("/experience")
async def get_experience():
    """Get all experience entries"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('experience', [])


@router.post("/experience")
async def create_experience(experience: Experience):
    """Add new experience entry"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$push": {"experience": experience.dict()},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return experience


@router.put("/experience/{experience_id}")
async def update_experience(experience_id: int, experience: Experience):
    """Update existing experience entry"""
    result = await portfolio_collection.update_one(
        {"experience.id": experience_id},
        {
            "$set": {
                "experience.$": experience.dict(),
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Experience not found")
    
    return experience


@router.delete("/experience/{experience_id}")
async def delete_experience(experience_id: int):
    """Delete experience entry"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$pull": {"experience": {"id": experience_id}},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Experience not found")
    
    return {"message": "Experience deleted successfully"}


@router.get("/skills")
async def get_skills():
    """Get all skills"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('skills', {})


@router.put("/skills")
async def update_skills(skills: Skills):
    """Update skills"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$set": {
                "skills": skills.dict(),
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return skills


@router.get("/achievements")
async def get_achievements():
    """Get all achievements"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('achievements', [])


@router.put("/achievements")
async def update_achievements(achievements: List[Achievement]):
    """Update achievements"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$set": {
                "achievements": [a.dict() for a in achievements],
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return achievements


@router.get("/case-studies")
async def get_case_studies():
    """Get all case studies"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('caseStudies', [])


@router.post("/case-studies")
async def create_case_study(case_study: CaseStudy):
    """Add new case study"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$push": {"caseStudies": case_study.dict()},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return case_study


@router.put("/case-studies/{case_study_id}")
async def update_case_study(case_study_id: int, case_study: CaseStudy):
    """Update existing case study"""
    result = await portfolio_collection.update_one(
        {"caseStudies.id": case_study_id},
        {
            "$set": {
                "caseStudies.$": case_study.dict(),
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    return case_study


@router.delete("/case-studies/{case_study_id}")
async def delete_case_study(case_study_id: int):
    """Delete case study"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$pull": {"caseStudies": {"id": case_study_id}},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    return {"message": "Case study deleted successfully"}


@router.get("/testimonials")
async def get_testimonials():
    """Get all testimonials"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio.get('testimonials', [])


@router.post("/testimonials")
async def create_testimonial(testimonial: Testimonial):
    """Add new testimonial"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$push": {"testimonials": testimonial.dict()},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return testimonial


@router.delete("/testimonials/{testimonial_id}")
async def delete_testimonial(testimonial_id: int):
    """Delete testimonial"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$pull": {"testimonials": {"id": testimonial_id}},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    
    return {"message": "Testimonial deleted successfully"}


@router.get("/education")
async def get_education():
    """Get education and certifications"""
    portfolio = await portfolio_collection.find_one()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return {
        "education": portfolio.get('education', []),
        "certifications": portfolio.get('certifications', [])
    }


@router.put("/education")
async def update_education(data: dict):
    """Update education and certifications"""
    result = await portfolio_collection.update_one(
        {},
        {
            "$set": {
                "education": data.get('education', []),
                "certifications": data.get('certifications', []),
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    return data
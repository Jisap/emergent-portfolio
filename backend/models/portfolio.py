from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime


class PersonalInfo(BaseModel):
    name: str
    title: str
    location: str
    email: EmailStr
    phone: str
    linkedin: str
    photo: str
    summary: str


class Experience(BaseModel):
    id: int
    company: str
    position: str
    period: str
    location: str
    description: str
    achievements: List[str]
    technologies: List[str]


class TechnicalSkill(BaseModel):
    name: str
    level: int = Field(ge=0, le=100)


class SoftSkill(BaseModel):
    name: str
    level: int = Field(ge=0, le=100)


class Language(BaseModel):
    name: str
    level: str


class Skills(BaseModel):
    technical: List[TechnicalSkill]
    soft: List[SoftSkill]
    languages: List[Language]


class Achievement(BaseModel):
    id: int
    title: str
    metric: str
    description: str
    icon: str


class CaseStudy(BaseModel):
    id: int
    title: str
    client: str
    challenge: str
    solution: str
    result: str
    image: str


class Testimonial(BaseModel):
    id: int
    name: str
    position: str
    company: str
    content: str
    rating: int = Field(ge=1, le=5)
    avatar: str


class Education(BaseModel):
    id: int
    degree: str
    institution: str
    period: str
    description: str


class Portfolio(BaseModel):
    personalInfo: PersonalInfo
    experience: List[Experience]
    skills: Skills
    achievements: List[Achievement]
    caseStudies: List[CaseStudy]
    testimonials: List[Testimonial]
    education: List[Education]
    certifications: List[str]
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


class ContactMessageDB(ContactMessage):
    created_at: datetime
    read: bool = False
from pydantic import BaseModel
from typing import List, Optional


class ItemCreate(BaseModel):
    name: str
    email: str
    phone: str
    age: int
    gender: str
    skills: List[str]
    bio: str
    is_active: bool


class ItemUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    skills: Optional[List[str]] = None
    bio: Optional[str] = None
    is_active: Optional[bool] = None


class ItemResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    age: int
    gender: str
    skills: List[str]
    bio: str
    is_active: bool

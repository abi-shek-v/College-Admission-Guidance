"""
Main FastAPI application for AI College Admission Guidance
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import logging
from typing import Optional, List
from dotenv import load_dotenv

from app.agents.coordinator import CoordinatorAgent
from app.rag.retriever import RAGRetriever

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="AI College Admission Guidance",
    description="Multi-agent system for college admission guidance with RAG",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agents and RAG
coordinator = CoordinatorAgent()
rag_retriever = RAGRetriever()


# Request/Response Models
class StudentProfile(BaseModel):
    name: str
    gpa: float
    sat_score: Optional[int] = None
    act_score: Optional[int] = None
    extracurriculars: List[str] = Field(default_factory=list)
    interests: List[str] = Field(default_factory=list)
    preferences: Optional[str] = None


class GuidanceRequest(BaseModel):
    student_profile: StudentProfile
    query: str


class GuidanceResponse(BaseModel):
    response: str
    recommendations: List[str]
    sources: List[str]


class EssayGuidanceRequest(BaseModel):
    profile: StudentProfile
    essay_topic: str


class FinancialAidRequest(BaseModel):
    profile: StudentProfile


class TimelineRequest(BaseModel):
    profile: StudentProfile


# Routes
@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AI College Admission Guidance API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}


@app.post("/guidance", response_model=GuidanceResponse)
async def get_guidance(request: GuidanceRequest) -> GuidanceResponse:
    """
    Get college admission guidance based on student profile
    
    Args:
        request: StudentProfile and query
        
    Returns:
        GuidanceResponse with recommendations and sources
    """
    try:
        logger.info(f"Processing guidance request for {request.student_profile.name}")
        
        # Get relevant documents from RAG
        documents = await rag_retriever.retrieve(
            query=request.query,
            student_profile=request.student_profile
        )
        
        # Get response from coordinator agent
        response = await coordinator.process(
            student_profile=request.student_profile,
            query=request.query,
            context=documents
        )
        
        return GuidanceResponse(
            response=response["guidance"],
            recommendations=response.get("recommendations", []),
            sources=response.get("sources", [])
        )
    except Exception as e:
        logger.error(f"Error processing guidance request: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/college-search")
async def search_colleges(profile: StudentProfile):
    """Search suitable colleges based on student profile"""
    try:
        logger.info(f"Searching colleges for {profile.name}")
        results = await coordinator.search_colleges(profile)
        return {"colleges": results}
    except Exception as e:
        logger.error(f"Error searching colleges: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/essay-guidance")
async def get_essay_guidance(request: EssayGuidanceRequest):
    """Get guidance on college essay writing"""
    try:
        logger.info(f"Providing essay guidance for {request.profile.name}")
        guidance = await coordinator.get_essay_guidance(request.profile, request.essay_topic)
        return {"guidance": guidance}
    except Exception as e:
        logger.error(f"Error providing essay guidance: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/financial-aid-info")
async def get_financial_aid_info(request: FinancialAidRequest):
    """Get financial aid information"""
    try:
        logger.info(f"Providing financial aid info for {request.profile.name}")
        info = await coordinator.get_financial_aid_info(request.profile)
        return {"financial_aid_info": info}
    except Exception as e:
        logger.error(f"Error providing financial aid info: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/application-timeline")
async def get_application_timeline(request: TimelineRequest):
    """Get personalized application timeline"""
    try:
        logger.info(f"Generating application timeline for {request.profile.name}")
        timeline = await coordinator.generate_timeline(request.profile)
        return {"timeline": timeline}
    except Exception as e:
        logger.error(f"Error generating timeline: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

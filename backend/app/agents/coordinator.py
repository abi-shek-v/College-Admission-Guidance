"""
Coordinator Agent - Orchestrates multiple specialized agents
"""
import logging
from typing import Dict, List, Any
from app.agents.college_searcher import CollegeSearcherAgent
from app.agents.essay_advisor import EssayAdvisorAgent
from app.agents.financial_advisor import FinancialAdvisorAgent
from app.agents.timeline_manager import TimelineManagerAgent

logger = logging.getLogger(__name__)


class CoordinatorAgent:
    """Main coordinator that manages specialized agents"""
    
    def __init__(self):
        self.college_searcher = CollegeSearcherAgent()
        self.essay_advisor = EssayAdvisorAgent()
        self.financial_advisor = FinancialAdvisorAgent()
        self.timeline_manager = TimelineManagerAgent()
    
    async def process(
        self,
        student_profile: Any,
        query: str,
        context: List[str]
    ) -> Dict[str, Any]:
        """Process a general guidance request"""
        logger.info(f"Processing query: {query}")
        
        # Route to appropriate agent based on query content
        if any(keyword in query.lower() for keyword in ["college", "university", "school"]):
            guidance = await self.college_searcher.advise(student_profile, query, context)
        elif any(keyword in query.lower() for keyword in ["essay", "writing", "personal statement"]):
            guidance = await self.essay_advisor.advise(student_profile, query, context)
        elif any(keyword in query.lower() for keyword in ["financial", "aid", "scholarship", "funding"]):
            guidance = await self.financial_advisor.advise(student_profile, query, context)
        elif any(keyword in query.lower() for keyword in ["timeline", "deadline", "schedule"]):
            guidance = await self.timeline_manager.advise(student_profile, query, context)
        else:
            # General guidance
            guidance = {
                "guidance": f"Guidance for query: {query}",
                "recommendations": [],
                "sources": context[:3] if context else []
            }
        
        return guidance
    
    async def search_colleges(self, student_profile: Any) -> List[Dict]:
        """Search suitable colleges"""
        return await self.college_searcher.search(student_profile)
    
    async def get_essay_guidance(self, student_profile: Any, topic: str) -> Dict:
        """Get essay writing guidance"""
        return await self.essay_advisor.get_guidance(student_profile, topic)
    
    async def get_financial_aid_info(self, student_profile: Any) -> Dict:
        """Get financial aid information"""
        return await self.financial_advisor.get_aid_info(student_profile)
    
    async def generate_timeline(self, student_profile: Any) -> List[Dict]:
        """Generate application timeline"""
        return await self.timeline_manager.generate_timeline(student_profile)

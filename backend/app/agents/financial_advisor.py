"""
Financial Advisor Agent - Provides financial aid guidance
"""
import logging
from typing import Dict, List, Any

logger = logging.getLogger(__name__)


class FinancialAdvisorAgent:
    """Agent specialized in financial aid"""
    
    async def advise(
        self,
        student_profile: Any,
        query: str,
        context: List[str]
    ) -> Dict[str, Any]:
        """Provide financial aid advice"""
        logger.info("Financial Advisor Agent processing")
        
        recommendations = [
            "Complete the FAFSA as early as possible",
            "Look for scholarships matching your profile",
            "Consider federal loans and grants",
            "Explore work-study programs",
            "Ask colleges about merit scholarships"
        ]
        
        return {
            "guidance": "Understanding financial aid options is crucial. Start with the FAFSA and explore all available opportunities.",
            "recommendations": recommendations,
            "sources": context[:3] if context else []
        }
    
    async def get_aid_info(self, student_profile: Any) -> Dict:
        """Get personalized financial aid information"""
        return {
            "fafsa_deadline": "June 30, 2024",
            "aid_types": [
                {"type": "Federal Grants", "amount": "Up to $7,395"},
                {"type": "Federal Loans", "amount": "Up to $31,000"},
                {"type": "Work-Study", "amount": "Varies"},
                {"type": "Scholarships", "amount": "Varies"}
            ],
            "estimated_college_cost": "$50,000 - $80,000",
            "tips": [
                "File taxes early to complete FAFSA",
                "Keep track of scholarship deadlines",
                "Consider state vs private colleges",
                "Understand loan repayment terms"
            ]
        }

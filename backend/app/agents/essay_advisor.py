"""
Essay Advisor Agent - Provides guidance on college essays
"""
import logging
from typing import Dict, List, Any

logger = logging.getLogger(__name__)


class EssayAdvisorAgent:
    """Agent specialized in essay guidance"""
    
    async def advise(
        self,
        student_profile: Any,
        query: str,
        context: List[str]
    ) -> Dict[str, Any]:
        """Provide essay writing guidance"""
        logger.info("Essay Advisor Agent processing")
        
        recommendations = [
            "Show your authentic self, not what you think colleges want to see",
            "Tell a story that reveals something meaningful about you",
            "Use specific examples and details",
            "Proofread carefully and avoid clichés"
        ]
        
        return {
            "guidance": "Your essay is your opportunity to tell your story. Focus on authenticity and meaningful experiences.",
            "recommendations": recommendations,
            "sources": context[:3] if context else []
        }
    
    async def get_guidance(self, student_profile: Any, topic: str) -> Dict:
        """Get essay guidance for specific topic"""
        return {
            "topic": topic,
            "tips": [
                "Brainstorm personal experiences related to the topic",
                "Create an outline before writing",
                "Write multiple drafts",
                "Get feedback from teachers and mentors",
                "Edit and refine"
            ],
            "common_mistakes": [
                "Being too generic",
                "Telling instead of showing",
                "Poor grammar and spelling",
                "Not following prompt instructions"
            ]
        }

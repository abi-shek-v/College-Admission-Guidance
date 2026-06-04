# AI College Admission Guidance Application

A comprehensive full-stack application for AI-powered college admission guidance using multi-agent architecture, LangChain, and RAG (Retrieval-Augmented Generation).

## Features

- **Multi-Agent System**: Specialized agents for different aspects of college admissions
  - College Searcher Agent: Find suitable colleges
  - Essay Advisor Agent: Get guidance on college essays
  - Financial Advisor Agent: Learn about financial aid
  - Timeline Manager Agent: Personalized application timelines

- **RAG Integration**: Retrieval-Augmented Generation using ChromaDB for context-aware responses

- **AI-Powered Guidance**: LangChain-powered chatbot for personalized college admission guidance

- **Student Profile Management**: Track academic metrics (GPA, test scores) and interests

- **College Search**: Find colleges matching your profile and preferences

- **Financial Aid Information**: Comprehensive financial aid guidance

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   │   ├── coordinator.py
│   │   │   ├── college_searcher.py
│   │   │   ├── essay_advisor.py
│   │   │   ├── financial_advisor.py
│   │   │   └── timeline_manager.py
│   │   ├── rag/
│   │   │   └── retriever.py
│   │   ├── models/
│   │   └── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── StudentProfile.tsx
│   │   │   ├── CollegeSearch.tsx
│   │   │   └── GuidanceChat.tsx
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── store.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles/
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
└── README.md
```

## Tech Stack

### Backend
- **Framework**: FastAPI
- **LLM Integration**: LangChain
- **Vector Database**: ChromaDB
- **Database**: SQLite
- **Language**: Python 3.8+

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Routing**: React Router v6
- **State Management**: Zustand
- **Build Tool**: Vite
- **HTTP Client**: Axios

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file from the example:
```bash
cp .env.example .env
```

5. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_api_key_here
```

6. Run the FastAPI server:
```bash
python -m uvicorn app.main:app --reload
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Update the API URL if needed (default: `/api` via Vite proxy)

5. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Usage

1. **Access the Application**: Open http://localhost:3000 in your browser

2. **Create Student Profile**: Fill in your GPA, test scores, and interests

3. **Search for Colleges**: Get personalized college recommendations

4. **Chat with Guidance Assistant**: Ask questions about college admissions

5. **Get Financial Aid Info**: Learn about scholarships and financial aid

6. **View Application Timeline**: Get a personalized application schedule

## API Endpoints

### Guidance
- `POST /guidance` - Get personalized college admission guidance
- `POST /college-search` - Search for suitable colleges
- `POST /essay-guidance` - Get college essay guidance
- `POST /financial-aid-info` - Get financial aid information
- `POST /application-timeline` - Get personalized application timeline

### Health
- `GET /` - Root endpoint
- `GET /health` - Health check

## Configuration

### Environment Variables

**Backend (.env)**
```
OPENAI_API_KEY=your_openai_api_key
DATABASE_URL=sqlite:///./college_guidance.db
ENVIRONMENT=development
```

**Frontend (.env)**
```
VITE_API_URL=/api
```

## Development

### Running Both Frontend and Backend

Terminal 1 - Backend:
```bash
cd backend
python -m uvicorn app.main:app --reload
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Building for Production

**Backend:**
```bash
# Backend is ready to deploy as-is
```

**Frontend:**
```bash
npm run build
```

The built files will be in `frontend/dist/`

## Future Enhancements

- [ ] Integration with real college databases
- [ ] Advanced LangChain agent orchestration
- [ ] More sophisticated RAG with multiple document types
- [ ] User authentication and profiles persistence
- [ ] Real-time collaboration features
- [ ] Interview preparation guidance
- [ ] Resume building assistance
- [ ] Mobile app

## Contributing

Feel free to fork this project and submit pull requests with improvements.

## License

MIT License

## Support

For issues or questions, please open an issue on the repository.

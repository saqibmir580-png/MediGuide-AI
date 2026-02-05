from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.llm_service import get_chat_chain
from app.services.vector_store import get_vector_store

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/message")
async def chat(request: ChatRequest):
    try:
        question = request.message
        
        # 1. Retrieve Context
        vector_store = get_vector_store()
        retriever = vector_store.as_retriever(search_kwargs={"k": 3})
        docs = retriever.invoke(question)
        context = "\n\n".join([doc.page_content for doc in docs])
        
        if not context:
            context = "No specific context found in the uploaded documents."
            
        # 2. Generate Answer
        chain = get_chat_chain()
        response = chain.invoke({"context": context, "question": question})
        
        return {"response": response}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")

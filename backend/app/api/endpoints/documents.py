from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.services.ocr_service import extract_text_from_file
from app.services.vector_store import get_vector_store
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

router = APIRouter()

@router.post("/upload")
async def upload_report(file: UploadFile = File(...)):
    if not file:
        raise HTTPException(status_code=400, detail="No file uploaded")
    
    try:
        content = await file.read()
        filename = file.filename
        
        # 1. Extract Text
        text = extract_text_from_file(content, filename)
        
        if not text or len(text.strip()) == 0:
             raise HTTPException(status_code=400, detail="Could not extract text from file")

        # 2. Split Text
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
        chunks = text_splitter.split_text(text)
        
        documents = [Document(page_content=chunk, metadata={"source": filename}) for chunk in chunks]
        
        # 3. Store in Vector DB
        vector_store = get_vector_store()
        vector_store.add_documents(documents)
        
        return {"filename": filename, "status": "processed", "chunks": len(chunks)}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")

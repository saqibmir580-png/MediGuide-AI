from langchain_community.vectorstores import PGVector
from langchain_openai import OpenAIEmbeddings
from app.core.config import settings

def get_vector_store():
    # Use standard OpenAI Embeddings or configured for OpenRouter
    # Note: OpenRouter might not support all embedding endpoints perfectly with this class
    # If not, one might need to use a specific base URL or a different class.
    # For now, we assume a compatible endpoint or standard OpenAI.
    
    embeddings = OpenAIEmbeddings(
        model="text-embedding-3-small",
        openai_api_key=settings.OPENROUTER_API_KEY, 
        base_url="https://openrouter.ai/api/v1" 
    )
    
    # Connection string to PGVector
    # PGVector needs the driver to be specified, usually postgresql+psycopg2://...
    connection_string = str(settings.DATABASE_URL).replace("postgresql://", "postgresql+psycopg2://")
    
    vector_store = PGVector(
        collection_name="mediguide_docs",
        connection_string=connection_string,
        embedding_function=embeddings,
    )
    return vector_store

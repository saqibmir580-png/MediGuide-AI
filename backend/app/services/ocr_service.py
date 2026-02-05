import io
from PIL import Image
import pytesseract
from pypdf import PdfReader

# Assuming Tesseract is in the PATH or configured
# pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

def extract_text_from_file(file_content: bytes, filename: str) -> str:
    if filename.lower().endswith(".pdf"):
        return _extract_from_pdf(file_content)
    elif filename.lower().endswith((".png", ".jpg", ".jpeg", ".tiff", ".bmp")):
        return _extract_from_image(file_content)
    else:
        # Try to read as text
        try:
            return file_content.decode("utf-8")
        except UnicodeDecodeError:
            return "Unsupported file format."

def _extract_from_pdf(file_content: bytes) -> str:
    try:
        reader = PdfReader(io.BytesIO(file_content))
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        return f"Error reading PDF: {str(e)}"

def _extract_from_image(file_content: bytes) -> str:
    try:
        image = Image.open(io.BytesIO(file_content))
        text = pytesseract.image_to_string(image)
        return text
    except Exception as e:
        return f"Error reading Image: {str(e)}"

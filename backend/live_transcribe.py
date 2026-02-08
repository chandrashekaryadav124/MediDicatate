from fastapi import UploadFile, File
import whisper
import tempfile

model = whisper.load_model("base")

@app.get("/")
def root():
    return {"status": "MediDictate backend running"}


@app.post("/live-transcribe")
async def live_transcribe(audio: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp:
        temp.write(await audio.read())
        temp_path = temp.name

    result = model.transcribe(temp_path)

    return {
        "text": result["text"]
    }

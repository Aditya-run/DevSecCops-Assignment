let mediaRecorder;
let audioChunks = [];

chrome.runtime.onMessage.addListener(async (request, sender, sendResponse) => {

  if (request.action === "START_RECORDING") {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = e => audioChunks.push(e.data);

      mediaRecorder.onstop = async () => {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        audioChunks = [];

        const formData = new FormData();
        formData.append("audio", blob);

        const response = await fetch("http://localhost:5000/transcribe", {
          method: "POST",
          body: formData
        });

        const result = await response.json();

        chrome.runtime.sendMessage({
          transcript: result.text,
          speaker: result.speaker
        });
      };

      mediaRecorder.start();

    } catch (err) {
      console.error("Mic error:", err);
    }
  }

  if (request.action === "STOP_RECORDING") {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
  }

});
let mediaRecorder;
let audioChunks = [];

chrome.runtime.onMessage.addListener(async (request) => {

  if (request.action === "START") {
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

        alert("Transcript: " + result.text);
      };

      mediaRecorder.start();
      console.log("Recording started");

    } catch (err) {
      console.error(err);
      alert("Mic error: " + err.name);
    }
  }

  if (request.action === "STOP") {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
  }

});
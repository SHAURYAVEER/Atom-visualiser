async function init() {
    const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm");
    handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: { 
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`, 
            delegate: "GPU" 
        },
        runningMode: "VIDEO", 
        numHands: 2,
        minHandDetectionConfidence: 0.5, // Faster detection for mobile
        minHandPresenceConfidence: 0.5
    });

    // Request the FRONT camera specifically for mobile
    const constraints = { 
        video: { 
            facingMode: "user", // Front camera
            width: { ideal: 320 }, 
            height: { ideal: 240 } 
        } 
    };

    try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        document.getElementById('webcam').srcObject = stream;
        animate();
    } catch (err) {
        alert("Mobile Camera Error: " + err.name);
    }
}
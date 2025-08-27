import React, { useEffect, useRef, useState } from 'react';

const WebStream = () => {
    const videoRef = useRef(null);
    const url = `wss://dd54d8f0dd32.ngrok-free.app/ws/video_stream/`;
    const wsRef = useRef(null);
    const [detections, setDetections] = useState([]);

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch(err => console.error('Error accessing webcam:', err));

        wsRef.current = new WebSocket(url);

        wsRef.current.onopen = () => {
            console.log('WebSocket connected');
            startFrameCapture();
        };

        wsRef.current.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if (data.type === 'detections' && Array.isArray(data.detections)) {
                    setDetections(data.detections);
                }
            } catch (e) {
                console.error('Invalid JSON from server:', e);
            }
        };

        wsRef.current.onerror = (err) => console.error('WebSocket error:', err);
        wsRef.current.onclose = () => console.log('WebSocket closed');

        return () => {
            if (wsRef.current) wsRef.current.close();
            stopFrameCapture();
        };
    }, []);

    const captureIntervalRef = useRef(null);

    const startFrameCapture = () => {
        captureIntervalRef.current = setInterval(() => {
            if (videoRef.current && wsRef.current?.readyState === WebSocket.OPEN) {
                const canvas = document.createElement('canvas');
                canvas.width = videoRef.current.videoWidth;
                canvas.height = videoRef.current.videoHeight;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
                const base64Image = canvas.toDataURL('image/jpeg');
                wsRef.current.send(JSON.stringify({ image: base64Image }));
            }
        }, 500);
    };

    const stopFrameCapture = () => {
        if (captureIntervalRef.current) {
            clearInterval(captureIntervalRef.current);
        }
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h2></h2>
            <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{ width: '400px', border: '2px solid #ccc', borderRadius: '8px' }}
            />

            <div style={{ marginTop: '20px', fontSize: '16px' }}>
                {detections.length > 0 ? (
                    detections.map((det, index) => (
                        <div
                            key={index}
                            style={{
                                marginBottom: '15px',
                                border: '1px solid #555',
                                padding: '10px',
                                borderRadius: '6px'
                            }}
                        >
                            <p><strong>Class Name:</strong> {det.class_name}</p>
                            <p><strong>Confidence:</strong> {det.confidence}</p>
                            <p><strong>Authentication Status:</strong> {det.authentication_status}</p>

                            <p>
                                <strong>Glasses:</strong>{' '}
                                <span style={{ color: det.glasses ? 'green' : 'red', fontWeight: 'bold' }}>
                                    {String(det.glasses)}
                                </span>
                            </p>

                            <p><strong>Person Count:</strong> {det.person_count}</p>

                            <p>
                                <strong>Is Person:</strong>{' '}
                                <span style={{ color: det.is_person ? 'green' : 'red', fontWeight: 'bold', letterSpacing:'1px' }}>
                                    {String(det.is_person)}
                                </span>
                            </p>

                            <p>
                                <strong>Phone Detected:</strong>{' '}
                                <span style={{ color: det.phone_detected ? 'green' : 'red', fontWeight: 'bold' }}>
                                    {String(det.phone_detected)}
                                </span>
                            </p>
                        </div>

                    ))
                ) : (
                    <p>No detections yet...</p>
                )}
            </div>
        </div>
    );
};

export default WebStream;

/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import { init,detect } from "../utils/utils";
import "../../home/styles/camera.scss"

export default function FaceExpression({ onClick = () => {} }) {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const animationRef = useRef(null);
    const streamRef = useRef(null)
    const [expression, setExpression] = useState("Detecting...");
    
    useEffect(() => {
    
        init({landmarkerRef,videoRef,streamRef});
        
        return () => {
            
            if (landmarkerRef.current) {
                landmarkerRef.current.close();
            }
            if (videoRef.current?.srcObject) {
                videoRef.current.srcObject
                .getTracks()
                .forEach((track) => track.stop());
            }
        };
    
    }, []);

    async function handleClick(){
        const expression = detect({landmarkerRef,animationRef,setExpression,videoRef})
        console.log(expression)
        onClick(expression)
    }

    return (
        <div className="face-container">
            <video
                ref={videoRef}
                className="camera-video"
                playsInline
            />
            <div className="camera-overlay">
                <h2 className="mood-display-text">{expression}</h2>
                <button className="detect-btn" onClick={handleClick}>
                    Detect Expression
                </button>
            </div>
        </div>
    );
}
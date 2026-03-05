import React from 'react';
import FaceExpression from '../../expression/pages/FaceExpression'; // Adjust path as needed
import '../styles/camera.scss';

const CameraSection = ({ onDetect }) => {
    return (
        <div className="camera-section">
            <div className="camera-box">
                <FaceExpression onClick={onDetect} />
            </div>
        
        </div>
    );
};

export default CameraSection;
import React from 'react';
import '../styles/loading.scss'; 

const Loading = () => {
    return (
        <div className="loader-wrapper">
            <div className="sound-wave">
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
            <p className="loader-text">Tuning in to your vibe...</p>
        </div>
    );
};

export default Loading;
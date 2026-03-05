import React, { useContext } from 'react';
import { SongContext } from '../song.context'; 
import '../styles/playlist.scss';

const PlaylistSection = ({ currentMood }) => {
    const { playlist, setSong } = useContext(SongContext);

    if (!playlist || playlist.length === 0) {
        return (
            <div className="playlist-empty">
                <h3>Detect your mood to generate a playlist.</h3>
            </div>
        );
    }

    return (
        <div className="playlist-container">
            <div className="playlist-header">
                <h1>{currentMood} mix</h1>
                <p>Curated for your vibe  {playlist.length} Songs</p>
            </div>

            <div className="track-list">
                {playlist.map((song, index) => (
                    <div className="track-item" key={index} onClick={() => setSong(song)}>
                        <span className="track-number">{index + 1}</span>
                        <div className="track-info">
                            <span className="track-title">{song.title}</span>
                            <span className="track-artist">{song.artist}</span>
                        </div>
                        <span className="track-duration">{song.duration}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlaylistSection;
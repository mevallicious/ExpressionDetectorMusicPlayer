import React from 'react';
import { useAuth } from '../../auth/Hooks/useAuth';
import { useSong } from '../hooks/useSong';
import CameraSection from '../components/CameraSection';
import PlaylistSection from '../components/PlaylistSection';
import Player from '../components/Player';

const Home = () => {
    const { handleLogout } = useAuth();
    const { handleGetSongs, playlist, currentMood } = useSong();

    return (
        <div className="home-container">
            <header className="home-header">
                <div className="logo">Moodillicious</div>
                <button className="button" onClick={handleLogout}>Logout</button>
            </header>

            <main className="main-content">
                <div className="left-column">
                    <CameraSection 
                        onDetect={(expression) => handleGetSongs({ mood: expression })} 
                        currentMood={currentMood}/>
                </div>

                <div className="right-column">
                    <PlaylistSection 
                        songs={playlist} 
                        currentMood={currentMood} />
                </div>
            </main>

            <Player />
        </div>
    );
};

export default Home;
import { SongContext } from "../song.context";
import { getSongs } from "../services/song.api";
import { useContext, useState } from "react";

export const useSong = () => {
    const context = useContext(SongContext);
    
    const { song, setSong, playlist, setPlaylist, loading, setLoading } = context;
    const [currentMood, setCurrentMood] = useState(null);

    async function handleGetSongs({ mood }) {
        
        if (!mood || mood.toLowerCase() === "neutral") {
        console.log("Vibe is neutral. No playlist update needed.");
        return; 
    }

        setLoading(true);
        setCurrentMood(mood);
        
        try {
            const data = await getSongs({ mood });
            const songArray = Array.isArray(data.song) ? data.song : [data.song];
            setPlaylist(songArray); 
        } catch (error) {
            console.error("Moodify Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    }

    const playTrack = (track) => {
        setSong(track);
    };

    return { loading, song, playlist, currentMood, handleGetSongs, playTrack };
};
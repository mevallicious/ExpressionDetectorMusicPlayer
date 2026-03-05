import { createContext,useEffect,useState } from "react";
import { getMe } from "./services/auth.api";
import Loading from "./components/Loading";

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
    const [user, setUser] = useState(null)
    const [isHydrating, setIsHydrating] = useState(true);
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        async function hydrateUser() {
            try {
                const data = await getMe();
                setUser(data?.user || null);
            } catch (err) {
                console.log("No active session found.",err);
                setUser(null);
            } finally {
                setIsHydrating(false); 
            }
        }
        
        hydrateUser();
    }, []);

    if (isHydrating) {
        return <Loading />;
    }

    return(
        <AuthContext.Provider value ={{user,loading,setLoading,setUser}}>
            {loading && <Loading />}
            {children}
        </AuthContext.Provider>
    )
}
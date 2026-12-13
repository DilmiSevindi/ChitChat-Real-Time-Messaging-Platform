import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";
import { createContext, useContext, useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";

export type ThemeOption = "light" | "dark" | "system";
const THEME_KEY = "@app_color_scheme"

type ThemeContextType = {
  preference: ThemeOption;
  applied: "light" | "dark";
  setPreference: (themeOption: ThemeOption) => Promise<void>;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [getPreferenceState, setPrefernceState] = useState<ThemeOption>("system");
  const [isReady, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);
        if (savedTheme === "light" || savedTheme === "dark") {
          setPrefernceState(savedTheme);
          setColorScheme(savedTheme);
        } else {
          setPrefernceState("system");
          setColorScheme("system");
        }

      } catch (error) {
        console.log("Failed to load theme: " + error);

      } finally {
        setReady(true);
      }
    })();
  }, [setColorScheme]);

  const setPreference = async(themeOption:ThemeOption)=>{
    try {
      if(themeOption === "system"){
        await AsyncStorage.removeItem(THEME_KEY);
        setPrefernceState("system");
        setColorScheme("system");
      }else{
        await AsyncStorage.setItem(THEME_KEY, themeOption);
        setPrefernceState(themeOption);
        setColorScheme(themeOption);
      }
      
    } catch (error) {
      console.warn("Failed to save theme: "+ error);
    }
  };

  if (!isReady) {
    return <ActivityIndicator style={{flex:1}}/>;
  }

  return(
    <ThemeContext.Provider value={{
      preference:getPreferenceState,
      applied:colorScheme ?? 'light',
      setPreference,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(){
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    throw new Error("UseTheme must be used inside ThemeProvider");
  }
  return ctx;
}
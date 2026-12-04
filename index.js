import { registerRootComponent } from "expo";
import { useEffect, useState } from "react";
import HabitsScreen from "./src/screens/HabitsScreen";
import LoginScreen from "./src/screens/LoginScreen";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Notice there are no parentheses after auth here:
    const subscriber = auth.onAuthStateChanged(setUser);
    return subscriber;
  }, []);

  if (!user) {
    return <LoginScreen onLogin={() => {}} />;
  }

  return <HabitsScreen />;
}

registerRootComponent(App);

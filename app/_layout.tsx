import { DatabaseProvider } from "@/contexts/DatabaseContext";
import { Stack } from "expo-router";


export default function RootLayout() {
  return (
    <DatabaseProvider>
      <Stack screenOptions={{
          headerStyle: {
            backgroundColor: "#ffffff",  
          },
          headerShadowVisible: false,
          headerTintColor: "#008B8B",      
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}>    
        <Stack.Screen  name="index" options={{ headerShown: false}} />
        <Stack.Screen name="marker/[id]" options={{ title: "Информация о маркере" }} />
      </Stack>
    </DatabaseProvider>  
    
  );
}
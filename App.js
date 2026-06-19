import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { store } from "@/store";
import { Login, Details, DoctorList, CategoryList, ErrorScreen } from "@/screens";
import { TabView } from "@/screens/TabView";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import color from "@/constant/color";

const Stack = createNativeStackNavigator();

const Navigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: color.primaryLight }}>
        <ActivityIndicator size="large" color={color.primaryColor} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="TabView" component={TabView} />
          <Stack.Screen name="CategoryList" component={CategoryList} />
          <Stack.Screen name="Details" component={Details} />
          <Stack.Screen name="DoctorList" component={DoctorList} />
        </>
      ) : (
        <Stack.Screen name="Login" component={Login} />
      )}
      <Stack.Screen name="Error" component={ErrorScreen} />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <ErrorBoundary>
          <AuthProvider>
            <NavigationContainer>
              <Navigator />
            </NavigationContainer>
          </AuthProvider>
        </ErrorBoundary>
      </Provider>
    </SafeAreaProvider>
  );
}
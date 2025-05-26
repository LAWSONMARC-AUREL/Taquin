import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Taquin from "./component/Taquin";
import Scores from "./component/Scores";
import About from "./component/About";
import Title from "./component/Title";

function Informations() {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator id="tab">
      <Tab.Screen name="Scores" component={Scores} />
      <Tab.Screen name="About" component={About} />
    </Tab.Navigator>
  );
}

export default function App() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil" id="stack">
        <Stack.Screen
          name="Accueil"
          component={Taquin}
          options={({ navigation }) => ({
            header: () => (
              <Title onPressLogo={() => navigation.navigate("Informations")} />
            ),
          })}
        />
        <Stack.Screen
          name="Informations"
          component={Informations}
          options={{ headerShown: true }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

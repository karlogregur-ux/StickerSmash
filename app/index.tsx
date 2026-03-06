import { Button } from "@react-navigation/elements";
import { Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0)
  return (
    <View>
      <Text>{count}</Text>
      <Button tittle= "POVECAJ" onPressIn={()}} => setCount (count +1)}<>/Button</>
    </View>
  );
}

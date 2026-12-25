import { router } from "expo-router";
import { FlatList, Pressable, Text, useWindowDimensions, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";

type NewsItem = {
  id: string;
  title: string;
};

type BreakingNewsProps = {
  data: NewsItem[];
  label: string;
};

export default function BreakingNews({ data, label }: BreakingNewsProps) {
  const handleClick = (id: string) => {
    router.navigate({ pathname: "/newsDetails", params: { id } });
  };

  const { width } = useWindowDimensions()

  return (

    <View>
        <Carousel
            data={data}
            style={{ width, height: 200 }}
            renderItem={({ item }) => (
                <Pressable
                style={{ flex: 1, justifyContent: "center", padding: 16 }}
                onPress={() =>
                    router.navigate({ pathname: "/newsDetails", params: { id: item.id } })
                }
                >
                <Text>{item.title}</Text>
                </Pressable>
            )}
            />                    
    </View>
  );
}
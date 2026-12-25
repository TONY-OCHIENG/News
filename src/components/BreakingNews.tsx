import { router } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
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

  return (
    <View>
          
    </View>
  );
}
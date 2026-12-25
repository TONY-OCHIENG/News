import { router } from "expo-router";
import { Text, useWindowDimensions, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";
import BreakingNewsCard, { Article } from "./BreakingNewsCard";

type BreakingNewsProps = {
  data: Article[];
  label: string;
};

export default function BreakingNews({ data, label }: BreakingNewsProps) {
  const { width } = useWindowDimensions();
  const SIDE_PADDING = 24;
  const GAP = 12; // space between cards
  const offset = width * 0.15 + SIDE_PADDING * 1.7 - GAP;

  const handleClick = (article: Article) => {
    router.navigate({ pathname: "/newsDetails", params: { url: article.url } });
  };

  return (
    <View>
      <Text className="mb-3 px-4 text-xl font-bold">{label}</Text>
      <Carousel
        data={data}
        style={{ width, height: 208 }}
        loop
        layout={{ type: "parallax", offset, scale: 0.9, adjacentScale: 0.8 }}
        renderItem={({ item }) => (
          <View className="flex-1 px-4">
            <BreakingNewsCard item={item} handleClick={handleClick} />
          </View>
        )}
      />
    </View>
  );
}
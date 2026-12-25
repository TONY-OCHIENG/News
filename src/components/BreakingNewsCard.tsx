import { Image, Text, TouchableWithoutFeedback, View } from "react-native";

export type Article = {
  url: string;
  title: string;
  urlToImage: string | null;
};

type BreakingNewsCardProps = {
  item: Article;
  handleClick: (item: Article) => void;
};

export default function BreakingNewsCard({ item, handleClick }: BreakingNewsCardProps) {
  return (
    <TouchableWithoutFeedback onPress={() => handleClick(item)}>
      <View className="relative h-52 w-full overflow-hidden rounded-2xl bg-gray-300">
        <Image
          source={item.urlToImage ? { uri: item.urlToImage } : undefined}
          className="h-full w-full"
          resizeMode="cover"
        />
        <View className="absolute bottom-0 left-0 right-0 bg-black/50 p-3">
          <Text className="font-bold text-white" numberOfLines={2}>
            {item.title}
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
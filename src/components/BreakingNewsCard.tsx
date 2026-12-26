import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TouchableWithoutFeedback, View } from "react-native";


export type Article = {
  url: string;
  title: string;
  author: string | null;
  urlToImage: string | null;
  publishedAt: string;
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
        <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.9)"]}
                style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "70%" }}
         />
        <View className="absolute bottom-0 left-0  p-3">
      
          <Text className="font-bold text-white" numberOfLines={2}>
            {item.title}
          </Text>
          {item.author ? (
            <Text className="mt-2 text-sm text-white" numberOfLines={1}>
                {item.author}
            </Text>
            ) : null}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
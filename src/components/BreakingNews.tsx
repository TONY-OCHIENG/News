import { router } from "expo-router";
import { Text, useWindowDimensions, View } from "react-native";
import { Carousel, type CarouselRef } from "react-native-reanimated-carousel";
import BreakingNewsCard, { Article } from "./BreakingNewsCard";
import { useEffect, useRef, useState } from "react";

type BreakingNewsProps = {
  data: Article[];
  label: string;
};

export default function BreakingNews({ data, label }: BreakingNewsProps) {
  const { width } = useWindowDimensions();
    const carouselRef = useRef<CarouselRef>(null);
    const [index, setIndex] = useState(0);

    useEffect(() => {
    if (data.length < 2) return;

    const timer = setTimeout(() => {
        const next = (index + 1) % data.length; // after the last card, this is 0
        carouselRef.current?.scrollTo({ index: next, animated: true });
    }, 3000);

    return () => clearTimeout(timer);
    }, [index, data.length]);

  const handleClick = (article: Article) => {
    router.navigate({ pathname: "/newsDetails", params: { url: article.url } });
  };

  return (
    <View>
      <Carousel
       ref={carouselRef}
        onSnapToItem={setIndex}
        loop={false}
        data={data}
        autoplay
        autoplayInterval={4000}
        style={{ width, height: 208 }}
        renderItem={({ item }) => (
          <View className="flex-1 px-4">
            <BreakingNewsCard item={item} handleClick={handleClick} />
          </View>
        )}
      />
    </View>
  );
}
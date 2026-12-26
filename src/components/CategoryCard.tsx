import { useRef } from "react";
import { Pressable, ScrollView, Text, TouchableOpacity } from "react-native";
import { CategoryItem } from "@/lib/category";

type CategoryCardProps = {
  category: CategoryItem[];
  activeCategory: string;
  handleCategoryChange: (title: string) => void;
};

export default function CategoryCard({
  category,
  activeCategory,
  handleCategoryChange,
}: CategoryCardProps) {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const containerWidth = useRef(0);
  const positions = useRef<Record<number, { x: number; width: number }>>({});

  const handlePress = (item: CategoryItem) => {
    handleCategoryChange(item.title);

    const position = positions.current[item.id];
    if (!position) return;

    const x = position.x + position.width / 2 - containerWidth.current / 2;
    scrollRef.current?.scrollTo({ x: Math.max(0, x), animated: true });
  };

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8 }}
      onLayout={(e) => {
        containerWidth.current = e.nativeEvent.layout.width;
      }}
    >
      {category.map((item) => {
        const isActive = item.title === activeCategory;

        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => handlePress(item)}
            onLayout={(e) => {
              const { x, width } = e.nativeEvent.layout;
              positions.current[item.id] = { x, width };
            }}
            className={`rounded-full px-4 py-2 ${isActive ? "bg-green-600" : "bg-neutral-200"}`}
          >
            <Text className={isActive ? "font-bold text-white" : "text-neutral-700"}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
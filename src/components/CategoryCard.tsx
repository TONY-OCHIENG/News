import { Pressable, ScrollView, Text } from "react-native";
import { CategoryItem } from "@/lib/category";

type CategoryCardProps = {
  category: CategoryItem[];
  activeCategory: string;
  handleCategoryChange: (id: string) => void;
};

export default function CategoryCard({
  category,
  activeCategory,
  handleCategoryChange,
}: CategoryCardProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {category.map((item) => {
        const isActive = item.title === activeCategory;

        return (
          <Pressable
            key={item.id}
            onPress={() => handleCategoryChange(item.title)}
            className={`rounded-full px-4 py-2 ${isActive ? "bg-green-600" : "bg-neutral-200"}`}
          >
            <Text className={isActive ? "font-bold text-white" : "text-neutral-700"}>
              {item.title}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
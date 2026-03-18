import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
};

type Props = {
  item: Meal;
  onPress: (meal: Meal) => void;
};

export default function MealCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
      <Image source={{ uri: item.strMealThumb }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.strMeal}</Text>
        {item.strCategory && <Text style={styles.category}>{item.strCategory}</Text>}
        {item.strArea && <Text style={styles.area}>{item.strArea} Cuisine</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#16213e',
    borderRadius: 16,
    margin: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  image: {
    width: '100%',
    height: 130,
  },
  info: {
    padding: 10,
  },
  title: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    color: '#FF6B6B',
    fontSize: 11,
  },
  area: {
    color: '#888',
    fontSize: 11,
    marginTop: 2,
  },
});

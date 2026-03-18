import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
};

type Props = {
  meal: Meal;
  onBack: () => void;
};

export default function MealDetail({ meal, onBack }: Props) {
  return (
    <FlatList
      data={[meal]}
      keyExtractor={(item) => item.idMeal}
      renderItem={() => (
        <View style={styles.container}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
          <Text style={styles.title}>{meal.strMeal}</Text>
          <View style={styles.tagRow}>
            {meal.strCategory && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{meal.strCategory}</Text>
              </View>
            )}
            {meal.strArea && (
              <View style={[styles.tag, { backgroundColor: '#FF6B6B' }]}>
                <Text style={styles.tagText}>{meal.strArea}</Text>
              </View>
            )}
          </View>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructions}>
            {meal.strInstructions?.substring(0, 800)}...
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  backBtn: {
    marginBottom: 16,
  },
  backText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  instructions: {
    color: '#ccc',
    fontSize: 14,
    lineHeight: 22,
  },
});

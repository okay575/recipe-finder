import CategoryFilter from '@/components/CategoryFilter';
import Header from '@/components/Header';
import MealCard from '@/components/MealCard';
import MealDetail from '@/components/MealDetail';
import SearchBar from '@/components/SearchBar';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    SafeAreaView, StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
};

type Category = {
  idCategory: string;
  strCategory: string;
};

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Meal | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchRandom();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
      const data = await res.json();
      setCategories(data.categories.slice(0, 6));
    } catch (e) {}
  };

  const fetchRandom = async () => {
    setLoading(true);
    setError('');
    try {
      const promises = Array(8).fill(null).map(() =>
        fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json())
      );
      const results = await Promise.all(promises);
      setMeals(results.map(r => r.meals[0]));
    } catch (e) {
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const searchMeals = async () => {
    if (!search.trim()) { fetchRandom(); return; }
    setLoading(true);
    setError('');
    setSelected(null);
    setActiveCategory('');
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
      const data = await res.json();
      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
        setError('No recipes found. Try a different keyword!');
      }
    } catch (e) {
      setError('Something went wrong. Check your connection!');
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = async (category: string) => {
    setActiveCategory(category);
    setLoading(true);
    setError('');
    setSelected(null);
    setSearch('');
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      const data = await res.json();
      setMeals(data.meals || []);
    } catch (e) {
      setError('Failed to load category.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setSearch('');
    setActiveCategory('');
    setSelected(null);
    await fetchRandom();
    setRefreshing(false);
  };

  if (selected) {
    return (
      <SafeAreaView style={styles.container}>
        <MealDetail meal={selected} onBack={() => setSelected(null)} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <Header />
      <SearchBar search={search} setSearch={setSearch} onSearch={searchMeals} />
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={filterByCategory}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B6B" />
          <Text style={styles.loadingText}>Finding delicious recipes...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchRandom}>
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <MealCard item={item} onPress={setSelected} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B6B" />
          }
          ListHeaderComponent={
            <Text style={styles.resultsText}>
              {search
                ? `${meals.length} results for "${search}"`
                : activeCategory
                ? `${activeCategory} recipes`
                : '🔀 Random Recipes — Pull to refresh!'}
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No recipes found!</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#aaa', marginTop: 12, fontSize: 14 },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { color: '#FF6B6B', fontSize: 16, textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: '#FF6B6B', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  retryText: { color: '#fff', fontWeight: 'bold' },
  listContent: { paddingHorizontal: 12, paddingBottom: 20 },
  resultsText: { color: '#aaa', fontSize: 13, paddingHorizontal: 4, marginBottom: 12 },
  emptyContainer: { flex: 1, alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#aaa', fontSize: 16 },
});

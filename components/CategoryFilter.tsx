import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';

type Category = {
  idCategory: string;
  strCategory: string;
};

type Props = {
  categories: Category[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

export default function CategoryFilter({ categories, activeCategory, onSelect }: Props) {
  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item.idCategory}
      showsHorizontalScrollIndicator={false}
      style={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.chip, activeCategory === item.strCategory && styles.activeChip]}
          onPress={() => onSelect(item.strCategory)}
        >
          <Text style={[styles.chipText, activeCategory === item.strCategory && styles.activeChipText]}>
            {item.strCategory}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  chip: {
    backgroundColor: '#16213e',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  activeChip: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  chipText: {
    color: '#aaa',
    fontSize: 13,
  },
  activeChipText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

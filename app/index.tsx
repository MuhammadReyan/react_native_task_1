import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { questionList } from "./questions/questionsData";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>Practice Questions</Text>

      {questionList.map((question) => (
        <Link
          key={question.id}
          href={`/questions/${question.id}`}
          asChild
        >
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>
              {`Q${question.id}. ${question.title}`}
            </Text>
          </Pressable>
        </Link>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Tap any card to open that question screen.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
    backgroundColor:'#e37a0a'
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 18,
    backgroundColor:"#0bf06e"
  },
  card: {
    backgroundColor: "#eb0e0e",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
    backgroundColor: "#dfe7e2",
    padding: 10,
    borderRadius: 10,

  },
  footerText: {
    color: "#666",
  },
});



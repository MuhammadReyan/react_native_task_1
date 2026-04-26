import { Link, Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { questionList } from "./questionsData";

const PRODUCTS = [
  { id: "p1", name: "Classic Shirt", category: "Clothing", price: 2299, inStock: true },
  { id: "p2", name: "Running Shoes", category: "Footwear", price: 4999, inStock: false },
  { id: "p3", name: "Wireless Headset", category: "Electronics", price: 6999, inStock: true },
  { id: "p4", name: "Smart Watch", category: "Electronics", price: 8499, inStock: true },
  { id: "p5", name: "Backpack", category: "Accessories", price: 1799, inStock: false },
];

const STUDENTS = [
  { id: "s1", name: "Reyan Khan", marks: 82 },
  { id: "s2", name: "Bilal Ahmed", marks: 47 },
  { id: "s3", name: "Sara Malik", marks: 65 },
  { id: "s4", name: "Omar Zaman", marks: 54 },
  { id: "s5", name: "Hina Riaz", marks: 39 },
];

const CITY_NAMES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Peshawar",
  "Quetta",
  "Multan",
  "Faisalabad",
  "Sialkot",
];

const IMAGE_GALLERY = [
  { id: "g1", name: "Sunglasses", uri: "https://images.unsplash.com/photo-1514423565907-57c2497d22d8?auto=format&fit=crop&w=400&q=80" },
  { id: "g2", name: "Sneakers", uri: "https://images.unsplash.com/photo-1519741497331-5f9c84b0d4e7?auto=format&fit=crop&w=400&q=80" },
  { id: "g3", name: "Backpack", uri: "https://images.unsplash.com/photo-1495121605193-b116b5b9c5d0?auto=format&fit=crop&w=400&q=80" },
  { id: "g4", name: "Headphones", uri: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=80" },
  { id: "g5", name: "Watch", uri: "https://images.unsplash.com/photo-1517430816045-df4b7de3cf71?auto=format&fit=crop&w=400&q=80" },
  { id: "g6", name: "Wallet", uri: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80" },
];

export default function QuestionScreen() {
  const params = useLocalSearchParams();
  const id = Number(params.id);
  const question = questionList.find((item) => item.id === id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [count, setCount] = useState(0);
  const [loadingButton, setLoadingButton] = useState(false);
  const [loadedText, setLoadedText] = useState(false);
  const [items, setItems] = useState([
    { id: "i1", title: "Item One" },
    { id: "i2", title: "Item Two" },
    { id: "i3", title: "Item Three" },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [registrationName, setRegistrationName] = useState("");
  const [registrationEmail, setRegistrationEmail] = useState("");
  const [registrationPassword, setRegistrationPassword] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", password: "" });
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [summaryVisible, setSummaryVisible] = useState(false);
  const [clock, setClock] = useState(() => new Date());
  const [imageLoadStates, setImageLoadStates] = useState<Record<string, boolean>>({});
  const [favoriteItems, setFavoriteItems] = useState([
    { id: "f1", name: "Tea", favorite: false },
    { id: "f2", name: "Coffee", favorite: true },
    { id: "f3", name: "Juice", favorite: false },
    { id: "f4", name: "Water", favorite: false },
    { id: "f5", name: "Smoothie", favorite: true },
  ]);
  const [apiUsers, setApiUsers] = useState<any[]>([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [gridView, setGridView] = useState(true);

  useEffect(() => {
    if (id === 14) {
      setApiLoading(true);
      setApiError(null);
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data) => setApiUsers(data))
        .catch(() => setApiError("Unable to load users."))
        .finally(() => setApiLoading(false));
    }
  }, [id]);

  useEffect(() => {
    if (id === 17) {
      const interval = setInterval(() => setClock(new Date()), 1000);
      return () => clearInterval(interval);
    }
    return undefined;
  }, [id]);

  const filteredProducts = useMemo(
    () => (showInStockOnly ? PRODUCTS.filter((item) => item.inStock) : PRODUCTS),
    [showInStockOnly]
  );

  const filteredCities = useMemo(
    () => CITY_NAMES.filter((city) => city.toLowerCase().includes(searchText.toLowerCase())),
    [searchText]
  );

  const favoritesCount = useMemo(
    () => favoriteItems.filter((item) => item.favorite).length,
    [favoriteItems]
  );

  const productCountText = `${filteredProducts.length} item${filteredProducts.length === 1 ? "" : "s"}`;
  const totalCartAmount = [
    { id: "c1", name: "T-Shirt", price: 1299 },
    { id: "c2", name: "Jeans", price: 2599 },
    { id: "c3", name: "Cap", price: 499 },
    { id: "c4", name: "Socks", price: 299 },
  ].reduce((sum, item) => sum + item.price, 0);

  if (!question) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Question not found</Text>
        <Link href="/" style={styles.actionButton}>
          Back to questions
        </Link>
      </View>
    );
  }

  const renderQuestion = () => {
    switch (id) {
      case 1:
        return (
          <View style={styles.card}>
            <Text style={styles.profileName}>Reyan Javed</Text>
            <Text style={styles.profileProfession}>Mobile Developer</Text>
            <Text style={styles.profileBio}>
              A passionate mobile developer building React Native apps with clean interfaces, fast performance, and intuitive user experiences.
            </Text>
          </View>
        );
      case 2:
        return (
          <View style={styles.card}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              style={styles.input}
            />
            <Text style={styles.previewText}>
              Hello, {name.trim().length > 0 ? name : "stranger"}!
            </Text>
          </View>
        );
      case 3:
        return (
          <View style={styles.card}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
              style={styles.input}
            />
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => Alert.alert("Login Successful!")}
            >
              <Text style={styles.actionButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
        );
      case 4:
        return (
          <View style={styles.cardCenter}>
            <Text style={styles.counterValue}>{count}</Text>
            <View style={styles.rowSpace}>
              <TouchableOpacity
                style={styles.circleButton}
                onPress={() => setCount((prev) => Math.max(prev - 1, 0))}
              >
                <Text style={styles.counterButtonText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.circleButton}
                onPress={() => setCount((prev) => prev + 1)}
              >
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case 5:
        return (
          <View style={styles.card}>
            <TouchableOpacity
              style={[styles.actionButton, loadingButton && styles.disabledButton]}
              onPress={() => {
                setLoadingButton(true);
                setLoadedText(false);
                setTimeout(() => {
                  setLoadingButton(false);
                  setLoadedText(true);
                }, 2000);
              }}
              disabled={loadingButton}
            >
              <Text style={styles.actionButtonText}>Load Data</Text>
            </TouchableOpacity>
            {loadingButton && <ActivityIndicator style={styles.loader} size="large" />}
            {loadedText && <Text style={styles.successText}>Data Loaded Successfully ✓</Text>}
          </View>
        );
      case 6:
        return (
          <View style={styles.card}>
            {items.map((item) => (
              <View key={item.id} style={styles.listItem}>
                <Text>{item.title}</Text>
                <TouchableOpacity
                  style={styles.smallButton}
                  onPress={() => {
                    setSelectedItem(item.id);
                    setModalVisible(true);
                  }}
                >
                  <Text style={styles.smallButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            ))}
            <Modal transparent visible={modalVisible} animationType="fade">
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <Text style={styles.modalTitle}>Are you sure you want to delete this item?</Text>
                  <View style={styles.rowSpace}> 
                    <TouchableOpacity
                      style={[styles.actionButton, styles.cancelButton]}
                      onPress={() => setModalVisible(false)}
                    >
                      <Text style={styles.actionButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionButton, styles.deleteButton]}
                      onPress={() => {
                        setItems((prev) => prev.filter((item) => item.id !== selectedItem));
                        setModalVisible(false);
                      }}
                    >
                      <Text style={styles.actionButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </View>
        );
      case 7:
        return (
          <FlatList
            data={PRODUCTS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.productCard}>
                <View>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productCategory}>{item.category}</Text>
                  <Text style={styles.productPrice}>Rs {item.price}</Text>
                </View>
                {!item.inStock && <Text style={styles.outOfStock}>Out of Stock</Text>}
              </View>
            )}
          />
        );
      case 8:
        return (
          <View>
            <View style={styles.filterHeader}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setShowInStockOnly((prev) => !prev)}
              >
                <Text style={styles.actionButtonText}>{showInStockOnly ? "Show All" : "Show In Stock"}</Text>
              </TouchableOpacity>
              <Text style={styles.filterCount}>Showing {productCountText}</Text>
            </View>
            <FlatList
              data={filteredProducts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.productCard}>
                  <View>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productCategory}>{item.category}</Text>
                    <Text style={styles.productPrice}>Rs {item.price}</Text>
                  </View>
                  {!item.inStock && <Text style={styles.outOfStock}>Out of Stock</Text>}
                </View>
              )}
            />
          </View>
        );
      case 9:
        return (
          <View style={styles.table}>
            <View style={[styles.tableRow, styles.tableHeader]}>
              <Text style={[styles.tableCell, styles.headerText]}>Name</Text>
              <Text style={[styles.tableCell, styles.headerText]}>Marks</Text>
              <Text style={[styles.tableCell, styles.headerText]}>Grade</Text>
              <Text style={[styles.tableCell, styles.headerText]}>Status</Text>
            </View>
            {STUDENTS.map((student, index) => {
              const passed = student.marks >= 50;
              return (
                <View
                  key={student.id}
                  style={[
                    styles.tableRow,
                    index % 2 === 0 ? styles.tableEven : styles.tableOdd,
                  ]}
                >
                  <Text style={styles.tableCell}>{student.name}</Text>
                  <Text style={styles.tableCell}>{student.marks}</Text>
                  <Text style={styles.tableCell}>{student.marks >= 80 ? "A" : student.marks >= 60 ? "B" : "C"}</Text>
                  <Text style={[styles.tableCell, { color: passed ? "green" : "red" }]}> {passed ? "Pass" : "Fail"}</Text>
                </View>
              );
            })}
          </View>
        );
      case 10:
        return (
          <View>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setGridView((prev) => !prev)}
            >
              <Text style={styles.actionButtonText}>{gridView ? "Switch to List" : "Switch to Grid"}</Text>
            </TouchableOpacity>
            <FlatList
              key={gridView ? "grid" : "list"}
              data={PRODUCTS}
              numColumns={gridView ? 2 : 1}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={[styles.gridCard, gridView ? styles.gridItem : styles.listItemCard]}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>Rs {item.price}</Text>
                </View>
              )}
            />
          </View>
        );
      case 11:
        return (
          <View style={styles.card}>
            <TextInput
              value={registrationName}
              onChangeText={setRegistrationName}
              placeholder="Full Name"
              style={styles.input}
            />
            {!!errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
            <TextInput
              value={registrationEmail}
              onChangeText={setRegistrationEmail}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
            {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            <TextInput
              value={registrationPassword}
              onChangeText={setRegistrationPassword}
              placeholder="Password"
              secureTextEntry
              style={styles.input}
            />
            {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                const newErrors = { name: "", email: "", password: "" };
                if (!registrationName.trim()) newErrors.name = "Full Name is required.";
                if (!registrationEmail.includes("@")) newErrors.email = "Email must contain @.";
                if (registrationPassword.length < 6) newErrors.password = "Password must be at least 6 characters.";
                setErrors(newErrors);
                const hasError = Object.values(newErrors).some((message) => message.length > 0);
                setRegistrationSuccess(!hasError);
              }}
            >
              <Text style={styles.actionButtonText}>Register</Text>
            </TouchableOpacity>
            {registrationSuccess && <Text style={styles.successText}>Registration Successful</Text>}
          </View>
        );
      case 12:
        return (
          <View style={styles.centered}> 
            {imageError ? (
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarFallbackText}>A</Text>
              </View>
            ) : (
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80" }}
                style={styles.avatar}
                onError={() => setImageError(true)}
              />
            )}
            <Text style={styles.profileName}>Amna Shah</Text>
            <Text style={styles.profileProfession}>amna.shah@example.com</Text>
          </View>
        );
      case 13:
        return (
          <View style={styles.card}>
            {[
              { id: "c1", name: "T-Shirt", price: 1299 },
              { id: "c2", name: "Jeans", price: 2599 },
              { id: "c3", name: "Cap", price: 499 },
              { id: "c4", name: "Socks", price: 299 },
            ].map((item) => (
              <View key={item.id} style={styles.rowSpace}>
                <Text>{item.name}</Text>
                <Text>Rs {item.price}</Text>
              </View>
            ))}
            <View style={[styles.rowSpace, styles.totalRow]}>
              <Text style={styles.boldText}>Total</Text>
              <Text style={styles.boldText}>Rs {totalCartAmount}</Text>
            </View>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => Alert.alert("Order placed successfully")}
            >
              <Text style={styles.actionButtonText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        );
      case 14:
        return (
          <View style={styles.card}>
            {apiLoading ? (
              <ActivityIndicator size="large" />
            ) : apiError ? (
              <Text style={styles.errorText}>{apiError}</Text>
            ) : (
              <FlatList
                data={apiUsers}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                  <View style={styles.productCard}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productCategory}>{item.email}</Text>
                  </View>
                )}
              />
            )}
          </View>
        );
      case 15:
        return (
          <View style={styles.card}>
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search cities"
              style={styles.input}
            />
            <FlatList
              data={filteredCities}
              keyExtractor={(item) => item}
              ListEmptyComponent={() => <Text style={styles.centerMessage}>No results found</Text>}
              renderItem={({ item }) => (
                <View style={styles.listItem}>
                  <Text>{item}</Text>
                </View>
              )}
            />
          </View>
        );
      case 16:
        return (
          <View style={styles.card}>
            <Text style={styles.subtitle}>Step {step} of 2</Text>
            {step === 1 ? (
              <>
                <TextInput
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Full Name"
                  style={styles.input}
                />
                <TextInput
                  value={age}
                  onChangeText={setAge}
                  placeholder="Age"
                  keyboardType="numeric"
                  style={styles.input}
                />
                <TouchableOpacity style={styles.actionButton} onPress={() => setStep(2)}>
                  <Text style={styles.actionButtonText}>Next</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                />
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Phone Number"
                  keyboardType="phone-pad"
                  style={styles.input}
                />
                <View style={styles.rowSpace}>
                  <TouchableOpacity style={[styles.actionButton, styles.cancelButton]} onPress={() => setStep(1)}>
                    <Text style={styles.actionButtonText}>Back</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => setSummaryVisible(true)}
                  >
                    <Text style={styles.actionButtonText}>Submit</Text>
                  </TouchableOpacity>
                </View>
                {summaryVisible && (
                  <View style={styles.summaryCard}>
                    <Text style={styles.boldText}>Summary</Text>
                    <Text>Name: {fullName}</Text>
                    <Text>Age: {age}</Text>
                    <Text>Email: {email}</Text>
                    <Text>Phone: {phone}</Text>
                  </View>
                )}
              </>
            )}
          </View>
        );
      case 17:
        return (
          <View style={styles.centered}>
            <Text style={styles.clockText}>{clock.toLocaleTimeString()}</Text>
          </View>
        );
      case 18:
        return (
          <FlatList
            data={IMAGE_GALLERY}
            keyExtractor={(item) => item.id}
            numColumns={2}
            renderItem={({ item }) => (
              <View style={styles.imageCard}>
                {!imageLoadStates[item.id] && <View style={styles.imagePlaceholder} />}
                <Image
                  source={{ uri: item.uri }}
                  style={styles.galleryImage}
                  resizeMode="cover"
                  onLoad={() => setImageLoadStates((prev) => ({ ...prev, [item.id]: true }))}
                />
                <Text style={styles.productName}>{item.name}</Text>
              </View>
            )}
          />
        );
      case 19:
        return (
          <View style={styles.card}>
            <Text style={styles.subtitle}>{favoritesCount} Favourites</Text>
            <FlatList
              data={favoriteItems}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.rowSpace}>
                  <Text>{item.name}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      setFavoriteItems((prev) =>
                        prev.map((entry) =>
                          entry.id === item.id ? { ...entry, favorite: !entry.favorite } : entry
                        )
                      )
                    }
                  >
                    <Text style={styles.favoriteIcon}>{item.favorite ? "❤️" : "🤍"}</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          </View>
        );
      case 20:
        return (
          <View style={styles.card}>
            <Text style={styles.profileBio}>
              This mini app includes two tabs: Product List and Add Product. Open the product manager to load products and add a new product.
            </Text>
            <Link href="/product-manager" style={styles.actionButton}>
              <Text style={styles.actionButtonText}>Open Product Manager</Text>
            </Link>
          </View>
        );
      default:
        return <Text>Question implementation not yet available.</Text>;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: `Q${id} - ${question.title}` }} />
      <Text style={styles.heading}>{question.title}</Text>
      {renderQuestion()}
      <Link href="/" style={styles.backLink}>
        Back to question list
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardCenter: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 14,
  },
  profileName: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 6,
  },
  profileProfession: {
    fontSize: 16,
    color: "#777",
    marginBottom: 12,
  },
  profileBio: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  previewText: {
    fontSize: 18,
    fontWeight: "600",
  },
  actionButton: {
    backgroundColor: "#0066cc",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 12,
  },
  actionButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.6,
  },
  loader: {
    marginTop: 16,
  },
  successText: {
    marginTop: 14,
    color: "green",
    fontWeight: "600",
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  smallButton: {
    backgroundColor: "#cc0000",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  smallButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "90%",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
  },
  deleteButton: {
    backgroundColor: "#cc0000",
  },
  cancelButton: {
    backgroundColor: "#888",
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  filterCount: {
    fontWeight: "700",
    color: "#333",
  },
  productCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  productName: {
    fontSize: 16,
    fontWeight: "700",
  },
  productCategory: {
    color: "#555",
    marginTop: 4,
  },
  productPrice: {
    marginTop: 8,
    fontWeight: "700",
  },
  outOfStock: {
    marginTop: 10,
    color: "red",
    fontWeight: "700",
  },
  table: {
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  tableHeader: {
    backgroundColor: "#333",
  },
  tableCell: {
    flex: 1,
    color: "#333",
  },
  headerText: {
    color: "#fff",
    fontWeight: "700",
  },
  tableEven: {
    backgroundColor: "#f9f9f9",
  },
  tableOdd: {
    backgroundColor: "#fff",
  },
  gridCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    margin: 6,
  },
  gridItem: {
    maxWidth: "48%",
  },
  listItemCard: {
    width: "100%",
    marginHorizontal: 0,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 12,
    fontWeight: "600",
  },
  errorText: {
    color: "red",
    marginBottom: 8,
  },
  summaryCard: {
    marginTop: 16,
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  clockText: {
    fontSize: 48,
    fontWeight: "800",
  },
  imageCard: {
    flex: 1,
    margin: 6,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  galleryImage: {
    width: "100%",
    height: 140,
  },
  imagePlaceholder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#eee",
  },
  favoriteIcon: {
    fontSize: 22,
  },
  rowSpace: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  circleButton: {
    backgroundColor: "#0066cc",
    padding: 18,
    borderRadius: 999,
    width: 72,
    alignItems: "center",
  },
  counterValue: {
    fontSize: 72,
    fontWeight: "bold",
    marginBottom: 16,
  },
  counterButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  totalRow: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 12,
  },
  boldText: {
    fontWeight: "700",
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 16,
  },
  avatarFallback: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  avatarFallbackText: {
    fontSize: 48,
    fontWeight: "800",
    color: "#fff",
  },
  backLink: {
    marginTop: 16,
    alignSelf: "center",
  },
});

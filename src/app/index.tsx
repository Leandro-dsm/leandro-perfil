import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function Home() {
  const user = {
    name: "🐉 Olá, eu sou o Leandro Sueoka 👋",
    username: "Leandro-dsm",
    avatar: "https://github.com/Leandro-dsm.png",
    bio: [
  "🎓 Estudante de Tecnologia",
  "🏫 Fatec Registro",
  "🎂 37 anos",
  "💻 Desenvolvedor em formação",
  "🧠 Tecnologias: Java, Python, JavaScript, TypeScript, Node.js",
  "📚 Estudando Estrutura de Dados",
  "🔥 Evoluindo diariamente como um verdadeiro Guerreiro Z do código",
],
    repositories: 10,
    followers: 20,
    following: 15,
  };

  return (
    <ScrollView style={styles.container}>
      {/* Avatar */}
      <Image source={{ uri: user.avatar }} style={styles.avatar} />

      {/* Nome */}
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.username}>@{user.username}</Text>

      {/* Bio */}
      {user.bio.map((item, index) => (
        <Text key={index} style={styles.bio}>
          {item}
        </Text>
      ))}

      {/* 🔥 GIF DO VEGETA */}
      <Image
        source={{
          uri: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTVwZnQzbzJ6am4zdTFhdnBxa3Z4bmxiNGVxdHZpc2ZxNTZjaHdweSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/pNn4hlkovWAHfpLRRD/giphy.gif",
        }}
        style={styles.gif}
      />

      {/* Estatísticas */}
      <View style={styles.statsContainer}>
  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{user.repositories}</Text>
    <Text style={styles.statLabel}>Repos</Text>
  </View>

  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{user.followers}</Text>
    <Text style={styles.statLabel}>Seguidores</Text>
  </View>

  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{user.following}</Text>
    <Text style={styles.statLabel}>Seguindo</Text>
  </View>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
    padding: 20,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignSelf: "center",
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#58a6ff",
  },
  name: {
    color: "#fff",
    fontSize: 22,
    textAlign: "center",
    fontWeight: "bold",
  },
  username: {
    color: "#8b949e",
    textAlign: "center",
    marginBottom: 15,
  },
  bio: {
    color: "#c9d1d9",
    textAlign: "center",
    marginBottom: 5,
  },
  gif: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: "#161b22",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  text: {
    color: "#c9d1d9",
    marginBottom: 5,
  },

  statsContainer: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 20,
},

statBox: {
  backgroundColor: "#161b22",
  flex: 1,
  marginHorizontal: 5,
  padding: 15,
  borderRadius: 10,
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#30363d",
},

statNumber: {
  color: "#58a6ff",
  fontSize: 18,
  fontWeight: "bold",
},

statLabel: {
  color: "#8b949e",
  fontSize: 12,
},
});


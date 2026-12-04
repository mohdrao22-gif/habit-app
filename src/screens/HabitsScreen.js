import { getAuth, signOut } from "@react-native-firebase/auth";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  addHabit,
  checkInHabit,
  deleteHabit,
  fetchHabits,
} from "../api/client";

export default function HabitsScreen() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");

  const loadHabits = async () => {
    try {
      const data = await fetchHabits();
      setHabits(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const handleAdd = async () => {
    if (!newHabit.trim()) return;
    try {
      await addHabit(newHabit);
      setNewHabit("");
      await loadHabits();
    } catch (e) {
      console.log(e);
    }
  };

  const handleTick = async (id) => {
    try {
      await checkInHabit(id);
      await loadHabits();
    } catch (e) {
      console.log(e);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHabit(id);
      await loadHabits();
    } catch (e) {
      console.log(e);
    }
  };

  const handleLogout = () => signOut(getAuth());

  return (
    <View style={{ padding: 20, marginTop: 50, flex: 1 }}>
      <Button title="Logout" onPress={handleLogout} />

      <View style={{ flexDirection: "row", marginVertical: 20 }}>
        <TextInput
          placeholder="New Habit"
          value={newHabit}
          onChangeText={setNewHabit}
          style={{ flex: 1, borderBottomWidth: 1, marginRight: 10, padding: 5 }}
        />
        <Button title="Add" onPress={handleAdd} />
      </View>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 10,
              borderBottomWidth: 1,
              borderColor: "#eee",
            }}
          >
            <View>
              <Text style={{ fontSize: 18, fontWeight: "500" }}>
                {item.name}
              </Text>
              <Text style={{ fontSize: 14, color: "gray" }}>
                {item.streak >= 3
                  ? `🔥 ${item.streak} day streak`
                  : "No streak yet"}
              </Text>
            </View>

            <View style={{ flexDirection: "row", gap: 15 }}>
              <TouchableOpacity onPress={() => handleTick(item.id)}>
                <Text style={{ fontSize: 24 }}>
                  {item.done_today ? "✅" : "⭕"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={{ fontSize: 20, color: "red" }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

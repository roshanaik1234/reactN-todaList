import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import DeletedPop from "./components/DeletedPop";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Popup from "./components/pop";

export default function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
    const [popupVisible, setPopupVisible] = useState(false);
   const [DeletepopupVisible, setDeletepopupVisible] = useState(false);
  const addTask = () => {
    if (task.trim().length === 0) return;
    setTaskList([...taskList, { id: Date.now().toString(), value: task }]);
    setTask(""); // clear input
     setPopupVisible(true);  
  };

  const deleteTask = (id) => {
    setTaskList(taskList.filter((item) => item.id !== id));
    setDeletepopupVisible(true)
  };

  return (
    <>
    <Header/>
    <View style={styles.container}> {/* div tag*/}
      <Text style={styles.title}>📌 To-Do List</Text>{/* p tag*/}
      
      <View style={styles.inputContainer}>{/* div tag*/}
        {/* input tag */}
        <TextInput
          placeholder="Enter task..."
          style={styles.input}
          value={task}
          onChangeText={(text) => setTask(text)}
        />
        <Button title="Add" onPress={addTask} /> {/*button tag*/}
      </View>{/* div tag*/}
       
       {/*MAP function*/}
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => deleteTask(item.id)}>
            <Text style={styles.task}>{item.value}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
    <Footer/>
     <Popup visible={popupVisible} onClose={() => setPopupVisible(false)} />
      <DeletedPop visible={DeletepopupVisible} onClose={() => setDeletepopupVisible(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    flex: 1,
    marginRight: 10,
    padding: 5,
  },
  task: {
    fontSize: 18,
    padding: 10,
    backgroundColor: "#f2f2f2",
    marginVertical: 5,
    borderRadius: 5,
  },
});
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';

const SERVER_URL = "https://serna-class-manager-server.vercel.app/users"

export default function Index() {
  const [lastName, setLastName] = useState(``);
  const [firstName, setFirstName] = useState(``);
  const [section, setSection] = useState(``);
  const [status,setStatus] = useState(``);
  const [message,setMessage] = useState(``);


  const handlePresent = async() => {
    setMessage("Present");
    try{
      const response = await fetch (SERVER_URL,{
        method: "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section :section,
          status : "Present",
        }),
      });
      if(!response.ok){
        throw new Error ("Server Not Responding");
      }

      const result = await response.json();
      setMessage("Attendance is Submitted");
      setLastName("");
      setFirstName("");
      setSection("");
    }

    catch(error){
      console.error(error);
      setMessage(`Server Error or Connection Failed.`);

    }
  };

  const handleAbsent = async() => {
    setMessage("Absent");
     try{
      const response = await fetch (SERVER_URL,{
        method: "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section :section,
          status : "Absent",
        }),
      });
      if(!response.ok){
        throw new Error ("Server Not Responding");
      }

      const result = await response.json();
      setMessage("Attendance is Submitted");
      setLastName("");
      setFirstName("");
      setSection("");
    }
    
    catch(error){
      console.error(error);
      setMessage(`Server Error or Connection Failed.`);

    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Class Management</Text>

      <TextInput 
        value={lastName}
        onChangeText={setLastName}
        style={styles.input}
        placeholder="Lastname:">
        </TextInput>

      <TextInput 
        value={firstName}
        onChangeText={setLastName}
        style={styles.input}
        placeholder="Firstname:">
        </TextInput>

      <TextInput 
        value={section}
        onChangeText={setSection}
        style={styles.input}
        placeholder="Section:">
        </TextInput>

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={handlePresent}>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePresent}> 
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
});

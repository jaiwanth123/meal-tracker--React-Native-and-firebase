import Fontisto from "@expo/vector-icons/Fontisto";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Button } from "react-native-paper";
import { moderateScale, verticalScale } from "react-native-size-matters";
import { auth } from "../../firebaseConfig";

export default function Auth() {
  const [signed, setsigned] = useState(false);

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [loading, setLoading] = useState(false);

  function handleswapauth() {
    setsigned((prev) => !prev);
  }

  async function handlesigning() {
    if (!email || !pwd) {
      Alert.alert("Please enter email and password");
      return;
    }
    setLoading(true);
    try {
      if (!signed) {
        await createUserWithEmailAndPassword(auth, email, pwd);
      } else {
        await signInWithEmailAndPassword(auth, email, pwd);
      }

      Alert.alert;
    } catch (error: any) {
      Alert.alert("Authentication Failed", error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="fruit-pear"
        size={40}
        color="black"
        style={styles.fruit}
      />

      <View style={styles.headingview}>
        <Text style={styles.heading}>Welcome to</Text>
        <Text style={[styles.heading, styles.macrozone]}> Macrozone</Text>
      </View>

      <View style={styles.cred}>
        <Fontisto name="email" size={24} color="black" />

        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.inputicons}
        />
      </View>

      <View style={styles.cred}>
        <MaterialIcons name="password" size={24} color="black" />
        <TextInput
          placeholder="Enter your Password"
          secureTextEntry
          value={pwd}
          onChangeText={setPwd}
          style={styles.inputicons}
        />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#F54927"
          style={{ height: 50 }}
        />
      ) : (
        <Button
          style={styles.btn}
          labelStyle={{ color: "white", fontSize: 20 }}
          mode="outlined"
          onPress={handlesigning}
        >
          {signed ? "Sign In" : "Sign Up"}
        </Button>
      )}

      <View style={styles.warnview}>
        <Text style={{ fontSize: 17 }}>
          {!signed ? "Already have an account?" : "New User? "}
        </Text>
        <Button onPress={handleswapauth} labelStyle={{ fontSize: 17 }}>
          {!signed ? " Login" : " Sign Up"}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: "2%",
    backgroundColor: "white",
  },

  btn: {
    width: "60%",
    justifyContent: "center",
    backgroundColor: "#F54927",
    height: "5.2%",
  },

  warnview: {
    flexDirection: "row",
    alignItems: "center",
    height: "5%",
  },

  fruit: {
    marginBottom: verticalScale(2),
  },
  heading: {
    fontSize: moderateScale(30),
    fontWeight: "bold",
  },
  macrozone: {
    color: "#F54927",
    fontSize: 40,
  },

  headingview: {
    alignItems: "center",
  },
  cred: {
    borderWidth: 0.5,
    borderColor: "grey",
    flexDirection: "row",
    backgroundColor: "white",
    alignItems: "center",
    gap: "4%",
    width: "73%",
    height: "6%",
    paddingLeft: "2%",
    borderRadius: 10,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    // Elevation for Android
    elevation: 12,
  },
  inputicons: {
    flexGrow: 1,
  },
});

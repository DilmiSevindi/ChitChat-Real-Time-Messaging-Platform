import { Image, KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { useTheme } from "./theme/ThemeProvider";
import React, { useState } from "react";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useUserRegistration } from "../components/UserContext";
import { validateFirstName, validateLastName } from "../util/Validation";

type SignUpProps = NativeStackNavigationProp<RootStack, "SignUpScreen">

export default function SignUpScreen() {

    const navigation = useNavigation<SignUpProps>();


    const { userData, setUserData } = useUserRegistration();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    return (

        <KeyboardAvoidingView
            behavior={Platform.OS === 'android' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
            className="flex-1 items-center dark:bg-slate-950">
            <SafeAreaView className="justify-center items-center p-5">
                <StatusBar hidden={true} />
                <Image source={require("../../assets/lightmodelogo.png")} className="h-48 w-36" />
                <View className="w-full justify-start items-start">
                    <Text className="font-bold text-slate-500 dark:text-slate-100">Create Account and start the conversation TODAY</Text>
                </View>
                <View className="self-stretch">
                    <View className="w-full my-3">
                        <FloatingLabelInput
                            label={"Enter your First name"}
                            value={userData.firstName}
                            onChangeText={(text) => {
                                setUserData((previous) => ({
                                    ...previous,
                                    firstName: text,
                                }));
                                console.log(userData);
                            }}
                        />
                    </View>

                    <View className="w-full my-3">
                        <FloatingLabelInput
                            label={"Enter your Last name"}
                            value={userData.lastName}
                            onChangeText={(text) => {
                                setUserData((previous) => ({
                                    ...previous,
                                    lastName: text,
                                }));
                                console.log(userData);
                            }}
                        />
                    </View>

                </View>

            </SafeAreaView>
            <View className="mt-1 w-full px-5">
                <Pressable className="bg-sky-600 h-14 justify-center items-center rounded-full"
                    onPress={() => {
                        let validFirstName = validateFirstName(userData.firstName);
                        let validLastName = validateLastName(userData.lastName);

                        if (validFirstName) { //skip null
                            Toast.show({
                                type: ALERT_TYPE.WARNING,
                                title: 'Warning',
                                textBody: validFirstName,

                            });
                        } else if (validLastName) { //skip null
                            Toast.show({
                                type: ALERT_TYPE.WARNING,
                                title: 'Warning',
                                textBody: validLastName,

                            });
                        } else {
                            navigation.navigate("ContactScreen")
                        }
                    }}
                >
                    <Text className="text-slate-100 dark:text-slate-100 font-bold text-2xl">Next</Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>

    );

}
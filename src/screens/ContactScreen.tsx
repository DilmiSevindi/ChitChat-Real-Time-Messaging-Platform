import { AntDesign } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";

import CountryPicker, { Country, CountryCode } from "react-native-country-picker-modal";
import { useUserRegistration } from "../components/UserContext";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { validateCountryCode, validatePhoneNo } from "../util/Validation";


// import "../../global.css";
type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {

    const navigation = useNavigation<ContactProps>();

    const [CountryCode, setCountryCode] = useState<CountryCode>("LK"); //default country code

    const [country, setCountry] = useState<Country | null>(null);

    const [show, setShow] = useState<boolean>(false);

    const { userData, setUserData } = useUserRegistration();

    const [callingCode, setCallingCode] = useState("+94");

    const [phoneNo, setPhoneNo] = useState("");

    return (
        <SafeAreaView className="flex-1 items-center">

            <StatusBar hidden={true} />
            <KeyboardAvoidingView
                behavior={Platform.OS === "android" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
            >
                <View className="p-5 items-center">
                    <View>
                        <Image source={require("../../assets/lightmodelogo.png")} className="h-48 w-36" />
                    </View>

                    <View>
                        <Text className="text-slate-600 font-bold">We use contacts to help you find
                            friends who are already on app. Your contact stay private.
                        </Text>
                    </View>
                    <View className="mt-5 w-full">
                        <View className="border-b-2 border-b-sky-600 justify-center items-center flex-row h-14 mb-3">
                            <CountryPicker
                                countryCode={CountryCode}
                                withFilter
                                withFlag
                                withCountryNameButton
                                withCallingCode
                                visible={show}
                                onClose={() => {
                                    setShow(false);
                                }}

                                onSelect={(c) => {
                                    setCountryCode(c.cca2);
                                    setCountry(c);
                                    setShow(false);
                                    setUserData((previous) => ({
                                        ...previous,
                                        countryCode: "+" + String(c.callingCode),
                                    }))
                                }}


                            />

                            <AntDesign name="caret-down" size={18} color="black" style={{ marginTop: 5 }} />
                        </View>
                    </View>

                    <View className="mt-2 bg-red-100 flex flex-row justify-center">
                        <TextInput inputMode="tel"
                            className="h-16 font-bold text-lg border-y-4 border-y-sky-600 w-[18%]"
                            placeholder="+94"
                            editable={false}
                            value={country? `+${country.callingCode}` : callingCode}

                            onChangeText={(text) => {
                                setCallingCode(text);

                            }} />

                        <TextInput inputMode="tel"
                            className="h-16 font-bold text-lg border-y-4 border-y-sky-600 w-[80%] ml-2"
                            placeholder="77######"
                            value={phoneNo}
                            onChangeText={(text) => {
                                setPhoneNo(text);

                            }} />
                    </View>

                    <View className="mt-16 w-full">
                        <Pressable className="justify-center items-center bg-sky-600 w-full h-14 rounded-full"
                            onPress={() => {

                                const validCountryCode = validateCountryCode(callingCode);
                                const validPhoneNo = validatePhoneNo(phoneNo);

                                if (validCountryCode) {
                                    Toast.show({
                                        type: ALERT_TYPE.WARNING,
                                        title: 'Warning',
                                        textBody: validCountryCode,

                                    });

                                } else if (validPhoneNo) {
                                    Toast.show({
                                        type: ALERT_TYPE.WARNING,
                                        title: 'Warning',
                                        textBody: validPhoneNo,

                                    });
                                } else {
                                    setUserData((previous) => ({
                                        ...previous,
                                        countryCode: country ? `+${country.callingCode}` : callingCode,
                                        contactNo: phoneNo,
                                    }));
                                    navigation.replace("AvatarScreen");
                                    console.log(phoneNo);
                                    console.log(callingCode);

                                }


                            }}>
                            <Text className="text-xl font-bold text-slate-50">Next</Text>
                        </Pressable>

                    </View>

                </View>

            </KeyboardAvoidingView>

        </SafeAreaView>
    );
}
import { ActivityIndicator, FlatList, Image, Pressable, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker';
import { useContext, useState } from "react";
import { useUserRegistration } from "../components/UserContext";
import { validateProfileImage } from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { createAccount } from "../api/UserService";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../components/AuthProvider";


type AvatarScreenProps = NativeStackNavigationProp<RootStack, "AvatarScreen">

export default function AvatarScreen() {

    const navigation = useNavigation<AvatarScreenProps>();
    const [loading, setloading] = useState(false);

    const [image, setImage] = useState<string | null>(null);

    const { userData, setUserData } = useUserRegistration();

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            setUserData((previous) => ({
                ...previous,
                profileImage: result.assets[0].uri,
            }));

        }
    };

    const avatars = [
        require("../../assets/avatar/avatar_1.jpg"),
        require("../../assets/avatar/avatar_2.jpg"),
        require("../../assets/avatar/avatar_3.jpg"),
        require("../../assets/avatar/avatar_4.jpg"),
        require("../../assets/avatar/avatar_5.jpg"),
        require("../../assets/avatar/avatar_6.jpg"),
    ];


    const auth = useContext(AuthContext);

    return (
        <SafeAreaView className="bg-white flex-1">
            <StatusBar hidden={true} />
            <View className="flex-1 items-center">
                <View>
                    <Image
                        source={require("../../assets/lightmodelogo.png")}
                        className="h-40 w-36"
                    />
                </View>

                <View className="items-center">
                    <Text className="font-bold text-lg text-slate-700">
                        Choose a profile image or avatar
                    </Text>

                    <View className="items-center mt-4 h-72">
                        <Pressable className="h-[120] w-[120] rounded-full bg-gray-100 justify-center 
                        items-center border-2 border-gray-400 border-dashed"
                            onPress={pickImage}>
                            {image ? (<Image source={{ uri: image }} className="h-[120] w-[120] rounded-full" />) : (
                                <View className="items-center">
                                    <Text className="font-bold text-xl text-slate-500">+</Text>
                                    <Text className="font-bold text-xl text-slate-500">Add Image</Text>
                                </View>)}
                        </Pressable>

                        <Text className="text-lg my-3 text-slate-700 font-bold">Or select an avatar</Text>
                        <FlatList
                            data={avatars}
                            horizontal
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={({ item }) => (<TouchableOpacity
                                onPress={() => {
                                    setImage(Image.resolveAssetSource(item).uri);
                                    setUserData((prevoius) => ({
                                        ...prevoius,
                                        profileImage: Image.resolveAssetSource(item).uri,

                                    }));

                                }}
                            >
                                <Image
                                    source={item}
                                    className="h-20 w-20 rounded-full mx-2 border-2 border-gray-200"
                                />
                            </TouchableOpacity>
                            )}
                            contentContainerStyle={{ paddingHorizontal: 10 }}
                            showsHorizontalScrollIndicator={false}
                        />
                    </View>

                </View>
                <View className="mt-2 w-full px-5">
                    <Pressable className="h-14 bg-sky-500 items-center justify-center rounded-full"
                        onPress={async () => {
                            const validProfile = validateProfileImage(
                                userData.profileImage ? { uri: userData.profileImage, type: "", fileSize: 0 } : null
                            );

                            if (validProfile) {
                                Toast.show({
                                    type: ALERT_TYPE.WARNING,
                                    title: "Warning",
                                    textBody: "Select a profile image or avatar",
                                });
                            } else {
                                try {
                                    setloading(true);
                                    const response = await createAccount(userData);
                                    if (response.status) {
                                        const id = response.userId;
                                        console.log(id);
                                        
                                        if(auth){
                                           await auth.signUp(String (id));
                                        //    navigation.replace("HomeScreen");
                                        }
                                        
                                    } else {

                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning",
                                            textBody: response.message,
                                        });

                                    }

                                } catch (error) {
                                    console.log("error")
                                }finally{
                                    setloading(false);
                                }


                            }

                        }}>
                        {loading ? <ActivityIndicator size={"large"} color={"red"} /> : (
                            <Text className="font-bold text-lg text-slate-50">
                                Create Account
                            </Text>

                        )}

                    </Pressable>

                </View>
            </View>
        </SafeAreaView>

    );
}
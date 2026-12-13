import { StatusBar } from "expo-status-bar";
import { View, Text, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css"
import Circle from "../components/CircleShape";
import CircleShape from "../components/CircleShape";
import { useEffect, useRef } from "react";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { RootStack } from "../../App";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useWebSocketPing } from "../socket/UseWebSocketPing";

type props = NativeStackNavigationProp<RootStack, "SplashScreen">;
export default function SplashScreen() {
    useWebSocketPing(4000*60) //1000*60*4
    const navigation = useNavigation<props>();
    const opacity = useSharedValue(0);
    useEffect(() => {
        opacity.value = withTiming(1, { duration: 3000 });

        // const timer = setTimeout(() => {
        //    navigation.replace("SignUpScreen") 
        // }, 3000);

        // return()=>{
        //     clearInterval(timer);
        // };

    }, [navigation,opacity]);

    const animatedStyle = useAnimatedStyle(() => {
        return { opacity: opacity.value };
    });

    return (
        <SafeAreaView style={styles.container} className="bg-slate-50 dark:bg-slate-950">
            <CircleShape
                width={200}
                height={220}
                borderRadius={999}
                className="bg-slate-900"
                topValue={-20}
                leftValue={-20}
            />

            <CircleShape
                width={200}
                height={200}
                borderRadius={999}
                className="bg-slate-900"
                topValue={10}
                leftValue={110}
            />


            <View>

                <Animated.View style={animatedStyle}>
                    <Image source={require("../../assets/lightmodelogo.png")} style={{ height: 150, width: 200 }} />
                </Animated.View>

            </View>
            <Animated.View className="absolute bottom-10" style={animatedStyle}>
                <View className=" bottom-0 mb-10 flex-1 justify-center items-center">
                    <Text className="text-xs font-bold text-gray-500">POWERED BY:{process.env.EXPO_PUBLIC_APP_OWNER}</Text>
                    <Text className="text-xs font-bold text-gray-500">VERSION:{process.env.EXPO_PUBLIC_APP_VERSION}</Text>
                </View>
            </Animated.View>

            <StatusBar hidden={true} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },



});
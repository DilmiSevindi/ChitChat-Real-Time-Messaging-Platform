import { UserRegistrationData, useUserRegistration } from "../components/UserContext";

const API = process.env.EXPO_PUBLIC_APP_URL + "/BerryBuzz"

export const createAccount = async (
    UserRegistrationData: UserRegistrationData
) =>{
    // console.log(UserRegistrationData.firstName)

    let formData = new FormData();
    formData.append("firstName",UserRegistrationData.firstName);
    formData.append("lastName",UserRegistrationData.lastName);
    formData.append("countryCode",UserRegistrationData.countryCode);
    formData.append("contactNo",UserRegistrationData.contactNo);
    formData.append("profileImage",{
        uri:UserRegistrationData.profileImage,
        name:"profile.jpg",
        type:"image/jpg",
    }as any);

    const response = await fetch(API+"/UserController",{
        method: "POST",
        body: formData,
    });

    if(response.ok){
        const json = await response.json();
        return json;
    }else{
        return "OOPS Account creation failed";
    }

};

export const uploadProfileImage = async (userId:string, imageUri: string) => {
  let formData = new FormData();
  formData.append("userId", userId);
  formData.append("profileImage", {
    uri: imageUri,
    type: "image/png", // change if PNG
    name: "profile.png",
  } as any);

  const response = await fetch(API + "/ProfileController", {
    method: "POST",
    body: formData,
  });
  if (response.ok) {
    return await response.json();
  } else {
    console.warn("Profile image uploading failed!");
  }
};
import { Platform } from "react-native";

const Fonts = {
    ArabicBold: Platform.OS == 'ios' ? 'PingAR+LT-Heavy' : 'PingAR+LT-Heavy',
    ArabicRegular: Platform.OS == 'ios' ? 'PingAR+LT-Regular' : 'PingAR+LT-Medium',
    ArabicMedium: Platform.OS == 'ios' ? 'PingAR+LT-Medium' : 'PingAR+LT-Medium',
};

export default Fonts;

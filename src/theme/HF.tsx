import {PermissionsAndroid} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import ImagePicker from 'react-native-image-crop-picker';
import moment from 'moment';
import GeneralThunks from 'store/general/thunks';
import 'moment/locale/ar';
export const StatuesText = (statues: any) => {
  if (statues == 0) return 'جارى تجهيز الطلب';
  else if (statues == 1) return 'تم تنفيذ الطلب';
  else if (statues == 2) return 'تم شحن الطلب';
  else if (statues == 3) return 'تم التسليم';
  else if (statues == 4) return 'فشل استلام الطلب';
};

export const ReturnStatuesText = (statues: any) => {
  if (statues == 0) return 'نقوم بمعالجة الطلب';
  else if (statues == 1) return 'تم تحديد موعد استلام البوكس';
  else if (statues == 2) return 'تم مراجعة محتويات البوكس';
  else if (statues == 3) return 'تم ارجاع الفلوس الى حسابك البنكي';
  else if (statues == 4) return 'فشل استلام الطلب';
  else if (statues == 5) return 'تم الغاء الطلب';
};
export const StatuesTextColors = (statues: any) => {
  if (statues == 0) return '#FF8411';
  else if (statues == 1) return '#4AAF57';
  else if (statues == 2) return '#4AAF57';
  else if (statues == 3) return '#4AAF57';
  else if (statues == 4) return '#F75555';
  else if (statues == 5) return '#F75555';
};

export function leftFillNum(num: number, targetLength: number) {
  return num.toString().padStart(targetLength, '0');
}

export const requestCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Cool Photo App Camera Permission',
        message:
          'Cool Photo App needs access to your camera ' +
          'so you can take awesome pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can use the camera');
    } else {
      console.log('Camera permission denied');
    }
  } catch (err) {
    console.warn(err);
  }
};

export const pickImageFromGallary = (
  setImages: any,
  multiple: boolean,
  maxFiles: number,
  dispatch?: any,
  setLoading?: any,
  cropping?: boolean,
) => {
  ImagePicker.openPicker({
    multiple: multiple,
    maxFiles: maxFiles,
    mediaType: 'photo',
    cropping: cropping,
  }).then(images => {
    !multiple && setLoading(true);
    setImages(images)
    const formData = new FormData();
    formData.append(`file`, {
      uri: `file://${images?.path}`,
      type: images?.mime,
      name: images?.filename,
    });
    multiple
      ? setImages(images)
      : dispatch(GeneralThunks.doUploadFile(formData)).then(() =>
          setLoading(false),
        );
  });
};

export const pickVideoFromGallary = (
  dispatch: any,
  setImages?: any,
  setLoading?: any,
  notUpload?: boolean,
) => {
  ImagePicker.openPicker({
    multiple: false,
    maxFiles: 1,
    mediaType: 'video',
  }).then(images => {
    setLoading(true);
    setImages(images);
    const formData = new FormData();
    formData.append(`file`, {
      uri: images?.sourceURL,
      type: images?.mime,
      name: images?.filename,
    });
    !notUpload
      ? dispatch(GeneralThunks.doUploadFile(formData)).then(() => {
          setLoading(false);
        })
      : setLoading(false);
  });
};

export const subscribeToTopic = async () => {
  messaging()
    .subscribeToTopic('SavterApp')
    .then(() => {});
};

export const getToken = async (setToken?: any) => {
  const token = await messaging().getToken();
  console.error(token);
  setToken(token);
};

export const remoteMessage = () => {
  messaging().onNotificationOpenedApp(remoteMessage => {
    console.log(
      'Notification caused app to open from background state:',
      remoteMessage.notification,
    );
  });

  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage.notification,
        );
      }
    });
};

export const requestPermissions = async () => {
  const authStatus = await messaging().requestPermission();
  const Enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (Enabled) {
    console.warn('Permission', authStatus);
  }
};

export const CalcuteCartPieces = (item: any) => {
  let count = 0;
  for (let index = 0; index < item?.length; index++) {
    count += item[index]?.quantity;
  }
  return count;
};

export const CalcuteTotal = (CartItems: any) => {
  var total = 0;
  for (let i = 0; i < CartItems?.length; i++) {
    total =
      total +
      CartItems[i]?.quantity *
        (CartItems[i]?.discount_price == null
          ? CartItems[i]?.price
          : CartItems[i]?.discount_price);
  }
  return total;
};

// export const CalcuteBoxTotal = (CartItems: any,CustomBoxIds?:any) => {
//   console.error(JSON.stringify(CartItems));

//   var total = 0;
//   for (let i = 0; i < CartItems?.length; i++) {
//     total =
//       total +
//       1 *
//         (CartItems[i]?.discount_price == null
//           ? CartItems[i]?.price
//           : CartItems[i]?.discount_price);
//   }
//   return total;
// };
export const CalcuteBoxTotal = (CartItems: any, CustomBoxIds?: any) => {
  var total = 0;

  for (let i = 0; i < CartItems?.length; i++) {
    const cartItem = CartItems[i];
    let itemPrice =
      cartItem?.discount_price == null
        ? cartItem?.price
        : cartItem?.discount_price;

    // Check if the cart item has variants and if any of these variants are in CustomBoxIds
    if (cartItem?.variants?.length > 0 && CustomBoxIds?.length > 0) {
      for (let j = 0; j < cartItem?.variants.length; j++) {
        const variant = cartItem?.variants[j];
        const customBoxItem = CustomBoxIds.find(
          (boxItem: any) => boxItem.id === variant.id,
        );

        if (customBoxItem) {
          // If the variant id is found in CustomBoxIds, use its price/discount_price
          itemPrice =
            variant.discount_price == null
              ? variant.price
              : variant.discount_price;
          break; // Exit the loop since we found the relevant variant
        }
      }
    }

    total += itemPrice;
  }

  return total;
};

export const CalcuteBoxTotal2 = (CartItems: any, CustomBoxIds?: any) => {
  var total = 0;

  for (let i = 0; i < CartItems?.length; i++) {
    const cartItem = CartItems[i];
    let itemPrice =
      cartItem?.discount_price == null
        ? cartItem?.price
        : cartItem?.discount_price;

    // Check if the cart item has variants and if any of these variants are in CustomBoxIds
    if (cartItem?.variants?.length > 0 && CustomBoxIds?.length > 0) {
      for (let j = 0; j < cartItem.variants.length; j++) {
        const variant = cartItem.variants[j];
        const customBoxItem = CustomBoxIds.find(
          (boxItem: any) => boxItem.id === variant.id,
        );

        if (customBoxItem) {
          // If the variant id is found in CustomBoxIds, use its price/discount_price
          itemPrice =
            variant.discount_price == null
              ? variant.price
              : variant.discount_price;
          break; // Exit the loop since we found the relevant variant
        }
      }
    }

    total += itemPrice;
  }

  return total;
};
export const CalcutePoints = (CartItems: any) => {
  var total = 0;
  for (let i = 0; i < CartItems?.length; i++) {
    total = total + CartItems[i]?.quantity * CartItems[i]?.bonus_points;
  }
  return total;
};

export const DateFormatter = (date: any) => {
  moment.locale('ar');

  const dateDifferenceInTime = new Date().getTime() - new Date(date).valueOf();
  const dateDifferenceInDays = dateDifferenceInTime / (1000 * 60 * 60 * 24);

  if (dateDifferenceInDays < 1) {
    return moment(new Date(date).valueOf()).format('LT'); // 10:04 ص
  } else if (dateDifferenceInDays < 2) {
    return 'أمس';
  } else if (dateDifferenceInDays <= 7) {
    return moment(new Date(date).valueOf()).format('dddd'); // Day of the week in Arabic
  } else {
    return moment(new Date(date).valueOf()).format('l'); // Date in Arabic format
  }
};

export const FormatInArabic = (dateString: any) => {
  const date = new Date(dateString);
  date.setHours(date.getHours() + 3);
  const options: any = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  const formattedDate = date.toLocaleDateString('ar-EG', options);
  return formattedDate;
};

export const ShortFormatInArabic = (dateString: any) => {
  const date = new Date(dateString);
  date.setHours(date.getHours() + 3);
  const options: any = {year: 'numeric', month: 'long', day: 'numeric'};
  const formattedDate = date.toLocaleDateString('ar-EG', options);
  return formattedDate;
};

export function isInt(n: any) {
  return n % 1 === 0;
}

export function handleInfinityScroll(event: any) {
  let mHeight = event?.nativeEvent.layoutMeasurement.height;
  let cSize = event?.nativeEvent.contentSize.height;
  let Y = event?.nativeEvent.contentOffset.y;
  if (Math.ceil(mHeight + Y) >= cSize) return true;
  return false;
}

export function formatData(index: any, dataLength: any) {
  const isLastItem = index === dataLength - 1 && dataLength % 2 !== 0;
  return isLastItem;
}

export function getRandomNumber() {
  return Math.floor(Math.random() * (80 - 40 + 1)) + 40;
}

function getRandomInt(min: any, max: any) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateRandomNumbers() {
  const min = 30;
  const max = 99;
  const diffMin = 7;
  const diffMax = 11;
  const numbers = [];
  let currentNumber = Math.floor(
    Math.random() * (max - min - 3 * diffMax) + min,
  );
  numbers.push(currentNumber);
  for (let i = 1; i < 3; i++) {
    let nextNumber =
      currentNumber +
      Math.floor(Math.random() * (diffMax - diffMin + 1) + diffMin);
    if (nextNumber > max) {
      nextNumber = max - (3 - i) * diffMin;
    }
    numbers.push(nextNumber);
    currentNumber = nextNumber;
  }
  numbers.push(99);
  return numbers.sort((a, b) => a - b);
}

export const recordVideoFromGallary = (
  dispatch: any,
  setImages?: any,
  setLoading?: any,
  notUpload?: boolean,
) => {
  ImagePicker.openCamera({
    multiple: false,
    maxFiles: 1,
    mediaType: 'video',
  }).then(images => {
    setLoading(true);
    setImages(images);
    const formData = new FormData();
    formData.append(`file`, {
      uri: images?.sourceURL,
      type: images?.mime,
      name: images?.filename,
    });
    !notUpload
      ? dispatch(GeneralThunks.doUploadFile(formData)).then(() => {
          setLoading(false);
        })
      : setLoading(false);
  });
};

// const uploadVideo = async (file) => {
//     const url = 'https://your-server.com/upload'; // Replace with your upload URL
//     const chunkSize = 1024 * 1024; // 1MB chunk size
//     const totalChunks = Math.ceil(file.size / chunkSize);

//     setIsUploading(true);
//     setUploadProgress(0);

//     for (let i = 0; i < totalChunks; i++) {
//       const start = i * chunkSize;
//       const end = Math.min(start + chunkSize, file.size);
//       const chunk = file.uri.slice(start, end);

//       const formData = new FormData();
//       formData.append('file', {
//         uri: chunk,
//         type: file.type,
//         name: file.name,
//       });

//       try {
//         const response = await fetch(url, {
//           method: 'POST',
//           body: formData,
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         });

//         if (response.ok) {
//           setUploadProgress((prev) => prev + (1 / totalChunks));
//         } else {
//           throw new Error('Upload failed');
//         }
//       } catch (error) {
//         console.error('Upload failed', error);
//         setIsUploading(false);
//         return;
//       }
//     }

//     setIsUploading(false);
//   };

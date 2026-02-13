import dynamicLinks from '@react-native-firebase/dynamic-links';
import { Share } from 'react-native';
import ReelsSlice from 'store/Reels';
import ReelsThunks from 'store/Reels/thunks';

const generateLink = async (id: any) => {
  try {
    const link = await dynamicLinks().buildShortLink({
      link: `https://savter.page.link/y1E4?Reel=${id}`,
      domainUriPrefix: 'https://savter.page.link',
      android: {
        packageName: 'com.savter',
      },
      ios: {
        appStoreId: '6479172516',
        bundleId: 'com.syvter',
      },
    })
    console.log('link:', link)
    return link
  } catch (error) {
    console.log('Generating Link Error:', error)
  }
}

export const ShareExample = () => {
  const onShare = async () => {
    try {
      const result = await Share.share({
        title: 'App link',
        message: 'Please install this app and stay safe , AppLink :https://play.google.com/store/apps/details?id=nic.goi.aarogyasetu&hl=en',
        url: 'https://play.google.com/store/apps/details?id=nic.goi.aarogyasetu&hl=en'
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      alert(error.message);
    }
  };
}
export const _ShareReelFunction = async (id: any, dispatch: any, index: any, item: any) => {
  const getLink = await generateLink(id)
  dispatch(
    ReelsSlice.changeReelLikesCount({
      index: index,
      likes_count: item?.likes_count + 1,
    }),
  );
  try {
    const result = await Share.share({
      message: getLink,
    });
    if (result.action === Share.sharedAction) {
      dispatch(ReelsThunks.doShareReel(id)).then(() => {
        dispatch(ReelsThunks.doGetReelsNumbers(id));
      })
    } else if (result.action === Share.dismissedAction) {
    }
  } catch (error) {
    console.log('Sharing Error:', error)
  }
}

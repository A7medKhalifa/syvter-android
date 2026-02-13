import dynamicLinks from '@react-native-firebase/dynamic-links';
import {Share } from 'react-native';

const generateLink = async (id: any) => {
  try {
    const link = await dynamicLinks().buildShortLink({
      link: `https://savter.page.link/y1E4?product=${id}`,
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

export const onSharePressed = async (id: any) => {
  const getLink = await generateLink(id)
  try {
    Share.share({
      message: getLink,
    });
  } catch (error) {
    console.log('Sharing Error:', error)
  }
}

import {Dimensions, Platform, StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';
const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  LottieContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Lottie: {
    height: 350,
    width: 350,
  },
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  ScrollView: {
    marginTop: 20,
  },
  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  RowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  OrderAgainText: {
    fontSize: 13,
    fontWeight: '500',
    fontFamily: Fonts.ArabicBold,
    color: Colors.black,
  },
  PlaceholderContainer: {
    alignItems: 'center',
    gap: 20,
  },
  PlaceholderText: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: Fonts.ArabicMedium,
    color: '#353A62',
    textAlign: 'center',
    width: '95%',
  },
  FlatList: {
    flexDirection: 'row-reverse',
    marginTop: 20,
    marginBottom: 15,
  },
  divider: {
    width: 2,
  },
  RatingCardContainer: {
    width: '100%',
    padding: 20,
    borderWidth: 1,
    borderColor: '#f2f2f2',
    borderRadius: 16,
    marginTop: 15,
  },
  AvatarContainer: {
    height: 55,
    width: '15%',
    backgroundColor: '#fafafa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F6F6F6',
  },
  Avatar: {
    height: '100%',
    width: '100%',
  },
  TitlesContainer: {
    width: '85%',
    paddingRight: 3,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  Title: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Fonts.ArabicMedium,
    color: Colors.black,
    textAlign: 'right',
  },
  Price: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Fonts.ArabicMedium,
    color: Colors.primary,
    textAlign: 'right',
  },
  Date: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.dWhite,
    fontFamily: Fonts.ArabicMedium,
  },
  description: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.ddWhite,
    fontFamily: Fonts.ArabicMedium,
    textAlign: 'right',
  },
  ImagesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 10,
    flexWrap: 'wrap',
  },
  RateImage: {
    height: 80,
    width: 80,
    borderRadius: 5,
    marginLeft: 10,
    marginBottom: 5,
  },
  divider2: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 13,
  },
  Edit: {
    textAlign: 'center',
    color: Colors.black,
    fontFamily: Fonts.ArabicBold,
    fontWeight: '500',
  },
  Delete: {
    textAlign: 'center',
    color: Colors.error,
    fontFamily: Fonts.ArabicBold,
    fontWeight: '500',
  },
  SuccessContainer: {
    padding: 20,
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 28,
    alignItems: 'center',
    paddingVertical: 35,
  },
  FakeView: {
    height: 40,
  },
  SuccessImage: {
    width: 190,
    height: 180,
    resizeMode: 'contain',
  },
  SuccessTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: Fonts.ArabicBold,
    color: Colors.secBlack,
    textAlign: 'center',
    marginTop: 10,
  },
  SuccessSubTitle: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: Fonts.ArabicMedium,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginVertical: 15,
    marginBottom: 35,
    paddingHorizontal: 10,
  },
  RowBettween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

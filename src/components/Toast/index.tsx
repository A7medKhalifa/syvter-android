import React from 'react';
import {View, Text, Animated} from 'react-native';
import {styles} from './styles';
import {ErrorToast, SuccesToast} from 'assets/svgs';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppSlice, {selectAppHasError, selectAppMessage} from 'store/app';
import AuthSlice, {selectAuthHasError, selectAuthMessage} from 'store/auth';
import GeneralSlice, {
  selectGeneralHasError,
  selectGeneralMessage,
} from 'store/general';
import ReelsSlice, {selectReelsHasError, selectReelsMessage} from 'store/Reels';

const CustomToast = ({type}: {type?: string}) => {
  const dispatch = useAppDispatch();
  const AppMessage = useAppSelector(selectAppMessage);
  const AuthMessage = useAppSelector(selectAuthMessage);
  const GeneralMessage = useAppSelector(selectGeneralMessage);
  const ReelsMessage = useAppSelector(selectReelsMessage);

  const AppHasError = useAppSelector(selectAppHasError);
  const AuthHasError = useAppSelector(selectAuthHasError);
  const GeneralHasError = useAppSelector(selectGeneralHasError);
  const ReelsHasError = useAppSelector(selectReelsHasError);

  const Condtion = () => {
    if (AppMessage != '') {
      return AppMessage;
    } else if (AuthMessage != '') {
      return AuthMessage;
    } else if (GeneralMessage != '') {
      return GeneralMessage;
    } else if (ReelsMessage != '') {
      return ReelsMessage;
    }
  };

  const Error = AppHasError || AuthHasError || GeneralHasError || ReelsHasError;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(AppSlice.changeAppMessage(''));
      dispatch(GeneralSlice.changeGeneralMessage());
      dispatch(AuthSlice.changeAuthMessage());
      dispatch(ReelsSlice.chnageReelsMessage());

      dispatch(AppSlice.changeAppHasError(false));
      dispatch(AuthSlice.changeAuthHasError());
      dispatch(ReelsSlice.chnageReelsMessage());
      dispatch(GeneralSlice.changeGeneralHasError());
    }, 3000);
    return () => clearTimeout(timer);
  }, [Condtion]);

  return (
    Condtion() != undefined && (
      <View style={styles.container}>
        {!Error ? (
          <Animated.View style={[styles.toastContainer, {}]}>
            <Text style={styles.toastText}>{Condtion()}</Text>
            <SuccesToast />
          </Animated.View>
        ) : (
          <Animated.View style={[styles.ErrorToastContainer, {}]}>
            <Text style={styles.toastText}>{Condtion()}</Text>
            <ErrorToast />
          </Animated.View>
        )}
      </View>
    )
  );
};

export default CustomToast;

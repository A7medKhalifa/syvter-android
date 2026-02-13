import { View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import Form from './components/Form'

const EditPasswordScreen = () => {
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <KeyboardAwareScrollView
        scrollEnabled={false}
        enableOnAndroid={true}
        extraScrollHeight={0}
        contentContainerStyle={styles.contentContainerStyle}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: 20 }}>
          <TitleBackHeader light Title='تغيير كلمة المرور' />
        </View>
        <Form />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  )
}

export default EditPasswordScreen
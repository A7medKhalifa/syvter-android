import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import Form from './components/Form'

const EditProfileScreen = () => {
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={0}
        contentContainerStyle={styles.contentContainerStyle}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}>
        <TitleBackHeader Title='تعديل بيانات الحساب' />
        <Form />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  )
}

export default EditProfileScreen
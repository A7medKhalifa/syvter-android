import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { useNavigation } from '@react-navigation/native'

const SkipButton = () => {
  const navigation = useNavigation<any>()
  return (
    <TouchableOpacity onPress={() => navigation.replace('App')} activeOpacity={.8} style={styles.Container}>
      <Text style={styles.Title}>تخطي</Text>
    </TouchableOpacity>
  )
}

export default SkipButton
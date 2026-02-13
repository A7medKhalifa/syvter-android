import React from 'react'
import { Platform, Text, TouchableOpacity } from 'react-native'
import { Apple, Google } from 'assets/svgs'
import { styles } from './styles'


const SocialButton = ({
  Type,
  onPress
}: {
  Type?: string
  onPress?: any
}) => {
  return (
    Type != 'Google' ?
      <TouchableOpacity onPress={onPress} style={styles.Container}>
        <Text style={styles.Title}>ابل</Text>
        <Apple />
      </TouchableOpacity>
      :
      <TouchableOpacity onPress={onPress} style={[styles.Container, { width: Platform.OS == 'ios' ? '47%' : '100%' }]}>
        <Text style={styles.Title}>جوجل</Text>
        <Google />
      </TouchableOpacity>
  )
}

export default SocialButton
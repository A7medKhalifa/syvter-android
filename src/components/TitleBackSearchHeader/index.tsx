import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import { BackArrow, Close, Search } from 'assets/svgs'
import { styles } from './styles'
import { Colors } from 'theme/colors'
import { useNavigation } from '@react-navigation/native'

const TitleBackHeader = ({
  Title,
  light,
  value,
  setValue,
  hasSearch
}: {
  Title?: string
  light?: boolean
  value?: string;
  setValue?: any;
  hasSearch?: boolean
}) => {
  const { goBack } = useNavigation()
  const [search, setSearch] = React.useState(false)
  return (
    <View style={styles.Container}>
      {search ?
        <TouchableOpacity activeOpacity={.8} style={styles.SearchContainer}>
          <TouchableOpacity onPress={() => setSearch(false)} style={styles.FilterContainer}>
            <Close stroke={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.TextContainer}>
            <TextInput
              value={value}
              placeholder='بحث'
              placeholderTextColor={Colors.ddWhite}
              style={styles.Input}
              onChangeText={(val: any) => setValue(val)}
            />
            <Search />
          </View>
        </TouchableOpacity>
        :
        <>
          {
            hasSearch ?
              <TouchableOpacity activeOpacity={1} style={styles.BackButton2}>
                {/* <Search /> */}
              </TouchableOpacity>
              :
              <TouchableOpacity onPress={() => setSearch(true)} activeOpacity={.8} style={styles.BackButton}>
                <Search />
              </TouchableOpacity>
          }

          <Text style={[styles.Title, { color: light ? Colors.white : Colors.black }]}>{Title}</Text>
          <TouchableOpacity onPress={() => goBack()} activeOpacity={.8} style={styles.BackButton}>
            <BackArrow stroke={light ? Colors.white : Colors.black} />
          </TouchableOpacity>
        </>
      }
    </View>
  )
}

export default TitleBackHeader
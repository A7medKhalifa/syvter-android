import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { Filter, Search } from 'assets/svgs'
import { Colors } from 'theme/colors'

const SearchHeader = ({
    hasFilter,
    value,
    setValue
}: {
    hasFilter?: boolean;
    value?: string;
    setValue?: any
}) => {

    return (
        <View style={styles.container}>
            <View style={styles.SearchContainer}>
                {hasFilter && <TouchableOpacity style={styles.FilterContainer}>
                    <Filter />
                </TouchableOpacity>}
                <View style={styles.TextContainer}>
                    <TextInput
                        placeholder='بحث'
                        value={value}
                        onChangeText={(val: any) => setValue(val)}
                        placeholderTextColor={Colors.ddWhite}
                        style={[styles.Input, { width: hasFilter ? '80%' : '100%', }]}
                    />
                    <Search />
                </View>
            </View>
        </View >
    )
}

export default SearchHeader
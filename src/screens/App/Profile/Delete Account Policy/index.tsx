import React from 'react'
import { ScrollView, View } from 'react-native'
import { styles } from './style'
import { SafeAreaView } from 'react-native-safe-area-context'
import TitleBackHeader from 'components/TitleBackHeader'
import { BigMinus } from 'assets/svgs'
import AnimatedAcordion from './components/Acordion'
import { DeletePolicy } from 'theme/Dummy'
import Button from 'components/Button'
import DeleteAccountModal from './components/DeleteAccountModal'

const DeleteAccountPolicyScreen = () => {
    const [isVisible, setIsVisable] = React.useState(false)
    return (
        <>
            <SafeAreaView edges={['top']} style={styles.Container} >
                <DeleteAccountModal isVisible={isVisible} setIsVisable={setIsVisable} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <TitleBackHeader Title='حذف الحساب' />
                    <BigMinus style={styles.Icon} />
                    <AnimatedAcordion data={DeletePolicy} />
                    <Button Error Title='حذف الحساب' style={{ marginTop: 30 }} onPress={() => { setIsVisable(true) }} />
                </ScrollView>
            </SafeAreaView>
        </>
    )
}

export default DeleteAccountPolicyScreen
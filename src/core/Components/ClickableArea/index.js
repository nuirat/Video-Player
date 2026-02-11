import { styles } from './AreaStyles';
import { Text, Pressable } from 'react-native';
// import { colors } from '../../../assets/Data/Colors';

const defaultComponent = <Text>Hello World!</Text>;

const ClickableArea = ({disabled=false, background='transparent', onPress, borderColor='black', width='100%', height=150, isClicked=false, justify='center', align='center', component=defaultComponent, clickedBackground='transparent' }) => {
    return (
        <Pressable
            onPress={onPress} 
            disabled={disabled}
            style={[
                styles.root,
                {
                    width: width,
                    height: height,
                    alignItems: align,
                    justifyContent: justify,
                    borderColor: borderColor,
                },
                background && {backgroundColor: background},
                isClicked && { clickedBackground: clickedBackground },
            ]}
        >
            {component}
        </Pressable>
    )
};

export default ClickableArea
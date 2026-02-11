import { View } from 'react-native'

const CustomCircleComponent = ({color, withLink=false}) => {
    return (
      <View>
        <View
        style={{
          width: 9.79,
          height: 9.79,
          borderRadius: 50,
          backgroundColor: 'transparent',
          borderColor: color,
          borderWidth: 3,
        }}
      />
      { withLink && <View
        style={{
          width: 1,
          height: 20,
          marginTop: 2,
          marginLeft: 4,
          backgroundColor: 'transparent',
          borderLeftColor: color,
          borderLeftWidth: 1,
        }}
      />}
      </View>
    );
};

export default CustomCircleComponent
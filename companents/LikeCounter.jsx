import { useState } from 'react';
import {Pressable, Text, View} from 'react-native';

export default function LikeCounter(){
    const [likes,setLikes] = useState(0)
    return(
        <View>
        <Pressable onPress={()=>setLikes(likes < 10 ? likes + 1 : 0)}>
            <Text>Increase the number:</Text>
            <Text>+❤ {likes}</Text>
        </Pressable>
        <Pressable onPress={()=>setLikes(likes > 0 ? likes - 1 : 0)}>
            <Text>Decrease the number:</Text>
             <Text>-❤ {likes}</Text>
        </Pressable>
        </View>
    );
}

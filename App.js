import { StatusBar } from 'expo-status-bar';
import { useContext, useState, createContext, useEffect} from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

var EventEmitter = require('eventemitter3');

  const GlobalClickCountContext = createContext([0, () => {}]);

export const globalEvent = new EventEmitter();
export default function App() {


  //let clickCount = 0;
  const [clickCount, setClickCount] = useState(0);

  const [globalClickCount, setGlobalClickCount] = useState(0);


  const generateRandomColor = () => {
  console.log('generateColor() called');
  const randomColor = Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0');
  return `#${randomColor}`;
};

function SomeComponent(props) {

  const [globalClickCount, setGlobalClickCount] = useContext(GlobalClickCountContext);

  return (
    <>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 },
          { backgroundColor: generateRandomColor() }
        ]}
      >
        SomeComponent
      </Text>

      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        들어온 데이터 {props.clickCount}
      </Text>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        글로벌 클릭 카운트: {globalClickCount}
      </Text>

      <Button 
        title="버튼이다!" 
        onPress={(e) => { props.onClick()}} 
      />
      <Button 
        title="글로벌 버튼이다!" 
        onPress={(e) => { setGlobalClickCount(globalClickCount + 1)}} 
      />
      <NestedComponent01 clickCount={props.clickCount} onClick={(e)=> { props.onClick ()}}/>
      <NestedComponent02 clickCount={props.clickCount} onClick={(e)=> { props.onClick ()}}/>
        <NestedComponent03 />
        </>
  );
}

function NestedComponent01(props) {
    const [globalClickCount, setGlobalClickCount] = useContext(GlobalClickCountContext);

  return (
    <>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 },
          { backgroundColor: generateRandomColor() }
        ]}
      >
        NestedComponent01
      </Text>

      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        들어온 데이터 {props.clickCount}
      </Text>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        글로벌 클릭 카운트: {globalClickCount}
      </Text>
      <Button 
        title="버튼이다!" 
        onPress={(e) => {props.onClick() }} 
      />
    </>
  );
}
function NestedComponent02(props) {
    const [globalClickCount, setGlobalClickCount] = useContext(GlobalClickCountContext);

  return (
    <>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 },
          { backgroundColor: generateRandomColor() }
        ]}
      >
        NestedComponent02
      </Text>

      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        들어온 데이터 {props.clickCount}
      </Text>
      <Text 
        style={[
          { fontWeight: 'bold' },
          { fontSize: 20 }
        ]}
      >
        글로벌 클릭 카운트: {globalClickCount}
      </Text>
      <Button 
        title="버튼이다!" 
        onPress={(e) => {props.onClick() }} 
      />
    </>
  );
}
function NestedComponent03(props) {
  const [myNumber, setMyNumber] = useState(10);
  return (
    <>
      <Text style={[{ fontWeight: 'bold' }, 
        { fontSize: 20 }, 
        { backgroundColor: generateRandomColor() }]}>
        NestedComponent03
      </Text>
<Text style={[{ fontWeight: 'bold' }, { fontSize: 20 }]}>
        myNumber: {globalClickCount}
      </Text>
     
      <Button title="myNumber 증가!" onPress={(e) => { setMyNumber(myNumber + 1) }} />
       <Button title="emit event show toast!" onPress={(e) => { 
          globalEvent.emit('show taost', myNumber);
        }} />
    </>
  );
}

function EvenNumberTitle(props) {
  if (props.isEven) {
    return <Text>짝수입니다!</Text>;
  }
  return null;
}

  const showToast = (someValue) => {
    Toast.show({
      type: 'success',
      text1: `someValue: ${someValue}`,
      text2: 'This is some something 👋'
    });
  }

  useEffect(() => {
  console.log('useEffect called');

  const handler = (data) => {
    console.log('===== globalEvent on =====');
    console.log(data);
    console.log('==========================');
    showToast(data);
  };


}, []);

  return (
    <GlobalClickCountContext.Provider value={[globalClickCount, setGlobalClickCount]}>

  
<View style={[styles.container, { backgroundColor: generateRandomColor() }]}>

<EvenNumberTitle isEven={clickCount % 2 ===0}/>

  <Text 
    style={[
      { fontWeight: 'bold' },
      { fontSize: 20 },
      { backgroundColor: generateRandomColor() }
    ]}
  >
    연습 ㄱㄱㄱㄱㄱ!
  </Text>

  <Text 
    style={[styles.boldText, { backgroundColor: generateRandomColor() }]}
  >
    오늘도 빡코딩!
  </Text>

  <Text style={styles.boldText}>
    클릭수! {clickCount}
  </Text>

  <StatusBar style="auto" />

  <Button 
    title="버튼이다!" 
    onPress={(e) => {
      setClickCount(clickCount + 1);
    }} 
  />
<Button 
    title="글로벌 버튼이다!" 
    onPress={(e) => {
      setGlobalClickCount(globalClickCount + 1);
    }} 
  />
<Button title="토스트 띄우기" onPress={(e)=>{
  showToast(clickCount);
}}
/>

    <SomeComponent clickCount={clickCount} onClick={(e) => {
      setClickCount(clickCount + 1);
    }
  }
    />

</View>
<Toast/>
</GlobalClickCountContext.Provider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

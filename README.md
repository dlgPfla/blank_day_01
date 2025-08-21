# blank_day_01

25_상반기 Summer UpSkill 스터디
https://www.youtube.com/watch?v=cAE0bEUMcuY&t=870s <-영상 보고 따라함

React Native + Expo로 연습한 프로젝트.
처음부터 완성도 있는 앱을 만들기보다는, Expo 환경 적응 + RN 기본 흐름을 익히는 데 집중함.  

## 개발 환경
React Native CLI: 세팅 복잡, 프로덕션용
Expo: 빠른 개발 & 학습용, CLI보다 간단

## 생성
```bash
npx create-expo-app blank_day_01
cd blank_day_01
npx expo start
```
실행 방법:
```bash
npm run android → 에뮬레이터 / 실제 기기
npm run ios → Mac + Xcode 필요
npm run web → 브라우저 실행
```
---
## 핵심 개념 정리

### 1. Expo & React Native
- **Expo**: RN 개발을 쉽게 해주는 툴체인. `npx expo start`로 바로 실행 가능.  
- **장점**: 빠른 실행, 번들링 자동화, 디바이스 미리보기 지원.  
- **주의**: 네이티브 모듈이 제한적이라 필요시 eject 고려.

### 2. 상태 관리 (`useState`)
- **의미**: 컴포넌트에서 값이 변하면 화면도 자동으로 갱신되게 하는 장치.  
- **예시**: `const [count, setCount] = useState(0)`  
- **중요 포인트**: 상태가 바뀌면 리렌더링이 일어나 UI에 반영됨.

### 3. 이벤트 처리 (`onPress`)
- RN에서는 DOM이 없으므로 `onClick` 대신 `onPress` 사용.  
- 버튼, 터치 영역에서 사용자 입력을 감지해 동작 실행.

### 4. Context API
- **문제**: 여러 컴포넌트에 데이터를 전달할 때 props drilling이 심해짐.  
- **해결**: Context를 사용해 전역 상태로 관리 → 어디서든 접근 가능.  
- Redux 같은 상태관리 라이브러리 쓰기 전 기본기로 알맞음.

### 5. Toast (알림 메시지)
- **목적**: 화면에 잠깐 뜨는 피드백 UI (예: 저장 완료).  
- **중요성**: UX 향상 → 사용자가 동작이 성공/실패했는지 바로 알 수 있음.

### 6. EventEmitter
- **의미**: 독립된 컴포넌트 간에 “이벤트 발생 → 다른 컴포넌트 반응” 구조 구현.  
- **예시**: 버튼 클릭 시 특정 이벤트 발행 → 다른 화면에서 리스너가 받아 처리.  
- 작은 앱에서는 잘 안 쓰지만, 이벤트 기반 구조 연습용으로 좋음.

---


## 실행 방법
```bash
npm install
npx expo start

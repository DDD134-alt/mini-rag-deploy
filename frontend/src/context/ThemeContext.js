import { createContext, useContext, useEffect, useState } from "react";

// ① Context 만들기: 테마 값(mode)과 바꾸는 함수(toggleTheme)를 담을 "통로"
const ThemeContext = createContext(null);

const STORAGE_KEY = "theme"; // localStorage 키

// 처음 테마: 저장된 값 → 없으면 OS 설정(다크 모드 여부) → 기본 light
export const getInitialTheme = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// ② Provider: 앱 전체를 감싸서 어디서든 테마 값을 꺼내 쓸 수 있게 함
// children : <>열림태그와 </>닫힘태그 사이에 들어있는 전체
export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialTheme);

  // 테마가 바뀌면 <html data-theme="dark"> 로 표시 → index.css 의 CSS 변수가 바뀜

  // useEffect : [의존성 배열] 값이 바뀌면 Effect 실행

  // mount     : 컴포넌트가 화면에 처음 나타나는 시점
  // update    : State나 Props 등이 변경되어 컴포넌트가 다시 렌더링되는 단계
  // unmount   : 컴포넌트가 화면에서 제거되는 시점
  // rendering : 컴포넌트 함수가 실행되어 화면을 계산하는 과정

  // 의존성배열[]
  // []     : 빈 값 일때 마운트 이후 Effect 한 번 실행
  // [값]   : 마운트 이후 실행 + 값이 변경되면 Effect 재실행
  // 빈배열 : 랜더링이 완료될때마다 Effect 실행

  // 컴포넌트가 다시 렌더링되는 시점을 알기 위해 의존성 배열에는 use State, props 값을 입력

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const toggleTheme = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// ③ 커스텀 훅: 컴포넌트는 useContext(ThemeContext) 대신 useTheme() 한 줄로 사용
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useTheme 은 <ThemeProvider> 안에서만 쓸 수 있습니다.");
  return ctx;
};

import React, {createContext, useEffect, useReducer} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import MainStack from './src/navigation/MainStack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ImageBackground, StyleSheet} from 'react-native';
import {getApiPath} from './src/constants/apiConstant';
import {FetchUtils} from './src/constants/fetchUtils';

type State = {
  isLoading: boolean;
  userToken: string | null;
};

type Action =
  | {type: 'RESTORE_TOKEN'; token: string | null}
  | {type: 'SIGN_IN'; token: string}
  | {type: 'SIGN_OUT'};

const initialState: State = {
  isLoading: true,
  userToken: null,
};

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {...state, userToken: action.token, isLoading: false};
    case 'SIGN_IN':
      return {...state, userToken: action.token};
    case 'SIGN_OUT':
      return {...state, userToken: null};
    default:
      return state;
  }
};

export const AuthContext = createContext<{
  userToken: string | null;
  signIn: (token: string) => void;
  signOut: () => void;
}>({userToken: null, signIn: () => {}, signOut: () => {}});

const App = (): React.JSX.Element => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const restoreToken = async () => {
      let token: string | null = null;
      try {
        token = await AsyncStorage.getItem('token');
      } catch (e) {
        console.warn('Erreur lecture token', e);
      }
      if (!token) return;

      const response = await FetchUtils({
        url: `${getApiPath().urlNest}/users/ownData`,
        method: 'GET',
        bearer: token,
      });

      if (response.statusCode === 401) {
        return dispatch({type: 'SIGN_OUT'});
      }
      return dispatch({type: 'RESTORE_TOKEN', token});
    };

    restoreToken();
  }, []);

  const authContextValue = {
    userToken: state.userToken,
    signIn: (token: string) => {
      AsyncStorage.setItem('token', token);
      dispatch({type: 'SIGN_IN', token});
    },
    signOut: () => {
      AsyncStorage.removeItem('token');
      dispatch({type: 'SIGN_OUT'});
    },
  };

  // if (state.isLoading) {
  //   return <SplashScreen />;
  // }
  return (
    <AuthContext.Provider value={authContextValue}>
      <SafeAreaProvider>
        <NavigationContainer>
          {/* {state.userToken == null ? <AuthStack /> : <MainStack />} */}
          <MainStack />
        </NavigationContainer>
      </SafeAreaProvider>
    </AuthContext.Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});

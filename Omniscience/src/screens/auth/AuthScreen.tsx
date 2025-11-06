import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  GestureResponderEvent,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './styles/Auth.style';
import {LoginFormData, ProfilFormData} from '../../interface/Formik.interface';
import {Formik} from 'formik';
import * as Yup from 'yup';
import X from '../../assets/images/share/x.svg';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {FetchUtils} from '../../constants/fetchUtils';
import {RootStackParamList} from '../../type/AppScreen';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthContext} from '../../../App';
import {getApiPath} from '../../constants/apiConstant';
import AppBackground from '../../components/AppBackground';

type AuthScreen = 'Login' | 'Register';

type AuthScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Auth = () => {
  const {signIn, userToken} = useContext(AuthContext);
  const navigation = useNavigation<AuthScreenNavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList, 'Auth'>>();
  const {screen: redirectTo, item, courseId}: any = route.params ?? {};
  console.log('route.params ', route.params);
  console.log('item ', item);
  console.log('route.courseId ', courseId);

  const [activeScreen, setActiveScreen] = useState<AuthScreen>('Login');
  const [errorForm, setErrorForm] = useState<string | null>(null);
  const screens: AuthScreen[] = ['Login', 'Register'];
  const buttonText = {
    Login: 'Sign in',
    Register: 'Sign up',
  };
  const url = {
    Login: {url: `${getApiPath().urlNest}/auth/login`, method: 'POST'},
    Register: {url: `${getApiPath().urlNest}/users`, method: 'POST'},
  };

  useEffect(() => {
    if (userToken) {
      if (redirectTo) {
        navigation.navigate('Tabs' as any, {screen: redirectTo});
      } else {
        navigation.goBack();
      }
    }
  }, [userToken]);

  const formFields: Record<
    AuthScreen,
    {name: string; label: string; type: string; placeholder: string}[]
  > = {
    Login: [
      {name: 'email', label: 'Email', type: 'email', placeholder: 'Email'},
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Password',
      },
    ],
    Register: [
      {
        name: 'firstname',
        label: 'Firstname',
        type: 'text',
        placeholder: 'Firstname',
      },
      {
        name: 'lastname',
        label: 'Lastname',
        type: 'text',
        placeholder: 'Lastname',
      },
      {name: 'email', label: 'Email', type: 'email', placeholder: 'Email'},
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Password',
      },
      {
        name: 'confirmPassword',
        label: 'Confirm Password',
        type: 'password',
        placeholder: 'Confirm Password',
      },
    ],
  };

  const validationSchema = {
    Login: Yup.object().shape({
      email: Yup.string()
        .email('Enter valid email')
        .required('This field is required'),
      password: Yup.string()
        .min(6, 'Password is too short')
        .max(25, 'Password is too long')
        .required('This field is required')
        .matches(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{7,}$/,
          'Must contain minimum 7 caracters, at least one uppercase letter, one lowercase letter, one number and one special character',
        ),
    }),
    Register: Yup.object().shape({
      firstname: Yup.string().required('This field is required'),
      lastname: Yup.string().required('This field is required'),
      email: Yup.string()
        .email('Enter valid email')
        .required('This field is required'),

      password: Yup.string()
        .min(6, 'Password is too short')
        .max(25, 'Password is too long')
        .required('This field is required')
        .matches(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{7,}$/,
          'Must contain minimum 7 caracters, at least one uppercase letter, one lowercase letter, one number and one special character',
        ),
      confirmPassword: Yup.string()
        .min(6, 'Password is too short')
        .max(25, 'Password is too long')
        .oneOf([Yup.ref('password')], 'Passwords do not match')
        .required('This field is required'),
    }),
  };

  const initialValues = Object.fromEntries(
    formFields[activeScreen].map(field => [field.name, '']),
  ) as unknown as LoginFormData | ProfilFormData;

  const handleSubmit = async (values: LoginFormData | ProfilFormData) => {
    const data = await FetchUtils({
      url: url[activeScreen].url,
      method: url[activeScreen].method,
      dataObject: values,
    });

    if (data && data.statusCode)
      return setErrorForm('Email or password was invalid.');

    if (data && data.accessToken) {
      const token = data.accessToken;
      signIn(data.accessToken);
      if (redirectTo) {
        if (item) {
          try {
            const bodyData = {
              courseId: item,
              saved: true,
            };
            await FetchUtils({
              url: `${getApiPath().urlNest}/courses`,
              method: 'POST',
              bearer: token,
              dataObject: bodyData,
            });
          } catch (e) {
            console.error('erreur', e);
          }
        }
        navigation.navigate('Tabs' as any, {screen: redirectTo});
      }
    }
  };

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <ScrollView>
          <View style={styles.container}>
            <X
              style={styles.close}
              onPress={() => {
                // if (courseId) {
                //   navigation.navigate('Course', {courseId: courseId});
                // } else {
                //   navigation.navigate('Tabs', {screen: "Home"});
                // }
                navigation.navigate('Tabs', {screen: "Home"});

              }}
            />
            <View style={styles.tabContainer}>
              {screens.map(screen => (
                <TouchableOpacity
                  key={screen}
                  onPress={() => setActiveScreen(screen)}>
                  <Text
                    style={[
                      styles.tab,
                      activeScreen === screen && styles.activeTab,
                    ]}>
                    {screen}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Form */}
            <Formik
              key={activeScreen}
              initialValues={initialValues}
              onSubmit={handleSubmit}
              validationSchema={validationSchema[activeScreen]}>
              {({
                handleChange,
                handleBlur,
                values,
                handleSubmit,
                errors,
                touched,
                isValid,
              }) => (
                <View style={styles.formik}>
                  {formFields[activeScreen].map(field => {
                    const typedValues = values as unknown as Record<
                      string,
                      string
                    >;
                    const typedTouched = touched as unknown as Record<
                      string,
                      string
                    >;
                    const typedErrors = errors as unknown as Record<
                      string,
                      string
                    >;

                    return (
                      <View key={`Auth-${field.name}`}>
                        <Text style={styles.label}>{field.label}</Text>
                        <TextInput
                          style={styles.input}
                          placeholder={field.placeholder}
                          secureTextEntry={field.type === 'password'}
                          keyboardType={
                            field.type === 'email' ? 'email-address' : 'default'
                          }
                          onChangeText={handleChange(field.name)}
                          onBlur={handleBlur(field.name)}
                          value={typedValues[field.name]}
                          autoCapitalize="none"
                        />
                        {typedTouched[field.name] &&
                          typedErrors[field.name] && (
                            <Text style={styles.error}>
                              {typedErrors[field.name]}
                            </Text>
                          )}
                      </View>
                    );
                  })}
                  {activeScreen === 'Login' && (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('ResetPassword')}
                      style={styles.forgotPassword}>
                      <Text style={styles.forgotPasswordText}>
                        Forgot password ?
                      </Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={isValid ? styles.buttonValid : styles.buttonInvalid}
                    onPress={
                      handleSubmit as (e?: GestureResponderEvent) => void
                    }
                    disabled={!isValid}>
                    <Text style={styles.buttonText}>
                      {buttonText[activeScreen]}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
            {errorForm && <Text style={styles.error}>{errorForm}</Text>}
          </View>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default Auth;

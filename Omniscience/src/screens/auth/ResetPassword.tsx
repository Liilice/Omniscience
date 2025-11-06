import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './styles/Auth.style';
import {FetchUtils} from '../../constants/fetchUtils';
import {ResetPasssordData} from '../../interface/Formik.interface';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../type/AppScreen';
import AppBackground from '../../components/AppBackground';

const validationSchema = Yup.object().shape({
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
});

const ResetPassword = () => {
  const [values, setValues] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const onSubmitForm = async (formValues: ResetPasssordData) => {
    const {confirmPassword, ...EmailPassword} = formValues;

    const data = await FetchUtils({
      url: `users/resetPasssord`,
      method: `POST`,
      dataObject: EmailPassword,
    });

    if (data.succes) {
      navigation.navigate({name: 'Auth', params: {screen: 'Roadmap'}});
    }
  };

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <ScrollView>
          <View style={styles.container}>
            <View style={{display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: 15}}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate({
                    name: 'Auth',
                    params: {screen: 'Roadmap'},
                  })
                }>
                <Text style={{fontSize: 35}}>{'‹'}</Text>
              </TouchableOpacity>
              <Text style={[styles.tab, {flex: 1}]}>Reset Password</Text>
            </View>

            <Formik
              initialValues={values}
              enableReinitialize
              validationSchema={validationSchema}
              validateOnMount
              onSubmit={onSubmitForm}>
              {({
                handleChange,
                handleBlur,
                values,
                handleSubmit,
                errors,
                touched,
                isSubmitting,
              }) => (
                <View>
                  {/* email */}
                  <Text style={styles.label}>Email: </Text>
                  <TextInput
                    style={styles.input}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    value={values.email ?? ''}
                    placeholder="Enter email"
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                  {errors.email && touched.email && (
                    <Text style={styles.error}>{errors.email}</Text>
                  )}

                  {/* password */}
                  <Text style={styles.label}>Password: </Text>
                  <TextInput
                    style={styles.input}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    value={values.password}
                    placeholder="Entrer your password"
                    secureTextEntry={true}
                  />
                  {errors.password && touched.password && (
                    <Text style={styles.error}>{errors.password}</Text>
                  )}

                  {/* confirmPassword */}
                  <Text style={styles.label}>Confirm Password: </Text>
                  <TextInput
                    style={styles.input}
                    onChangeText={handleChange('confirmPassword')}
                    onBlur={handleBlur('confirmPassword')}
                    value={values.confirmPassword}
                    placeholder="Please confirm your new password"
                    secureTextEntry={true}
                  />
                  {errors.confirmPassword && touched.confirmPassword && (
                    <Text style={styles.error}>{errors.confirmPassword}</Text>
                  )}

                  <TouchableOpacity
                    style={styles.buttonValid}
                    onPress={() => handleSubmit()}
                    disabled={isSubmitting}>
                    <Text style={styles.buttonText}>RESET</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default ResetPassword;

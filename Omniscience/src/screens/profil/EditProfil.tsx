import {
  Alert,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Text,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../components/goBack';
import {Formik} from 'formik';
import * as Yup from 'yup';
import styles from './styles/MyProfil.style';
import {ProfilFormData} from '../../interface/Formik.interface';
import {useContext, useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import type {
  EditProfilForm,
  ProfilStackParamList,
} from '../../type/ProfilScreen';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {getApiPath} from '../../constants/apiConstant';
import AppBackground from '../../components/AppBackground';

const isFilled = (v: unknown) => typeof v === 'string' && v.trim() !== '';

const validationSchema = Yup.object().shape({
  firstname: Yup.string().required('This field is required'),
  lastname: Yup.string().required('This field is required'),
  email: Yup.string()
    .email('Enter valid email')
    .required('This field is required'),
  password: Yup.string()
    .transform(v => (typeof v === 'string' && v.trim() === '' ? undefined : v))
    .test(
      'pw-min',
      'Password is too short',
      v => !isFilled(v) || (v as string).length >= 6,
    )
    .test(
      'pw-max',
      'Password is too long',
      v => !isFilled(v) || (v as string).length <= 25,
    )
    .test(
      'pw-strength',
      'Must contain minimum 7 characters, at least one uppercase letter, one lowercase letter, one number and one special character',
      v =>
        !isFilled(v) ||
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{7,}$/.test(
          v as string,
        ),
    ),
  confirmPassword: Yup.string().when('password', {
    is: (val: unknown) => isFilled(val),
    then: schema =>
      schema
        .required('Please confirm your password')
        .oneOf([Yup.ref('password')], 'Passwords do not match'),
    otherwise: schema => schema.optional(),
  }),
});

const EditProfil = () => {
  const [initialValues, setProfil] = useState<ProfilFormData>({
    firstname: '',
    lastname: '',
    email: '',
    password: undefined,
    confirmPassword: undefined,
  });

  const navigation = useNavigation<StackNavigationProp<ProfilStackParamList>>();

  const {userToken} = useContext(AuthContext);

  const fetchData = async (token: string) => {
    return await FetchUtils({
      url: `${getApiPath().urlNest}/users/ownData`,
      method: 'GET',
      bearer: token,
    });
  };

  useEffect(() => {
    if (!userToken) return;
    (async () => {
      try {
        const data = await fetchData(userToken);
        setProfil({
          firstname: data.firstname ?? '',
          lastname: data.lastname ?? '',
          email: data.email ?? '',
          password: undefined,
          confirmPassword: undefined,
        });
      } catch (err) {
        console.error('fetch error', err);
      }
    })();
  }, [userToken]);

  const onSubmitForm = async (values: ProfilFormData) => {
    let payload: EditProfilForm = {
      email: values.email,
      firstname: values.firstname,
      lastname: values.lastname,
    };
    if (values.password) {
      payload = {...payload, password: values.password};
    }

    const data = await FetchUtils({
      url: `${getApiPath().urlNest}/users`,
      method: 'PATCH',
      bearer: userToken,
      dataObject: payload,
    });

    if (data) {
      navigation.navigate('ProfilPage');
    }
  };

  return (
    <AppBackground>
      <SafeAreaView edges={['top']} style={{marginTop: 20}}>
        <ScrollView>
          <View style={styles.container}>
            <View style={{marginBottom: 20}}>
              <GoBack screen={'profil'} />
              <Text style={styles.title}>Edit</Text>
            </View>

            <Formik
              initialValues={initialValues}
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
                  {/* firstname */}
                  <Text style={styles.label}>Firstname: </Text>
                  <TextInput
                    style={styles.input}
                    onChangeText={handleChange('firstname')}
                    onBlur={handleBlur('firstname')}
                    value={values.firstname ?? ''}
                    placeholder="Enter firstname"
                  />
                  {errors.firstname && touched.firstname && (
                    <Text style={styles.error}>{errors.firstname}</Text>
                  )}
                  {/* lastname */}
                  <Text style={styles.label}>Lastname: </Text>
                  <TextInput
                    style={styles.input}
                    onChangeText={handleChange('lastname')}
                    onBlur={handleBlur('lastname')}
                    value={values.lastname ?? ''}
                    placeholder="Enter lastname"
                  />
                  {errors.lastname && touched.lastname && (
                    <Text style={styles.error}>{errors.lastname}</Text>
                  )}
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
                    <Text style={styles.buttonText}>EDIT</Text>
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

export default EditProfil;

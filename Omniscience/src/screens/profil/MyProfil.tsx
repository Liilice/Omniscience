import {
  Alert,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Text,
  GestureResponderEvent,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../components/goBack';
import {Formik} from 'formik';
import * as Yup from 'yup';
import styles from './styles/MyProfil.style';

interface UpdateProfilFormData {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const validationSchema = Yup.object().shape({
  firstname: Yup.string().required('This field is required'),
  lastname: Yup.string().required('This field is required'),
  email: Yup.string()
    .email('Enter valid email')
    .required('This field is required'),
  phone: Yup.string()
    .min(10, 'Must be exactly 10 digits')
    .max(10, 'Must be exactly 10 digits')
    .matches(/^[0-9]+$/, 'Must be only digits')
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

const MyProfil = () => {
  const initialValues: UpdateProfilFormData = {
    firstname: 'Guillaume',
    lastname: 'Reboullet',
    email: 'guillaume.reboullet@epitech.eu',
    phone: '0744920083',
    password: 'Az2025!',
    confirmPassword: 'Az2025!',
  };

  const handleSubmit = (values: UpdateProfilFormData) => {
    console.log('values', values);
  };

  return (
    <SafeAreaView edges={['top']}>
      <ScrollView>
        <GoBack />
        <View style={styles.container}>
          <Text style={styles.title}>Edit</Text>
          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}>
            {({
              handleChange,
              handleBlur,
              values,
              handleSubmit,
              errors,
              touched,
              isValid,
            }) => (
              <View>
                {/* firstname */}
                <Text style={styles.label}>Firstname: </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={handleChange('firstname')}
                  onBlur={handleBlur('firstname')}
                  value={values.firstname}
                  placeholder="Entrer firstname"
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
                  value={values.lastname}
                  placeholder="Entrer lastname"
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
                  value={values.email}
                  placeholder="Entrer email"
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
                {errors.email && touched.email && (
                  <Text style={styles.error}>{errors.email}</Text>
                )}
                {/* phone */}
                <Text style={styles.label}>Phone Number: </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  value={values.phone}
                  placeholder="Entrer your phone number"
                  keyboardType="phone-pad"
                />
                {errors.phone && touched.phone && (
                  <Text style={styles.error}>{errors.phone}</Text>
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
                  style={isValid ? styles.buttonValid : styles.buttonInvalid}
                  onPress={handleSubmit as (e?: GestureResponderEvent) => void}
                  disabled={!isValid}>
                  <Text style={styles.buttonText}>EDIT</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyProfil;

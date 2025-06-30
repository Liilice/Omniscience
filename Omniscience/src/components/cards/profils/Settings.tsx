import {View, Text, TouchableOpacity} from 'react-native';
import styles from './styles/settings.style';
import SettingsSvg from '../../../assets/images/profil/setting.svg';
import ProfilSvg from '../../../assets/images/profil/profil.svg';
import StatsSvg from '../../../assets/images/profil/stats.svg';
import LogoutSvg from '../../../assets/images/profil/logout.svg';
import LightDark from '../../../assets/images/profil/lightDark.svg';
import LanguageSvg from '../../../assets/images/profil/language.svg';
import HistorySvg from '../../../assets/images/profil/history.svg';
import DownloadSvg from '../../../assets/images/profil/download.svg';
import TermeOfUseSvg from '../../../assets/images/profil/termsOfUse.svg';
import PrivacySvg from '../../../assets/images/profil/privacy.svg';
import ArrowSvg from '../../../assets/images/profil/arrow.svg';
import {ProfilStackParamList} from '../../../type/ProfilScreen';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useContext} from 'react';
import {AuthContext} from '../../../../App';

const Settings = () => {
  const navigation = useNavigation<StackNavigationProp<ProfilStackParamList>>();
  const {signOut} = useContext(AuthContext);

  return (
    <View style={styles.container}>
      {/* title */}
      <View style={styles.titleContainer}>
        <SettingsSvg />
        <View style={styles.title}>
          <Text style={styles.titleText}>Settings</Text>
        </View>
      </View>
      {/* Profil */}
      <View style={styles.infoContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MyProfil')}
          style={styles.elementContainer}>
          {/* <View style={styles.elementContainer}> */}
          <View style={styles.imgTextBlock}>
            <ProfilSvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('MyProfil')}>
              Edit Profile
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <StatsSvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('MyPerformance')}>
              My performance
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.logout}
          onPress={() => {
            signOut();
            navigation.navigate("Home")
          }}>
          <LogoutSvg />
          <Text style={styles.elementText}>Log out</Text>
        </TouchableOpacity>
      </View>
      {/* Mode */}
      <View style={styles.infoContainer}>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <LightDark />
            <Text style={styles.elementText}>Light mode</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <LanguageSvg />
            <Text style={styles.elementText}>Language</Text>
          </View>
        </TouchableOpacity>
      </View>
      {/* History/Download */}
      <View style={styles.infoContainer}>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <HistorySvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('History')}>
              History
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <DownloadSvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('Download')}>
              Download
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
      </View>
      {/* CGV */}
      <View style={styles.infoContainer}>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <TermeOfUseSvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('MyProfil')}>
              Terms of use
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
        <TouchableOpacity style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <PrivacySvg />
            <Text
              style={styles.elementText}
              onPress={() => navigation.navigate('MyProfil')}>
              Privacy Policy
            </Text>
          </View>
          <ArrowSvg />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Settings;

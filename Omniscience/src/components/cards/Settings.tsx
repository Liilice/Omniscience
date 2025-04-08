import {View, Text} from 'react-native';
import styles from './styles/settings.style';
import SettingsSvg from '../../assets/images/profil/setting.svg';
import ProfilSvg from '../../assets/images/profil/profil.svg';
import StatsSvg from '../../assets/images/profil/stats.svg';
import LogoutSvg from '../../assets/images/profil/logout.svg';
import LightDark from '../../assets/images/profil/lightDark.svg';
import LanguageSvg from '../../assets/images/profil/language.svg';
import HistorySvg from '../../assets/images/profil/history.svg';
import DownloadSvg from '../../assets/images/profil/download.svg';
import TermeOfUseSvg from '../../assets/images/profil/termsOfUse.svg';
import PrivacySvg from '../../assets/images/profil/privacy.svg';
import ArrowSvg from '../../assets/images/profil/arrow.svg';

const Settings = () => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <SettingsSvg />
        <View style={styles.title}>
          <Text style={styles.titleText}>Settings</Text>
        </View>
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <ProfilSvg />
            <Text style={styles.elementText}>Edit Profile</Text>
          </View>
          <ArrowSvg />
        </View>
        <View style={styles.elementContainer}>
          <View style={styles.imgTextBlock}>
            <StatsSvg />
            <Text style={styles.elementText}>My performance</Text>
          </View>
          <ArrowSvg />
        </View>
        <View style={styles.logout}>
          <LogoutSvg />
          <Text style={styles.elementText}>Log out</Text>
        </View>
      </View>
      <View>
        <View style={styles.elementContainer}>
          <LightDark />
          <Text>Light mode</Text>
        </View>
        <View style={styles.elementContainer}>
          <LanguageSvg />
          <Text>Language</Text>
        </View>
      </View>
      <View>
        <View style={styles.elementContainer}>
          <HistorySvg />
          <Text>History</Text>
          <ArrowSvg />
        </View>
        <View style={styles.elementContainer}>
          <DownloadSvg />
          <Text>Download</Text>
          <ArrowSvg />
        </View>
      </View>
      <View>
        <View style={styles.elementContainer}>
          <TermeOfUseSvg />
          <Text>Terms of use</Text>
          <ArrowSvg />
        </View>
        <View style={styles.elementContainer}>
          <PrivacySvg />
          <Text>Privacy Policy</Text>
          <ArrowSvg />
        </View>
      </View>
    </View>
  );
};

export default Settings;

import React from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  View,
  Dimensions,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../components/goBack';
import AppBackground from '../../components/AppBackground';
import {useNavigation} from '@react-navigation/native';
import {Colors, Typo, TypoSize} from '../../constants/constant';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../type/AppScreen';

const height = Dimensions.get('window').height;

type ChildrenProps = {children: React.ReactNode};

function SectionTitle({children}: ChildrenProps) {
  return <Text style={styles.h2}>{children}</Text>;
}

function P({children}: ChildrenProps) {
  return <Text style={styles.p}>{children}</Text>;
}

function Li({children}: ChildrenProps) {
  return <Text style={styles.li}>• {children}</Text>;
}

export default function TermsOfUse() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.h1}>Terms of Use</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 30, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.container}>
          <Text style={styles.meta}>Last Updated: October 4, 2024</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            <P>
              Welcome to <Text style={styles.bold}>Omniscience</Text>. By using
              this application, you agree to these Terms of Use. If you do not
              agree, please do not use the app.
            </P>

            <SectionTitle>1) Purpose</SectionTitle>
            <P>
              These Terms explain how you may use the Omniscience app and your
              responsibilities when doing so.
            </P>

            <SectionTitle>2) Acceptance</SectionTitle>
            <P>
              Downloading, installing, or using the app means you accept these
              Terms.
            </P>

            <SectionTitle>3) Access</SectionTitle>
            <Li>Requires a compatible device and internet connection.</Li>
            <Li>
              We try to keep the app available but cannot guarantee uptime.
            </Li>

            <SectionTitle>4) Accounts</SectionTitle>
            <Li>Provide accurate information.</Li>
            <Li>Keep your password secret.</Li>
            <Li>You are responsible for activity on your account.</Li>

            <SectionTitle>5) Permitted Use</SectionTitle>
            <Li>Use the app legally and respectfully.</Li>
            <Li>No disruption, hacking, or reverse engineering.</Li>
            <Li>No copying or reusing content without permission.</Li>

            <SectionTitle>6) User Content</SectionTitle>
            <Li>Submit only content you have rights to.</Li>
            <Li>No illegal, harmful, or infringing content.</Li>

            <SectionTitle>7) Intellectual Property</SectionTitle>
            <P>
              The app, its design, code, and content belong to the publisher or
              partners. All rights reserved.
            </P>

            <SectionTitle>8) Disclaimer</SectionTitle>
            <Li>
              Information (including AI-generated) may not be error-free or up
              to date.
            </Li>
            <Li>The app is provided "as is" without warranties.</Li>
            <Li>
              We are not liable for direct or indirect damages from using the
              app.
            </Li>

            <SectionTitle>9) Suspension/Termination</SectionTitle>
            <P>
              We may suspend or remove accounts that break these Terms or harm
              other users or the app.
            </P>

            <SectionTitle>10) Changes</SectionTitle>
            <P>
              We may update these Terms. Continued use means you accept the
              changes.
            </P>

            <SectionTitle>11) Law & Courts</SectionTitle>
            <P>
              These Terms are governed by French law. Disputes go to the courts
              of Paris, France.
            </P>

            <SectionTitle>12) Contact</SectionTitle>
            <P>Email: guillaume.reboullet@epitech.eu</P>

            <Text style={styles.footer}>
              © {new Date().getFullYear()} Omniscience
            </Text>
          </ScrollView>
        </View>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    height: Platform.OS === 'android' ? height - 150 : height - 200,
    marginHorizontal: 20,
  },
  goBackStyle: {
    position: 'absolute',
    left: 15,
    top: '50%',
    transform: [{translateY: -24}],
    paddingVertical: 12,
    zIndex: 2,
  },
  h1: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Header_m,
    color: 'white',
    textAlign: 'center',
  },
  meta: {fontSize: 13, color: '#666', marginBottom: 14},
  h2: {fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 6},
  p: {fontSize: 15, lineHeight: 22, color: '#222', marginBottom: 8},
  li: {fontSize: 15, lineHeight: 22, color: '#222', marginBottom: 6},
  bold: {fontWeight: '700'},
  footer: {marginTop: 20, fontSize: 12, color: '#777'},
});

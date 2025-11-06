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
import {Colors, Typo, TypoSize} from '../../constants/constant';
import {useNavigation} from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../type/AppScreen';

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

export default function PrivacyPolicy() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  
  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.h1}>Privacy Policy</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 30, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.container}>
          <Text style={styles.meta}>Last Updated: October 4, 2024</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            <SectionTitle>Introduction</SectionTitle>
            <P>
              This Privacy Policy explains how Omniscience collects, uses,
              stores, and protects your personal data in accordance with
              applicable laws, including the EU General Data Protection
              Regulation (GDPR).
            </P>

            <SectionTitle>Data We Collect</SectionTitle>
            <Li>
              Information you provide: name, email address, account credentials,
              learning preferences.
            </Li>
            <Li>
              Technical data: IP address, device model, operating system, app
              version.
            </Li>
            <Li>
              Usage data: searches, courses viewed, progress, quiz/exam results.
            </Li>

            <SectionTitle>How We Use Data</SectionTitle>
            <Li>Provide and personalize app features and your account.</Li>
            <Li>
              Improve content quality and app performance (including
              AI-generated content).
            </Li>
            <Li>
              Send important notifications or updates related to the service.
            </Li>
            <Li>Produce anonymous statistics and analytics.</Li>

            <SectionTitle>Data Sharing</SectionTitle>
            <P>
              We do not sell or rent your personal data. We may share data with
              trusted service providers (e.g., hosting, analytics, cloud
              services) strictly to operate and improve the app. These providers
              must protect your data and act only on our instructions.
            </P>

            <SectionTitle>Data Retention</SectionTitle>
            <P>
              We keep your personal data only as long as needed for the purposes
              described above or as required by law. You may request deletion at
              any time (see Your Rights).
            </P>

            <SectionTitle>Security</SectionTitle>
            <P>
              We use appropriate technical and organizational measures to
              protect your data (e.g., encryption, secure authentication,
              limited access). No method of transmission or storage is 100%
              secure.
            </P>

            <SectionTitle>Your Rights (GDPR)</SectionTitle>
            <Li>Access: request a copy of your personal data.</Li>
            <Li>Rectification: correct inaccurate or incomplete data.</Li>
            <Li>Erasure: request deletion of your data.</Li>
            <Li>Objection: object to certain types of processing.</Li>
            <Li>
              Portability: receive your data in a structured, machine-readable
              format.
            </Li>
            <P>
              To exercise your rights, contact: guillaume.reboullet@epitech.eu
            </P>

            <SectionTitle>International Transfers</SectionTitle>
            <P>
              If data is transferred outside the European Union (for example via
              cloud providers), we ensure appropriate safeguards are in place
              (such as Standard Contractual Clauses or equivalent protections).
            </P>

            <SectionTitle>Changes to This Policy</SectionTitle>
            <P>
              We may update this policy. Continued use of the app after updates
              means you accept the changes. The latest version and date are
              shown above.
            </P>

            <SectionTitle>Contact</SectionTitle>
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
  footer: {marginTop: 20, fontSize: 12, color: '#777'},
});

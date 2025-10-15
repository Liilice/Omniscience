import React, {useEffect} from 'react';
import {Text, View} from 'react-native';
import ProfilSvg from '../../../assets/images/profil/profil.svg';
import styles from './styles/profil.style';
import {ProfilData} from '../../../type/ProfilScreen';

type ProfilCardProps = {
  profilData: ProfilData | null;
};

const ProfilCard = ({profilData}: ProfilCardProps) => {
  if (!profilData) return null;

  useEffect(() => {
    console.log(profilData);
  }, [profilData]);

  return (
    <View style={styles.container}>
      <View style={styles.flexContainer}>
        <ProfilSvg />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{profilData.lastname} {profilData.firstname}</Text>
          <Text style={styles.infoLabel}>Score Global : {profilData.score} pts</Text>
        </View>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.infoLabel}>Email : </Text>
        <Text style={styles.infoLabel}>{profilData.email}</Text>
      </View>
    </View>
  );
};

export default ProfilCard;

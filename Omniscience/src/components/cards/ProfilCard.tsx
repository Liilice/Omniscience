import React from 'react';
import {Text, View} from 'react-native';
import ProfilSvg from '../../assets/images/profil/profil.svg';
import styles from './styles/profilCard.style';

const ProfilCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.flexContainer}>
        <ProfilSvg />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Reboullet Guillaume</Text>
          <Text style={styles.infoLabel}>Score Global : 1 000 000 pts</Text>
        </View>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.infoLabel}>Email : </Text>
        <Text>guillaume.reboullet@epitech.eu </Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.infoLabel}>Phone number : </Text>
        <Text>XX.XX.XX.XX.XX</Text>
      </View>
    </View>
  );
};

export default ProfilCard;

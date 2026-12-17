import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Importing MaterialIcons from react-native-vector-icons
import { useNavigation } from '@react-navigation/native';

const FooterNavigation = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Your main content would go here */}
      
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.footerButton, styles.navigationButton]}
          onPress={() => navigation.navigate('Home')}>
          <Icon name="home" size={25} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.footerButton, styles.navigationButton]}>
          <Icon name="settings" size={25} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.footerButton, styles.navigationButton]}
          onPress={() => navigation.navigate('Watering')}>
          <Icon name="water-drop" size={25} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.footerButton, styles.navigationButton]}
          onPress={() => navigation.navigate('Activities')}>
          <Icon name="access-time" size={25} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, 
  },
  footer: {
    position: 'absolute', // Makes the footer stay at the bottom
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#4caf50', // Applying the common background color
    paddingVertical: 5,
  },
  footerButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  navigationButton: {
    backgroundColor: '#388e3c', // Optional: Slightly darker green for navigation buttons
    borderRadius: 3,
  },
  exitButton: {
    backgroundColor: '#f44336', // Optional: Red color for Exit button
    borderRadius: 5,
  },
});

export default FooterNavigation;

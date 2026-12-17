import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Switch, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import FooterNavigation from './FooterNavigation';
import { ScrollView } from 'react-native-gesture-handler';

const HomeScreen = () => {
  const navigation = useNavigation();
  useEffect(() => {
    // Hide the header when the screen is mounted
    navigation.setOptions({
      headerShown: false, // This hides the header
    });
  }, [navigation]);

  const [isAutomatic, setIsAutomatic] = useState(false); // Toggle state
  const [isStarted, setIsStarted] = useState(false); // If the button is in Start or Stop state
  const [logsVisible, setLogsVisible] = useState(false); // Track if "See More" is clicked

  const [time, setTime] = useState(new Date().toLocaleTimeString()); // State for time

  const moistureLevel = 56; // Example moisture level
  const targetMin = 50; // Target minimum moisture level
  const targetMax = 60; // Target maximum moisture level

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Split date and time
  const date = new Date().toLocaleDateString();

  // Moisture Status based on moisture level
  let moistureStatus = 'Extremely Dry'; // Default to the lowest status

  if (moistureLevel >= 0 && moistureLevel <= 10) {
    moistureStatus = 'Extremely Dry'; // Level 1: 0% - 10%
  } else if (moistureLevel > 10 && moistureLevel <= 20) {
    moistureStatus = 'Very Dry'; // Level 2: 11% - 20%
  } else if (moistureLevel > 20 && moistureLevel <= 30) {
    moistureStatus = 'Dry'; // Level 3: 21% - 30%
  } else if (moistureLevel > 30 && moistureLevel <= 40) {
    moistureStatus = 'Slightly Dry'; // Level 4: 31% - 40%
  } else if (moistureLevel > 40 && moistureLevel <= 50) {
    moistureStatus = 'Moderately Dry'; // Level 5: 41% - 50%
  } else if (moistureLevel > 50 && moistureLevel <= 60) {
    moistureStatus = 'Optimal / Normal Moisture'; // Level 6: 51% - 60%
  } else if (moistureLevel > 60 && moistureLevel <= 70) {
    moistureStatus = 'Moderately Wet'; // Level 7: 61% - 70%
  } else if (moistureLevel > 70 && moistureLevel <= 80) {
    moistureStatus = 'Wet'; // Level 8: 71% - 80%
  } else if (moistureLevel > 80 && moistureLevel <= 90) {
    moistureStatus = 'Very Wet'; // Level 9: 81% - 90%
  } else if (moistureLevel > 90 && moistureLevel <= 100) {
    moistureStatus = 'Soaked'; // Level 10: 91% - 100%
  }

  // Sample activity logs data
  const activityLogs = [
    { date: '2024-11-17 10:30', type: 'Auto', duration: '15 mins', before: 52, after: 56, waterUsed: '1300ml (5%)' },
    { date: '2024-11-16 09:00', type: 'Manual', duration: '10 mins', before: 48, after: 53, waterUsed: '1800ml (4%)' },
    { date: '2024-11-15 14:45', type: 'Auto', duration: '20 mins', before: 50, after: 55, waterUsed: '2290ml (6%)' },
    { date: '2024-11-16 14:45', type: 'Auto', duration: '7 mins', before: 50, after: 55, waterUsed: '1200ml (60%)' },
  ];

  // Function to toggle logs visibility
  const toggleLogsVisibility = () => setLogsVisible(!logsVisible);

  return (
    <View style={styles.container}>
      {/* Add StatusBar for a full-screen view */}
      <StatusBar backgroundColor="#4caf50" barStyle="light-content" />

      {/* Header Section */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={styles.pageTitle}>Home</Text>
        <View style={styles.dateTimeContainer}>
          <TouchableOpacity >
            <Icon name="refresh" size={25} color="blue" />
          </TouchableOpacity>
          <Text style={styles.dateText}>{date}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1,minHeight: '100%', }}>

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Image
          source={require('../assets/tree.jpg')}
          style={styles.backgroundImage}
        />

        {/* Information Content */}
        <View style={styles.infoContent}>
          {/* Info Text */}
          <Text style={styles.infoText}>
            Turn on <Icon name="bluetooth" size={17} color="#4caf50" style={styles.icon} /> and
            <Icon name="location-on" size={17} color="#4caf50" style={styles.icon} />.
          </Text>

          {/* Connect Device Button */}
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.smallButtonText}>Connect</Text>
          </TouchableOpacity>

          {/* Moisture Level and Status with Progress Bar */}
          <View style={styles.moistureCard}>
            <Text style={styles.cardText}>Moisture Level</Text>

            {/* Target Moisture Range */}
            <Text style={styles.cardSubText}>Target: {targetMin}% - {targetMax}%</Text>

            {/* Progress Bar for Moisture Level */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { width: `${moistureLevel}%` }]} />
              <Text style={styles.progressText}>{moistureLevel}%</Text>
            </View>

            {/* Moisture Status */}
            <Text style={styles.cardValue}>{moistureStatus}</Text>
          </View>

          {/*  other info cards */}
          <View style={styles.infoRow}>
            <View style={styles.infoCard}>
              <Text style={styles.cardText}>Watering Status</Text>
              <Text style={styles.cardValue}>Off</Text>
              <Text style={styles.cardSubText}>(Upcoming 3:00 PM)</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.cardText}>Water Storage</Text>
              <Text style={styles.cardValue}>1000ml (50%)</Text>
              <Text style={styles.cardSubText}>(Max: 2000ml)</Text>
            </View>
          </View>

          {/* Toggle and Action Buttons */}
          <View style={styles.actionRow}>
            {/* Toggle Button */}
            <View style={styles.toggleContainer}>
              <Switch
                value={isAutomatic}
                onValueChange={setIsAutomatic}
                trackColor={{ false: '#767577', true: '#4CAFA1FF' }}
                thumbColor={isAutomatic ? '#ffffff' : '#ffffff'}
              />
              <Text style={styles.toggleLabel}>{isAutomatic ? 'Automatic' : 'Manual'}</Text>
            </View>

            {/* Action Button */}
            {isAutomatic ? (
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>Setup Watering</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.smallButton, isStarted && styles.stopButton]} // Apply stopButton style conditionally
                onPress={() => setIsStarted(!isStarted)} // Toggle between Start and Stop
              >
                <Text style={styles.smallButtonText}>
                  {isStarted ? 'Stop' : 'Start'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

        </View>
      </View>

      {/* Recent Activity Logs Table */}
      <View style={styles.logsContainer}>

        <View style={styles.logsTitleContainer}>
          <Text style={styles.logsTitle}>Recent Activity Logs</Text>

          {/* See All Button */}
          <TouchableOpacity
            onPress={() => {
              toggleLogsVisibility();

              navigation.navigate('Activities');
            }}
            style={styles.seeAllButton}
          >
            <Text style={styles.seeAllText}>See All...</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.logsTable}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>Date/Time</Text>
            <Text style={styles.tableHeaderText}>Method</Text>
            <Text style={styles.tableHeaderText}>Duration</Text>
            <Text style={styles.tableHeaderText}>Moisture Before</Text>
            <Text style={styles.tableHeaderText}>Moisture After</Text>
            <Text style={styles.tableHeaderText}>Water Used</Text>
          </View>

          {activityLogs.slice(0, logsVisible ? activityLogs.length : 4).map((log, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.tableCell}>{log.date}</Text>
              <Text style={styles.tableCell}>{log.type}</Text>
              <Text style={styles.tableCell}>{log.duration}</Text>
              <Text style={styles.tableCell}>{log.before}</Text>
              <Text style={styles.tableCell}>{log.after}</Text>
              <Text style={styles.tableCell}>{log.waterUsed}</Text>
            </View>
          ))}
        </View>

      </View>

    </ScrollView>

      {/* Footer Section */ }
  <FooterNavigation />

    </View >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    backgroundColor: '#4caf50',
    paddingVertical: 8,
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 5,
  },
  dateTimeContainer: {
    alignItems: 'flex-end',
  },
  pageTitle: {
    position: 'absolute',
    left: '30%',
    fontSize: 30,
    color: '#DBDBDBFF',
    fontWeight: 'bold',
    bottom: 5,
    fontStyle: 'italic',
  },
  dateText: {
    fontSize: 17,
    color: '#ffffff',
  },
  timeText: {
    fontSize: 15,
    color: '#ffffff',
  },
  infoBox: {
    margin: 20,
    height: '46%',
    width: '92%',
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e0f2f1',
    elevation: 5,
    marginTop: 8,
    marginHorizontal: 'auto',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  infoContent: {
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    flex: 1,
    justifyContent: 'space-between',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 6,
  },
  infoText: {
    fontSize: 17,
    color: 'red',
  },
  icon: {
    top: 15,
  },
  moistureCard: {
    width: '95%',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    elevation: 3,
    marginVertical: 10,
    marginLeft: 7,
  },
  progressContainer: {
    width: '90%',
    height: 18,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4caf50',
  },
  progressText: {
    position: 'absolute',
    fontSize: 13,
    top: 0,
    right: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  moistureStatus: {
    fontSize: 13,
    color: '#4caf50',
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    width: '45%',
    elevation: 3,
    marginTop: -3,
  },
  cardText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 5,
    fontWeight: 'bolder',
  },
  cardValue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  cardSubText: {
    fontSize: 13,
    color: '#B07D00F8',
    marginTop: 5,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  connectButton: {
    position: 'absolute',
    top: 13,
    right: 15,
    backgroundColor: '#4caf50',
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    alignItems: 'center',
    marginBottom:'26%',
  },
  toggleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 13,
    color: '#333',
    fontWeight: 'bold',
    marginTop: -13,
    bottom: 3,
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  smallButton: {
    backgroundColor: '#4C57AFFF',
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  smallButtonText: {
    fontSize: 13,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  stopButton: {
    backgroundColor: '#A13B3BFF',
  },
  logsContainer: {
    marginHorizontal: 10,
    marginVertical: 10,
    marginTop: 3,
  },
  logsTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'start',
  },
  logsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  logsTable: {
    marginBottom: 15,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f0f0f0',
    paddingVertical: 5,
  },
  tableHeaderText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    width: '16%',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tableCell: {
    fontSize: 12,
    color: '#333',
    width: '16.5%',
    textAlign: 'center',
  },
  seeAllButton: {
    marginTop: 0,
  },
  seeAllText: {
    fontSize: 15,
    color: '#4caf50',
    fontWeight: 'bold',
    textAlign: 'start',
    marginRight: 5,
  },
});

export default HomeScreen;

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, StatusBar, Alert, value, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import FooterNavigation from './FooterNavigation';
import { ScrollView } from 'react-native-gesture-handler';

const defaultValues = {
  wateringFrequency: 'Select',
  startTime: new Date(),
  wateringDuration: () => {
    const defaultTime = new Date();
    defaultTime.setHours(0, 0, 0, 0);
    return defaultTime;
  },
  wateringInterval: () => {
    const defaultTime = new Date();
    defaultTime.setHours(0, 0, 0, 0);
    return defaultTime;
  }
};

const getUpcomingWateringTime = (startTime, wateringInterval) => {
  const start = new Date(startTime);
  const interval = new Date(wateringInterval); 
  
  start.setHours(start.getHours() + interval.getHours());
  start.setMinutes(start.getMinutes() + interval.getMinutes());

  return start;
};

const WateringScreen = () => {
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const date = new Date().toLocaleDateString();
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const InfoRow = ({ label, value, subText }) => (
    <View style={styles.infoRow}>
      <View style={styles.leftColumn}>
        <Text style={styles.cardText}>{label}</Text>
      </View>
      <View style={styles.rightColumn}>
        <Text style={styles.cardValue}>{value}</Text>
        {subText && <Text style={styles.cardSubText}>{subText}</Text>}
      </View>
    </View>
  );
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [wateringFrequency, setWateringFrequency] = useState(defaultValues.wateringFrequency);
  const [startTime, setStartTime] = useState(defaultValues.startTime);
  const [wateringDuration, setWateringDuration] = useState(defaultValues.wateringDuration);
  const [WateringInterval, setWateringIntervalTime] = useState(defaultValues.wateringInterval);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showWateringDurationPicker, setShowWateringDurationPicker] = useState(false);
  const [showWateringIntervalPicker, setShowWateringIntervalTimePicker] = useState(false);

  const [savedStartTime, setSavedStartTime] = useState(startTime);
  const [savedWateringFrequency, setSavedWateringFrequency] = useState(wateringFrequency);
  const [savedWateringDuration, setSavedWateringDuration] = useState(wateringDuration);
  const [savedWateringInterval, setSavedWateringInterval] = useState(WateringInterval);

  const [isWateringOn, setIsWateringOn] = useState(false); 
  const [countdownDuration, setCountdownDuration] = useState(savedWateringDuration);

  const upcomingWateringTime = getUpcomingWateringTime(savedStartTime, savedWateringInterval);
  const formattedUpcomingWateringTime = upcomingWateringTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

  const handleStartTimeChange = (event, selectedDate) => {
    const currentDate = selectedDate || startTime;
    setStartTime(currentDate);
    setShowStartTimePicker(false);
  };

  const handleWateringDurationChange = (event, selectedDate) => {
    const currentDate = selectedDate || wateringDuration;
    setWateringDuration(currentDate);
    setShowWateringDurationPicker(false);
  };

  const handleWateringIntervalChange = (event, selectedDate) => {
    const currentDate = selectedDate || WateringInterval;
    setWateringIntervalTime(currentDate);
    setShowWateringIntervalTimePicker(false);
  };

  const handleSave = () => {
    setWateringFrequency('Select');
    setStartTime(new Date());
    setWateringDuration(defaultValues.wateringDuration);
    setWateringIntervalTime(defaultValues.wateringInterval);
    Alert.alert('Watering schedule saved');
    setSavedStartTime(startTime);
    setSavedWateringFrequency(wateringFrequency);
    setSavedWateringDuration(wateringDuration);
    setSavedWateringInterval(WateringInterval);
  };

  const handleCancel = () => {
    setWateringFrequency('Select');
    setStartTime(new Date());
    setWateringDuration(defaultValues.wateringDuration);
    setWateringIntervalTime(defaultValues.wateringInterval);
    Alert.alert('Action Canceled');
  };

  useEffect(() => {
    let interval;

    if (isWateringOn) {
      interval = setInterval(() => {
        setCountdownDuration((prevDuration) => {
          const newDuration = new Date(prevDuration);
          newDuration.setSeconds(newDuration.getSeconds() - 1);
          if (newDuration.getSeconds() === 0 && newDuration.getMinutes() === 0 && newDuration.getHours() === 0) {
            clearInterval(interval);
            setIsWateringOn(false);
          }
          return newDuration;
        });
      }, 1000);
    } else {
      setCountdownDuration(savedWateringDuration);
    }
    return () => clearInterval(interval);
  }, [isWateringOn, savedWateringDuration]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4caf50" barStyle="light-content" />

      {/* Header Content */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={styles.pageTitle}>Watering</Text>
        <View style={styles.dateTimeContainer}>
          <TouchableOpacity>
            <Icon name="refresh" size={25} color="blue" />
          </TouchableOpacity>
          <Text style={styles.dateText}>{new Date().toLocaleDateString()}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, minHeight: '100%', }}>

        {/* Info Box Content */}
        <View style={styles.infoBox}>
          <Image
            source={require('../assets/tree.jpg')}
            style={styles.backgroundImage}
          />

          <View style={styles.infoContent}>
            <Text style={styles.title}>Watering Schedule</Text>

            {/* Info Rows */}
            <InfoRow label="Watering Status" value={isWateringOn ? "On" : "Off"}  subText={
            isWateringOn ? "(Ongoing)" : 
            `(Upcoming: ${formattedUpcomingWateringTime})`
          } />
            <InfoRow label="Watering Frequency" value={savedWateringFrequency} />
            <InfoRow label="Watering Start At" value={savedStartTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })} />
            <InfoRow
              label="Watering Duration"
              value={isWateringOn ? countdownDuration.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) :
                savedWateringDuration.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
            />
            <InfoRow label="Watering Interval" value={savedWateringInterval.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })} />

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <View style={styles.toggleContainer}>
                <Switch
                  value={isAutomatic}
                  onValueChange={setIsAutomatic}
                  trackColor={{ false: '#767577', true: '#4CAFA1FF' }}
                  thumbColor="#ffffff"
                />
                <Text style={styles.toggleLabel}>{isAutomatic ? 'Automatic' : 'Manual'}</Text>
              </View>

              {!isAutomatic && (
                <TouchableOpacity
                  style={[styles.smallButton, isStarted && styles.stopButton]}
                  onPress={() => setIsStarted(!isStarted)}
                >
                  <Text style={styles.smallButtonText}>{isStarted ? 'Stop' : 'Start'}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

        </View>

        {/* Setup Waterring Form Content */}
        <View style={styles.formContainer}>
          {/* Watering Days Section */}

          <Text style={styles.title}>Setup Watering Schedule</Text>

          <View style={styles.formRow}>
            <Text style={styles.formLabel}>Watering Frequency:</Text>
            <Picker
              selectedValue={wateringFrequency}
              style={styles.picker}
              onValueChange={(itemValue) => setWateringFrequency(itemValue)}
            >
              <Picker.Item label="Select" value="Select" />
              <Picker.Item label="Daily" value="Daily" />
              <Picker.Item label="Every 2 Days" value="Every 2 Days" />
              <Picker.Item label="Every 3 Days" value="Every 3 Days" />
              <Picker.Item label="Every 4 Days" value="Every 4 Days" />
              <Picker.Item label="Every 5 Days" value="Every 5 Days" />
              <Picker.Item label="Every 6 Days" value="Every 6 Days" />
              <Picker.Item label="Weekly" value="Weekly" />
            </Picker>
          </View>

          {/* Watering Start Section */}
          <View style={styles.formRow}>
            <Text style={styles.formLabel}>Watering Start Time:</Text>
            <TouchableOpacity
              onPress={() => setShowStartTimePicker(true)}
              style={[styles.timeButton, { flex: 0.4 }]} // Reduced width for the right column
            >
              <Text style={styles.inputText}>
                {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </TouchableOpacity>
          </View>
          {showStartTimePicker && (
            <DateTimePicker
              value={startTime}
              mode="time"
              display="clock"
              onChange={handleStartTimeChange}
            />
          )}

          {/* Watering Duration Section */}
          <View style={styles.formRow}>
            <Text style={styles.formLabel}>Set Watering Duration:</Text>
            <TouchableOpacity
              onPress={() => setShowWateringDurationPicker(true)}
              style={[styles.timeButton, { flex: 0.4 }]} // Reduced width for the right column
            >
              <Text style={styles.inputText}>
                {wateringDuration.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
              </Text>
            </TouchableOpacity>
          </View>
          {showWateringDurationPicker && (
            <DateTimePicker
              value={wateringDuration}
              mode="time"
              display="spinner"
              onChange={handleWateringDurationChange}
              is24Hour={true}
            />
          )}

          {/* Watering Interval Section */}
          <View style={styles.formRow}>
            <Text style={styles.formLabel}>Set Watering Interval:</Text>
            <TouchableOpacity
              onPress={() => setShowWateringIntervalTimePicker(true)}
              style={[styles.timeButton, { flex: 0.4 }]} // Reduced width for the right column
            >
              <Text style={styles.inputText}>
                {WateringInterval.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
              </Text>
            </TouchableOpacity>
          </View>
          {showWateringIntervalPicker && (
            <DateTimePicker
              value={WateringInterval}
              mode="time"
              display="spinner"
              onChange={handleWateringIntervalChange}
              is24Hour={true}
            />
          )}

          {/* Buttons Section */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

        </View>

      </ScrollView>

      <FooterNavigation />
    </View>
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

  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
    textAlign: 'center',
    marginTop: -5,
  },

  infoBox: {
    margin: 20,
    height: '36%',
    width: '93%',
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e0f2f1',
    elevation: 5,
    marginTop: 10,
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
    justifyContent: 'flex-start',
  },
  infoRow: {
    marginVertical: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
    alignItems: 'flex-start',
  },
  cardText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 5,
    fontWeight: 'bold',
  },
  cardValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  cardSubText: {
    fontSize: 13,
    color: '#B07D00F8',
    marginTop: 2,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  actionRow: {
    marginBottom: '-15%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 13,
    color: '#333',
    fontWeight: 'bold',
    marginTop: -14,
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


  formContainer: {
    padding: 15,
    marginBlock: -15,
    backgroundColor: '#ffffff',
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 10,
    height: '43%',
    width: '95%',
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '19%',
    marginBottom: 2,
  },
  formLabel: {
    fontWeight: 'bold',
    fontSize: 17,
    width: '55%',
  },
  picker: {
    width: '46%',
    backgroundColor: '#e8e8e8',
    height: '90%',
    textAlignVertical: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
    color: '#333',
  },
  timeButton: {
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    height: '80%',
    flexBasis: '46%',
    textAlignVertical: 'center',
    justifyContent: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    height: '10%',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 5,
    borderRadius: 5,
    width: '46%',
    alignItems: 'center',
    textAlignVertical: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#f44336',
    padding: 5,
    borderRadius: 5,
    width: '46%',
    alignItems: 'center',
    textAlignVertical: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputText: {
    fontSize: 15,
    color: '#333',
  },
});

export default WateringScreen;

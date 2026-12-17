import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, StatusBar, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FooterNavigation from './FooterNavigation';
import DateTimePicker from '@react-native-community/datetimepicker';  // Import DateTimePicker
import { TextInput } from 'react-native-gesture-handler';

const ActivitiesScreen = () => {
  const navigation = useNavigation(); // Hook to access navigation

  useEffect(() => {
    // Hide the header when the screen is mounted
    navigation.setOptions({
      headerShown: false, // This hides the header
    });

    // Apply 'All' filter when the page loads to ensure all data is displayed
    applyFilter('All');
  }, [navigation]);

  const date = new Date().toLocaleDateString();

  // State for time
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [filteredLogs, setFilteredLogs] = useState(activityLogs); // Use filteredLogs instead of activityLogs
  const [filterType, setFilterType] = useState('All');

  // Function to filter logs based on selected type
  const applyFilter = (type) => {
    setFilterType(type);
    if (type === 'All') {
      setFilteredLogs(activityLogs); // Show all logs when "All" is selected
    } else {
      const filtered = activityLogs.filter((log) => log.type === type);
      setFilteredLogs(filtered); // Filter based on the selected type
    }
  };

  // Update the time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Sample activity logs data
  const activityLogs = [
    { id: '1', date: '2024-11-17 10:30', type: 'Auto', duration: '15 mins', before: 52, after: 56, waterUsed: '1300ml (5%)' },
    { id: '2', date: '2024-11-16 09:00', type: 'Manual', duration: '10 mins', before: 48, after: 53, waterUsed: '1800ml (4%)' },
    // Add more log entries here...
  ];

  // Render table item
  const renderItem = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.date}</Text>
      <Text style={styles.tableCell}>{item.type}</Text>
      <Text style={styles.tableCell}>{item.duration}</Text>
      <Text style={styles.tableCell}>{item.before}</Text>
      <Text style={styles.tableCell}>{item.after}</Text>
      <Text style={styles.tableCell}>{item.waterUsed}</Text>
    </View>
  );

  // Filter activity logs based on date range
  const filterLogs = () => {
    const filtered = activityLogs.filter((log) => {
      const logDate = new Date(log.date.split(' ')[0]); // Extract date part of log
      return logDate >= new Date(startDate) && logDate <= new Date(endDate);
    });
    setFilteredLogs(filtered);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4caf50" barStyle="light-content" />

      {/* Header Section */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={styles.pageTitle}>Activities</Text>
        <View style={styles.dateTimeContainer}>
          <TouchableOpacity >
            <Icon name="refresh" size={25} color="blue" />
          </TouchableOpacity>
          <Text style={styles.dateText}>{date}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>

      {/* Search Section */}
      <View style={styles.searchSectionWrapper}>
        <View style={styles.filterButtonsContainer}>
          {/* All Filter Button */}
          <TouchableOpacity
            style={[
              styles.filterButton,
              filterType === 'All' && styles.activeFilterButton, // Apply active style only when 'All' is selected
            ]}
            onPress={() => applyFilter('All')}
          >
            <Text style={styles.filterButtonText}>All</Text>
          </TouchableOpacity>

          {/* Automatic Filter Button */}
          <TouchableOpacity
            style={[
              styles.filterButton,
              filterType === 'Auto' && styles.activeFilterButton, // Apply active style only when 'Auto' is selected
            ]}
            onPress={() => applyFilter('Auto')}
          >
            <Text style={styles.filterButtonText}>Automatic</Text>
          </TouchableOpacity>

          {/* Manual Filter Button */}
          <TouchableOpacity
            style={[
              styles.filterButton,
              filterType === 'Manual' && styles.activeFilterButton, // Apply active style only when 'Manual' is selected
            ]}
            onPress={() => applyFilter('Manual')}
          >
            <Text style={styles.filterButtonText}>Manual</Text>
          </TouchableOpacity>
        </View>

        {/* Date Range Search Section */}
        <View style={styles.searchSection}>
          {/* Start Date Picker */}
          <View style={styles.datePicker}>
            <Text style={styles.datePickerText}>Start date</Text>
            <View style={styles.datePickRow}>
              <TouchableOpacity onPress={() => setShowStartDatePicker(true)}>
                <Icon name="calendar-today" size={25} color="blue" />
              </TouchableOpacity>
              <TextInput
                style={styles.dateInput}
                editable={false} // Prevent text input
                placeholder="MM/DD/YYYY" // Placeholder text
                value={startDate ? startDate.toLocaleDateString() : ""} // Show selected start date or empty string
              />
            </View>
          </View>

          {/* End Date Picker */}
          <View style={styles.datePicker}>
            <Text style={styles.datePickerText}>End date</Text>
            <View style={styles.datePickRow}>
              <TouchableOpacity onPress={() => setShowEndDatePicker(true)}>
                <Icon name="calendar-today" size={25} color="blue" />
              </TouchableOpacity>
              <TextInput
                style={styles.dateInput}
                editable={false} // Prevent text input
                placeholder="MM/DD/YYYY" // Default placeholder text
                value={endDate ? endDate.toLocaleDateString() : ""} // Show selected end date or empty string
              />
            </View>
          </View>
        </View>
      </View>

      {/* Show Date Pickers */}
      {showStartDatePicker && (
        <DateTimePicker
          value={startDate || new Date()} 
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowStartDatePicker(false);
            if (selectedDate) setStartDate(selectedDate);
          }}
        />
      )}
      {showEndDatePicker && (
        <DateTimePicker
          value={endDate || new Date()} 
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowEndDatePicker(false);
            if (selectedDate) setEndDate(selectedDate); 
          }}
        />
      )}

      {/* Table Section */}
      <View style={styles.logsTable}>
        <View style={styles.tableHeader}>
          <Text style={styles.tableHeaderText}>Date/Time</Text>
          <Text style={styles.tableHeaderText}>Method</Text>
          <Text style={styles.tableHeaderText}>Duration</Text>
          <Text style={styles.tableHeaderText}>Moisture Before</Text>
          <Text style={styles.tableHeaderText}>Moisture After</Text>
          <Text style={styles.tableHeaderText}>Water Used</Text>
        </View>
        <FlatList
          data={filteredLogs}  // Use filteredLogs to show filtered data
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={{ maxHeight: '90%' }} // Increased height of the table (maxHeight set to 400)
        />
      </View>

      {/* Footer Section */}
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
  searchSectionWrapper: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#DCDCDCFF',
    borderRadius: 5,
    marginHorizontal: 'auto',
    width: '97%',
    marginBlock:6,
  },
  filterButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#4caf50',
    marginHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeFilterButton: {
    backgroundColor: '#2e7d32',
  },
  filterButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  datePicker: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  datePickerText: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
  },
  datePickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  dateInput: {
    width: '70%',
    borderWidth: 2,
    borderColor: '#4caf50',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logsTable: {
    marginHorizontal: 5,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    overflow: 'hidden',
    height: '60%',
    width: '98%',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4caf50',
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  tableHeaderText: {
    flex: 1,
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
    color: '#333',
    fontSize: 12,
  },
});

export default ActivitiesScreen;

import 'package:habit_tracker/datetime/date_time.dart';
import 'package:hive/hive.dart';
import 'package:hive_flutter/hive_flutter.dart';

// Reference our box
final _myBox = Hive.box("Habit_Database");

class HabitDatabase {
  List todaysHabitList = [];
  Map<DateTime, int> heatMapDataSet = {};

  // Create initial default data
  void createDefaultData() {
    todaysHabitList = [
      ["Run", false],
      ["Read", false],
    ];

    _myBox.put("START_DATE", todaysDateFormatted());
  }

  // Load data if it already exists
  void loadData() {
    // If it's a new day, get habit list from database
    if (_myBox.get(todaysDateFormatted()) == null) {
      todaysHabitList = _myBox.get("CURRENT_HABIT_LIST") ?? [];
      // Set all habits as not completed since it's a new day
      for (int i = 0; i < todaysHabitList.length; i++) {
        todaysHabitList[i][1] = false;
      }
    } else {
      // If it's not a new day, load today's list
      todaysHabitList = _myBox.get(todaysDateFormatted());
    }
  }

  // Update database
  void updateDatabase() {
    // Update today's entry
    _myBox.put(todaysDateFormatted(), todaysHabitList);

    // Update universal habit list in case of changes (new, edited, or deleted habit)
    _myBox.put("CURRENT_HABIT_LIST", todaysHabitList);

    // Calculate habit completion percentage
    calculateHabitPercentage();

    // Load heat map
    // In habit_database.dart
  }

  //  Fixed `calculateHabitPercentage()` method
  void calculateHabitPercentage() {
    int countCompleted = 0;
    for (int i = 0; i < todaysHabitList.length; i++) {
      if (todaysHabitList[i][1] == true) {
        // Fixed indexing issue
        countCompleted++;
      }
    }

    String percent = todaysHabitList.isEmpty
        ? '0.0'
        : (countCompleted / todaysHabitList.length).toStringAsFixed(1);

    // Key: "PERCENTAGE_SUMMARY_yyyymmdd"
    // value: string of 1dp number between 0.0-1.0 inclusive
    _myBox.put("PERCENTAGE_SUMMARY_yyyymmdd_${todaysDateFormatted()}", percent);
  }

  Map<DateTime, int> loadHeatMap() {
    DateTime startDate = createDateTimeObject(_myBox.get("START_DATE"));

    // count the number of days to load
    int daysInBetween = DateTime.now().difference(startDate).inDays;

    // go from start date to today and add each percent
    // "PERCENTAGE_SUMMARY_yyyymmdd" will be the key in the database

    for (int i = 0; i < daysInBetween + 1; i++) {
      String yyyymmdd = convertDateTimeToString(
        startDate.add(Duration(days: i)),
      );

      double strengthAsPercent = double.parse(
        _myBox.get("PERCENTAGE_SUMMARY_$yyyymmdd") ?? "0.0",
      );

      // split the datetime up like below so it doesn't worry about hours/mins/secs etc.

      // year
      int year = startDate.add(Duration(days: i)).year;

      // month
      int month = startDate.add(Duration(days: i)).month;

      // day
      int day = startDate.add(Duration(days: i)).day;

      final percentForEachDay = <DateTime, int>{
        DateTime(year, month, day): (10 * strengthAsPercent).toInt(),
      };

      heatMapDataSet.addEntries(percentForEachDay.entries);
      // For debugging, consider using a logging framework instead of print.
      // log(heatMapDataSet.toString());
    }
    return heatMapDataSet;
  }
}

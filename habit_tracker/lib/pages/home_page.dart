import 'package:flutter/material.dart';
import 'package:habit_tracker/components/habit_tile.dart';
import 'package:habit_tracker/components/month_summary.dart';
import 'package:habit_tracker/components/my_fab.dart';
import 'package:habit_tracker/components/my_alert_box.dart';
import 'package:habit_tracker/data/habit_database.dart';
import 'package:hive/hive.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:flutter_heatmap_calendar/flutter_heatmap_calendar.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  HabitDatabase db = HabitDatabase();
  final _myBox = Hive.box("Habit_Database");

  @override
  void initState() {
    super.initState();

    // Check if it's the first time opening the app
    if (_myBox.get("CURRENT_HABIT_LIST") == null) {
      db.createDefaultData();
    } else {
      db.loadData();
    }

    // Update the database
    db.updateDatabase();

    //  Load heat map data
    loadHeatMapData();
  }

  // Load heatmap data from Hive
  void loadHeatMapData() {
    setState(() {
      db.loadHeatMap();
    });
  }

  // Controller for new habit input
  final _newHabitNameController = TextEditingController();

  @override
  void dispose() {
    _newHabitNameController.dispose();
    super.dispose();
  }

  // Toggle checkbox state
  void checkBoxTapped(bool? value, int index) {
    setState(() {
      db.todaysHabitList[index][1] = value;
    });
    db.updateDatabase();
  }

  // Show dialog to create a new habit
  void createNewHabit() {
    showDialog(
      context: context,
      builder: (context) {
        return MyAlertBox(
          controller: _newHabitNameController,
          hintText: 'Enter Habit Name...',
          onSave: saveNewHabit,
          onCancel: cancelNewHabit,
        );
      },
    );
  }

  // Save new habit
  void saveNewHabit() {
    setState(() {
      db.todaysHabitList.add([_newHabitNameController.text, false]);
    });
    _newHabitNameController.clear();
    Navigator.pop(context);
    db.updateDatabase();
  }

  // Cancel new habit input
  void cancelNewHabit() {
    _newHabitNameController.clear();
    Navigator.pop(context);
  }

  // Open habit settings dialog
  void openHabitSettings(int index) {
    showDialog(
      context: context,
      builder: (context) {
        return MyAlertBox(
          controller: _newHabitNameController,
          hintText: db.todaysHabitList[index][0],
          onSave: () => saveExistingHabit(index),
          onCancel: cancelNewHabit,
        );
      },
    );
  }

  // Save existing habit with a new name
  void saveExistingHabit(int index) {
    setState(() {
      db.todaysHabitList[index][0] = _newHabitNameController.text;
    });
    _newHabitNameController.clear();
    Navigator.pop(context);
    db.updateDatabase();
  }

  // Delete a habit
  void deleteHabit(int index) {
    setState(() {
      db.todaysHabitList.removeAt(index);
    });
    db.updateDatabase();
  }

  bool isEndOfMonth(DateTime date) {
    DateTime nextDay = date.add(Duration(days: 1));
    return nextDay.month != date.month;
  }

  @override
  Widget build(BuildContext context) {
    if (isEndOfMonth(DateTime.now())) {
      return MonthlySummary(
        datasets: db.heatMapDataSet,
        startDate: "20240601",
      );
    } else {
      return Scaffold(
        backgroundColor: Colors.white,
        floatingActionButton: MyFloatingActionButton(onPressed: createNewHabit),
        body: ListView(
          children: [
            // List of habits
            ListView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: db.todaysHabitList.length,
              itemBuilder: (context, index) {
                return HabitTile(
                  habitName: db.todaysHabitList[index][0],
                  habitCompleted: db.todaysHabitList[index][1],
                  onChanged: (value) => checkBoxTapped(value, index),
                  settingsTapped: (context) {
                    openHabitSettings(index);
                  },
                  deleteTapped: (context) {
                    deleteHabit(index);
                  },
                );
              },
            ),
          ],
        ),
      );
    }
  }
}

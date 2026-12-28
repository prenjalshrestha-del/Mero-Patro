
import { useEffect, useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  addBsMonths,
  formatBs,
  getBsMonthCalendar,
  getWeekdayLabels,
  todayBs,
  toNepaliDigits,
} from '@inicrea/bikram-sambat-core';

import { festivals } from '../constants/festivals';
import {
  upcomingFestivals,
  type UpcomingFestival,
} from '../constants/upcomingFestivals';


export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedUpcomingFestival, setSelectedUpcomingFestival] =
    useState<UpcomingFestival | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Current Nepal time
  const nepalTime = currentTime.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Kathmandu',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  // Current English date
  const englishDate = currentTime.toLocaleDateString('en-US', {
    timeZone: 'Asia/Kathmandu',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Current Nepali date
  const nepaliDate = todayBs();

  // Get the current hour in Nepal
  const nepalHour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(currentTime)
  );

  // Greeting according to time
  const greeting =
    nepalHour < 12
      ? 'शुभ प्रभात! Good Morning 🌅'
      : nepalHour < 17
        ? 'शुभ दिन! Good Afternoon ☀️'
        : nepalHour < 20
          ? 'शुभ साँझ! Good Evening 🌇 Welcome to Mero Patro ❤️'
          : 'शुभ रात्री! Good Night 🌙 Welcome to Mero Patro ❤️';

  // Calculate days remaining until a festival
  const getDaysRemaining = (dateAD: string) => {
    const dateParts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(currentTime);

    const year = Number(
      dateParts.find((part) => part.type === 'year')?.value
    );

    const month = Number(
      dateParts.find((part) => part.type === 'month')?.value
    );

    const day = Number(
      dateParts.find((part) => part.type === 'day')?.value
    );

    const today = Date.UTC(year, month - 1, day);
    const festivalDate = new Date(`${dateAD}T00:00:00Z`).getTime();

    return Math.round(
      (festivalDate - today) / (1000 * 60 * 60 * 24)
    );
  };

  const upcomingEvents = upcomingFestivals
    .map((festival) => ({
      ...festival,
      daysRemaining: getDaysRemaining(festival.dateAD),
    }))
    .filter((festival) => festival.daysRemaining >= 0)
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  const nepaliMonthNames = [
    'बैशाख',
    'जेठ',
    'असार',
    'साउन',
    'भदौ',
    'असोज',
    'कार्तिक',
    'मंसिर',
    'पुष',
    'माघ',
    'फागुन',
    'चैत',
  ];

  const nepaliMonth = nepaliMonthNames[nepaliDate.month - 1];

  // Get today's actual Nepali date
  const today = todayBs();

  // Track the displayed month and selected date
  const [displayedMonth, setDisplayedMonth] = useState(today);
  const [selectedDate, setSelectedDate] = useState(today);

  // Generate the actual Nepali calendar
  const calendar = getBsMonthCalendar(
    displayedMonth.year,
    displayedMonth.month,
    {
      locale: 'ne',
      weekStartsOn: 0,
    }
  );

  // Get Nepali weekday names
  const weekDays = getWeekdayLabels('ne');

  // Find festival for the selected date
  const selectedFestival = festivals.find(
    (festival) =>
      festival.year === selectedDate.year &&
      festival.month === selectedDate.month &&
      festival.day === selectedDate.day
  );

  // Navigate to the previous month
  const previousMonth = () => {
    const newMonth = addBsMonths(displayedMonth, -1);

    setDisplayedMonth(newMonth);
    setSelectedDate(newMonth);
  };

  // Navigate to the next month
  const nextMonth = () => {
    const newMonth = addBsMonths(displayedMonth, 1);

    setDisplayedMonth(newMonth);
    setSelectedDate(newMonth);
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.title}>मेरो पात्रो</Text>
      <Text style={styles.subtitle}>Mero Patro</Text>

      <View style={styles.todayHeader}>
        <Text style={styles.greetingText}>
          {greeting}
        </Text>

        <Text style={styles.clockText}>
          {nepalTime}
        </Text>

        <Text style={styles.nepaliDateText}>
          {toNepaliDigits(String(nepaliDate.day))} {nepaliMonth} {toNepaliDigits(String(nepaliDate.year))}
        </Text>

        <Text style={styles.englishDateText}>
          {englishDate}
        </Text>
      </View>

      <View style={styles.calendarBox}>

        <Text style={styles.calendarTitle}>
          नेपाली पात्रो
        </Text>

        <Text style={styles.calendarSubtitle}>
          Nepali Calendar
        </Text>

        {/* Month navigation */}

        <View style={styles.monthHeader}>

          <TouchableOpacity
            style={styles.arrowButton}
            onPress={previousMonth}
          >
            <Text style={styles.arrow}>‹</Text>
          </TouchableOpacity>

          <View style={styles.monthInfo}>
            <Text style={styles.month}>
              {calendar.monthName === 'Kartik'
                ? 'कार्तिक'
                : calendar.monthName === 'Mangsir'
                  ? 'मंसिर'
                  : calendar.monthName === 'Poush'
                    ? 'पुष'
                    : calendar.monthName}
              {' '}
              {toNepaliDigits(String(displayedMonth.year))}
            </Text>

            <Text style={styles.monthEnglish}>
              {[
                'Baisakh',
                'Jestha',
                'Ashadh',
                'Shrawan',
                'Bhadra',
                'Ashwin',
                'Kartik',
                'Mangsir',
                'Poush',
                'Magh',
                'Falgun',
                'Chaitra',
              ][displayedMonth.month - 1]}{' '}
              {displayedMonth.year}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.arrowButton}
            onPress={nextMonth}
          >
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

        </View>

        {/* Selected date */}

        <Text style={styles.date}>
          {toNepaliDigits(String(selectedDate.day))}
        </Text>

        <Text style={styles.day}>
          {formatBs(selectedDate, 'dddd', { locale: 'ne' })}
        </Text>

        {/* Weekday headings */}

        <View style={styles.weekRow}>
          {weekDays.map((day, index) => (
            <View key={index} style={styles.dayCell}>
              <Text style={styles.weekDayText}>
                {day}
              </Text>
            </View>
          ))}
        </View>

        {/* Dynamic calendar dates */}

        <View style={styles.calendarGrid}>
          {calendar.weeks.map((week, weekIndex) => (
            <View
              key={weekIndex}
              style={styles.calendarWeekRow}
            >
              {week.map((day) => {
                const isSelected =
                  day.year === selectedDate.year &&
                  day.month === selectedDate.month &&
                  day.day === selectedDate.day;

                const festival = festivals.find(
                  (item) =>
                    item.year === day.year &&
                    item.month === day.month &&
                    item.day === day.day
                );

                const festivalColor =
                  festival?.category === 'national'
                    ? '#D4A044'
                    : festival?.category === 'religious'
                      ? '#9F2042'
                      : '#548B70';

                return (
                  <TouchableOpacity
                    key={`${day.year}-${day.month}-${day.day}`}
                    style={styles.dateCell}
                    disabled={day.outside}
                    onPress={() =>
                      setSelectedDate({
                        year: day.year,
                        month: day.month,
                        day: day.day,
                      })
                    }
                  >
                    <View
                      style={[
                        styles.dateNumber,
                        isSelected && styles.selectedDateCell,
                        day.today && !isSelected && styles.todayDateCell,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dateText,
                          isSelected && styles.selectedDateText,
                          day.outside && { opacity: 0.25 },
                        ]}
                      >
                        {toNepaliDigits(String(day.day))}
                      </Text>
                    </View>

                    {festival && (
                      <View
                        style={[
                          styles.festivalDot,
                          { backgroundColor: festivalColor },
                        ]}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>

        {selectedFestival && (
          <View style={styles.festivalCard}>
            <Text style={styles.festivalLabel}>
              🎉 आजको विशेष दिन
            </Text>

            <Text style={styles.festivalName}>
              {selectedFestival.name}
            </Text>

            <Text style={styles.festivalEnglish}>
              {selectedFestival.englishName}
            </Text>

            <Text style={styles.festivalDescription}>
              {selectedFestival.description}
            </Text>

            <Text style={styles.festivalCategory}>
              {selectedFestival.category.toUpperCase()}
            </Text>
          </View>
        )}

      </View>

      <View style={styles.upcomingSection}>
        <Text style={styles.upcomingTitle}>
          आगामी पर्वहरू
        </Text>

        <Text style={styles.upcomingSubtitle}>
          Upcoming Festivals
        </Text>

        {upcomingEvents.length === 0 ? (
          <Text style={styles.noFestivalText}>
            अहिले कुनै आगामी पर्व छैन।
          </Text>
        ) : (
          upcomingEvents.map((festival, index) => (
            <View
              key={`${festival.englishName}-${index}`}
              style={{ width: '100%' }}
            >
              <TouchableOpacity
                style={styles.upcomingCard}
                onPress={() => setSelectedUpcomingFestival(festival)}
              >
                <View style={styles.upcomingInfo}>
                  <Text style={styles.upcomingName}>
                    {festival.name}
                  </Text>

                  <Text style={styles.upcomingEnglish}>
                    {festival.englishName}
                  </Text>

                  <Text style={styles.upcomingDate}>
                    {festival.bsDate}
                  </Text>

                  <Text style={styles.upcomingDescription}>
                    {festival.description}
                  </Text>
                </View>

                <View style={styles.countdownBadge}>
                  <Text style={styles.countdownNumber}>
                    {festival.daysRemaining}
                  </Text>

                  <Text style={styles.countdownLabel}>
                    {festival.daysRemaining === 0
                      ? 'Today'
                      : 'Days left'}
                  </Text>
                </View>
              </TouchableOpacity>

              {selectedUpcomingFestival?.englishName === festival.englishName && (
                <View style={styles.festivalCard}>
                  <Text style={styles.festivalLabel}>
                    🎉 Festival Details
                  </Text>

                  <Text style={styles.festivalName}>
                    {selectedUpcomingFestival.name}
                  </Text>

                  <Text style={styles.festivalEnglish}>
                    {selectedUpcomingFestival.englishName}
                  </Text>

                  <Text style={styles.festivalDescription}>
                    {selectedUpcomingFestival.description}
                  </Text>

                  <Text style={styles.festivalCategory}>
                    {selectedUpcomingFestival.category.toUpperCase()}
                  </Text>

                  <TouchableOpacity
                    onPress={() => setSelectedUpcomingFestival(null)}
                    style={{ marginTop: 15 }}
                  >
                    <Text style={{ color: '#9F2042', fontWeight: 'bold' }}>
                      ✕ Close Details
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#B21F43',
  },

  subtitle: {
    fontSize: 20,
    color: '#555555',
    marginTop: 5,
  },

  todayHeader: {
    width: '100%',
    backgroundColor: '#FFF0F3',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E5B8C3',
  },

  greetingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9F2042',
  },

  clockText: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#9F2042',
    marginTop: 10,
  },

  nepaliDateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
  },

  englishDateText: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },

  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
  },

  description: {
    fontSize: 16,
    marginTop: 10,
    color: '#555555',
  },

  calendarBox: {
    width: '100%',
    padding: 15,
    backgroundColor: '#FFF0F3',
    borderRadius: 20,
    marginTop: 25,
    alignItems: 'center',
  },

  calendarTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#B21F43',
  },

  calendarSubtitle: {
    fontSize: 16,
    marginTop: 5,
    color: '#555555',
  },

  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 15,
  },

  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#9F2042',
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  monthInfo: {
    alignItems: 'center',
    flex: 1,
  },

  month: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  monthEnglish: {
    fontSize: 14,
    color: '#FFE4E8',
    marginTop: 4,
  },

  arrowButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFE0E6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    fontSize: 30,
    color: '#9F2042',
    lineHeight: 34,
  },

  date: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#B21F43',
    marginTop: 3,
  },

  day: {
    fontSize: 15,
    color: '#555555',
    marginTop: 3,
  },

  weekRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#E5B8C3',
    paddingBottom: 12,
  },

  calendarWeekRow: {
    flexDirection: 'row',
    width: '100%',
  },

  dayCell: {
    width: '14.2857%',
    alignItems: 'center',
  },

  weekDayText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#B21F43',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    marginTop: 15,
  },

  dateCell: {
    width: '14.2857%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dateText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },

  selectedDateCell: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#9F2042',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDateText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  todayDateCell: {
    borderWidth: 1.5,
    borderColor: '#C58A86',
    borderRadius: 19,
  },

  dateNumber: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },

  festivalDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 2,
  },

  festivalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E5B8C3',
    alignItems: 'center',
  },

  festivalLabel: {
    fontSize: 14,
    color: '#9F2042',
    fontWeight: 'bold',
  },

  festivalName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 8,
  },

  festivalEnglish: {
    fontSize: 14,
    color: '#777777',
    marginTop: 4,
  },

  festivalDescription: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
  },

  festivalCategory: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#9F2042',
    backgroundColor: '#FFE0E6',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 12,
    letterSpacing: 1,
  },

  upcomingSection: {
    width: '100%',
    marginTop: 25,
    marginBottom: 25,
  },

  upcomingTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#9F2042',
  },

  upcomingSubtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 4,
    marginBottom: 15,
  },

  upcomingCard: {
    width: '100%',
    backgroundColor: '#FFF0F3',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5B8C3',
  },

  upcomingInfo: {
    flex: 1,
    paddingRight: 10,
  },

  upcomingName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9F2042',
  },

  upcomingEnglish: {
    fontSize: 13,
    color: '#555555',
    marginTop: 3,
  },

  upcomingDate: {
    fontSize: 13,
    color: '#9F2042',
    marginTop: 7,
    fontWeight: '600',
  },

  upcomingDescription: {
    fontSize: 12,
    color: '#666666',
    marginTop: 6,
    lineHeight: 19,
  },

  countdownBadge: {
    width: 65,
    height: 65,
    borderRadius: 16,
    backgroundColor: '#9F2042',
    justifyContent: 'center',
    alignItems: 'center',
  },

  countdownNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  countdownLabel: {
    fontSize: 9,
    color: '#FFE4E8',
    marginTop: 2,
  },

  noFestivalText: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    padding: 20,
  },

});

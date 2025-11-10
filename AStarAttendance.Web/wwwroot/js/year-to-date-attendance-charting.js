const STATISTICAL_SCHOOL_DATA_SELECTOR = Object.freeze({
    YearGroups: Symbol(),
    KeyGroups: Symbol()
});

const DATA_MODES = Object.freeze({
    ATTENDANCE: Symbol(),
    PERSISTENT_ABSENCE: Symbol(),
    SEVERE_ABSENCE: Symbol(),
});

let yearGroupKeys = [];
let schoolStatistics;

function setYearGroupKeys(keys) {
    yearGroupKeys = sortByLettersThenNumbers(keys);
}

function setYearToDateSchoolStatistics(statistics) {
    schoolStatistics = statistics;

    setYearGroupKeys(statistics.yearGroups.map((group) => group.key));
}

function getStatisticCount(dataSet, dataMode) {
    let data;
    if (!dataSet) {
        return null;
    } else if (dataSet.data) {
        data = dataSet.data;
    } else {
        data = dataSet;
    }

    if (dataMode === DATA_MODES.ATTENDANCE) {
        return data.numberOfStudents;
    } else if (dataMode === DATA_MODES.PERSISTENT_ABSENCE) {
        return data.numberOfPersistentAbsentees;
    } else if (dataMode === DATA_MODES.SEVERE_ABSENCE) {
        return data.numberOfSevereAbsentees;
    }

    throw ("Invalid data mode");
}

function getStatisticPercentage(dataSet, dataMode) {
    let data;
    if (!dataSet) {
        return null;
    } else if (dataSet.data) {
        data = dataSet.data;
    } else {
        data = dataSet;
    }

    if (dataMode === DATA_MODES.ATTENDANCE) {
        return data.presentPercentage
    } else if (dataMode === DATA_MODES.PERSISTENT_ABSENCE) {
        return data.persistentAbsencePercentage;
    } else if (dataMode === DATA_MODES.SEVERE_ABSENCE) {
        return data.severeAbsencePercentage;
    }

    throw ("Invalid data mode");
}

function getBarChartDataForKeyGroups(yesGroupData, noGroupData, selectedRow, valueSelector, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    const keyGroups = [
        KEY_GROUP_DEFINITIONS.Male,
        KEY_GROUP_DEFINITIONS.Female,
        KEY_GROUP_DEFINITIONS.LAC,
        KEY_GROUP_DEFINITIONS.PupilPremium,
        KEY_GROUP_DEFINITIONS.SEN_Support,
        KEY_GROUP_DEFINITIONS.EHCP,
        KEY_GROUP_DEFINITIONS.FSM,
        KEY_GROUP_DEFINITIONS.EAL,
    ];

    let rows = [];

    for (i in keyGroups) {
        const groupDefinition = keyGroups[i];
        const groupData = yesGroupData.find((keyGroup) => keyGroup.key === groupDefinition.dataKey);
        const notGroupData = noGroupData.find((keyGroup) => keyGroup.key === groupDefinition.dataKey);

        rows.push(getBarChartRowDataForKeyGroup(groupDefinition, groupData, notGroupData, selectedRow === groupDefinition, valueSelector, chartId, onRowSelected));
    }

    return barChartData(
        hasSelectedRow = rows.find((row) => row.selected),
        rowData = rows
    );
}

function getBarChartDataForYearGroups(yearGroups, selectedRow, valueSelector, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    let rows = [];

    for (i = 0; i < yearGroupKeys.length; i++) {
        const group = yearGroups.find((yearGroup) => yearGroup.key === yearGroupKeys[i]);

        rows.push(getBarChartRowDataForYearGroup(yearGroupKeys[i], group, selectedRow, valueSelector, chartId, onRowSelected));
    }

    return barChartData(
        hasSelectedRow = rows.find((row) => row.selected),
        rowData = rows
    );
}

function getBarChartDataFromAttendanceStatistics(dataSelector, selectedRow, dataMode, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    const percentageValueSelector = (yearGroupData) => getStatisticPercentage(yearGroupData, dataMode);

    if (dataSelector === STATISTICAL_SCHOOL_DATA_SELECTOR.KeyGroups) {

        if (selectedRow !== undefined && selectedRow !== null && schoolStatistics.yearGroups.find((year) => year.key === selectedRow)) {
            const yearGroupData = schoolStatistics.yearGroups.find((year) => year.key === selectedRow).data;
            return getBarChartDataForKeyGroups(yearGroupData.keyGroups, yearGroupData.notKeyGroups, selectedRow, percentageValueSelector, chartId, onRowSelected);
        }

        return getBarChartDataForKeyGroups(schoolStatistics.keyGroups, schoolStatistics.notKeyGroups, selectedRow, percentageValueSelector, chartId, onRowSelected);

    } else if (dataSelector === STATISTICAL_SCHOOL_DATA_SELECTOR.YearGroups) {

        if (selectedRow !== undefined && selectedRow !== null && schoolStatistics.keyGroups.find((keyGroup) => keyGroup.key === selectedRow.dataKey)) {
            return getBarChartDataForYearGroups(schoolStatistics.keyGroups.find((keyGroup) => keyGroup.key === selectedRow.dataKey).data.yearGroups, selectedRow, percentageValueSelector, chartId, onRowSelected);
        }

        return getBarChartDataForYearGroups(schoolStatistics.yearGroups, selectedRow, percentageValueSelector, chartId, onRowSelected);

    } else {
        throw ("You didn't pass a valid data selector");
    }
}

function getYearByKeyGroupTableDataFromAttendanceStatistics(schoolId, dataMode) {
    const columnHeaders = getKeyGroupHeadersForTable();
    const rows = [];

    rows.push(getYearByKeyGroupTableRowData(ALL_STUDENTS_KEY, "All Students", schoolStatistics, columnHeaders, schoolId, dataMode));

    for (let i = 0; i < yearGroupKeys.length; i++) {
        const yearGroupKey = yearGroupKeys[i];
        const yearGroupData = schoolStatistics.yearGroups.find((yearGroup) => yearGroup.key === yearGroupKey).data;

        rows.push(getYearByKeyGroupTableRowData(yearGroupKey, yearGroupKey, yearGroupData, columnHeaders, schoolId, dataMode));
    }

    return tableData(columnHeaders, rows);
}

function getYearByKeyGroupTableRowData(rowKey, rowTitle, yearGroupData, columnHeaders, schoolId, dataMode) {
    let cellData = [];

    for (let i = 0; i < columnHeaders.length; i++) {
        cellData.push(getYearByKeyGroupCellData(yearGroupData, columnHeaders[i], rowKey, schoolId, dataMode));
    }

    return tableRowData(rowKey, rowTitle, cellData);
}

function getYearByKeyGroupCellData(yearGroupData, header, yearGroupName, schoolId, dataMode) {
    if (header.dataKey === ALL_STUDENTS_KEY) {
        return tableCellData(header.dataKey, getStatisticPercentage(yearGroupData, dataMode), getStatisticCount(yearGroupData, dataMode), getStudentFilterFunctionForYearAndKeyGroup(schoolId, yearGroupName, header.filterOption, dataMode));
    } else {
        const keyGroupData = yearGroupData.keyGroups.find((keyGroup) => keyGroup.key === header.dataKey);

        return tableCellData(header.dataKey, getStatisticPercentage(keyGroupData, dataMode), getStatisticCount(keyGroupData, dataMode), getStudentFilterFunctionForYearAndKeyGroup(schoolId, yearGroupName, header.filterOption, dataMode));
    }
}

function getYearGroupSummaryTableFromAttendanceStatistics(schoolId) {
    let rows = [];

    rows.push(getSummaryRowData(ALL_STUDENTS_KEY, "All Students", schoolStatistics, schoolId, null));

    for (i in yearGroupKeys) {
        const yearGroupKey = yearGroupKeys[i];
        const yearGroupData = schoolStatistics.yearGroups.find((yearGroup) => yearGroup.key === yearGroupKey).data;

        rows.push(getSummaryRowData(yearGroupKey, yearGroupKey, yearGroupData, schoolId, getFilterOptionForYearGroup(yearGroupKey)));
    }

    const columnHeaders = [
        SUMMARY_TABLE_HEADERS.COHORT,
        SUMMARY_TABLE_HEADERS.ATTENDANCE_PERCENT,
        SUMMARY_TABLE_HEADERS.PA_COUNT,
        SUMMARY_TABLE_HEADERS.PA_PERCENT,
        SUMMARY_TABLE_HEADERS.SA_COUNT,
        SUMMARY_TABLE_HEADERS.SA_PERCENT,
    ];

    return tableData(columnHeaders, rows);
}

function getKeyGroupSummaryTableFromAttendanceStatistics(schoolId) {
    let rows = [];

    rows.push(getSummaryRowData(ALL_STUDENTS_KEY, "All Students", schoolStatistics, schoolId, null));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.Male, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.Female, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.LAC, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.PupilPremium, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.SEN_Any, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.SEN_Support, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.EHCP, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.FSM, schoolStatistics, schoolId));
    rows.push(getSummaryRowDataForKeyGroup(KEY_GROUP_DEFINITIONS.EAL, schoolStatistics, schoolId));

    const columnHeaders = [
        SUMMARY_TABLE_HEADERS.COHORT,
        SUMMARY_TABLE_HEADERS.ATTENDANCE_PERCENT,
        SUMMARY_TABLE_HEADERS.PA_COUNT,
        SUMMARY_TABLE_HEADERS.PA_PERCENT,
        SUMMARY_TABLE_HEADERS.SA_COUNT,
        SUMMARY_TABLE_HEADERS.SA_PERCENT,
    ];

    return tableData(columnHeaders, rows);
}

function getSummaryRowDataForKeyGroup(keyGroupDefinition, schoolStatistics, schoolId) {
    const keyGroupData = schoolStatistics.keyGroups.find((keyGroup) => keyGroup.key === keyGroupDefinition.dataKey)?.data;

    return getSummaryRowData(keyGroupDefinition.rowKey, keyGroupDefinition.title, keyGroupData, schoolId, getFilterOptionForKeyGroup(keyGroupDefinition));
}

function getSummaryRowData(rowKey, rowTitle, dataSet, schoolId, rowFilter) {
    let cells = [];

    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.COHORT, null, dataSet.numberOfStudents, schoolId, rowFilter));
    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.ATTENDANCE_PERCENT, dataSet.presentPercentage, null, schoolId, rowFilter));
    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.PA_COUNT, null, dataSet.numberOfPersistentAbsentees, schoolId, rowFilter));
    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.PA_PERCENT, dataSet.persistentAbsencePercentage, null, schoolId, rowFilter));
    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.SA_COUNT, null, dataSet.numberOfSevereAbsentees, schoolId, rowFilter));
    cells.push(getSummaryCell(SUMMARY_TABLE_HEADERS.SA_PERCENT, dataSet.severeAbsencePercentage, null, schoolId, rowFilter));

    return tableRowData(rowKey, rowTitle, cells);
}

function getSummaryCell(header, percentageValue, countValue, schoolId, rowFilter) {
    return tableCellData(header.key, percentageValue, countValue, getStudentFilterFunction(schoolId, rowFilter, header.filterOption));
}

function getFilterOptionForKeyGroup(keyGroupDefinition) {
    return filterOption(keyGroupDefinition.filterProperty, keyGroupDefinition.filterValue);
}

function getFilterOptionForYearGroup(yearGroup) {
    if (yearGroup && yearGroup !== ALL_STUDENTS_KEY) {
        return filterOption("YearGroups", [yearGroup]);
    }
}

function getStudentFilterFunctionForYearAndKeyGroup(schoolId, yearGroup, keyGroupFilterOption, dataMode) {
    return getStudentFilterFunction(schoolId, getFilterOptionForYearGroup(yearGroup), keyGroupFilterOption, dataMode);
}

function getStudentFilterFunction(schoolId, rowFilter, columnFilter, dataMode) {
    let filterOptions = [];

    if (dataMode === DATA_MODES.PERSISTENT_ABSENCE) {
        filterOptions.push(filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 1));
    } else if (dataMode === DATA_MODES.SEVERE_ABSENCE) {
        filterOptions.push(filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 2));
    }

    if (rowFilter) {
        filterOptions.push(rowFilter);
    }

    if (columnFilter) {
        filterOptions.push(columnFilter);
    }

    return () => goToFilteredStudents(schoolId, filterOptions);
}

function getKeyGroupHeadersForTable() {
    const headers = [];

    headers.push(tableHeader(ALL_STUDENTS_KEY, ALL_STUDENTS_KEY, "All Students"));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.Male));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.Female));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.LAC));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.PupilPremium));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.SEN_Support));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.EHCP));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.FSM));
    headers.push(keyGroupAsTableHeader(KEY_GROUP_DEFINITIONS.EAL));

    return headers;
}

function keyGroupAsTableHeader(keyGroup) {
    return tableHeader(keyGroup.rowKey, keyGroup.dataKey, keyGroup.title, filterOption(keyGroup.filterProperty, keyGroup.filterValue));
}
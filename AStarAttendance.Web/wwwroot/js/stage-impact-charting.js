const STAGE_IMPACT_SUMMARY_TABLE_HEADERS = Object.freeze({
    COUNT_ISSUED: tableHeader("count-issued", null, "Actions Taken", null),
    COUNT_IMPROVED: tableHeader("count-improved", null, "Improved", null),
    COUNT_NOT_IMPROVED: tableHeader("count-not-improved", null, "Not Improved", null),
    COUNT_ESCALATED: tableHeader("count-escalated", null, "Escalated", null),
    COUNT_DE_ESCALATED: tableHeader("count-de-escalated", null, "De-escalated", null),
    COUNT_AT_STAGE: tableHeader("count-at-stage", null, "Still at Stage", null),
});

const IMPACTED_STUDENT_TABLE_HEADERS = Object.freeze({
    NAME: tableHeader("name", null, "Name", null),
    REG: tableHeader("reg", null, "Reg", null),
    STAGE: tableHeader("stage", null, "Stage Action", null),
    CHANGE: tableHeader("impact", null, "Impact", null),
    FOLLOWING_STAGE: tableHeader("following-stage", null, "Following Stage", null),
    STUDENT_FILE_LINK: tableHeader("student-file-link", null, "", null),
});

const STAGE_IMPACT_SUMMARY_STAGES = Object.freeze({
    ALL: "all-actions",
    STAGE_ONE: "stage-one",
    STAGE_TWO: "stage-two",
    STAGE_THREE: "stage-three",
    STAGE_FOUR: "stage-four",
});

const stageImpactSummaryColumnHeaders = [
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_ISSUED,
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_IMPROVED,
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_NOT_IMPROVED,
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_ESCALATED,
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_DE_ESCALATED,
    STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_AT_STAGE,
];

function getRedirectToStageImpactBreakdownFunction(schoolId, rowStageActionFilter = null, studentFilterOption = null) {
    return function (cellStageActionFilter) {
        // We are referencing specific sessions storages here, and it is brittle.
        // Ideally we'd use some shared state or logic but we won't have that until we get a JS framework in place, at least not in a robust way.
        const summaryFilter = sessionStorage.getItem("stage-impact-summary-filter");

        let breakdownFilter = summaryFilter;

        if (rowStageActionFilter) {
            breakdownFilter += `&${rowStageActionFilter}`;
        }

        if (cellStageActionFilter) {
            breakdownFilter += `&${cellStageActionFilter}`;
        }

        sessionStorage.setItem("stage-impact-breakdown-filter", breakdownFilter);

        goToFilteredStudents(schoolId, studentFilterOption, "Report", "StageImpactBreakdown");
    }
}

function getStageImpactByStageTable(schoolStageImpact, schoolId) {
    const rows = [
        getStageImpactSummaryRow(STAGE_IMPACT_SUMMARY_STAGES.ALL, "All Actions", schoolStageImpact, getRedirectToStageImpactBreakdownFunction(schoolId, null, null)),
        getStageImpactSummaryRow(STAGE_IMPACT_SUMMARY_STAGES.STAGE_ONE, "Stage One", schoolStageImpact.stageOne, getRedirectToStageImpactBreakdownFunction(schoolId, "stage-impacts-stage-action-one=on", null)),
        getStageImpactSummaryRow(STAGE_IMPACT_SUMMARY_STAGES.STAGE_TWO, "Stage Two", schoolStageImpact.stageTwo, getRedirectToStageImpactBreakdownFunction(schoolId, "stage-impacts-stage-action-two=on", null)),
        getStageImpactSummaryRow(STAGE_IMPACT_SUMMARY_STAGES.STAGE_THREE, "Stage Three", schoolStageImpact.stageThree, getRedirectToStageImpactBreakdownFunction(schoolId, "stage-impacts-stage-action-three=on", null)),
        getStageImpactSummaryRow(STAGE_IMPACT_SUMMARY_STAGES.STAGE_FOUR, "Stage Four", schoolStageImpact.stageFour, getRedirectToStageImpactBreakdownFunction(schoolId, "stage-impacts-stage-action-four=on", null)),
    ];

    return tableData(stageImpactSummaryColumnHeaders, rows);
}

function getStageImpactByYearGroupTable(schoolStageImpact, schoolId) {
    const orderedYearGroups = sortByLettersThenNumbers(schoolStageImpact.yearGroups.map((group) => group.key));

    const rows = [];
    rows.push(getStageImpactSummaryRow(ALL_STUDENTS_KEY, "All Actions", schoolStageImpact, getRedirectToStageImpactBreakdownFunction(schoolId, null, null)));

    for (i in orderedYearGroups) {
        const year = schoolStageImpact.yearGroups.find(x => x.key === orderedYearGroups[i]);

        rows.push(getStageImpactSummaryRow(year.key, year.key, year.value, getRedirectToStageImpactBreakdownFunction(schoolId, null, [filterOption(STUDENT_FILTER_PROPERTIES.YEAR_GROUPS, [year.key])])));
    }

    return tableData(stageImpactSummaryColumnHeaders, rows);
}

function getStageImpactByKeyGroupTable(schoolStageImpact, schoolId) {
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

    const rows = [];
    rows.push(getStageImpactSummaryRow("all-students", "All Actions", schoolStageImpact, getRedirectToStageImpactBreakdownFunction(schoolId, null, null)));

    for (i in keyGroups) {
        const groupDefinition = keyGroups[i];
        const groupData = schoolStageImpact.keyGroups.find((keyGroup) => keyGroup.key === groupDefinition.dataKey);
        const breakdownRedirectFunction = getRedirectToStageImpactBreakdownFunction(schoolId, null, [filterOption(groupDefinition.filterProperty, groupDefinition.filterValue)]);

        rows.push(getStageImpactSummaryRow(groupDefinition.dataKey, groupDefinition.title, groupData.value, breakdownRedirectFunction));
    }

    return tableData(stageImpactSummaryColumnHeaders, rows);
}

function getStageImpactSummaryRow(rowKey, rowTitle, rowData, handleCellClick = (columnStageActionFilter) => { console.error("Cell click handler not defined") }) {
    function countAndPercentCell(count, ofTotal) {
        const percent = toTwoDecimalPlaces(count > 0 ? (count / ofTotal) * 100 : 0);

        return `<div style="display: flex; flex-direction: column;">
            <span>${count}</span>
            <span style="font-size: small">${percent}%</span>
        </div>`;
    }

    const cells = [
        // Note that the handleClick properties include a string that equals a serialized parameter from the stage impact filter on the Stage Impact Breakdown page.
        // This is brittle and there certainly are better ways, but it's a choice between brittle or complex. Chose brittle because this will eventually be moved into React components with shared stuff.
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_ISSUED.key, null, rowData.countActionsTaken, () => handleCellClick(null)),
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_IMPROVED.key, null, null, () => handleCellClick("stage-impacts-attendance-change=improved"), countAndPercentCell(rowData.countImproved, rowData.countActionsTaken)),
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_NOT_IMPROVED.key, null, null, () => handleCellClick("stage-impacts-attendance-change=not-improved"), countAndPercentCell(rowData.countNotImproved, rowData.countActionsTaken)),
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_ESCALATED.key, null, null, () => handleCellClick("stage-impacts-attendance-outcome=escalated"), countAndPercentCell(rowData.countEscalated, rowData.countActionsTaken)),
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_DE_ESCALATED.key, null, null, () => handleCellClick("stage-impacts-attendance-outcome=de-escalated"), countAndPercentCell(rowData.countDeEscalated, rowData.countActionsTaken)),
        tableCellData(STAGE_IMPACT_SUMMARY_TABLE_HEADERS.COUNT_AT_STAGE.key, null, null, () => handleCellClick("stage-impacts-attendance-outcome=still-at-stage"), countAndPercentCell(rowData.countStillAtStage, rowData.countActionsTaken)),
    ];

    return tableRowData(rowKey, rowTitle, cells);
}

function getImpactedStudentsTableData(stageImpacts) {
    const columnHeaders = [
        IMPACTED_STUDENT_TABLE_HEADERS.NAME,
        IMPACTED_STUDENT_TABLE_HEADERS.REG,
        IMPACTED_STUDENT_TABLE_HEADERS.STAGE,
        IMPACTED_STUDENT_TABLE_HEADERS.CHANGE,
        IMPACTED_STUDENT_TABLE_HEADERS.FOLLOWING_STAGE,
        IMPACTED_STUDENT_TABLE_HEADERS.STUDENT_FILE_LINK
    ];

    const rows = stageImpacts
        .toSorted((a, b) => {
            const aDate = Date.parse(a.action.dateActionTaken);
            const bDate = Date.parse(b.action.dateActionTaken);
            return aDate - bDate;
        })
        .map(x => getImpactedStudentTableRow(x));

    return tableData(columnHeaders, rows);
}

function getImpactedStudentTableRow(stageImpact) {
    const stageActionElement = `
    <div style="display: flex; flex-direction: column;">
        <span>Stage ${stageImpact.action.movedToStage}</span>
        <span style="font-size: small">On ${dayjs(stageImpact.action.dateActionTaken).format("Do MMM YYYY")}</span>
    </div>`;

    let changeIndicatorClass;
    if (stageImpact.positiveImpact) {
        changeIndicatorClass = "positive";
    } else if (stageImpact.negativeImpact) {
        changeIndicatorClass = "negative";
    } else {
        changeIndicatorClass = "neutral";
    }

    const attendanceToText = !!stageImpact.followingStageAction
        ? `To ${toTwoDecimalPlaces(stageImpact.percentageWhenNextActionTaken)}% on ${dayjs(stageImpact.followingStageAction.dateActionTaken).format("Do MMM")}`
        : `To ${toTwoDecimalPlaces(stageImpact.student.attendanceStatistics.presentPercentage)}% now`;

    const attendancePercentageElement = `
    <div style="display: flex; flex-direction: column;">
        <span class="change-indicator ${changeIndicatorClass}">${toTwoDecimalPlaces(stageImpact.impact)}%</span>
        <span style="font-size: small">From ${toTwoDecimalPlaces(stageImpact.percentageWhenActionTaken)}% on ${dayjs(stageImpact.action.dateActionTaken).format("Do MMM")}</span>
        <span style="font-size: small">${attendanceToText}</span>
    </div>`;

    const followingStageElement = !!stageImpact.followingStageAction
        ? `<div style="display: flex; flex-direction: column;">
            <span>Stage ${stageImpact.followingStageAction.movedToStage}</span>
            <span style="font-size: small">On ${dayjs(stageImpact.followingStageAction.dateActionTaken).format("Do MMM YYYY") }</span>
        </div>`
        : null;

    const studentFileLinkElement = `
    <a href="/Student/StudentFilePage?studentId=${stageImpact.student.studentIdentifier.studentId}&schoolId=${stageImpact.student.studentIdentifier.schoolId}"
       class="btn green-button no-print">
       Student Info
    </a>`;

    const cells = [
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.NAME.key, null, stageImpact.student.formattedName, null, null),
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.REG.key, null, stageImpact.student.registrationGroup, null, null),
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.STAGE.key, null, null, null, stageActionElement),
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.CHANGE.key, null, null, null, attendancePercentageElement),
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.FOLLOWING_STAGE.key, null, null, null, followingStageElement),
        tableCellData(IMPACTED_STUDENT_TABLE_HEADERS.STUDENT_FILE_LINK.key, null, null, null, studentFileLinkElement),
    ];

    return tableRowData(stageImpact.action.id, null, cells);
}

function getStageImpactYearGroupBarChartData(impactData, selectedRow, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    const improvedPercentValueSelector = (data) => data?.value?.percentImproved;
    const yearGroupKeys = sortByLettersThenNumbers(impactData.yearGroups.map((group) => group.key))

    let rows = [];

    let data;
    if (selectedRow !== undefined && selectedRow !== null && impactData.keyGroups.find((group) => group.key === selectedRow.dataKey)) {
        data = impactData.keyGroups.find((group) => group.key === selectedRow.dataKey).value;
    } else {
        data = impactData;
    }

    for (i = 0; i < yearGroupKeys.length; i++) {
        const group = data.yearGroups.find((yearGroup) => yearGroup.key === yearGroupKeys[i]);

        rows.push(getBarChartRowDataForYearGroup(yearGroupKeys[i], group, selectedRow, improvedPercentValueSelector, chartId, onRowSelected));
    }

    return barChartData(
        hasSelectedRow = rows.find((row) => row.selected),
        rowData = rows
    );
}

function getStageImpactKeyGroupBarChartData(impactData, selectedRow, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    const improvedPercentValueSelector = (data) => data?.value?.percentImproved;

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

    let data;
    if (selectedRow !== undefined && selectedRow !== null && impactData.yearGroups.find((year) => year.key === selectedRow)) {
        data = impactData.yearGroups.find((year) => year.key === selectedRow).value;
    } else {
        data = impactData;
    }

    for (i in keyGroups) {
        const groupDefinition = keyGroups[i];
        const groupData = data.keyGroups.find((keyGroup) => keyGroup.key === groupDefinition.dataKey);
        const notGroupData = data.notKeyGroups.find((keyGroup) => keyGroup.key === groupDefinition.dataKey);

        rows.push(getBarChartRowDataForKeyGroup(groupDefinition, groupData, notGroupData, selectedRow === groupDefinition, improvedPercentValueSelector, chartId, onRowSelected));
    }

    return barChartData(
        hasSelectedRow = rows.find((row) => row.selected),
        rowData = rows
    );
}

function getActionsTakenByStageBarChartData(impactData, selectedRow, chartId, onRowSelected = (selectedRow, chartId) => { }, dateGroupingMode, afterDate, untilDate) {
    const weeks = getWeeksFromDateRange(afterDate, untilDate);
    const months = getMonthsFromDateRange(afterDate, untilDate);

    let rows = [];

    if (dateGroupingMode === DATE_GROUPING_MODE.WEEK) {
        for (i in weeks) {
            const week = weeks[i];
            const nextWeek = week.add(1, 'week').startOf('week');
            const weekName = week.format("D MMM")

            rows.push(getActionsTakenByStageBarChartRowDataForDateRange(chartId, impactData.stageImpacts, week, nextWeek, weekName, selectedRow, onRowSelected));
        }
    } else if (dateGroupingMode === DATE_GROUPING_MODE.MONTH) {
        for (i in months) {
            const month = months[i];
            const nextMonth = month.add(1, 'month').startOf('month');
            const monthName = month.format('MMM');

            rows.push(getActionsTakenByStageBarChartRowDataForDateRange(chartId, impactData.stageImpacts, month, nextMonth, monthName, selectedRow, onRowSelected));
        }
    } else {
        throw ("No date grouping mode specified");
    }

    const rowTotalCounts = rows.map((row) => row.values.reduce((accumulator, rowValue) => accumulator + rowValue.value, 0));

    const largestColumn = Math.max(...rowTotalCounts);

    return barChartData(
        hasSelectedRow = rows.find((row) => row.selected),
        rowData = rows,
        maxSize = largestColumn
    );
}

function getActionsTakenByStageBarChartRowDataForDateRange(chartId, impacts, onOrAfter, exclusivelyBefore, barTitle, selectedRow, onRowSelected) {
    const actionsInRange = impacts.filter((impact) => {
        const dateActionTaken = dayjs(impact.action.dateActionTaken);
        return dateActionTaken >= onOrAfter
            && dateActionTaken < exclusivelyBefore;
    });

    const rowId = `${onOrAfter.year()}-${onOrAfter.month() + 1}-${onOrAfter.date()}`;

    return getActionsTakenByStageBarChartRowData(rowId, barTitle, chartId, actionsInRange, selectedRow, onRowSelected);
}

function getActionsTakenByStageBarChartRowData(key, title, chartId, impacts, selectedRow, onRowSelected) {
    const stageOneCount = impacts.filter(x => x.action.movedToStage === "One").length;
    const stageTwoCount = impacts.filter(x => x.action.movedToStage === "Two").length;
    const stageThreeCount = impacts.filter(x => x.action.movedToStage === "Three").length;
    const stageFourCount = impacts.filter(x => x.action.movedToStage === "Four").length;

    const values = [
        barChartBarValue(stageOneCount, null, null),
        barChartBarValue(stageTwoCount, null, null),
        barChartBarValue(stageThreeCount, null, null),
        barChartBarValue(stageFourCount, null, null)
    ];

    return barChartRowData(key, title, () => onRowSelected(key, chartId), values, selectedRow === key);
}

function exportStageImpactsToCsv(impacts) {
    const headers = [
        "Stage Action",
        "Stage Action Date",
        "Letter Sent with Stage Action",
        "Attendance % at Time of Stage Action",
        "Impact to Attendance %",
        "Has Improved",
        "Has Declined",
        "Was Escalated",
        "Was De-escalated",
        "Still at Stage",
        "Next Stage Action",
        "Date of Next Stage Action",
        "Letter Sent with Next Stage Action",
        "Attendance % at Time of Next Action",
        "Student Forename",
        "Student Surname",
        "Student Year",
        "Student Reg",
        "Current Stage",
        "Date of Current Stage Action",
        "Attendance % Now",
    ];

    const rows = [
        headers,
        ...impacts.map(impact => [
            `Stage ${impact.action.movedToStage}`,
            dayjs(impact.action.dateActionTaken).toISOString(),
            impact.action.letterSent,
            toTwoDecimalPlaces(impact.percentageWhenActionTaken),
            toTwoDecimalPlaces(impact.impact),
            impact.positiveImpact,
            impact.negativeImpact,
            impact.wasEscalated,
            impact.wasDeEscalated,
            impact.stillAtStage,
            !!impact.followingStageAction ? `Stage ${impact.followingStageAction.movedToStage}` : null,
            !!impact.followingStageAction ? dayjs(impact.followingStageAction.dateActionTaken).toISOString() : null,
            impact.followingStageAction?.letterSent,
            toTwoDecimalPlaces(impact.percentageWhenNextActionTaken),
            impact.student.forename,
            impact.student.surname,
            impact.student.yearGroup,
            impact.student.registrationGroup,
            `Stage ${impact.student.currentStage.movedToStage}`,
            dayjs(impact.student.currentStage.dateActionTaken).toISOString(),
            toTwoDecimalPlaces(impact.student.attendanceStatistics.presentPercentage),
        ]),
    ];

    const csvContent = "data:text/csv;charset=utf-8," + rows.map(rowValues => rowValues.join(",")).join("\n");

    var encodedUri = encodeURI(csvContent);
    window.open(encodedUri);
}
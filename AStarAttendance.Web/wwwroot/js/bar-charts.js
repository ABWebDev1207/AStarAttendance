function resetBarCharts() {
    $('.charts-css.bar tr').remove();
}

function resetBarChart(chartId) {
    $(`#${chartId} tr`).remove();
}

function cleanStringForUseAsKey(string) {
    return string
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')       // Replace spaces with dashes
        .replace(/[^\w-]/g, '')     // Remove non-alphanumeric chars except dashes
        .replace(/--+/g, '-');      // Replace multiple dashes with single dash
}

function rowDataContainsLabel(rowData) {
    return rowData.values.find(x => x.label);
}

function barChartData(hasSelectedRow, rowData, maxSize) {
    return {
        hasSelectedRow: hasSelectedRow,
        rowData: rowData,
        maxSize: maxSize ?? 100,
    };
}

function barChartRowData(key, title, onClick, values, selected = null) {
    return {
        key: cleanStringForUseAsKey(key),
        title: title,
        onClick: onClick,
        values: values,
        selected: selected
    };
}

function barChartBarValue(value, displayValue, label) {
    return {
        value,
        displayValue,
        label
    };
}

function getBarChartRowDataForYearGroup(yearGroupKey, yearGroupData, selectedRow, valueSelector, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    const value = valueSelector(yearGroupData);

    return barChartRowData(
        key = yearGroupKey,
        title = yearGroupKey,
        onClick = () => onRowSelected(yearGroupKey, chartId),
        values = [barChartBarValue(value, `${toTwoDecimalPlaces(value)}%`, null)],
        selected = selectedRow === yearGroupKey
    )
}

function getBarChartRowDataForKeyGroup(groupDefinition, yesGroupData, noGroupData, isSelected, valueSelector, chartId, onRowSelected = (selectedRow, chartId) => { }) {
    let values = [];

    if (groupDefinition === KEY_GROUP_DEFINITIONS.Male || groupDefinition === KEY_GROUP_DEFINITIONS.Female) {
        const value = valueSelector(yesGroupData);

        values = [
            barChartBarValue(value, `${toTwoDecimalPlaces(value)}%`, null),
        ];
    } else {
        const yesValue = valueSelector(yesGroupData);
        const noValue = valueSelector(noGroupData);

        values = [
            barChartBarValue(yesValue, `${toTwoDecimalPlaces(yesValue)}%`, "Yes"),
            barChartBarValue(noValue, `${toTwoDecimalPlaces(noValue)}%`, "No"),
        ];
    }

    return barChartRowData(
        key = groupDefinition.rowKey,
        title = groupDefinition.title,
        onClick = () => onRowSelected(groupDefinition, chartId),
        values = values,
        selected = isSelected
    );
}

function updateBarChart(chartKey, barChartData) {
    if (barChartData.hasSelectedRow) {
        $(`#${chartKey}`).addClass("has-selected-row");
    } else {
        $(`#${chartKey}`).removeClass("has-selected-row");
    }

    if (barChartData.rowData.find((row) => rowDataContainsLabel(row))) {
        $(`#${chartKey}`).addClass("labelled");
    } else {
        $(`#${chartKey}`).removeClass("labelled");
    }

    for (let i = 0; i < barChartData.rowData.length; i++) {
        upsertDataRow(
            chartKey,
            barChartData.rowData[i],
            barChartData.maxSize);
    }
}

function upsertDataRow(
    chartKey,
    rowData,
    maxSize
) {
    const rowId = `astarchart-${chartKey}-${rowData.key}`;

    if (!$(`#${rowId}`).length) {
        let $tableRow = $("<tr>", { id: rowId, click: rowData.onClick });

        let $rowHeader = $("<th>", { scope: "row" });
        $rowHeader.append(rowData.title);

        $tableRow.append($rowHeader);

        const chart = $(`#${chartKey}`);
        chart.append($tableRow);
    }

    if (rowData.selected) {
        $(`#${rowId}`).addClass("selected-row");
    } else {
        $(`#${rowId}`).removeClass("selected-row");
    }

    for (i in rowData.values) {
        const barValue = rowData.values[i];

        updateBarValue(rowId, `${rowId}-bar-${i}`, barValue.value, barValue.displayValue, barValue.label, maxSize);
    }
}

function updateBarValue(rowId, barId, value, displayValue, label, maxSize) {
    const dataId = `${barId}-data`;

    if (!$(`#${barId}`).length) {
        let $tableData = $("<td>", { id: barId, style: "--size: 0" });
        let $displayData = $("<span>", {
            id: dataId,
            class: "data outside",
        });

        if (label !== undefined && label !== null) {
            $tableData.attr("data-label", label);
        }

        $tableData.append($displayData);
        $(`#${rowId}`).append($tableData);
    }

    $(`#${dataId}`).text(displayValue);

    $(`#${barId}`).attr("style", `--size: ${value / maxSize}`);
}
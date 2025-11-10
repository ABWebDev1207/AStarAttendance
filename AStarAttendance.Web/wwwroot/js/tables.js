const SUMMARY_TABLE_HEADERS = Object.freeze({
    COHORT: tableHeader("cohort", null, "Cohort", null),
    ATTENDANCE_PERCENT: tableHeader("attendance-percent", null, "Attendance %", null),
    PA_COUNT: tableHeader("pa-count", null, "PA Count", filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 1)),
    PA_PERCENT: tableHeader("pa-percent", null, "PA %", filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 1)),
    SA_COUNT: tableHeader("sa-count", null, "SA Count", filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 2)),
    SA_PERCENT: tableHeader("sa-percent", null, "SA %", filterOption(STUDENT_FILTER_PROPERTIES.ABSENCE_SEVERITY, 2))
});

const tableUpdateOperations = new Map();

function cleanStringForUseAsKey(string) {
    return string
        .toString()
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')       // Replace spaces with dashes
        .replace(/[^\w-]/g, '')     // Remove non-alphanumeric chars except dashes
        .replace(/--+/g, '-');      // Replace multiple dashes with single dash
}

function tableData(columnHeaders, rows) {
    return {
        columnHeaders,
        rows,
    };
}

function tableHeader(key, dataKey, title, filterOption) {
    return {
        key: cleanStringForUseAsKey(key),
        dataKey,
        title,
        filterOption
    };
}

function tableRowData(key, title, cells) {
    return {
        key: cleanStringForUseAsKey(key),
        title,
        cells,
    };
}

function tableCellData(key, percentage, studentCount, onClick, html) {
    return {
        key,
        percentage,
        studentCount,
        onClick,
        html
    }
}

function updateTable(tableKey, tableData) {
    const tableUpdateOperationId = crypto.randomUUID();
    tableUpdateOperations.set(tableKey, tableUpdateOperationId);

    $(`#${tableKey}`).addClass("loading");

    $(`#${tableKey} tr`).remove();

    insertColumnsHeaders(tableKey, tableData.columnHeaders);

    let rows = [];

    for (let i = 0; i < tableData.rows.length; i++) {
        rows.push(createTableRow(tableKey, tableData.rows[i]));
    }

    insertTableRows(tableKey, rows, tableUpdateOperationId)
}

function insertTableRows(tableKey, rows, tableUpdateOperationId) {
    const chunkSize = 50;
    const totalChunks = Math.ceil(rows.length / chunkSize);

    let chunkIndex = 0;

    function processNextChunk() {
        const start = chunkIndex * chunkSize;
        const end = Math.min(start + chunkSize, rows.length);
        const rowsToInsert = rows.slice(start, end);

        if (tableUpdateOperationId !== tableUpdateOperations.get(tableKey)) {
            return;
        } else {
            $(`#${tableKey} tbody`).append(rowsToInsert);
        }

        chunkIndex++;

        if (chunkIndex < totalChunks) {
            window.requestAnimationFrame(processNextChunk);
        } else {
            $(`#${tableKey}`).removeClass("loading");
        }
    }

    // Begin the loop
    // Schedules each chunk using requestAnimationFrame
    // This allows the browser to render the UI between chunks
    window.requestAnimationFrame(processNextChunk);
}

function insertColumnsHeaders(tableKey, columnHeaders) {
    const rowId = `astarchart-${tableKey}-header`;

    if (!$(`#${rowId}`).length) {
        let $headerRow = $("<tr>", { id: rowId });
        $(`#${tableKey} thead`).append($headerRow);
    }

    $(`#${rowId}`).append($("<th>"));

    for (let i = 0; i < columnHeaders.length; i++) {
        const header = columnHeaders[i];

        let $header = $("<th>", { scope: "column" })
        $header.append(header.title);

        $(`#${rowId}`).append($header);
    }
}

function createTableRow(
    tableKey,
    rowData
) {
    const rowId = `astarchart-${tableKey}-${rowData.key}`;

    if ($(`#${rowId}`).length) {
        throw (`A table row with ID '${rowId}' already exists`)
    }
    
    let $tableRow = $("<tr>", { id: rowId });

    let $rowHeader = $("<th>", { scope: "row" });
    $rowHeader.append(rowData.title);
    $tableRow.append($rowHeader);

    for (let i = 0; i < rowData.cells.length; i++) {
        const cell = rowData.cells[i];
        const cellId = `${rowId}-${cell.key}`;

        let $tableData = $("<td>", { id: cellId, click: cell.onClick });

        if (cell.studentCount !== undefined && cell.studentCount !== null) {
            let $studentCount = $("<span>");
            $studentCount.append(cell.studentCount);
            $tableData.append($studentCount);
        }

        if (cell.percentage !== undefined && cell.percentage !== null) {
            let $percentage = $("<span>");
            $percentage.append(`${toTwoDecimalPlaces(cell.percentage)}%`);
            $tableData.append($percentage);
        }

        if (cell.html !== undefined && cell.html !== null) {
            $tableData.append(cell.html);
        }

        $tableRow.append($tableData);
    }

    return $tableRow;
}
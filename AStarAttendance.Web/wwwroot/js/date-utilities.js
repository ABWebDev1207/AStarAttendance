const DATE_GROUPING_MODE = Object.freeze({
    WEEK: Symbol(),
    MONTH: Symbol()
});

function formatDate(date) {
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
}

function getWeeksFromDateRange(startDateInput, endDateInput) {
    const startDate = dayjs(startDateInput);
    const endDate = dayjs(endDateInput);

    if (!startDateInput || !startDate.isValid() || !endDateInput || !endDate.isValid()) {
        throw "Invalid date provided";
    }

    let workingDate = startDate.startOf('week');

    let weekStarts = [];
    while (workingDate <= endDate) {
        weekStarts.push(workingDate);
        workingDate = workingDate.add(1, 'week').startOf('week');
    }

    return weekStarts;
}

function getMonthsFromDateRange(startDateInput, endDateInput) {
    const startDate = dayjs(startDateInput);
    const endDate = dayjs(endDateInput);

    if (!startDateInput || !startDate.isValid() || !endDateInput || !endDate.isValid()) {
        throw "Invalid date provided";
    }

    let workingDate = startDate.startOf('month');

    let monthStarts = [];
    while (workingDate <= endDate) {
        monthStarts.push(workingDate);
        workingDate = workingDate.add(1, 'month').startOf('month');
    }

    return monthStarts;
}
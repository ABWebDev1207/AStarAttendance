const STUDENT_FILTER_PROPERTIES = Object.freeze({
    FORENAME: "Forename",
    SURNAME: "Surname",
    FROM_PERCENTAGE: "FromPercentage",
    TO_PERCENTAGE: "ToPercentage",
    CURRENT_STAGES: "CurrentStages",
    YEAR_GROUPS: "YearGroups",
    REG_GROUPS: "RegGroups",
    FSM: "FSM",
    LAC: "LAC",
    PP: "PP",
    SEN_STATUS: "SENStatus",
    EAL: "EAL",
    GENDER: "Gender",
    ABSENCE_SEVERITY: "AbsenceSeverity"
});

function filterOption(key, value) {
    return {
        key,
        value
    }
}

function goToFilteredStudents(schoolId, filterOptions, redirectController = "Student", redirectAction = "Index") {

    let $form = $("<form>", {
        id: "filter-student-redirect-form",
        style: "visibility: hidden;",
        method: "POST",
        action: `/Student/ApplyFilter?schoolId=${schoolId}&redirectController=${redirectController}&redirectAction=${redirectAction}`
    });

    for (i in filterOptions) {
        option = filterOptions[i];

        const $input = $("<input>", {
            name: option.key,
            value: option.value
        });

        $form.append($input);
    }

    $("body").append($form);
    $("#filter-student-redirect-form").trigger("submit");
}
const KEY_GROUP_DEFINITIONS = Object.freeze({
    Male: {
        rowKey: "male",
        title: "Male",
        dataKey: "Male",
        filterProperty: STUDENT_FILTER_PROPERTIES.GENDER,
        filterValue: 2
    },
    Female: {
        rowKey: "female",
        title: "Female",
        dataKey: "Female",
        filterProperty: STUDENT_FILTER_PROPERTIES.GENDER,
        filterValue: 1
    },
    LAC: {
        rowKey: "lac",
        title: "LAC",
        dataKey: "LAC",
        filterProperty: STUDENT_FILTER_PROPERTIES.LAC,
        filterValue: true
    },
    PupilPremium: {
        rowKey: "pupilpremium",
        title: "PP",
        dataKey: "PP",
        filterProperty: STUDENT_FILTER_PROPERTIES.PP,
        filterValue: true
    },
    SEN_Any: {
        rowKey: "senany",
        title: "Any SEN",
        dataKey: "SEN_Any",
        filterProperty: STUDENT_FILTER_PROPERTIES.SEN_STATUS,
        filterValue: 1
    },
    SEN_Support: {
        rowKey: "sensupport",
        title: "SEN Support",
        dataKey: "SEN_Support",
        filterProperty: STUDENT_FILTER_PROPERTIES.SEN_STATUS,
        filterValue: 2
    },
    EHCP: {
        rowKey: "ehcp",
        title: "EHCP",
        dataKey: "SEN_EHCP",
        filterProperty: STUDENT_FILTER_PROPERTIES.SEN_STATUS,
        filterValue: 3
    },
    FSM: {
        rowKey: "fsm",
        title: "FSM",
        dataKey: "FSM",
        filterProperty: STUDENT_FILTER_PROPERTIES.FSM,
        filterValue: true
    },
    EAL: {
        rowKey: "eal",
        title: "EAL",
        dataKey: "EAL",
        filterProperty: STUDENT_FILTER_PROPERTIES.EAL,
        filterValue: true
    },
});

const ALL_STUDENTS_KEY = "all-students";
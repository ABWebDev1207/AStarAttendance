function getAveragePercentage(students) {
    let percentage = students.reduce((previous, current) => previous + current.PresentPercent, 0) / students.length;

    return Math.round(percentage);
}

function sortByLettersThenNumbers(array) {
    let distinctArray = [...new Set(array)];

    let textSorted = distinctArray.sort();

    let wordsThenNumbers = textSorted.sort(function (a, b) {
        let aNumber = a !== null ? a.toString().match(/^[0-9]+/) : a;
        let bNumber = b !== null ? b.toString().match(/^[0-9]+/) : b;

        if (aNumber === undefined && bNumber !== undefined) {
            return -1;
        }

        if (aNumber !== undefined && bNumber === undefined) {
            return 1;
        }

        return aNumber - bNumber;
    });

    return wordsThenNumbers;
}

function toTwoDecimalPlaces(value) {
    if (value === undefined || value === null) {
        return 0;
    }

    return Math.round((value + Number.EPSILON) * 100) / 100
}

function updateFormFields(formId, serializedFormData) {
    const params = new URLSearchParams(serializedFormData);

    params.forEach((value, key) => {
        const fields = $(`#${formId} [name="${key}"]`);

        fields.each(function() {
            const field = $(this);

            if (field.is(':checkbox')) {
                field.prop('checked', value === 'on' || value === 'true' || value === '1');
            } else if (field.is(':radio')) {
                field.prop('checked', value === field.val());
            } else if (field.is('select')) {
                field.val(value).trigger('change');
            } else {
                field.val(value);
            }
        });
    });
}
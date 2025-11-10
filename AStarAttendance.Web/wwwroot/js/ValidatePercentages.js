function ValidatePercentages()
{
    var toPercentage = parseInt(document.getElementById("toPercentage").value);
    var fromPercentage = parseInt(document.getElementById("fromPercentage").value);

    if (fromPercentage > toPercentage) {
        document.getElementById("toPercentage").value = fromPercentage;
        document.getElementById("fromPercentage").value = toPercentage;
    }
}
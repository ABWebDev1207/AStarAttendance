
function UpdateRegistrationGroupFilter(json) {
    var label = $("[id=dropdownMenuLink]");
    var selectedRegGroups = JSON.parse(json);

    if (selectedRegGroups.length > 4) {
        label.text("Registration Group " + selectedRegGroups.slice(0, 4).join(", ").toString() + "...");
    } else if (selectedRegGroups.length > 0) {
        label.text("Registration Group " + selectedRegGroups.join(", ").toString());
    }
}
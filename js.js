
function analyze() {
  const units = document.querySelectorAll('.units');
  const grades = document.querySelectorAll('.grades');
  const results = document.querySelectorAll('.result');

   let totalUnits = 0;
  let totalResult = 0;
  for (let i = 0; i < units.length; i++) {
    const unitValue = parseFloat(units[i].value);
    const gradeValue = parseFloat(grades[i].value);

    if (!isNaN(unitValue) && !isNaN(gradeValue)) {
      const rowResult = unitValue * gradeValue;
      results[i].textContent = rowResult;

        totalUnits += unitValue;
        totalResult += rowResult;
    } else {
      results[i].textContent = "0";
    }
  }
  document.querySelector(".result_2").textContent = totalResult;
  //const weaverage = totalUnits === 0 ? 0 : (totalResult / totalUnits).toFixed(2)
    const weaverage =  totalUnits === 0 ? 0 :(totalResult / totalUnits);
  document.querySelector(".result_3").textContent = weaverage;
}

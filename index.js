/*
1. meter = 3.232 feet
2. liter = 0.264 gallon
3. kilogram = 2.204 pound 
4.gallons = 3.78541
5.feet to meters = 0.3048
6. pounds to kilos = 0.453592
*/
const toFeet = 3.28084;
const toMeter = 0.3048;
const toKilos = 0.453592;
const toPounds = 2.20462;
const toGallons = 0.264172052;
const toLiters = 3.78541;

const resultSec = document.getElementById("result-sec");
const convertBtn = document.getElementById("convert-btn");
const unit = document.getElementById("unit");
convertBtn.addEventListener("click", convert);
function convert() {
  const unitValue = Number(unit.value);
  const valueInMeters = (unitValue * toMeter).toFixed(3);
  const valueInFeets = (unitValue * toFeet).toFixed(3);
  const valueInLeters = (unitValue * toLiters).toFixed(3);
  const valueInGallons = (unitValue * toGallons).toFixed(3);
  const valueInPounds = (unitValue * toPounds).toFixed(3);
  const valueInKilos = (unitValue * toKilos).toFixed(3);
  resultSec.innerHTML = `     <div>
        <h3 class="unit-name">Length (Meter/Feet)</h3>
        <p class="unit-conv-result">
          ${unitValue} meters = ${valueInFeets} feet | ${unitValue} feet = ${valueInMeters} meter
        </p>
      </div>
      <div>
        <h3 class="unit-name">Volume (Liters/Gallons)</h3>
        <p class="unit-conv-result">
          ${unitValue} liters = ${valueInGallons} gallons | ${unitValue} gallons = ${valueInLeters} liters
        </p>
      </div>
      <div>
        <h3 class="unit-name">Mass (Kilograms/Pounds)</h3>
        <p class="unit-conv-result">
          ${unitValue} kilos = ${valueInPounds} pounds | ${unitValue} pounds = ${valueInKilos} kilos
        </p>
      </div>`;
}
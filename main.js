let basicPayInput = document.getElementById("basic_pay");
let allowancesInput = document.getElementById("allowances");
let statutoryContributionInput = document.getElementById("statutory_contribution");
let clearButton = document.querySelector(".clear-btn");


let grossPayOutput = document.getElementById("gross_pay");
let napsaOutput = document.getElementById("napsa");
let healthInsuranceOutput = document.getElementById("health_insurance");
let totalContributionsOutput = document.getElementById("total_contributions");
let totalTaxDeductionsOutput = document.getElementById("total_tax_deductions");
let totalDeductionsOutput = document.getElementById("total_deductions");
let netSalaryOutput = document.getElementById("net_salary");


window.onload = function() {
    basicPayInput.addEventListener("keyup", calculateAll);
    allowancesInput.addEventListener("keyup", calculateAll);
    statutoryContributionInput.addEventListener("keyup", calculateAll);
    clearButton.addEventListener("click", clearAll);
};


function calculateAll() {
    
    let basicPay = basicPayInput.value;
    let allowances = allowancesInput.value;
    let statutoryContribution = statutoryContributionInput.value;
    
  
    basicPay = parseFloat(basicPay);
    allowances = parseFloat(allowances);
    statutoryContribution = parseFloat(statutoryContribution);
    
    
    if (isNaN(basicPay)) {
        basicPay = 0;
    }
    if (isNaN(allowances)) {
        allowances = 0;
    }
    if (isNaN(statutoryContribution)) {
        statutoryContribution = 0;
    }
    
   
    let grossPay = basicPay + allowances;
    
   
    let napsa = grossPay * 0.05;
    
   
    let healthInsurance = basicPay * 0.01;
    
   
    let totalContributions = napsa + healthInsurance + statutoryContribution;
    
   
    let totalTax = 0;
    
    if (grossPay <= 5100) {
        totalTax = 0;
    }
    else if (grossPay > 5100 && grossPay <= 7100) {
        totalTax = (grossPay - 5100) * 0.20;
    }
    else if (grossPay > 7100 && grossPay <= 9200) {
        totalTax = ((grossPay - 7100) * 0.30) + ((7100 - 5100) * 0.20);
    }
    else if (grossPay > 9200) {
        totalTax = ((grossPay - 9200) * 0.37) + ((9200 - 7100) * 0.30) + ((7100 - 5100) * 0.20);
    }
    
   
    let totalDeductions = totalContributions + totalTax;
    
    
    let netSalary = grossPay - totalDeductions;
    
  
    grossPayOutput.innerHTML = grossPay.toFixed(2);
    napsaOutput.innerHTML = napsa.toFixed(2);
    healthInsuranceOutput.innerHTML = healthInsurance.toFixed(2);
    totalContributionsOutput.innerHTML = totalContributions.toFixed(2);
    totalTaxDeductionsOutput.innerHTML = totalTax.toFixed(2);
    totalDeductionsOutput.innerHTML = totalDeductions.toFixed(2);
    netSalaryOutput.innerHTML = netSalary.toFixed(2);
}


function clearAll() {
   
    basicPayInput.value = "";
    allowancesInput.value = "";
    statutoryContributionInput.value = "";
    
   
    grossPayOutput.innerHTML = "0.00";
    napsaOutput.innerHTML = "0.00";
    healthInsuranceOutput.innerHTML = "0.00";
    totalContributionsOutput.innerHTML = "0.00";
    totalTaxDeductionsOutput.innerHTML = "0.00";
    totalDeductionsOutput.innerHTML = "0.00";
    netSalaryOutput.innerHTML = "0.00";
}
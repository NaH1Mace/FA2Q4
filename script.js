// calculate subtotal: return price for one service timE
function calculateSubtotal(service, sessions) {
  if (service === "Dental Check-up") return 850 * sessions;
  if (service === "Eye Check-up") return 900 * sessions;
  if (service === "Physical Exam") return 800 * sessions;
  return 0;
}

// calculate discount: PWD/Senior gets 15%
function calculateDiscount(total, custType) {
  if (custType === "PWD/Senior") {
    return total * 0.15;
  }
  return 0;
}

function printSummary() {
  // read form values
  const fullName = document.getElementById("fullName").value.trim();
  const idNumber = document.getElementById("idNumber").value.trim();
  const service = document.getElementById("service").value;
  const sessions = Number(document.getElementById("sessions").value);
  const custType = document.getElementById("custType").value;

  // simple validation
  if (!fullName || !idNumber || sessions < 1 || sessions > 3) {
    alert("Please enter your name, ID, and sessions between 1 and 3.");
    return false;
  }

  const subtotal = calculateSubtotal(service, sessions);
  const discount = calculateDiscount(subtotal, custType);
  const total = subtotal - discount;

  let servicePrice = "";
  if (service === "Dental Check-up") {
    servicePrice = "PHP 850";
  } else if (service === "Eye Check-up") {
    servicePrice = "PHP 900";
  } else if (service === "Physical Exam") {
    servicePrice = "PHP 800";
  }

  const summaryHtml = "" +
    "<h2>Appointment Summary</h2>" +
    "<p><strong>Patient Name:</strong> " + fullName + "</p>" +
    "<p><strong>ID Number:</strong> " + idNumber + "</p>" +
    "<p><strong>Service:</strong> " + service + " (" + servicePrice + ")</p>" +
    "<p><strong>Sessions:</strong> " + sessions + "</p>" +
    "<p><strong>Customer Type:</strong> " + custType + "</p>" +
    "<p><strong>Subtotal:</strong> PHP " + subtotal.toFixed(2) + "</p>" +
    "<p><strong>Discount:</strong> PHP " + discount.toFixed(2) + "</p>" +
    "<p><strong>Total:</strong> PHP " + total.toFixed(2) + "</p>" +
    "<p style='font-weight:bold;'>Booked! Thank you.</p>";

  document.getElementById("summary").innerHTML = summaryHtml;

  return false;
}

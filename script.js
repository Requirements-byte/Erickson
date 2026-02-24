$(document).ready(function () {

  let users = [];

  $("#submitBtn").click(function () {

    let firstName = $("#firstName").val();
    let middleName = $("#middleName").val();
    let lastName = $("#lastName").val();
    let email = $("#email").val();
    let age = $("#age").val();

    // Validation
    if (!firstName || !lastName || !email || !age) {
      $("#result")
        .text("Blank field detected")
        .css("color", "red");
      return;
    }

    if (age < 18) {
      $("#result")
        .text("You are not old enough")
        .css("color", "red");
      return;
    }

    if (!email.endsWith("@gmail.com")) {
      $("#result")
        .text("You need @gmail.com")
        .css("color", "red");
      return;
    }

    // Add to array
    users.push({ firstName, middleName, lastName, email, age });

    // Clear table first
    $("#userTableBody").html("");

    // Re-render table
    $.each(users, function (index, user) {
      $("#userTableBody").append(`
        <tr>
          <td>${user.firstName}</td>
          <td>${user.middleName}</td>
          <td>${user.lastName}</td>
          <td>${user.email}</td>
          <td>${user.age}</td>
        </tr>
      `);
    });

    $("#result")
      .text("User added successfully!")
      .css("color", "green");

    // Clear inputs
    $("#firstName").val("");
    $("#middleName").val("");
    $("#lastName").val("");
    $("#email").val("");
    $("#age").val("");
  });

});
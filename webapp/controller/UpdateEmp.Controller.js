sap.ui.define([
    "./BaseController",
    "sap/m/MessageBox"
], (BaseController,
    MessageBox) => {
    "use strict";

    return BaseController.extend("com.demo.b84sapui5app.controller.UpdateEmp", {
        onInit() {
          this.getOwnerComponent().getRouter().getRoute("RouteView4").attachPatternMatched(this.onPatternMatched, this)
        },
        onPatternMatched: function (oEvent) {
             var empId = oEvent.getParameter("arguments").key;
            this.getView().bindElement("/EmployeeSet('" + empId + "')");
        },
        onSave: function () {
            var oModel = this.getOwnerComponent().getModel();
            var payload = {
                Empid: this.byId("oIpEmpId").getValue(),
                Name: this.byId("oIpName").getValue(),
                Desig: this.byId("oIpDesig").getValue(),
                Email: this.byId("oIpEmail").getValue(),
                Phone: this.byId("oIpPhone").getValue(),
                Salary: this.byId("oIpSalary").getValue(),
                Status: this.byId("oIpStatus").getValue(),
                Rating:  parseInt(this.byId("oIpRating").getValue())
            };
            var empId = this.byId("oIpEmpId").getValue();
            oModel.update("/EmployeeSet('"+empId+"')", payload, {
                success: function () {
                    MessageBox.success("Employee Updated Successfully");
                },
                error: function (oError) {
                    MessageBox.error("Oops! Some error occured please contact the support team");
                }
            });
        

        }


    });
});
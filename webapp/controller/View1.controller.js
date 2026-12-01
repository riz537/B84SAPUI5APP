sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.demo.b84sapui5app.controller.View1", {
        onInit() {
        },
        onGoTo2ndView: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        },

        onPressF4Help: function () {
            if (!this.dialog) {
                this.dialog = sap.ui.xmlfragment(this.getView().getId(), "com.demo.b84sapui5app.fragments.EmpTable", this);
                this.getView().addDependent(this.dialog);
            }
            this.dialog.open();
        },
        onCloseF4Help: function () {
            this.dialog.close();
        },
        onPressRow: function (oEvent) {
            var empId = oEvent.getSource().getBindingContext().getObject().Empid;
            this.byId("oIpEmpId").setValue(empId);
            this.dialog.close();
        }

    });
});
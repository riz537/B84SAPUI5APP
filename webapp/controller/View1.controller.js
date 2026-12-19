sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/Sorter",
    "com/demo/b84sapui5app/model/formatter",
    "./BaseController"
], (Controller, MessageBox, Filter, Sorter, formatter, BaseController) => {
    "use strict";

    return BaseController.extend("com.demo.b84sapui5app.controller.View1", {
        f: formatter,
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
            //    this.byId("oSFSelEmpDetails").bindElement("/EmployeeSet('"+empId+"')");
            this.getOwnerComponent().getRouter().navTo("RouteView2", {
                key: empId
            });

        },
        onPressGo: function () {
            var aFilters = [];
            var aSorters = [];
            var empId = this.byId("oIpEmpId").getValue();
            var name = this.byId("oIpName").getValue();
            var desig = this.byId("oIpDesig").getValue();
            var rating = this.byId("oIpRating").getValue();

            if (empId !== "") {
                aFilters.push(new Filter("Empid", "BT", empId));
            }
            if (name !== "") {
                aFilters.push(new Filter("Name", "Contains", name));
            }
            if (desig !== "") {
                aFilters.push(new Filter("Desig", "Contains", desig));
            }
            if (rating !== "") {
                aFilters.push(new Filter("Rating", "EQ", rating));
            }
            this.byId("oTabEmp").getBinding("items").filter(aFilters);

            //grouping logic should go first 
            var groupField = this.byId("oCBGroupField").getSelectedKey();
            var groupOrder = this.byId("oRBGGroupOrder").getSelectedIndex();
            var groupingSecondParam = (groupOrder === 0) ? false : true;
            if (groupField !== "") {
                aSorters.push(new Sorter(groupField, groupingSecondParam, function (oBindingContext) {
                    if (groupField === "Desig") {
                        var desig = oBindingContext.getObject().Desig;
                        return {
                            key: desig,
                            text: desig
                        }
                    } else if (groupField === "Rating") {
                        var rating = oBindingContext.getObject().Rating;
                        return {
                            key: rating,
                            text: "Rating :" + rating
                        }
                    }

                }));
            }
            this.byId("oTabEmp").getBinding("items").sort(aSorters);


            // Sorting logic goes here 
            var sortField = this.byId("oCBSortField").getSelectedKey();
            var sortOrder = this.byId("oRBGSortOrder").getSelectedIndex();
            var secondParam = (sortOrder === 0) ? false : true;
            if (sortField !== "") {
                aSorters.push(new Sorter(sortField, secondParam));
            }
            this.byId("oTabEmp").getBinding("items").sort(aSorters);

        },
        onExportToXL: function () {
            var aCols, oRowBinding, oSettings, oSheet;
            oRowBinding = this.getView().byId('oTabEmp').getBinding('items');
            // place your table columns and odata properties
            aCols = [{
                label: 'Employee ID',
                property: 'Empid'
            }, {
                label: 'Name',
                property: 'Name'
            }, {
                label: 'Designation',
                property: 'Desig'
            }, {
                label: 'Email',
                property: 'Email'
            }, {
                label: 'Phone.No',
                property: 'Phone'
            }, {
                label: 'Salary',
                property: 'Salary',
                type: 'Number',
                delimiter: true,
                scale: 2
            }];
            this.exportToXL(aCols, oRowBinding, "Employees.xlsx");

        },
        onPrintButtonPress: function () {
            window.print();
        },
        onCreateBulkEmp: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView5");
        },
        onCreate: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView3");
        },
        onEdit: function () {
            var selRow = this.byId("oTabEmp").getSelectedItem();
            if (selRow === null) {
                MessageBox.error("Please select the employee first");
                return;
            }
            var empId = selRow.getBindingContext().getObject().Empid;

            this.getOwnerComponent().getRouter().navTo("RouteView4", {
                key: empId
            });

        },
        onDelete: function () {
            var selRow = this.byId("oTabEmp").getSelectedItem();
            if (selRow === null) {
                MessageBox.error("Please select the employee first");
                return;
            }
            var empId = selRow.getBindingContext().getObject().Empid;
            var oModel = this.getOwnerComponent().getModel();
            oModel.remove("/EmployeeSet('" + empId + "')", {
                success: function (oData, response) {
                    MessageBox.success("Employee Deleted Successfully");
                },
                error: function (oError) {
                    MessageBox.error("Oops! Some error occured please contact the support team");
                }
            });
        }

    });
});
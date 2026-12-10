sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/export/Spreadsheet",
], (Controller,Spreadsheet) => {
    "use strict";

    return Controller.extend("com.demo.b84sapui5app.controller.BaseController", {
        exportToXL: function (aCols, oRowBinding, fileName) {
            var oSettings = {
                workbook: {
                    columns: aCols
                },
                dataSource: oRowBinding,
                fileName: fileName,
                worker: true
            };

            var oSheet = new Spreadsheet(oSettings);
            oSheet.build().finally(function () {
                oSheet.destroy();
            });
        },
        onNavBack: function () {
            // this.getOwnerComponent().getRouter().navTo("RouteView1");
            history.go(-1);
        }
    });
});
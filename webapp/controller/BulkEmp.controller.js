sap.ui.define([
    "./BaseController",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "sap/ui/unified/FileUploaderParameter"
], (BaseController,
    MessageBox,
    JSONModel, FileUploaderParameter
) => {
    "use strict";

    return BaseController.extend("com.demo.b84sapui5app.controller.BulkEmp", {

        onInit: function () {
            this.bulkEmpModel = new JSONModel({
                aEmps: []
            });
            this.getView().setModel(this.bulkEmpModel, "bulkEmpModel");
        },
        onSelectFile: function (oEvent) {
            var oFile = oEvent.getParameter("files")[0];
            this.readXLContentIntoJSONArray(oFile);
        },
        readXLContentIntoJSONArray: function (oFile) {
             var that = this;
            // var aResults = [];
            // if (file && window.FileReader) {
            // 	var reader = new FileReader();
            // 	reader.onload = function(e) {
            // 		var data = e.target.result;
            // 		var workbook = XLSX.read(data, {
            // 			type: 'binary'
            // 		});
            // 		workbook.SheetNames.forEach(function(sheetName) {
            // 			// Here is your object for every sheet in workbook
            // 			aResults = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[sheetName]);

            // 		});
            // 		// edit below two lines
            // 		that.bulkEmpModel.getData().aEmps = aResults;
            // 		that.bulkEmpModel.refresh(true);
            // 	};
            // 	reader.onerror = function(ex) {
            // 		console.log(ex);
            // 	};
            // 	reader.readAsBinaryString(file);
            // }

            // Read Excel file
            var oReader = new FileReader();
            oReader.onload = function (e) {
                try {
                    // Read Excel workbook
                    var sData = e.target.result;
                    var oWorkbook = XLSX.read(sData, {
                        type: "array"
                    });
                    // Get first worksheet
                    var sSheetName = oWorkbook.SheetNames[0];
                    var oWorksheet = oWorkbook.Sheets[sSheetName];
                    // Convert Excel sheet to JSON array
                    var aResults = XLSX.utils.sheet_to_json(oWorksheet, {
                        defval: ""
                    });
                    // Set JSON data into model
                   that.bulkEmpModel.getData().aEmps = aResults;
                   that.bulkEmpModel.refresh(true);
                    // Display JSON array in console
                    console.log(aResults);
                } catch (error) {
                    console.error(error);
                }
            }.bind(this);
            oReader.readAsArrayBuffer(oFile);
        },

    });
});

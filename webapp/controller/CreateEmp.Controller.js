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

    return BaseController.extend("com.demo.b84sapui5app.controller.CreateEmp", {
        onInit() {
            this.counter=0;
            this.msg = "";
            this.certModel = new JSONModel({
                aCerts: [
                ]
            });
            this.getView().setModel(this.certModel, "certModel");
            //this.getOwnerComponent().getRouter().getRoute("RouteView2").attachPatternMatched(this.onPatternMatched, this)
        },
        onAddRow: function () {
            this.certModel.getData().aCerts.push(
                {
                    Empid: this.byId("oIpEmpId").getValue(),
                    Code: "",
                    Description: ""
                }
            );
            this.certModel.refresh(true);
        },
        onDelRow: function (oEvent) {
            var index = oEvent.getSource().getParent().getBindingContextPath().split("/")[2];
            this.certModel.getData().aCerts.splice(index, 1);
            this.certModel.refresh(true);
        },
        onPatternMatched: function (oEvent) {
            // var empId = oEvent.getParameter("arguments").key;
            //this.getView().bindElement("/EmployeeSet('" + empId + "')");
        },
        onFileSelect: function (oEvent) {
            var oFile = oEvent.getParameter("files")[0];
            this.file = oFile;
            var fileSizeInMB = oFile.size / 1024;
            if (oFile.type !== "image/jpeg") {
                MessageBox.error("Only Jpeg files are accepted");
                this.byId("oFileUploader").setValue(null);
                return;
            }

        },
        onUploadComplete: function (oEvent) {
            var status = oEvent.getParameter("status");
            if (status === 201) {
                MessageBox.success("File Uploaded Successfully");
            } else {
                MessageBox.success("File upload failed Please contact the support team");
            }
         
        },
        uploadPhoto: function () {
            var oFileUploader = this.byId("oFileUploader");
            oFileUploader.destroyHeaderParameters();
            var empId = this.byId("oIpEmpId").getValue();
            var slug = empId + "," + this.file.name;

            //1. add slug parameter
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "slug",
                value: slug
            }));
            //2. add the File type parameter 
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "Content-Type",
                value: this.file.type
            }));
            //3. add X-CSRF token
            this.getOwnerComponent().getModel().refreshSecurityToken();
            oFileUploader.addHeaderParameter(new FileUploaderParameter({
                name: "x-csrf-token",
                value: this.getOwnerComponent().getModel().getHeaders()['x-csrf-token']
            }));
            oFileUploader.upload();
        },
        onDocUploadCompleted: function (oEvent) {
            this.counter++;
            var status = oEvent.getParameter("status");
            var fileName = oEvent.getParameter("item").getFileName();
            if (status === 201) {
                this.msg = this.msg+ fileName+" Uploaded Successfully\n";
            } else {
                  this.msg = this.msg+ fileName+" Upload failed\n";
            }
            if(this.counter === this.noOfFiles){
               MessageBox.information(this.msg);
               this.counter =0;
               this.msg="";
            }
        },
        uploadDocs: function () {
            var empId = this.byId("oIpEmpId").getValue();
            var oUploadSet = this.byId("oUploadSet");
            var aInCompleteItems = oUploadSet.getIncompleteItems();
            this.noOfFiles = aInCompleteItems.length;

            for (var i = 0; i < aInCompleteItems.length; i++) {

                var fileName = aInCompleteItems[i].getFileName();

                //step1 construct slug 
                var slug = empId + "," + fileName;
                var oSlug = new sap.ui.core.Item({
                    key: "SLUG",
                    text: slug
                });
                oUploadSet.addHeaderField(oSlug);
                //step2 construct X csrf token
                this.getOwnerComponent().getModel().refreshSecurityToken();
                var oXCSRFToken = new sap.ui.core.Item({
                    key: "X-CSRF-Token",
                    text: this.getOwnerComponent().getModel().getSecurityToken()
                });
                oUploadSet.addHeaderField(oXCSRFToken);

                oUploadSet.uploadItem(aInCompleteItems[i]);

                oUploadSet.removeAllHeaderFields();
            }
        },

        onSave: function (oEvent) {
            var oModel = this.getOwnerComponent().getModel();
            var payload = {
                Empid: this.byId("oIpEmpId").getValue(),
                Name: this.byId("oIpName").getValue(),
                Desig: this.byId("oIpDesig").getValue(),
                Email: this.byId("oIpEmail").getValue(),
                Phone: this.byId("oIpPhone").getValue(),
                Salary: this.byId("oIpSalary").getValue(),
                Status: this.byId("oIpStatus").getValue(),
                Rating: parseInt(this.byId("oIpRating").getValue()),
                toCertifications: this.certModel.getData().aCerts
            };
            oModel.create("/EmployeeSet", payload, {
                success: function (oData, response) {
                    MessageBox.success("New Employee Created Successfully");
                    //i can write the photo upload code
                    this.uploadPhoto();
                    this.uploadDocs();
                }.bind(this),
                error: function (oError) {
                    MessageBox.error("Oops! Some error occured please contact the support team");
                }
            });
        }


    });
});
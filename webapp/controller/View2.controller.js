sap.ui.define([
    "./BaseController"
], (BaseController) => {
    "use strict";

    return BaseController.extend("com.demo.b84sapui5app.controller.View2", {
        onInit() {
            this.getOwnerComponent().getRouter().getRoute("RouteView2").attachPatternMatched(this.onPatternMatched, this)
        },
        onPatternMatched: function (oEvent) {
            var empId = oEvent.getParameter("arguments").key;
            this.empId = empId;
            this.getView().bindElement("/EmployeeSet('" + empId + "')");
        },
        downloadPhoto:function(){
          var url = "/sap/opu/odata/sap/ZB84_EMP_SRV/PhotoSet('"+this.empId+"')/$value";
          sap.m.URLHelper.redirect(url,false);
        },
        downloadDoc:function(oEvent){
          var empId = oEvent.getSource().getParent().getBindingContext().getObject().Empid;
          var fileName = oEvent.getSource().getParent().getBindingContext().getObject().Filename;
          var url = "/sap/opu/odata/sap/ZB84_EMP_SRV/DocSet(Empid='"+empId+"',Filename='"+fileName+"')/$value";
          sap.m.URLHelper.redirect(url,false);
        }
        

    });
});
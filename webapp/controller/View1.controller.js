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
        onSubmit: function () {
            var selBoxValue = this.byId("oSelName").getSelectedKey();
            var comboBoxValue = this.byId("oCBName").getSelectedKey();
            var mcbValue = this.byId("oMCBName").getSelectedKeys();
            var selIndex = this.byId("RBGName").getSelectedIndex();
        },
        onSelFromSelectBox:function(){
             var selBoxValue = this.byId("oSelName").getSelectedKey();
        },
        onSelFromCB:function(){
             var comboBoxValue = this.byId("oCBName").getSelectedKey();
        },
        onSelFromMCB:function(){
           var mcbValue = this.byId("oMCBName").getSelectedKeys();
        },
        onSelFromRBG:function(){
              var selIndex = this.byId("RBGName").getSelectedIndex();
        }
        
    });
});
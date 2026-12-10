sap.ui.define([
], () => {
    "use strict";

    return {

        formatStatus: function (Status) {
            var color = "";
            if (Status === "PERMANENT") {
                color = "Success";
            } else if (Status === "CONTRACT") {
                color = "Error";
            }
           
            return color;
        },
        formatRating:function(Rating){
          var ratingDesc = "";
           if(Rating === 5){
           ratingDesc = "OUTSTANDING";
           }else if(Rating === 4){
           ratingDesc = "COMMENDABLE";
           }else if(Rating === 3){
           ratingDesc = "MET EXPECTATIONS";
           }else if(Rating === 2){
           ratingDesc = "CAN DO BETTER";
           }else if(Rating === 1){
           ratingDesc = "NEEDS IMPROVEMENT";
           }
         return Rating+"("+ ratingDesc+")";
        },
         formatRatingColor:function(Rating){
          var ratingColor = "";
           if(Rating === 5){
           ratingColor = "Success";
           }else if(Rating === 4){
           ratingColor = "Information";
           }else if(Rating === 3){
           ratingColor = "Warning";
           }else if(Rating === 2){
           ratingColor = "Error";
           }else if(Rating === 1){
           ratingColor = "Error";
           }
         return ratingColor;
        }

    }
});
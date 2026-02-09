sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheTravelList.iSeeThisPage();
            Then.onTheTravelList.onFilterBar().iCheckFilterField("Agency ID");
            Then.onTheTravelList.onFilterBar().iCheckFilterField("Customer ID");
            Then.onTheTravelList.onFilterBar().iCheckFilterField("Overall Status");
            Then.onTheTravelList.onTable().iCheckColumns(4, {"AgencyID":{"header":"Agency ID"},"EndDate":{"header":"End Date"},"TotalPrice":{"header":"Total Price"},"OverallStatus":{"header":"Overall Status"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheTravelList.onFilterBar().iExecuteSearch();
            
            Then.onTheTravelList.onTable().iCheckRows();

            When.onTheTravelList.onTable().iPressRow(0);
            Then.onTheTravelObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});
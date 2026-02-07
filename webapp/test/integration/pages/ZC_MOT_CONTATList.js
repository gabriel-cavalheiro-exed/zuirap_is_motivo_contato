sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'br.com.gamma.zuirapismotivcont',
            componentId: 'ZC_MOT_CONTATList',
            contextPath: '/ZC_MOT_CONTAT'
        },
        CustomPageDefinitions
    );
});
sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'br.com.gamma.zuirapismotivcont',
            componentId: 'ZC_MOT_CONTATObjectPage',
            contextPath: '/ZC_MOT_CONTAT'
        },
        CustomPageDefinitions
    );
});
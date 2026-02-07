sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"br/com/gamma/zuirapismotivcont/test/integration/pages/ZC_MOT_CONTATList",
	"br/com/gamma/zuirapismotivcont/test/integration/pages/ZC_MOT_CONTATObjectPage"
], function (JourneyRunner, ZC_MOT_CONTATList, ZC_MOT_CONTATObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('br/com/gamma/zuirapismotivcont') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_MOT_CONTATList: ZC_MOT_CONTATList,
			onTheZC_MOT_CONTATObjectPage: ZC_MOT_CONTATObjectPage
        },
        async: true
    });

    return runner;
});


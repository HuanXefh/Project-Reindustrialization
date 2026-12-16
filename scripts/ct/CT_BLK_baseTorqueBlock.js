/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    const BLK_B_cogwheel = require("lovec/temp/blk/BLK_cogwheel");
    const BLK_B_gearBox = require("lovec/temp/blk/BLK_gearBox");
    const BLK_B_transmissionRod = require("lovec/temp/blk/BLK_transmissionRod");
    const BLK_B_transmissionRodJunction = require("lovec/temp/blk/BLK_transmissionRodJunction");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/


    /* <------------------------------ pow0tor ------------------------------> */


    const pow0tor_brassGearBox = extendBlock(
        BLK_B_gearBox, "pow0tor-brass-gear-box",
    );


    const pow0tor_largeBrassGearBox = extendBlock(
        BLK_B_gearBox, "pow0tor-large-brass-gear-box",
    );


    const pow0tor_brassCogwheel = extendBlock(
        BLK_B_cogwheel, "pow0tor-brass-cogwheel",
    );


    const pow0tor_largeBrassCogwheel = extendBlock(
        BLK_B_cogwheel, "pow0tor-large-brass-cogwheel",
    );


    const pow0tor_bronzeTransmissionRod = extendBlock(
        BLK_B_transmissionRod, "pow0tor-bronze-transmission-rod",
        BLK_B_transmissionRod[0].build({
            maxRodAmt: 7,
            rpmDropRate: 0.001,
        }),
    );


    const pow0tor_steelTransmissionRod = extendBlock(
        BLK_B_transmissionRod, "pow0tor-steel-transmission-rod",
        BLK_B_transmissionRod[0].build({
            maxRodAmt: 15,
            rpmDropRate: 0.00065,
        }),
    );


    const pow0tor_bronzeRodJunction = extendBlock(
        BLK_B_transmissionRodJunction, "pow0tor-bronze-rod-junction",
        BLK_B_transmissionRodJunction[0].build({
            rodTarget: pow0tor_bronzeTransmissionRod,
        }),
    );

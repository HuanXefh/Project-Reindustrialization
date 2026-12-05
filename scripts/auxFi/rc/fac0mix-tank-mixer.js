const rc = {


    // craftTime: 10s


    base: {},


    recipe: [


        /* <------------------------------ aux ------------------------------> */


        "AUX: liquid mixing",
        {
            icon: "loveclab-aux0aux-liquid-mixing",
            category: "aux",

            co: [
                "loveclab-aux0aux-liquid-mixing",
                0.03333333,
            ],
        },


    ],


};


runRecipeGeneration(rc, "lovec", "mixerLiquid", {
    amt: 20,
    time: 10.0 * 60.0,
});


exports.rc = rc;

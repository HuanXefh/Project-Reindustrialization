const rc = {


    // craftTime: 5s


    base: {
        baseAux: [
            "loveclab-aux0aux-pressure",
            0.1,
        ],
        baseReqOpt: true,
        baseOpt: [
            "loveclab-item0cons-sisal-filter-fabric",
            1, 0.5, 1.0,
        ],
    },


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "filter", {
    amt: 10,
    time: 5.0 * 60.0,
    mode: "press",
});


exports.rc = rc;

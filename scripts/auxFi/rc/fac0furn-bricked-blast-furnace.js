const rc = {


    // craftTime: 30s


    base: {
        baseAux: [
            "loveclab-aux0aux-melt-cooling",
            0.03333333,
        ],
    },


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "reactor", {
    amt: 120,
    time: 30.0 * 60.0,
    maxTemp: 2500.0,
    mode: "melt",
});
runRecipeGeneration(rc, "lovec", "smelter", {
    amt: 120,
    maxTemp: 2500.0,
    mode: "concentrate",
});


exports.rc = rc;
